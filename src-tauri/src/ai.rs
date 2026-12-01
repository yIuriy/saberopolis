//! Roteamento de IA online: Gemini, Groq, OpenRouter, ChatGPT (OpenAI) ou Claude.
//! Sem chave para o provedor escolhido, o app funciona só com o conteúdo pronto (modo offline).
//! As chamadas ficam no Rust para evitar CORS no WebView e não expor as chaves ao JS.

use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::sync::Mutex;
use std::time::Duration;

pub const PROVIDERS: [&str; 5] = ["gemini", "groq", "openrouter", "openai", "claude"];

#[derive(Clone, Serialize, Deserialize)]
#[serde(default, rename_all = "camelCase")]
pub struct Settings {
    /// "gemini", "groq", "openrouter", "openai" ou "claude".
    pub provider: String,
    pub key_gemini: String,
    pub key_groq: String,
    pub key_openrouter: String,
    pub key_openai: String,
    pub key_claude: String,
    pub model_gemini: String,
    /// "auto" = escolhe o melhor modelo disponível na conta Groq.
    pub model_groq: String,
    pub model_openrouter: String,
    pub model_openai: String,
    pub model_claude: String,
}

impl Default for Settings {
    fn default() -> Self {
        Self {
            provider: "gemini".into(),
            key_gemini: String::new(),
            key_groq: String::new(),
            key_openrouter: String::new(),
            key_openai: String::new(),
            key_claude: String::new(),
            model_gemini: "gemini-flash-lite-latest".into(),
            model_groq: "auto".into(),
            // Roteador do OpenRouter que escolhe sozinho um modelo gratuito disponível.
            model_openrouter: "openrouter/free".into(),
            model_openai: "gpt-4o-mini".into(),
            model_claude: "claude-opus-5-5".into(),
        }
    }
}

impl Settings {
    fn key(&self, p: &str) -> &str {
        match p {
            "gemini" => &self.key_gemini,
            "groq" => &self.key_groq,
            "openrouter" => &self.key_openrouter,
            "openai" => &self.key_openai,
            "claude" => &self.key_claude,
            _ => "",
        }
        .trim()
    }

    /// Provedor ativo: o principal, se tiver chave; senão, o primeiro que tiver.
    pub fn api_provider(&self) -> Option<&str> {
        let p = self.provider.as_str();
        if PROVIDERS.contains(&p) && !self.key(p).is_empty() {
            return Some(p);
        }
        PROVIDERS.iter().copied().find(|q| !self.key(q).is_empty())
    }

    /// Atualiza configurações antigas: tira o "local" (Ollama removido) e modelos aposentados.
    pub fn normalize(mut self) -> Self {
        let d = Settings::default();
        if !PROVIDERS.contains(&self.provider.as_str()) {
            // Escolhe o primeiro provedor que já tem chave; senão, Gemini.
            self.provider = PROVIDERS.iter().find(|p| !self.key(p).is_empty()).unwrap_or(&"gemini").to_string();
        }
        if self.model_gemini.trim().is_empty() || self.model_gemini.starts_with("gemini-2.") {
            self.model_gemini = d.model_gemini;
        }
        for (m, def) in [(&mut self.model_groq, d.model_groq), (&mut self.model_openrouter, d.model_openrouter), (&mut self.model_openai, d.model_openai), (&mut self.model_claude, d.model_claude)] {
            if m.trim().is_empty() {
                *m = def;
            }
        }
        self
    }
}

pub fn provider_name(p: &str) -> &'static str {
    match p {
        "gemini" => "Gemini",
        "groq" => "Groq",
        "openrouter" => "OpenRouter",
        "openai" => "ChatGPT",
        "claude" => "Claude",
        _ => "?",
    }
}

fn client(timeout_s: u64) -> reqwest::Client {
    reqwest::Client::builder()
        .timeout(Duration::from_secs(timeout_s))
        .build()
        .expect("cliente HTTP")
}

async fn post(req: reqwest::RequestBuilder, body: Value) -> Result<Value, String> {
    let resp = req.json(&body).send().await.map_err(|e| format!("falha de conexão: {e}"))?;
    let status = resp.status();
    let v: Value = resp.json().await.map_err(|e| format!("resposta inválida: {e}"))?;
    if !status.is_success() {
        let msg = v["error"]["message"].as_str().or(v["error"].as_str()).unwrap_or("erro desconhecido");
        return Err(format!("HTTP {status}: {msg}"));
    }
    Ok(v)
}

async fn call(p: &str, s: &Settings, system: &str, user: &str) -> Result<String, String> {
    match p {
        "gemini" => gemini(s, system, user).await,
        "groq" => groq(s, system, user).await,
        "openrouter" => openrouter(s, system, user).await,
        "openai" => compat("https://api.openai.com/v1", s.key("openai"), &s.model_openai, &[], system, user).await,
        "claude" => claude(s, system, user).await,
        _ => Err("provedor desconhecido".into()),
    }
}

/// Provedores com chave, o principal primeiro (os outros são reserva).
pub fn with_keys(s: &Settings) -> Vec<&'static str> {
    let mut list: Vec<&'static str> = PROVIDERS.iter().copied().filter(|p| !s.key(p).is_empty()).collect();
    if let Some(i) = list.iter().position(|p| *p == s.provider) {
        let main = list.remove(i);
        list.insert(0, main);
    }
    list
}

/// Pede ao provedor principal; se falhar (limite, sobrecarga, chave inválida), tenta as outras chaves.
pub async fn chat(s: &Settings, system: &str, user: &str) -> Result<String, String> {
    let list = with_keys(s);
    if list.is_empty() {
        return Err("nenhuma IA configurada (adicione uma chave de API nas configurações)".into());
    }
    let mut errors = vec![];
    for p in list {
        match call(p, s, system, user).await {
            Ok(t) => return Ok(t),
            Err(e) => errors.push(format!("{}: {e}", provider_name(p))),
        }
    }
    Err(errors.join(" | "))
}

/// Testa uma chave com um pedido mínimo. Devolve o modelo usado (quando dá para saber).
pub async fn test_key(provider: &str, key: &str, s: &Settings) -> Result<String, String> {
    let mut t = s.clone();
    match provider {
        "gemini" => t.key_gemini = key.into(),
        "groq" => t.key_groq = key.into(),
        "openrouter" => t.key_openrouter = key.into(),
        "openai" => t.key_openai = key.into(),
        "claude" => t.key_claude = key.into(),
        _ => return Err("provedor desconhecido".into()),
    }
    let r = call(provider, &t, "Responda SOMENTE com JSON válido.", r#"Responda exatamente: {"ok":true}"#).await?;
    if !r.contains("ok") {
        return Err("a IA respondeu algo inesperado".into());
    }
    Ok(match provider {
        "gemini" => t.model_gemini,
        "groq" if t.model_groq == "auto" => GROQ_AUTO.lock().unwrap().clone().unwrap_or_else(|| "auto".into()),
        "groq" => t.model_groq,
        "openrouter" => t.model_openrouter,
        "openai" => t.model_openai,
        _ => t.model_claude,
    })
}

// ---------- APIs no formato da OpenAI (OpenAI, Groq, OpenRouter) ----------
async fn compat(base: &str, key: &str, model: &str, headers: &[(&str, &str)], system: &str, user: &str) -> Result<String, String> {
    let mut body = json!({
        "model": model,
        "response_format": { "type": "json_object" },
        "messages": [
            { "role": "system", "content": system },
            { "role": "user", "content": user }
        ]
    });
    let send = |body: Value| {
        let mut req = client(60).post(format!("{base}/chat/completions")).bearer_auth(key);
        for (k, v) in headers {
            req = req.header(*k, *v);
        }
        post(req, body)
    };
    let v = match send(body.clone()).await {
        Ok(v) => v,
        // Alguns modelos não aceitam o modo JSON: tenta de novo sem ele (o prompt já pede JSON).
        Err(e) if e.contains("400") && (e.to_lowercase().contains("response_format") || e.to_lowercase().contains("json")) => {
            body.as_object_mut().unwrap().remove("response_format");
            send(body).await?
        }
        Err(e) => return Err(e),
    };
    v["choices"][0]["message"]["content"].as_str().filter(|t| !t.trim().is_empty()).map(String::from).ok_or("resposta vazia".into())
}

/// Modelo Groq escolhido no "auto" (guardado durante a sessão).
static GROQ_AUTO: Mutex<Option<String>> = Mutex::new(None);
/// Preferência para o "auto": modelos fortes primeiro, depois os menores.
const GROQ_PREF: [&str; 7] = [
    "llama-3.3-70b-versatile",
    "openai/gpt-oss-120b",
    "moonshotai/kimi-k2-instruct",
    "qwen/qwen3-32b",
    "meta-llama/llama-4-maverick-17b-128e-instruct",
    "openai/gpt-oss-20b",
    "llama-3.1-8b-instant",
];

async fn groq_pick(key: &str) -> Result<String, String> {
    if let Some(m) = GROQ_AUTO.lock().unwrap().clone() {
        return Ok(m);
    }
    let v: Value = client(20)
        .get("https://api.groq.com/openai/v1/models")
        .bearer_auth(key)
        .send()
        .await
        .map_err(|e| format!("falha de conexão: {e}"))?
        .json()
        .await
        .map_err(|e| format!("resposta inválida: {e}"))?;
    let ids: Vec<String> = v["data"].as_array().map(|a| a.iter().filter_map(|m| m["id"].as_str().map(String::from)).collect()).unwrap_or_default();
    if ids.is_empty() {
        return Err(v["error"]["message"].as_str().unwrap_or("não foi possível listar os modelos do Groq").to_string());
    }
    let skip = ["whisper", "tts", "guard", "playai", "orpheus", "distil"];
    let m = GROQ_PREF
        .iter()
        .find(|p| ids.iter().any(|i| i == *p))
        .map(|p| p.to_string())
        .or_else(|| ids.iter().find(|i| !skip.iter().any(|s| i.contains(s))).cloned())
        .ok_or("nenhum modelo de texto disponível no Groq")?;
    *GROQ_AUTO.lock().unwrap() = Some(m.clone());
    Ok(m)
}

async fn groq(s: &Settings, system: &str, user: &str) -> Result<String, String> {
    const BASE: &str = "https://api.groq.com/openai/v1";
    let key = s.key("groq");
    let chosen = s.model_groq.trim();
    let model = if chosen.is_empty() || chosen == "auto" { groq_pick(key).await? } else { chosen.to_string() };
    match compat(BASE, key, &model, &[], system, user).await {
        // Modelo escolhido à mão não existe mais: cai para o "auto".
        Err(e) if e.contains("404") && chosen != "auto" => compat(BASE, key, &groq_pick(key).await?, &[], system, user).await,
        r => r,
    }
}

async fn openrouter(s: &Settings, system: &str, user: &str) -> Result<String, String> {
    const BASE: &str = "https://openrouter.ai/api/v1";
    const FREE: &str = "openrouter/free";
    let key = s.key("openrouter");
    let headers = [("X-Title", "Saberopolis")];
    let model = s.model_openrouter.trim();
    match compat(BASE, key, model, &headers, system, user).await {
        // Modelo indisponível, sem cota ou sobrecarregado: usa o roteador de modelos grátis.
        Err(e) if model != FREE && ["404", "429", "502", "503", "resposta vazia"].iter().any(|k| e.contains(k)) => {
            compat(BASE, key, FREE, &headers, system, user).await.map_err(|e2| format!("{e} | reserva: {e2}"))
        }
        r => r,
    }
}

// ---------- Gemini ----------
/// Modelo de reserva do Gemini: rápido e disponível mesmo quando o Flash está sobrecarregado.
const GEMINI_FALLBACK: &str = "gemini-flash-lite-latest";

async fn gemini_once(model: &str, key: &str, body: &Value) -> Result<String, String> {
    let url = format!("https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent");
    // Chave no cabeçalho, não na URL.
    let req = client(45).post(url).header("x-goog-api-key", key);
    let v = post(req, body.clone()).await?;
    // Modelos novos podem devolver várias partes (inclusive "pensamentos"): junta só o texto da resposta.
    let text: String = v["candidates"][0]["content"]["parts"]
        .as_array()
        .map(|a| a.iter().filter(|p| p["thought"] != true).filter_map(|p| p["text"].as_str()).collect())
        .unwrap_or_default();
    if text.is_empty() {
        Err("resposta vazia do Gemini".into())
    } else {
        Ok(text)
    }
}

async fn gemini(s: &Settings, system: &str, user: &str) -> Result<String, String> {
    let body = json!({
        "systemInstruction": { "parts": [{ "text": system }] },
        "contents": [{ "role": "user", "parts": [{ "text": user }] }],
        "generationConfig": { "responseMimeType": "application/json" }
    });
    let key = s.key("gemini");
    let model = s.model_gemini.trim();
    match gemini_once(model, key, &body).await {
        Ok(t) => Ok(t),
        // Modelo aposentado (404), cota (429), sobrecarga (503) ou travado: tenta o modelo de reserva.
        Err(e) if model != GEMINI_FALLBACK && ["404", "429", "503", "falha de conexão", "resposta vazia"].iter().any(|k| e.contains(k)) => {
            gemini_once(GEMINI_FALLBACK, key, &body).await.map_err(|e2| format!("{e} | reserva: {e2}"))
        }
        Err(e) => Err(e),
    }
}

// ---------- Claude ----------
async fn claude(s: &Settings, system: &str, user: &str) -> Result<String, String> {
    let body = json!({
        "model": s.model_claude,
        "max_tokens": 4096,
        "system": system,
        "output_config": { "effort": "low" },
        // Se o modelo recusar, o servidor tenta outro modelo automaticamente.
        "fallbacks": "default",
        "messages": [{ "role": "user", "content": user }]
    });
    let req = client(90)
        .post("https://api.anthropic.com/v1/messages")
        .header("x-api-key", s.key("claude"))
        .header("anthropic-version", "2026-10-21")
        .header("anthropic-beta", "server-side-fallback-2026-07-01");
    let v = post(req, body).await?;
    if v["stop_reason"] == "refusal" {
        return Err("o Claude recusou o pedido".into());
    }
    // A resposta pode ter blocos de "thinking"; junta só os de texto.
    let text: String = v["content"]
        .as_array()
        .map(|a| a.iter().filter(|b| b["type"] == "text").filter_map(|b| b["text"].as_str()).collect())
        .unwrap_or_default();
    if text.is_empty() {
        Err("resposta vazia do Claude".into())
    } else {
        Ok(text)
    }
}
