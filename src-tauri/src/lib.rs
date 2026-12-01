mod ai;

use ai::Settings;
use serde_json::{json, Value};
use std::{fs, path::PathBuf, sync::Mutex};
use tauri::{AppHandle, Manager, State};

struct AppState {
    settings: Mutex<Settings>,
}

fn settings_path(app: &AppHandle) -> Result<PathBuf, String> {
    let dir = app.path().app_config_dir().map_err(|e| e.to_string())?;
    fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    Ok(dir.join("settings.json"))
}

fn load_settings(app: &AppHandle) -> Settings {
    settings_path(app)
        .ok()
        .and_then(|p| fs::read_to_string(p).ok())
        .and_then(|s| serde_json::from_str::<Settings>(&s).ok())
        .unwrap_or_default()
        .normalize()
}

#[tauri::command]
fn get_settings(state: State<AppState>) -> Settings {
    state.settings.lock().unwrap().clone()
}

#[tauri::command]
fn save_settings(app: AppHandle, state: State<AppState>, settings: Settings) -> Result<(), String> {
    let path = settings_path(&app)?;
    let text = serde_json::to_string_pretty(&settings).map_err(|e| e.to_string())?;
    fs::write(path, text).map_err(|e| e.to_string())?;
    *state.settings.lock().unwrap() = settings;
    Ok(())
}

/// Diz qual IA está em uso: API do provedor escolhido (se tiver chave) ou nenhuma (modo offline).
#[tauri::command]
fn ai_status(state: State<AppState>) -> Value {
    let s = state.settings.lock().unwrap().clone();
    match s.api_provider() {
        Some(p) => {
            let reserve = ai::with_keys(&s).len() - 1;
            let label = if reserve > 0 { format!("IA: {} (+{reserve} de reserva)", ai::provider_name(p)) } else { format!("IA: {}", ai::provider_name(p)) };
            json!({ "mode": "api", "label": label })
        }
        None => json!({ "mode": "offline", "label": "Sem IA (modo offline)" }),
    }
}

/// Testa uma chave antes de salvar (pedido mínimo ao provedor).
#[tauri::command]
async fn test_key(state: State<'_, AppState>, provider: String, key: String) -> Result<String, String> {
    let s = state.settings.lock().unwrap().clone();
    ai::test_key(&provider, key.trim(), &s).await
}

/// Envia um pedido à IA ativa e devolve o texto da resposta (JSON esperado).
#[tauri::command]
async fn ai_chat(state: State<'_, AppState>, system: String, user: String) -> Result<String, String> {
    let s = state.settings.lock().unwrap().clone();
    ai::chat(&s, &system, &user).await
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            let settings = load_settings(app.handle());
            app.manage(AppState { settings: Mutex::new(settings) });
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![get_settings, save_settings, ai_status, ai_chat, test_key])
        .run(tauri::generate_context!())
        .expect("erro ao iniciar o Saberópolis");
}
