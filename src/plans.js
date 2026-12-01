// Planos de estudo por tema, gerados pela IA.
// Ficam numa chave própria do localStorage ("plans"), separada do progresso: "Apagar progresso"
// não apaga conteúdo gerado. Fases e lições têm ids aleatórios (o progresso usa o id da lição,
// então apagar uma fase não bagunça as outras).
import * as ai from "./ai.js";

const KEY = "plans";
const rid = () => Math.random().toString(36).slice(2, 10);
let plans = load();

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}
export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(plans));
    window.dispatchEvent(new Event("plans-saved"));
  } catch (e) {
    console.warn("Não foi possível salvar os planos:", e);
  }
}
export const all = () => plans;
/** Troca todos os planos (usado pela sincronização). Não dispara "plans-saved". */
export function replaceAll(list) {
  plans = list;
  try { localStorage.setItem(KEY, JSON.stringify(plans)); } catch {}
}
export const get = (id) => plans.find((p) => p.id === id);
export const lessonsOf = (plan) => plan.units.flatMap((u) => u.lessons);
export function findLesson(plan, lessonId) {
  for (const u of plan.units) for (const l of u.lessons) if (l.id === lessonId) return { unit: u, lesson: l };
  return null;
}

/** Avisado quando algo muda (lição gerada, fila andou). */
export let onChange = () => {};
export const setOnChange = (fn) => (onChange = fn);

// ---------- Criação e edição ----------
/** Cria um plano. Lança erro com mensagem amigável se a IA falhar. */
export async function create({ topic, level, goal, phases, mode }) {
  const o = await ai.planOutline(topic, level, goal, phases);
  if (!o) throw new Error(`A IA não conseguiu montar o plano${ai.lastError ? ` (${ai.lastError})` : ""}. Tente de novo, use menos fases ou um modelo maior.`);
  // Agrupa por fase (nome consecutivo). Se a IA errar a contagem, divide em blocos de 3.
  let groups = [];
  for (const l of o.lessons) {
    const last = groups.at(-1);
    if (last && last.title === l.phase) last.lessons.push(l);
    else groups.push({ title: l.phase, lessons: [l] });
  }
  if (groups.length !== phases || groups.some((g) => g.lessons.length < 2)) {
    groups = [];
    for (let i = 0; i < o.lessons.length; i += 3) groups.push({ title: o.lessons[i].phase || `Fase ${groups.length + 1}`, lessons: o.lessons.slice(i, i + 3) });
  }
  const plan = {
    id: "p" + rid(),
    title: topic.charAt(0).toUpperCase() + topic.slice(1),
    topic,
    level,
    goal,
    mode,
    created: Date.now(),
    units: groups.map((g, i) => ({
      id: "u" + rid(),
      title: g.title || `Fase ${i + 1}`,
      lessons: g.lessons.map((l) => ({ id: "l" + rid(), title: l.title, objective: l.objective })),
    })),
  };
  plans.push(plan);
  save();
  if (mode === "full") enqueue(plan);
  return plan;
}

export function rename(plan, title) {
  plan.title = title.trim().slice(0, 60) || plan.title;
  save();
}
export function remove(planId) {
  plans = plans.filter((p) => p.id !== planId);
  queue = queue.filter((q) => q.planId !== planId);
  save();
}
export function removePhase(plan, unitId) {
  plan.units = plan.units.filter((u) => u.id !== unitId);
  save();
}
export async function addPhase(plan) {
  const r = await ai.planPhase(plan.topic, plan.level, plan.goal, plan.units.map((u) => u.title));
  if (!r) throw new Error("A IA não conseguiu criar a nova fase. Tente de novo.");
  const unit = { id: "u" + rid(), title: r.phase, lessons: r.lessons.map((l) => ({ id: "l" + rid(), title: l.title, objective: l.objective })) };
  plan.units.push(unit);
  save();
  if (plan.mode === "full") enqueue(plan);
  return unit;
}

// ---------- Fila de geração de conteúdo ----------
// Uma fila só (um pedido por vez: respeita limites por minuto dos planos grátis). Abrir uma lição sem conteúdo a coloca na
// frente. Salva a cada lição; ao reabrir o app, retoma o que faltou.
let queue = []; // [{planId, lessonId}]
let running = false;
let paused = false;
const waiters = new Map(); // lessonId -> [resolve]

/**
 * Pausa a geração em segundo plano (durante exercícios e conversa), para a IA responder logo
 * às correções. Lições que alguém está esperando (ensureContent) continuam passando.
 */
export function setPaused(v) {
  const was = paused;
  paused = v;
  if (was && !v) run();
}

// Falhas por lição nesta sessão: depois de 2, a lição sai da geração em segundo plano
// (continua "gera ao abrir"). Evita que uma lição problemática trave o plano inteiro.
const failed = new Map();

export function enqueue(plan) {
  for (const l of lessonsOf(plan))
    if (!l.content && (failed.get(l.id) || 0) < 2 && !queue.some((q) => q.lessonId === l.id)) queue.push({ planId: plan.id, lessonId: l.id });
  run();
}
/** Status de geração de um plano: quantas lições já têm conteúdo. */
export function progressOf(plan) {
  const ls = lessonsOf(plan);
  return { ready: ls.filter((l) => l.content).length, total: ls.length, queued: queue.filter((q) => q.planId === plan.id).length, running };
}
export const isQueued = (lessonId) => queue.some((q) => q.lessonId === lessonId);

/** Retoma a geração dos planos em modo "tudo de uma vez" (chamar quando a IA estiver disponível). */
export function resume() {
  for (const p of plans) if (p.mode === "full") enqueue(p);
}

function settle(lessonId, ok) {
  for (const r of waiters.get(lessonId) || []) r(ok);
  waiters.delete(lessonId);
}

async function run() {
  if (running) return;
  running = true;
  let streak = 0; // falhas seguidas (em lições diferentes) = IA fora do ar
  while (queue.length) {
    if (paused) {
      const i = queue.findIndex((q) => waiters.has(q.lessonId));
      if (i < 0) break;
      queue.unshift(...queue.splice(i, 1));
    }
    const { planId, lessonId } = queue[0];
    const plan = get(planId);
    const found = plan && findLesson(plan, lessonId);
    if (!found || found.lesson.content) {
      queue.shift();
      settle(lessonId, !!found?.lesson.content);
      continue;
    }
    onChange();
    const content = await ai.lessonContent(plan, found.unit.title, found.lesson);
    queue = queue.filter((q) => q.lessonId !== lessonId);
    if (content) {
      found.lesson.content = content;
      save();
      streak = 0;
      failed.delete(lessonId);
      settle(lessonId, true);
    } else {
      const n = (failed.get(lessonId) || 0) + 1;
      failed.set(lessonId, n);
      // Quem estava esperando esta lição recebe "falhou"; ela volta para o fim da fila (até 2 vezes).
      settle(lessonId, false);
      if (n < 2) queue.push({ planId, lessonId });
      if (++streak >= 3) {
        for (const q of queue) settle(q.lessonId, false);
        queue = [];
      }
    }
    onChange();
  }
  running = false;
  onChange();
}

/** Garante o conteúdo de uma lição (gera agora, com prioridade). Retorna true se ficou pronto. */
export function ensureContent(plan, lessonId) {
  const found = findLesson(plan, lessonId);
  if (!found) return Promise.resolve(false);
  if (found.lesson.content) return Promise.resolve(true);
  failed.delete(lessonId); // pedido explícito: tenta de novo mesmo se falhou antes
  const p = new Promise((resolve) => waiters.set(lessonId, [...(waiters.get(lessonId) || []), resolve]));
  // Coloca na frente (sem interromper a lição que já está sendo gerada).
  queue = queue.filter((q) => q.lessonId !== lessonId);
  queue.splice(running ? 1 : 0, 0, { planId: plan.id, lessonId });
  run();
  return p;
}
