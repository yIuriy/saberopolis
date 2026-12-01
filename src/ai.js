// Ponte com o backend: gera exercícios extras e corrige respostas digitadas.
// Toda resposta da IA é validada; em qualquer falha o app segue sem IA.
import { invoke } from "@tauri-apps/api/core";

const SYSTEM =
  "Você é professor em um app de idiomas para falantes de português do Brasil. " +
  "Nível iniciante: frases curtas e simples. Responda SOMENTE com JSON válido, sem texto extra.";

export async function status() {
  try {
    return await invoke("ai_status");
  } catch {
    return { mode: "offline", label: "Sem IA (modo offline)" };
  }
}

function parseJson(text) {
  // Modelos pequenos às vezes cercam o JSON com ```; extrai o primeiro objeto.
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start < 0 || end < start) throw new Error("sem JSON");
  return JSON.parse(text.slice(start, end + 1));
}

const str = (x) => typeof x === "string" && x.trim().length > 0;

/** Pede N frases novas no tema da lição. Retorna [[pt, alvo, ...alts]] ou []. */
export async function generateSentences(langName, lesson, n = 3) {
  const vocab = lesson.vocab.map(([pt, t]) => `${pt} = ${t}`).join(", ");
  const user =
    `Idioma alvo: ${langName}. Tema: ${lesson.title}. Vocabulário: ${vocab}.\n` +
    `Crie ${n} frases NOVAS e curtas (3 a 7 palavras) usando esse vocabulário, diferentes destas: ` +
    lesson.sentences.map((s) => s[1]).join(" | ") +
    `.\n"pt" em português; "answer" somente em ${langName.toLowerCase()}, tradução exata e gramaticalmente correta.` +
    `\nFormato: {"sentences":[{"pt":"frase em português","answer":"tradução"}]}`;
  try {
    const data = parseJson(await invoke("ai_chat", { system: SYSTEM, user }));
    const k = (s) => s.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, "").trim();
    const seen = new Set(lesson.sentences.flatMap((s) => [k(s[0]), k(s[1])]));
    // Só a tradução principal: alternativas de modelos pequenos costumam vir erradas.
    // Variações do aluno são aceitas depois pela correção da IA.
    const out = [];
    for (const s of data.sentences || []) {
      const answer = str(s?.answer) ? s.answer : Array.isArray(s?.answers) ? s.answers.find(str) : null;
      if (!str(s?.pt) || !answer) continue;
      if (k(answer) === k(s.pt) || seen.has(k(s.pt)) || seen.has(k(answer))) continue;
      seen.add(k(s.pt));
      out.push([s.pt.trim(), answer.trim()]);
    }
    return out.slice(0, n);
  } catch (e) {
    console.warn("IA não gerou frases:", e);
    return [];
  }
}

/** Corrige uma tradução digitada. Retorna {correct, feedback} ou null se a IA falhar. */
export async function checkAnswer(langName, pt, expected, given) {
  const user =
    `Idioma alvo: ${langName}.\nFrase em português: "${pt}".\nResposta esperada: "${expected}".\n` +
    `Resposta do aluno: "${given}".\n` +
    `A resposta do aluno é uma tradução correta? Aceite variações válidas e ignore maiúsculas e pontuação. ` +
    `Erros de gramática ou de palavra tornam a resposta incorreta. ` +
    `Formato: {"correct":true ou false,"feedback":"explicação curta em português (1 frase)"}`;
  try {
    const data = parseJson(await invoke("ai_chat", { system: SYSTEM, user }));
    if (typeof data.correct !== "boolean") return null;
    return { correct: data.correct, feedback: str(data.feedback) ? data.feedback : "" };
  } catch (e) {
    console.warn("IA não corrigiu:", e);
    return null;
  }
}

/**
 * Um turno de conversa: corrige a última mensagem do aluno e responde no idioma alvo.
 * history = [{role: "tutor"|"aluno", text}]. Retorna {correct, corrected, explanation, reply} ou null.
 */
export async function chatTurn(langName, history, message, level) {
  const transcript = history
    .slice(-8)
    .map((m) => `${m.role === "tutor" ? "Tutor" : "Aluno"}: ${m.text}`)
    .join("\n");
  const system =
    `Você é um parceiro de conversa amigável num app de idiomas. O aluno fala português do Brasil ` +
    `e está aprendendo ${langName.toLowerCase()} (nível ${level ? `CEFR ${level}` : "iniciante"}). Responda SOMENTE com JSON válido.`;
  const user =
    `Conversa até agora:\n${transcript || "(início)"}\n\nÚltima mensagem do aluno: "${message}"\n\n` +
    `Tarefas:\n1. Reescreva a mensagem do aluno corrigindo só erros de gramática, ortografia ou palavra em ${langName.toLowerCase()}. ` +
    `Se não houver erro, repita a mensagem exatamente igual. Se ele escreveu em português, traduza para ${langName.toLowerCase()}.\n` +
    `2. Se você mudou algo, explique o erro em português numa frase. Se não mudou nada, deixe vazio.\n` +
    `3. Se a frase está correta mas um nativo diria de outro jeito, dê a forma mais natural em "tip". Senão, vazio.\n` +
    `4. Responda em ${langName.toLowerCase()} simples (1 ou 2 frases curtas) e termine com uma pergunta.\n` +
    `Formato: {"corrected":"mensagem corrigida","explanation":"","tip":"","reply":"sua resposta em ${langName.toLowerCase()}","reply_pt":"tradução da sua resposta para português"}`;
  try {
    const d = parseJson(await invoke("ai_chat", { system, user }));
    if (!str(d.reply)) return null;
    // O acerto é decidido aqui, comparando a mensagem com a versão corrigida pela IA:
    // modelos pequenos se contradizem quando precisam dar "certo/errado" separadamente.
    const k = (x) => x.toLowerCase().replace(/ß/g, "ss").replace(/[’`´]/g, "'").replace(/[.,!?¿¡;:"]/g, "").replace(/\s+/g, " ").trim();
    const corrected = str(d.corrected) ? d.corrected.trim() : message;
    const correct = k(corrected) === k(message);
    const tip = correct && str(d.tip) && k(d.tip) !== k(message) ? d.tip.trim() : "";
    return {
      correct,
      corrected: correct ? "" : corrected,
      explanation: !correct && str(d.explanation) ? d.explanation.trim() : "",
      tip,
      reply: d.reply.trim(),
      replyPt: str(d.reply_pt) ? d.reply_pt.trim() : "",
    };
  } catch (e) {
    console.warn("IA não conversou:", e);
    return null;
  }
}

// ---------- Planos de estudo por tema ----------
const PLAN_SYSTEM =
  "Você é um professor que cria planos de estudo em português do Brasil. Responda SOMENTE com JSON válido, sem texto extra.";
/** Motivo da última falha da IA (mostrado ao usuário quando um plano não sai). */
export let lastError = "";
const ask = async (system, user) => {
  let text;
  try {
    text = await invoke("ai_chat", { system, user });
  } catch (e) {
    const m = String(e);
    lastError = /timed out|tempo/i.test(m) ? "a IA demorou demais para responder" : /conex|connect/i.test(m) ? "não foi possível falar com a IA" : m;
    throw e;
  }
  try {
    return parseJson(text);
  } catch (e) {
    lastError = "a IA respondeu num formato inválido";
    throw e;
  }
};
const clean = (x, max = 200) => (str(x) ? x.trim().slice(0, max) : "");

/**
 * Esboço do plano: lista plana de lições com o nome da fase (modelos pequenos erram JSON aninhado).
 * Até 3 fases: uma chamada. Mais que isso: primeiro os nomes das fases, depois as lições em
 * blocos de 3 fases (um modelo 7B não devolve 24 lições de uma vez).
 */
export async function planOutline(topic, level, goal, phases) {
  const ctx = `Plano de estudos sobre "${topic}". Nível: ${level}.${goal ? ` Objetivo do aluno: ${goal}.` : ""}
`;
  const lessonsFor = async (names) => {
    const n = names.length * 3;
    const user =
      ctx +
      `Fases (nesta ordem): ${names.map((t) => `"${t}"`).join(", ")}.
` +
      `Crie 3 lições para cada uma dessas fases (${n} lições no total), em ordem, sem repetir conteúdo.
` +
      `Para cada lição informe o nome exato da fase, um título curto e um objetivo de uma frase.
` +
      `Formato: {"lessons":[{"phase":"nome da fase","title":"título","objective":"objetivo"}]}`;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const d = await ask(PLAN_SYSTEM, user);
        const ls = (Array.isArray(d.lessons) ? d.lessons : [])
          .map((l) => ({ title: clean(l?.title, 90), objective: clean(l?.objective, 240) }))
          .filter((l) => l.title);
        // Distribui em blocos de 3 pelas fases pedidas (ignora nomes inventados pelo modelo).
        if (ls.length >= names.length * 2) return names.flatMap((name, i) => ls.slice(i * 3, i * 3 + 3).map((l) => ({ phase: name, ...l }))).filter(Boolean);
        lastError = `a IA devolveu poucas lições (${ls.length} de ${n})`;
      } catch (e) {
        console.warn("Lições do esboço inválidas:", e);
      }
    }
    // Bloco falhou: tenta uma fase por vez (respostas menores, que modelos pequenos acertam).
    if (names.length > 1) {
      const out = [];
      for (const name of names) {
        const part = await lessonsFor([name]);
        if (!part) return null;
        out.push(...part);
      }
      return out;
    }
    return null;
  };

  if (phases <= 3) {
    const n = phases * 3;
    const user =
      ctx +
      `O plano tem ${phases} fases, do básico ao avançado, e cada fase tem 3 lições (${n} lições no total).
` +
      `Dê a cada fase um nome descritivo do conteúdo (não use "Básico", "Intermediário" ou "Avançado").
` +
      `Liste as lições em ordem. Para cada uma informe o nome da fase, um título curto e um objetivo de uma frase.
` +
      `Formato: {"title":"nome curto do plano","lessons":[{"phase":"nome da fase","title":"título","objective":"objetivo"}]}`;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const d = await ask(PLAN_SYSTEM, user);
        const lessons = (Array.isArray(d.lessons) ? d.lessons : [])
          .map((l) => ({ phase: clean(l?.phase, 80), title: clean(l?.title, 90), objective: clean(l?.objective, 240) }))
          .filter((l) => l.title);
        if (lessons.length >= Math.max(2, n - 3)) return { title: clean(d.title, 60) || topic, lessons: lessons.slice(0, n + 3) };
        lastError = `a IA devolveu um plano incompleto (${lessons.length} de ${n} lições)`;
      } catch (e) {
        console.warn("Esboço inválido:", e);
      }
    }
    // Não deu numa chamada só: segue o caminho em etapas abaixo.
  }

  // Em etapas: nomes das fases primeiro, depois as lições em blocos.
  let names = null;
  for (let attempt = 0; attempt < 2 && !names; attempt++) {
    try {
      const d = await ask(
        PLAN_SYSTEM,
        ctx +
          `Divida o plano em exatamente ${phases} fases, do básico ao avançado. Dê a cada fase um nome descritivo do conteúdo ` +
          `(não use "Básico", "Intermediário" ou "Avançado").
Formato: {"title":"nome curto do plano","phases":["fase 1","fase 2"]}`
      );
      const list = (Array.isArray(d.phases) ? d.phases : []).map((x) => clean(typeof x === "string" ? x : x?.title, 80)).filter(Boolean);
      if (list.length >= phases - 1) names = list.slice(0, phases);
    } catch (e) {
      console.warn("Fases inválidas:", e);
    }
  }
  if (!names) return null;
  while (names.length < phases) names.push(`Fase ${names.length + 1}`);
  const lessons = [];
  for (let i = 0; i < names.length; i += 3) {
    const part = await lessonsFor(names.slice(i, i + 3));
    if (!part) return null;
    lessons.push(...part);
  }
  return { title: topic, lessons };
}

/** Uma fase nova para um plano existente. */
export async function planPhase(topic, level, goal, existing) {
  const user =
    `Plano de estudos sobre "${topic}" (nível ${level}).${goal ? ` Objetivo do aluno: ${goal}.` : ""}\n` +
    `Fases que já existem: ${existing.map((t) => `"${t}"`).join(", ")}.\n` +
    `Crie a PRÓXIMA fase, que continua o plano sem repetir conteúdo, com 3 lições (título curto e objetivo de uma frase).\n` +
    `Formato: {"phase":"nome descritivo da fase","lessons":[{"title":"título","objective":"objetivo"}]}`;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const d = await ask(PLAN_SYSTEM, user);
      const lessons = (Array.isArray(d.lessons) ? d.lessons : [])
        .map((l) => ({ title: clean(l?.title, 90), objective: clean(l?.objective, 240) }))
        .filter((l) => l.title)
        .slice(0, 4);
      if (lessons.length >= 2) return { phase: clean(d.phase, 80) || `Fase ${existing.length + 1}`, lessons };
    } catch (e) {
      console.warn("Fase inválida:", e);
    }
  }
  return null;
}

/** Remove prefixo de alternativa: "a) folhas", "B. folhas", "c - folhas". */
export const stripLetter = (s) => s.trim().replace(/^[A-Ea-e]\s*[).:\-]\s+/, "").trim();

/** Normaliza um exercício gerado; null se não der para aproveitar. */
function normalizeExercise(e) {
  const q = clean(e?.q, 300);
  if (!q) return null;
  if (e.type === "choice") {
    const raw = (Array.isArray(e.options) ? e.options : []).filter(str);
    const opts = [...new Set(raw.map((s) => stripLetter(s).slice(0, 140)))].slice(0, 5);
    if (opts.length < 2) return null;
    let a = e.answer;
    if (typeof a === "number") a = opts[a];
    else if (str(a)) {
      a = /^[A-Ea-e]$/.test(a.trim()) ? a.trim() : stripLetter(a);
      if (/^[A-Ea-e]$/.test(a) && !opts.includes(a)) a = opts["abcde".indexOf(a.toLowerCase())];
      else if (!opts.includes(a)) a = opts.find((o) => o.toLowerCase() === a.toLowerCase());
    } else a = null;
    return a ? { type: "choice", q, options: opts, answer: a } : null;
  }
  if (e.type === "truefalse") {
    const v = String(e.answer).trim();
    const t = e.answer === true || /^(true|verdadeiro|v|sim)$/i.test(v);
    const f = e.answer === false || /^(false|falso|f|não|nao)$/i.test(v);
    return t || f ? { type: "truefalse", q, answer: t } : null;
  }
  if (e.type === "typed") {
    const list = (Array.isArray(e.answers) ? e.answers : [e.answers ?? e.answer])
      .filter(str)
      .map((s) => s.trim())
      .filter((s) => s.split(/\s+/).length <= 5);
    return list.length ? { type: "typed", q, answers: list } : null;
  }
  return null;
}

/** Conteúdo de uma lição: explicação + exercícios validados. null se a IA falhar. */
export async function lessonContent(plan, phaseTitle, lesson) {
  const user =
    `Plano de estudos: "${plan.topic}" (nível ${plan.level}).${plan.goal ? ` Objetivo do aluno: ${plan.goal}.` : ""}\n` +
    `Fase: "${phaseTitle}". Lição: "${lesson.title}" — objetivo: ${lesson.objective || lesson.title}\n` +
    `1. Escreva uma explicação didática da lição em português (4 a 7 frases curtas, com um exemplo).\n` +
    `2. Crie 6 exercícios sobre o conteúdo da explicação, misturando os tipos:\n` +
    `- "choice": pergunta com 4 alternativas; "answer" é o texto exato da alternativa correta.\n` +
    `- "truefalse": afirmação; "answer" é true ou false.\n` +
    `- "typed": pergunta de resposta curta (1 a 4 palavras); "answers" lista as respostas aceitas.\n` +
    `Formato: {"intro":"explicação","exercises":[{"type":"choice","q":"...","options":["a","b","c","d"],"answer":"b"},{"type":"truefalse","q":"...","answer":true},{"type":"typed","q":"...","answers":["..."]}]}`;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const d = await ask(PLAN_SYSTEM, user);
      const exercises = (Array.isArray(d.exercises) ? d.exercises : []).map(normalizeExercise).filter(Boolean).slice(0, 8);
      const intro = clean(d.intro, 2000);
      if (intro && exercises.length >= 4) return { intro, exercises };
    } catch (e) {
      console.warn("Lição inválida:", e);
    }
  }
  return null;
}

/** Corrige resposta curta de um tema (aceita sinônimos e variações). */
export async function checkTopicAnswer(topic, question, expected, given) {
  const user =
    `Tema: ${topic}.\nPergunta: "${question}".\nRespostas esperadas: ${expected.map((a) => `"${a}"`).join(", ")}.\n` +
    `Resposta do aluno: "${given}".\nA resposta do aluno está correta (mesmo sentido, sinônimo ou variação aceitável)? ` +
    `Escreva o feedback falando diretamente com o aluno ("você", "sua resposta"). ` +
    `Formato: {"correct":true ou false,"feedback":"explicação curta em português (1 frase)"}`;
  try {
    const d = await ask(PLAN_SYSTEM, user);
    if (typeof d.correct !== "boolean") return null;
    return { correct: d.correct, feedback: clean(d.feedback, 300) };
  } catch {
    return null;
  }
}

/** Tutor do tema: tira dúvidas, faz perguntas e avalia a resposta do aluno à última pergunta. */
export async function tutorTurn(topic, history, message) {
  const transcript = history.slice(-8).map((m) => `${m.role === "tutor" ? "Tutor" : "Aluno"}: ${m.text}`).join("\n");
  const system = `Você é um tutor paciente de "${topic}" num app de estudos. Fale em português do Brasil, de forma simples. Responda SOMENTE com JSON válido.`;
  const user =
    `Conversa até agora:\n${transcript || "(início)"}\n\nÚltima mensagem do aluno: "${message}"\n\n` +
    `1. Se a mensagem do aluno é uma resposta a uma pergunta que o tutor fez, avalie se está correta.\n` +
    `2. Responda: tire a dúvida ou comente a resposta (2 a 4 frases) e termine com UMA pergunta curta sobre o tema.\n` +
    `Formato: {"evaluated":true se avaliou uma resposta, senão false,"correct":true ou false,"feedback":"comentário curto sobre a resposta ou vazio","reply":"sua resposta"}`;
  try {
    const d = await ask(system, user);
    if (!str(d.reply)) return null;
    const evaluated = d.evaluated === true && typeof d.correct === "boolean";
    return { evaluated, correct: evaluated && d.correct, feedback: evaluated ? clean(d.feedback, 300) : "", reply: clean(d.reply, 1500) };
  } catch {
    return null;
  }
}
