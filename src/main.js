import "@fontsource/nunito-sans/400.css";
import "@fontsource/nunito-sans/700.css";
import "@fontsource/nunito-sans/800.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/silkscreen/400.css";
import { invoke } from "@tauri-apps/api/core";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { COURSES } from "./lessons.js";
import * as ai from "./ai.js";
import * as city from "./city.js";
import * as plans from "./plans.js";
import * as sync from "./sync.js";
import { alertBox, confirmBox, promptBox } from "./dialog.js";
import { LEVELS, levelIndex } from "./levels-util.js";
import { PLACEMENT, PASS } from "./placement.js";
import { norm, ruTranslitMatch } from "./text.js";

const app = document.getElementById("app");
const ICON_COIN = `<svg class="coin" width="14" height="14" viewBox="0 0 7 7" shape-rendering="crispEdges"><path fill="#ffcd75" d="M2 0h3v1h1v1h1v3h-1v1h-1v1h-3v-1h-1v-1h-1v-3h1v-1h1z"/><path fill="#ef7d57" d="M3 2h1v3h-1z"/></svg>`;
const ICON_GEAR = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h0a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;
const XP_PER_LESSON = 10;

// ---------- Progresso (localStorage) ----------
const store = {
  get() {
    try {
      return JSON.parse(localStorage.getItem("progress")) || {};
    } catch {
      return {};
    }
  },
  save(p, { quiet = false } = {}) {
    if (!quiet) p.savedAt = Date.now();
    try {
      localStorage.setItem("progress", JSON.stringify(p));
    } catch {}
    if (!quiet) sync.soon();
  },
};
let progress = Object.assign({ course: "en", xp: 0, streak: 0, lastDay: null, done: {}, planMode: "full" }, store.get());
// Antes só existiam idiomas ("lang"); agora o curso pode ser um idioma ou um plano de estudos.
if (progress.lang) { progress.course = progress.lang; delete progress.lang; }

/** Curso atual: idioma pronto (en/de) ou plano gerado. */
function currentCourse() {
  const id = progress.course;
  if (COURSES[id]) return { id, kind: "language", name: COURSES[id].name, units: COURSES[id].units };
  const p = plans.get(id);
  if (p) return { id, kind: "topic", name: p.title, units: p.units, plan: p };
  progress.course = "en";
  return currentCourse();
}
let aiInfo = { mode: "offline", label: "Verificando IA…" };

const today = () => new Date().toISOString().slice(0, 10);
function bumpStreak() {
  const t = today();
  if (progress.lastDay === t) return;
  const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  progress.streak = progress.lastDay === y ? progress.streak + 1 : 1;
  progress.lastDay = t;
}

// ---------- Tema (Sistema / Claro / Escuro) ----------
/** Aplica o tema escolhido na página e na barra de título da janela. "system" segue o Windows. */
function applyTheme() {
  const t = progress.theme === "light" || progress.theme === "dark" ? progress.theme : null;
  if (t) document.documentElement.dataset.theme = t;
  else delete document.documentElement.dataset.theme;
  try {
    getCurrentWindow().setTheme(t).catch(() => {});
  } catch {}
}
applyTheme();

// ---------- Utilidades ----------
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const shuffle = (a) => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const pick = (a, n) => shuffle(a).slice(0, n);
/** Normaliza para comparar respostas: minúsculas, sem pontuação, ß = ss. */
const tokens = (s) => s.replace(/[.,!?¿¡;:"]/g, "").split(/\s+/).filter(Boolean);

// ---------- Montagem dos exercícios ----------
function choiceEx(lesson, [pt, answer]) {
  const others = pick(lesson.vocab.filter((v) => v[1] !== answer), 3).map((v) => v[1]);
  return { type: "choice", prompt: `Como se diz “${pt}”?`, options: shuffle([answer, ...others]), answers: [answer] };
}
function orderEx(lesson, [pt, ...answers]) {
  const words = tokens(answers[0]);
  const lower = new Set(words.map((w) => w.toLowerCase()));
  const distract = pick(lesson.vocab.map((v) => v[1]).filter((w) => !lower.has(w.toLowerCase()) && !w.includes(" ")), 2);
  return { type: "order", prompt: pt, bank: shuffle([...words, ...distract]), answers };
}
const translateEx = ([pt, ...answers]) => ({ type: "translate", prompt: pt, answers });

function buildExercises(lesson, extra) {
  const seed = shuffle(lesson.sentences);
  const list = pick(lesson.vocab, 2).map((v) => choiceEx(lesson, v));
  seed.forEach((s, i) => list.push(i % 2 ? translateEx(s) : orderEx(lesson, s)));
  extra.forEach((s, i) => list.push(i === 0 ? orderEx(lesson, s) : { ...translateEx(s), ai: true }));
  return list;
}

// ---------- Tela inicial ----------
let tab = "city"; // "city" | "lessons"
let tool = null; // construção escolhida no menu
let cityMsg = "";
const ZOOMS = [0, 1, 2, 3]; // 0 = caber na largura; demais = escala em pixels
let zoom = 0;
let mapScroll = { l: 0, t: 0 };

function cityOf() {
  if (!progress.city) {
    const old = Object.values(progress.cities || {});
    old.sort((a, b) => b.era - a.era || city.population(b) - city.population(a));
    progress.city = old[0] || city.newCity();
    for (const o of old.slice(1)) progress.city.coins += o.coins;
    delete progress.cities;
  }
  return city.migrate(progress.city);
}

function renderHome() {
  // Na conversa, a IA fica livre para responder; nas outras abas a geração segue.
  plans.setPaused(tab === "chat");
  const course = currentCourse();
  const c = cityOf();
  app.innerHTML = `
    <header class="top">
      <div class="brand">Saberópolis</div>
      <div class="top-right">
        <span class="coins" title="Moedas">${ICON_COIN}<b>${c.coins}</b></span>
        <button class="icon" id="open-settings" title="Configurações">${ICON_GEAR}</button>
      </div>
    </header>
    <div class="courses">
      <label class="course-pick ${plans.get(course.id) && plans.progressOf(plans.get(course.id)).queued ? "gen" : ""}">
        <span class="sr">Curso</span>
        <select id="course-pick">
          <optgroup label="Idiomas">
            ${Object.entries(COURSES).map(([k, cc]) => `<option value="${k}" ${k === course.id ? "selected" : ""}>${esc(cc.name)}</option>`).join("")}
          </optgroup>
          ${plans.all().length
            ? `<optgroup label="Planos de estudo">${plans.all().map((p) => `<option value="${p.id}" ${p.id === course.id ? "selected" : ""}>${esc(p.title)}${plans.progressOf(p).queued ? " · gerando…" : ""}</option>`).join("")}</optgroup>`
            : ""}
        </select>
      </label>
      <button class="course new" id="new-plan">+ Novo plano</button>
    </div>
    <main class="tab-body" id="tab-body"></main>
    <nav class="tabs">
      <button class="${tab === "city" ? "on" : ""}" data-tab="city">Cidade</button>
      <button class="${tab === "lessons" ? "on" : ""}" data-tab="lessons">Lições</button>
      <button class="${tab === "chat" ? "on" : ""}" data-tab="chat">Conversa</button>
    </nav>`;

  app.querySelector("#course-pick").addEventListener("change", (e) => {
    progress.course = e.target.value;
    scrolledTo = null;
    store.save(progress);
    renderHome();
  });
  app.querySelector("#new-plan").addEventListener("click", renderNewPlan);
  app.querySelectorAll(".tabs button").forEach((b) =>
    b.addEventListener("click", () => {
      tab = b.dataset.tab;
      scrolledTo = null;
      renderHome();
    })
  );
  app.querySelector("#open-settings").addEventListener("click", renderSettings);
  const body = app.querySelector("#tab-body");
  if (tab === "city") renderCity(body, c, course);
  else if (tab === "chat") renderChat(body, course);
  else renderLessons(body, course);
}

const phaseBusy = new Set();
let scrolledTo = null; // curso cuja trilha já foi rolada até a lição atual nesta visita à aba

/** Cabeçalho de nível (A1…B2) com o progresso dentro dele. */
function levelHead(id, course) {
  const ls = course.units.filter((u) => u.level === id).flatMap((u) => u.lessons);
  const done = ls.filter((l) => progress.done[l.id]).length;
  // "pre" = unidade de preparação antes do A1 (ex.: alfabeto cirílico).
  const [badge, name] = id === "pre" ? ["АБВ", "Alfabeto"] : [id, LEVELS[levelIndex(id)].name];
  return `<div class="level-head"><span class="lv">${badge}</span><span class="lv-name">${esc(name)}</span><span class="lv-count">${done}/${ls.length}</span></div>`;
}

// ---------- Teste de nível ----------
function startPlacement(lang) {
  renderPlacement({ lang, li: 0, qi: 0, score: 0, scores: [], qs: null });
}

function renderPlacement(t) {
  plans.setPaused(true);
  t.qs ??= shuffle([...PLACEMENT[t.lang][LEVELS[t.li].id]]).map((q) => ({ q: q.q, right: q.o[0], opts: shuffle([...q.o]) }));
  const n = t.qs.length;
  const q = t.qs[t.qi];
  const pct = Math.round(((t.li * n + t.qi) / (LEVELS.length * n)) * 100);
  app.innerHTML = `
    <header class="lesson-top">
      <button class="icon" id="quit" title="Sair">✕</button>
      <div class="bar"><div style="width:${pct}%"></div></div>
      <span class="lv-pill">${LEVELS[t.li].id}</span>
    </header>
    <section class="exercise">
      <h2>Teste de nível · ${esc(COURSES[t.lang].name)} <span class="tag">${t.qi + 1}/${n}</span></h2>
      <p class="prompt">${esc(q.q)}</p>
      <div class="options">${q.opts.map((o) => `<button class="opt">${esc(o)}</button>`).join("")}</div>
      <p class="hint">Não sabe? Use "Não sei": chutar distorce o resultado.</p>
      ${t.li === 0 && t.qi === 0 ? '<p class="ai-notice" role="note"><b>Conteúdo gerado com IA</b> e não revisado por especialistas: o resultado é uma estimativa, não um certificado de nível.</p>' : ""}
    </section>
    <footer class="check">
      <button id="skip">Não sei</button>
      <button class="primary" id="next" disabled>Próxima</button>
    </footer>`;
  let chosen = null;
  app.querySelectorAll(".opt").forEach((b) =>
    b.addEventListener("click", () => {
      app.querySelectorAll(".opt").forEach((x) => x.classList.remove("sel"));
      b.classList.add("sel");
      chosen = b.textContent;
      app.querySelector("#next").disabled = false;
    })
  );
  const advance = (ok) => {
    if (ok) t.score++;
    t.qi++;
    if (t.qi < n) return renderPlacement(t);
    t.scores.push(t.score);
    const passed = t.score >= PASS;
    if (passed && t.li < LEVELS.length - 1) {
      Object.assign(t, { li: t.li + 1, qi: 0, score: 0, qs: null });
      return renderPlacement(t);
    }
    renderPlacementResult(t, passed);
  };
  app.querySelector("#next").addEventListener("click", () => advance(chosen === q.right));
  app.querySelector("#skip").addEventListener("click", () => advance(false));
  app.querySelector("#quit").addEventListener("click", async () => (await confirmBox("O teste será descartado.", { title: "Sair do teste?", ok: "Sair", cancel: "Continuar" })) && renderHome());
}

/** Parou no nível em que errou demais: é ali que a pessoa começa. Passou em tudo: B2. */
function renderPlacementResult(t, passedAll) {
  const li = t.li;
  const lv = LEVELS[li];
  app.innerHTML = `
    <header class="lesson-top"><button class="icon" id="back">←</button><h2>Resultado</h2><span></span></header>
    <section class="exercise placement-result">
      <span class="eyebrow">Teste de nível · ${esc(COURSES[t.lang].name)}</span>
      <div class="lv-big">${lv.id}</div>
      <h2>${esc(lv.name)}</h2>
      <p class="hint">${
        passedAll
          ? "Você foi bem até o B2, o nível mais alto do curso. Tudo fica liberado e a trilha começa no B2, com as frases mais completas."
          : li === 0
            ? "Melhor começar do início: a trilha parte do A1."
            : `Você passou até o ${LEVELS[li - 1].id}. As lições anteriores ficam liberadas (dá para fazer quando quiser) e a trilha começa no ${lv.id}.`
      }</p>
      <ul class="lv-scores">${t.scores.map((s, i) => `<li class="${s >= PASS ? "ok" : "bad"}"><b>${LEVELS[i].id}</b><span>${s}/${PLACEMENT[t.lang][LEVELS[i].id].length} acertos</span><i>${s >= PASS ? "✓" : "✕"}</i></li>`).join("")}</ul>
    </section>
    <footer class="check">
      <button id="again">Refazer</button>
      <button class="primary" id="apply">Começar no ${lv.id}</button>
    </footer>`;
  app.querySelector("#back").addEventListener("click", renderHome);
  app.querySelector("#again").addEventListener("click", () => startPlacement(t.lang));
  app.querySelector("#apply").addEventListener("click", () => {
    progress.level = { ...(progress.level || {}), [t.lang]: lv.id };
    progress.course = t.lang;
    store.save(progress);
    tab = "lessons";
    renderHome();
  });
} // planos com fase nova sendo gerada

function renderLessons(body, course) {
  const lessons = course.units.flatMap((u) => u.lessons);
  const lang = course.kind === "language";
  // Nível vindo do teste: lições abaixo dele ficam liberadas; a trilha começa no nível indicado.
  const placedId = lang ? progress.level?.[course.id] : null;
  const placed = placedId ? levelIndex(placedId) : 0;
  const lvOf = new Map(course.units.flatMap((u) => u.lessons.map((l) => [l.id, levelIndex(u.level)])));
  let firstOpen = lessons.findIndex((l) => !progress.done[l.id] && (lvOf.get(l.id) ?? 0) >= placed);
  if (firstOpen < 0) firstOpen = lessons.findIndex((l) => !progress.done[l.id]);
  const doneCount = lessons.filter((l) => progress.done[l.id]).length;
  const plan = course.plan;
  const gp = plan && plans.progressOf(plan);
  let idx = 0;
  body.innerHTML = `
    ${
      plan
        ? `<section class="plan-head">
            <div class="plan-title">
              <span class="eyebrow">Plano de estudos · ${esc(plan.level)}</span>
              <h2 class="placa"><span>${esc(plan.title)}</span></h2>
              ${plan.goal ? `<p class="hint">Objetivo: ${esc(plan.goal)}</p>` : ""}
            </div>
            <div class="plan-actions">
              <button id="plan-rename">Renomear</button>
              <button id="plan-phase" ${phaseBusy.has(plan.id) ? "disabled" : ""}>${phaseBusy.has(plan.id) ? "Gerando fase…" : "+ Fase"}</button>
              <button id="plan-delete" class="danger">Apagar</button>
            </div>
            ${
              gp.ready < gp.total
                ? `<p class="gen-note">${
                    gp.queued
                      ? `Gerando conteúdo: ${gp.ready}/${gp.total} lições prontas (alguns segundos por lição). Pode continuar usando o app.`
                      : `${gp.total - gp.ready} lição(ões) ainda sem conteúdo — são geradas quando você abrir.`
                  }</p>`
                : ""
            }
          </section>`
        : `<div class="course-head"><span class="placa"><span>${esc(course.name)}</span></span>
            <span class="level-now">${placedId ? `Nível <b>${placedId}</b> · ${esc(LEVELS[placed].name)}` : "Nível ainda não avaliado"}</span>
            <button id="placement">${placedId ? "Refazer teste de nível" : "Teste de nível"}</button></div>
          ${!placedId && !lessons.some((l) => progress.done[l.id])
            ? `<section class="placement-card"><div><strong>Já sabe um pouco de ${esc(course.name.toLowerCase())}?</strong>
                <p class="hint">Faça o teste de nível (até 24 questões, ~5 min) e comece do ponto certo, do A1 ao B2.</p></div>
                <button class="primary" id="placement-go">Fazer o teste</button></section>`
            : ""}`
    }
    <section class="hero">
      <div class="summary">
        <div><strong>${progress.xp}</strong><span>XP</span></div>
        <div><strong>${progress.streak}</strong><span>dias seguidos</span></div>
        <div><strong>${doneCount}/${lessons.length}</strong><span>lições</span></div>
      </div>
      <div class="ai-badge ${aiInfo.mode}"><i></i>${esc(aiInfo.label)}</div>
    </section>
    <p class="ai-notice" role="note"><b>Conteúdo gerado com IA.</b> ${lang ? "As lições e o teste de nível não foram revisados por professores ou falantes nativos" : "Este plano não foi revisado por nenhum especialista"} e podem conter erros. Na dúvida, confira em outra fonte.</p>
    <section class="path">
      ${course.units
        .map(
          (u, ui) => `
        ${lang && (ui === 0 || course.units[ui - 1].level !== u.level) ? levelHead(u.level, course) : ""}
        <div class="unit"><h2><span class="placa p"><span>${esc(u.title)}</span></span>${plan && course.units.length > 1 ? `<button class="unit-del" data-unit="${u.id}" title="Apagar fase">✕</button>` : ""}</h2>
          ${u.lessons
            .map((l) => {
              const i = idx++;
              const state = progress.done[l.id] ? "done" : i === firstOpen ? "open" : (lvOf.get(l.id) ?? 0) < placed ? "free" : "locked";
              let status = { done: "Concluída · refazer", open: "Próxima da trilha · começar", free: "Liberada · ainda não feita", locked: "Bloqueada" }[state];
              if (plan && !l.content) status += plans.isQueued(l.id) ? " · gerando…" : " · gera ao abrir";
              return `<button class="node ${state}" data-id="${l.id}" ${state === "locked" ? "disabled" : ""}>
                <span class="num">${state === "done" ? "✓" : i + 1}</span>${state === "open" ? '<span class="here">Você está aqui</span>' : ""}
                <span class="info"><span class="label">${esc(l.title)}</span><span class="status">${status}</span></span>
                <span class="arrow">›</span></button>`;
            })
            .join("")}
        </div>`
        )
        .join("")}
    </section>`;
  // Ao entrar na aba (ou trocar de curso), rola até a lição atual.
  if (scrolledTo !== course.id) {
    scrolledTo = course.id;
    requestAnimationFrame(() => body.querySelector(".node.open")?.scrollIntoView({ block: "center" }));
  }
  body.querySelectorAll(".node:not([disabled])").forEach((b) =>
    b.addEventListener("click", () => startLesson(lessons.find((l) => l.id === b.dataset.id)))
  );
  body.querySelector("#placement")?.addEventListener("click", () => startPlacement(course.id));
  body.querySelector("#placement-go")?.addEventListener("click", () => startPlacement(course.id));
  if (!plan) return;
  body.querySelector("#plan-rename").addEventListener("click", async () => {
    const t = await promptBox("Novo nome do plano:", plan.title, { title: "Renomear plano" });
    if (t && t.trim()) { plans.rename(plan, t); renderHome(); }
  });
  body.querySelector("#plan-phase").addEventListener("click", async (e) => {
    if (aiInfo.mode === "offline") return alertBox("Criar uma fase precisa de IA: adicione uma chave de API nas configurações.", "Sem IA");
    phaseBusy.add(plan.id);
    renderHome();
    try { await plans.addPhase(plan); } catch (err) { await alertBox(err.message, "Não deu certo"); }
    phaseBusy.delete(plan.id);
    if (tab === "lessons") renderHome();
  });
  body.querySelector("#plan-delete").addEventListener("click", async () => {
    if (!(await confirmBox(`O conteúdo gerado de "${plan.title}" será perdido.`, { title: "Apagar plano?", ok: "Apagar", danger: true }))) return;
    plans.remove(plan.id);
    delete chats[plan.id];
    progress.course = "en";
    store.save(progress);
    renderHome();
  });
  body.querySelectorAll(".unit-del").forEach((b) =>
    b.addEventListener("click", async () => {
      const u = plan.units.find((x) => x.id === b.dataset.unit);
      if (u && (await confirmBox(`A fase "${u.title}" e suas lições serão apagadas.`, { title: "Apagar fase?", ok: "Apagar", danger: true }))) { plans.removePhase(plan, u.id); renderHome(); }
    })
  );
}

// ---------- Criar plano de estudos ----------
function renderNewPlan(prev = {}) {
  const offline = aiInfo.mode === "offline";
  const full = progress.planMode !== "lazy";
  app.innerHTML = `
    <header class="lesson-top"><button class="icon" id="back">←</button><h2>Novo plano de estudos</h2><span></span></header>
    <section class="settings new-plan">
      <label>Tema
        <input id="np-topic" maxlength="80" placeholder="Ex.: Fotossíntese, Python básico, História do Brasil" value="${esc(prev.topic || "")}" />
      </label>
      <label>Nível
        <select id="np-level">${["iniciante", "intermediário", "avançado"].map((l) => `<option ${prev.level === l ? "selected" : ""}>${l}</option>`).join("")}</select>
      </label>
      <label>Objetivo (opcional)
        <input id="np-goal" maxlength="120" placeholder="Ex.: passar no ENEM, entrevista de emprego, só o básico" value="${esc(prev.goal || "")}" />
      </label>
      <label>Tamanho
        <select id="np-phases">${[[3, "3 fases (9 lições)"], [5, "5 fases (15 lições)"], [8, "8 fases (24 lições)"]].map(([v, t]) => `<option value="${v}" ${(prev.phases || 3) == v ? "selected" : ""}>${t}</option>`).join("")}</select>
      </label>
      <p class="hint">${
        full
          ? "Geração: <b>tudo de uma vez</b>. O plano aparece em segundos e as lições são geradas em segundo plano. Depois funciona sem IA. (Em planos grátis, planos grandes podem bater no limite por minuto; o que faltar é gerado ao abrir.)"
          : "Geração: <b>cada lição ao abrir</b>. O plano aparece em segundos; cada lição é gerada quando você a abrir (precisa de IA nessa hora)."
      } Dá para mudar em Configurações.</p>
      ${offline ? `<p class="hint warn">Criar planos precisa de IA. Adicione uma chave de API nas configurações (Gemini, Groq e OpenRouter têm plano grátis).</p>` : ""}
      <button class="primary" id="np-go" ${offline ? "disabled" : ""}>Gerar plano</button>
    </section>`;
  app.querySelector("#back").addEventListener("click", renderHome);
  const topicEl = app.querySelector("#np-topic");
  topicEl.focus();
  app.querySelector("#np-go").addEventListener("click", async () => {
    const opts = {
      topic: topicEl.value.trim(),
      level: app.querySelector("#np-level").value,
      goal: app.querySelector("#np-goal").value.trim(),
      phases: Number(app.querySelector("#np-phases").value),
      mode: full ? "full" : "lazy",
    };
    if (opts.topic.length < 2) return topicEl.focus();
    app.innerHTML = `<div class="loading"><div class="spinner"></div><p>Montando o plano de estudos sobre <b>${esc(opts.topic)}</b>…</p><p class="hint">Costuma levar alguns segundos${opts.phases > 3 ? " (planos grandes são montados em etapas)" : ""}.</p></div>`;
    try {
      const plan = await plans.create(opts);
      progress.course = plan.id;
      store.save(progress);
      tab = "lessons";
      renderHome();
    } catch (err) {
      await alertBox(err.message, "Não deu certo");
      renderNewPlan(opts);
    }
  });
}

function renderCity(body, c, course) {
  const era = city.ERAS[c.era];
  const next = era.next;
  const pop = city.population(c);
  const adv = city.canAdvance(c);
  const pct = next ? Math.min(100, Math.round((pop / next.pop) * 100)) : 100;

  body.innerHTML = `
    <section class="era">
      <div class="era-head">
        <div class="era-id"><span class="eyebrow">Era ${c.era + 1} de ${city.ERAS.length}</span><span class="placa"><span>${esc(era.name)}</span></span></div>
        <div class="pop"><b>${pop}</b><span>habitantes</span></div>
      </div>
      ${(() => {
        const em = city.renovating(c), falta = city.outdated(c) - em;
        return em || falta > 0 ? `<p class="reno-note">Obras: ${em ? `${em} em reforma` : ""}${em && falta > 0 ? " · " : ""}${falta > 0 ? `${falta} aguardando reforma` : ""} — avança a cada lição ou conversa.</p>` : "";
      })()}
      ${
        next
          ? `<div class="era-next">
              <div class="bar"><div style="width:${pct}%"></div></div>
              <span>Próxima: ${esc(city.ERAS[c.era + 1].name)} · ${next.pop} hab. · ${next.cost} moedas</span>
              <button class="primary small" id="advance" ${adv.ok ? "" : "disabled"} title="${esc(adv.reason || "")}">Avançar era</button>
            </div>`
          : `<p class="hint">Você chegou à era final. Continue expandindo!</p>`
      }
      ${
        progress.debug
          ? `<div class="debug">
              <span>Depuração</span>
              <button id="dbg-down" ${c.era === 0 ? "disabled" : ""}>◀ Era</button>
              <button id="dbg-up" ${c.era === city.ERAS.length - 1 ? "disabled" : ""}>Era ▶</button>
              <button id="dbg-coins">+500</button>
              <button id="dbg-reno">Obras ▶</button>
              <button id="dbg-auto">Encher</button>
              <button id="dbg-clear">Limpar</button>
            </div>`
          : ""
      }
    </section>
    <div class="map-wrap">
      <div class="map ${zoom ? "zoomed" : ""}" id="map-box"><canvas id="map"></canvas></div>
      <div class="zoom">
        <button id="zoom-out" title="Afastar" ${zoom === 0 ? "disabled" : ""}>−</button>
        <button id="zoom-in" title="Aproximar" ${zoom === ZOOMS.length - 1 ? "disabled" : ""}>+</button>
      </div>
    </div>
    <div class="city-bar">
      <p class="city-msg">${esc(cityMsg || (progress.autoBuild ? "A cidade se constrói sozinha com as moedas que você ganha." : "Escolha uma construção e toque num terreno vazio."))}</p>
      <label class="switch" title="Gasta as moedas automaticamente"><input type="checkbox" id="auto" ${progress.autoBuild ? "checked" : ""} /><i></i>Automático</label>
    </div>
    <section class="build">
      ${city
        .available(c)
        .map(
          ([k, b]) => `<button class="card ${tool === k ? "sel" : ""} ${c.coins < b.cost ? "poor" : ""}" data-k="${k}">
            <canvas data-icon="${k}"></canvas>
            <span class="name">${esc(b.name)}</span>
            <span class="meta">${ICON_COIN}${b.cost} · +${b.pop}</span>
          </button>`
        )
        .join("")}
      <button class="card demolish ${tool === city.DEMOLISH ? "sel" : ""}" data-k="${city.DEMOLISH}">
        <span class="x">✕</span><span class="name">Demolir</span><span class="meta">devolve 50%</span>
      </button>
    </section>
    <button class="primary study" id="study">Estudar ${esc(course.name.toLowerCase())} e ganhar moedas</button>`;

  body.querySelectorAll("canvas[data-icon]").forEach((cv) => city.drawIcon(cv, cv.dataset.icon));
  body.querySelector("#auto").addEventListener("change", (e) => {
    progress.autoBuild = e.target.checked;
    cityMsg = "";
    if (progress.autoBuild) {
      const log = city.autoBuild(c);
      cityMsg = log.length ? "Construído: " + city.summarize(log) + "." : "Sem moedas suficientes agora. Faça lições!";
    }
    store.save(progress);
    renderHome();
  });
  body.querySelectorAll(".card").forEach((b) =>
    b.addEventListener("click", () => {
      tool = tool === b.dataset.k ? null : b.dataset.k;
      cityMsg = "";
      renderHome();
    })
  );
  body.querySelector("#study").addEventListener("click", () => {
    tab = "lessons";
    renderHome();
  });
  // Depuração: muda de era sem custo, dá moedas, enche com o automático ou esvazia.
  const dbg = (fn) => () => { fn(); tool = null; store.save(progress); renderHome(); };
  body.querySelector("#dbg-up")?.addEventListener("click", dbg(() => { city.setEra(c, c.era + 1); cityMsg = `Depuração: era ${city.ERAS[c.era].name}.`; }));
  body.querySelector("#dbg-down")?.addEventListener("click", dbg(() => {
    const lost = city.setEra(c, c.era - 1);
    cityMsg = `Depuração: era ${city.ERAS[c.era].name}.${lost ? ` ${lost} construção(ões) removida(s) (não cabem ou são de eras posteriores).` : ""}`;
  }));
  body.querySelector("#dbg-reno")?.addEventListener("click", dbg(() => {
    const o = city.tick(c);
    cityMsg = `Depuração: ${o.done} reforma(s) concluída(s), ${o.started} iniciada(s).`;
  }));
  body.querySelector("#dbg-coins")?.addEventListener("click", dbg(() => { c.coins += 500; cityMsg = "Depuração: +500 moedas."; }));
  body.querySelector("#dbg-auto")?.addEventListener("click", dbg(() => {
    // Enche a era atual sem avançar: dá moedas e constrói até acabar o espaço.
    c.coins += 1e6;
    city.autoBuild(c, { fill: true });
    c.coins = 0;
    cityMsg = `Depuração: era ${city.ERAS[c.era].name} preenchida.`;
  }));
  body.querySelector("#dbg-clear")?.addEventListener("click", dbg(() => { c.items = []; cityMsg = "Depuração: cidade esvaziada."; }));
  body.querySelector("#advance")?.addEventListener("click", () => {
    if (city.advance(c)) {
      cityMsg = `Bem-vindo à era ${city.ERAS[c.era].name}! O terreno cresceu e há novas construções.`;
      tool = null;
      store.save(progress);
      renderHome();
    }
  });

  const cv = body.querySelector("#map");
  const boxEl = body.querySelector("#map-box");
  const { w, h } = city.canvasSize(c);
  cv.width = w;
  cv.height = h;
  // Zoom 0 = cidade inteira na largura; os outros = pixels inteiros, com arrastar para mover.
  if (zoom) cv.style.width = w * ZOOMS[zoom] + "px";
  else cv.style.setProperty("--ar", w / h); // limita a altura do mapa em telas grandes
  boxEl.scrollLeft = mapScroll.l;
  boxEl.scrollTop = mapScroll.t;
  const keepScroll = () => (mapScroll = { l: boxEl.scrollLeft, t: boxEl.scrollTop });
  const setZoom = (z, anchor) => {
    const a = anchor || {
      fx: (boxEl.scrollLeft + boxEl.clientWidth / 2) / boxEl.scrollWidth,
      fy: (boxEl.scrollTop + boxEl.clientHeight / 2) / boxEl.scrollHeight,
      ox: boxEl.clientWidth / 2,
      oy: boxEl.clientHeight / 2,
    };
    zoom = z;
    renderHome();
    const nb = app.querySelector("#map-box");
    if (nb) {
      nb.scrollLeft = a.fx * nb.scrollWidth - a.ox;
      nb.scrollTop = a.fy * nb.scrollHeight - a.oy;
      mapScroll = { l: nb.scrollLeft, t: nb.scrollTop };
    }
  };
  // Nível que de fato aproxima (os primeiros quase não mudam em terrenos pequenos).
  const useful = (z) => z === 0 || w * ZOOMS[z] >= boxEl.clientWidth * 1.3;
  // Pula níveis que quase não aproximam (terreno pequeno nas primeiras eras).
  body.querySelector("#zoom-in").addEventListener("click", () => {
    let z = zoom + 1;
    while (z < ZOOMS.length - 1 && !useful(z)) z++;
    setZoom(z);
  });
  body.querySelector("#zoom-out").addEventListener("click", () => {
    let z = zoom - 1;
    while (z > 0 && !useful(z)) z--;
    setZoom(Math.max(0, z));
  });

  const ctx = cv.getContext("2d");
  let hover = null;
  let frame = 0;
  const paint = () => city.draw(ctx, c, hover, tool, frame);
  paint();
  // Animação (fumaça, moinhos, pessoas). Para sozinha quando o canvas sai da tela.
  const timer = setInterval(() => {
    if (!cv.isConnected) return clearInterval(timer);
    frame++;
    paint();
  }, 110);

  // Mouse e toque: um dedo arrasta (com zoom), dois dedos fazem pinça; toque sem mover = construir.
  const pts = new Map();
  let drag = null;
  let pinch = null;
  let noClick = false; // o gesto anterior foi arrasto/pinça: ignora o clique que o navegador dispara depois
  const startPinch = () => {
    const [a, b] = [...pts.values()];
    const cr = cv.getBoundingClientRect();
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, w0: cr.width, fx: (mx - cr.left) / cr.width, fy: (my - cr.top) / cr.height, scale: 1 };
    drag = null;
    noClick = true;
    // Enquanto os dedos se movem, o canvas cresce livremente; ao soltar, encaixa no nível de zoom mais próximo.
    boxEl.classList.add("zoomed", "pinching");
    cv.style.width = pinch.w0 + "px";
  };
  const movePinch = () => {
    const [a, b] = [...pts.values()];
    const br = boxEl.getBoundingClientRect();
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    const nw = Math.min(Math.max(pinch.w0 * (Math.hypot(a.x - b.x, a.y - b.y) / pinch.d), boxEl.clientWidth * 0.6), w * ZOOMS[ZOOMS.length - 1]);
    pinch.scale = nw / pinch.w0;
    pinch.ox = mx - br.left;
    pinch.oy = my - br.top;
    cv.style.width = nw + "px";
    boxEl.scrollLeft = pinch.fx * nw - pinch.ox;
    boxEl.scrollTop = pinch.fy * (nw * h / w) - pinch.oy;
  };
  const endPinch = () => {
    const target = cv.getBoundingClientRect().width;
    const fit = boxEl.clientWidth;
    const scaleOf = (z) => (z === 0 ? fit : w * ZOOMS[z]);
    let best = 0;
    for (let z = 0; z < ZOOMS.length; z++)
      if (useful(z) && Math.abs(Math.log(scaleOf(z) / target)) < Math.abs(Math.log(scaleOf(best) / target))) best = z;
    const p = pinch;
    pinch = null;
    setZoom(best, { fx: p.fx, fy: p.fy, ox: p.ox ?? boxEl.clientWidth / 2, oy: p.oy ?? boxEl.clientHeight / 2 });
  };
  boxEl.addEventListener("pointerdown", (e) => {
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 1) noClick = false;
    if (pts.size === 2) return startPinch();
    if (pts.size === 1) drag = { x: e.clientX, y: e.clientY, l: boxEl.scrollLeft, t: boxEl.scrollTop, moved: false };
  });
  const lift = (e) => {
    if (!pts.delete(e.pointerId)) return;
    if (pinch && pts.size < 2) endPinch();
    if (pts.size === 0) {
      if (drag?.moved) noClick = true;
      drag = null;
    }
  };
  window.addEventListener("pointerup", lift);
  window.addEventListener("pointercancel", lift);
  // Remove os ouvintes globais quando o mapa sai da tela (re-render).
  const offWin = setInterval(() => {
    if (cv.isConnected) return;
    clearInterval(offWin);
    window.removeEventListener("pointerup", lift);
    window.removeEventListener("pointercancel", lift);
  }, 1000);
  boxEl.addEventListener("pointermove", (e) => {
    if (pts.has(e.pointerId)) pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && pts.size >= 2) return movePinch();
    if (drag && e.buttons) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > (e.pointerType === "touch" ? 10 : 4)) drag.moved = true;
      if (drag.moved && zoom) {
        boxEl.scrollLeft = drag.l - dx;
        boxEl.scrollTop = drag.t - dy;
        keepScroll();
        return;
      }
      if (drag.moved) return;
    }
    if (e.pointerType === "touch") return; // sem "hover" no toque: o destaque aparece ao tocar
    const t = city.tileAt(cv, c, e.clientX, e.clientY);
    if (t?.x !== hover?.x || t?.y !== hover?.y) {
      hover = t;
      paint();
    }
  });
  boxEl.addEventListener("scroll", keepScroll);
  cv.addEventListener("mouseleave", () => ((hover = null), paint()));
  cv.addEventListener("click", (e) => {
    if (noClick || pinch) return;
    const t = city.tileAt(cv, c, e.clientX, e.clientY);
    if (!t) return;
    cityMsg = city.act(c, tool, t.x, t.y);
    keepScroll();
    store.save(progress);
    renderHome();
  });
}

// ---------- Conversa com a IA ----------
const GREETING = {
  en: { text: "Hi! How are you today?", pt: "Oi! Como você está hoje?" },
  de: { text: "Hallo! Wie geht es dir heute?", pt: "Olá! Como você está hoje?" },
  es: { text: "¡Hola! ¿Cómo estás hoy?", pt: "Olá! Como você está hoje?" },
  ru: { text: "Привет! Как у тебя дела сегодня?", pt: "Oi! Como você está hoje?" },
};
const chats = {}; // histórico por idioma, só na sessão

function chatCoinsToday() {
  const d = today();
  if (progress.chatDay?.date !== d) progress.chatDay = { date: d, coins: 0 };
  return progress.chatDay;
}

function renderChat(body, course) {
  const lang = course.id;
  const topic = course.kind === "topic";
  const log = (chats[lang] ||= [
    topic
      ? { role: "tutor", text: `Olá! Vamos estudar ${course.name}. Pergunte o que quiser, ou peça: "me faça uma pergunta".` }
      : { role: "tutor", ...GREETING[lang] },
  ]);
  const day = chatCoinsToday();
  const left = city.COIN.chatDailyCap - day.coins;
  const offline = aiInfo.mode === "offline";

  body.innerHTML = `
    <section class="chat">
      <div class="chat-info">
        <span>${topic ? `Tutor de ${esc(course.name)}: tire dúvidas e responda às perguntas (respostas certas rendem moedas).` : `Converse em ${esc(course.name.toLowerCase())}. A IA corrige cada mensagem.`}</span>
        <span class="coins">${ICON_COIN}<b>${left > 0 ? `${left} hoje` : "limite de hoje"}</b></span>
      </div>
      <div class="chat-log" id="chat-log">
        ${log
          .map((m) =>
            m.role === "tutor"
              ? `<div class="msg tutor ${m.pt ? "has-pt" : ""}" ${m.pt ? 'title="Clique para ver a tradução"' : ""}>${esc(m.text)}${m.pt ? `<span class="pt">${esc(m.pt)}</span>` : ""}</div>`
              : `<div class="msg aluno ${m.pending ? "pending" : ""}">${esc(m.text)}</div>
                 ${
                   m.check
                     ? `<div class="fix ${m.check.correct ? "ok" : "bad"}">${
                         m.topic
                           ? `<b>${m.check.correct ? "Correto!" : "Não exatamente"}${m.earned ? ` +${m.earned}` : ""}</b>${m.check.explanation ? `<span>${esc(m.check.explanation)}</span>` : ""}`
                           : m.check.correct
                           ? `<b>Correto!${m.earned ? ` +${m.earned}` : ""}</b>${m.check.tip ? `<span>Mais natural: ${esc(m.check.tip)}</span>` : ""}`
                           : `<b>${esc(m.check.corrected || "Revise a frase")}</b>${m.check.explanation ? `<span>${esc(m.check.explanation)}</span>` : ""}${m.earned ? `<em>+${m.earned}</em>` : ""}`
                       }</div>`
                     : ""
                 }`
          )
          .join("")}
        ${log.at(-1)?.pending ? `<div class="msg tutor typing"><i></i><i></i><i></i></div>` : ""}
      </div>
      ${
        offline
          ? `<p class="hint">A conversa precisa de IA. Adicione uma chave de API nas configurações (Gemini, Groq e OpenRouter têm plano grátis).</p>`
          : `<form class="chat-input" id="chat-form">
              <input id="chat-text" placeholder="${topic ? "Escreva sua dúvida ou resposta…" : `Escreva em ${esc(course.name.toLowerCase())}…`}" autocomplete="off" ${log.at(-1)?.pending ? "disabled" : ""} />
              <button class="primary" ${log.at(-1)?.pending ? "disabled" : ""}>Enviar</button>
            </form>
            <button class="link" id="chat-reset">Nova conversa</button>`
      }
    </section>`;

  const logEl = body.querySelector("#chat-log");
  logEl.scrollTop = logEl.scrollHeight;
  // Tradução escondida: aparece/some ao clicar no balão.
  logEl.querySelectorAll(".msg.has-pt").forEach((m) => m.addEventListener("click", () => m.classList.toggle("show-pt")));
  body.querySelector("#chat-reset")?.addEventListener("click", () => {
    chats[lang] = null;
    renderHome();
  });
  const input = body.querySelector("#chat-text");
  input?.focus();
  body.querySelector("#chat-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    const history = log.slice();
    const mine = { role: "aluno", text, pending: true, topic };
    log.push(mine);
    renderHome();
    if (topic) {
      const r = await ai.tutorTurn(course.plan.topic, history, text);
      mine.pending = false;
      if (!r) log.push({ role: "tutor", text: "(A IA não respondeu. Tente de novo.)" });
      else {
        // Moedas só quando a IA avaliou uma resposta a uma pergunta dela (não por qualquer mensagem).
        if (r.evaluated) {
          mine.check = { correct: r.correct, explanation: r.feedback };
          const d = chatCoinsToday();
          const gain = Math.min(r.correct ? city.COIN.chatGood : city.COIN.chatTry, city.COIN.chatDailyCap - d.coins);
          if (gain > 0) {
            d.coins += gain;
            cityOf().coins += gain;
            city.tick(cityOf());
            mine.earned = gain;
            if (progress.autoBuild) city.autoBuild(cityOf());
          }
        }
        log.push({ role: "tutor", text: r.reply });
        store.save(progress);
      }
      if (tab === "chat" && progress.course === lang) renderHome();
      return;
    }
    const r = await ai.chatTurn(course.name, history, text, progress.level?.[course.id]);
    mine.pending = false;
    if (!r) {
      log.push({ role: "tutor", text: "(A IA não respondeu. Tente de novo.)" });
    } else {
      mine.check = r;
      // Moedas: mais para frase correta, um pouco por tentar; limite diário.
      const d = chatCoinsToday();
      const gain = Math.min(r.correct ? city.COIN.chatGood : city.COIN.chatTry, city.COIN.chatDailyCap - d.coins);
      if (gain > 0 && text.split(/\s+/).length >= 2) {
        d.coins += gain;
        cityOf().coins += gain;
        city.tick(cityOf());
        mine.earned = gain;
        if (progress.autoBuild) city.autoBuild(cityOf());
      }
      log.push({ role: "tutor", text: r.reply, pt: r.replyPt });
      store.save(progress);
    }
    if (tab === "chat" && progress.course === lang) renderHome();
  });
}

// ---------- Lição de tema (plano gerado) ----------
async function startTopicLesson(course, lesson) {
  if (!lesson.content) {
    if (aiInfo.mode === "offline") return alertBox("Esta lição ainda não foi gerada e não há IA configurada. Adicione uma chave de API nas configurações.", "Sem IA");
    let cancelled = false;
    app.innerHTML = `<div class="loading"><div class="spinner"></div><p>Gerando a lição <b>${esc(lesson.title)}</b>…</p>
      <p class="hint">Alguns segundos.</p><button class="link" id="skip">Voltar</button></div>`;
    app.querySelector("#skip").addEventListener("click", () => { cancelled = true; renderHome(); });
    const ok = await plans.ensureContent(course.plan, lesson.id);
    if (cancelled) return;
    if (!ok) { await alertBox("Não foi possível gerar a lição agora. Tente de novo.", "Não deu certo"); return renderHome(); }
  }
  renderTheory(course, lesson);
}

function topicQueue(lesson) {
  return shuffle(lesson.content.exercises).map((e) =>
    e.type === "choice"
      ? { type: "choice", title: "Escolha a resposta certa", prompt: e.q, options: shuffle(e.options.map(ai.stripLetter)), answers: [ai.stripLetter(e.answer)] }
      : e.type === "truefalse"
      ? { type: "choice", title: "Verdadeiro ou falso?", prompt: e.q, options: ["Verdadeiro", "Falso"], answers: [e.answer ? "Verdadeiro" : "Falso"] }
      : { type: "typed", title: "Responda", prompt: e.q, answers: e.answers }
  );
}

function renderTheory(course, lesson, st = null) {
  plans.setPaused(true);
  app.innerHTML = `
    <header class="lesson-top"><button class="icon" id="quit" title="${st ? "Voltar aos exercícios" : "Sair"}">${st ? "←" : "✕"}</button><h2>Teoria</h2><span></span></header>
    <section class="theory">
      <span class="placa p"><span>${esc(course.name)}</span></span>
      <h1>${esc(lesson.title)}</h1>
      ${lesson.objective ? `<p class="hint">${esc(lesson.objective)}</p>` : ""}
      <div class="intro">${esc(lesson.content.intro).replace(/\n/g, "<br>")}</div>
    </section>
    <footer class="check"><button class="primary" id="go">${st ? "Voltar aos exercícios" : "Começar exercícios"}</button></footer>`;
  const back = () => (st ? renderExercise(st) : renderHome());
  app.querySelector("#quit").addEventListener("click", back);
  app.querySelector("#go").addEventListener("click", () => {
    if (st) return renderExercise(st);
    const queue = topicQueue(lesson);
    renderExercise({ lesson, course, kind: "topic", topic: course.plan.topic, queue, total: queue.length, doneCount: 0, mistakes: 0, coins: 0, redo: !!progress.done[lesson.id], retried: new Set() });
  });
}

// ---------- Lição ----------
async function startLesson(lesson) {
  const course = currentCourse();
  if (course.kind === "topic") return startTopicLesson(course, lesson);
  const langName = course.name;
  let extra = [];
  if (aiInfo.mode !== "offline") {
    app.innerHTML = `<div class="loading"><div class="spinner"></div><p>A IA está preparando exercícios…</p>
      <button class="link" id="skip">Pular e usar só o conteúdo base</button></div>`;
    let skipped = false;
    const skip = new Promise((r) => app.querySelector("#skip").addEventListener("click", () => ((skipped = true), r([]))));
    extra = await Promise.race([ai.generateSentences(langName, lesson), skip]);
    if (skipped) extra = [];
  }

  const queue = buildExercises(lesson, extra);
  const total = queue.length;
  const st = { lesson, langName, lang: course.id, queue, total, doneCount: 0, mistakes: 0, coins: 0, redo: !!progress.done[lesson.id], retried: new Set() };
  renderExercise(st);
}

function renderExercise(st) {
  plans.setPaused(true);
  const ex = st.queue[0];
  // Progresso: cada questão conta uma vez (ao acertar, ou ao errar de novo na revisão).
  // Errar na primeira vez não avança, mas também nunca faz a barra voltar.
  st.initial ??= st.queue.length;
  st.resolved ??= 0;
  const pct = Math.round((st.resolved / st.initial) * 100);
  const titles = { choice: "Escolha a tradução certa", order: "Monte a frase", translate: "Escreva em " + (st.langName || "").toLowerCase() };

  app.innerHTML = `
    <header class="lesson-top">
      <button class="icon" id="quit" title="Sair">✕</button>
      <div class="bar"><div style="width:${pct}%"></div></div>
      <span class="coins">${ICON_COIN}<b>+${st.coins}</b></span>
    </header>
    <section class="exercise">
      <h2>${esc(ex.title || titles[ex.type])}${ex.ai ? ' <span class="tag">IA</span>' : ""}${st.kind === "topic" ? '<button class="link theory-link" id="see-theory">ver teoria</button>' : ""}</h2>
      <p class="prompt">${esc(ex.prompt)}</p>
      <div id="area"></div>
    </section>
    <footer class="check" id="foot">
      <div id="feedback"></div>
      <button class="primary" id="check" disabled>Verificar</button>
    </footer>`;

  const area = app.querySelector("#area");
  const btn = app.querySelector("#check");
  let getAnswer;

  if (ex.type === "choice") {
    area.innerHTML = `<div class="options">${ex.options.map((o) => `<button class="opt">${esc(o)}</button>`).join("")}</div>`;
    let chosen = null;
    area.querySelectorAll(".opt").forEach((b) =>
      b.addEventListener("click", () => {
        area.querySelectorAll(".opt").forEach((x) => x.classList.remove("sel"));
        b.classList.add("sel");
        chosen = b.textContent;
        btn.disabled = false;
      })
    );
    getAnswer = () => chosen;
  } else if (ex.type === "order") {
    area.innerHTML = `<div class="answer-line" id="line"></div><div class="bank" id="bank"></div>`;
    const line = area.querySelector("#line");
    const bank = area.querySelector("#bank");
    ex.bank.forEach((w) => {
      const chip = document.createElement("button");
      chip.className = "chip";
      chip.textContent = w;
      chip.addEventListener("click", () => {
        (chip.parentElement === bank ? line : bank).appendChild(chip);
        btn.disabled = line.children.length === 0;
      });
      bank.appendChild(chip);
    });
    getAnswer = () => [...line.children].map((c) => c.textContent).join(" ");
  } else {
    area.innerHTML = `<textarea id="typed" rows="3" placeholder="${ex.type === "typed" ? "Digite a resposta" : st.lang === "ru" ? "Digite a tradução (cirílico ou letras latinas: privet)" : "Digite a tradução"}" spellcheck="false"></textarea>`;
    const ta = area.querySelector("#typed");
    ta.focus();
    ta.addEventListener("input", () => (btn.disabled = !ta.value.trim()));
    ta.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        if (!btn.disabled) btn.click();
      }
    });
    getAnswer = () => ta.value;
  }

  app.querySelector("#quit").addEventListener("click", async () => (await confirmBox("O progresso desta lição será perdido.", { title: "Sair da lição?", ok: "Sair", cancel: "Continuar" })) && renderHome());
  app.querySelector("#see-theory")?.addEventListener("click", () => renderTheory(st.course, st.lesson, st));
  btn.addEventListener("click", () => grade(st, ex, getAnswer()), { once: true });
}

async function grade(st, ex, given) {
  const btn = app.querySelector("#check");
  const fb = app.querySelector("#feedback");
  app.querySelectorAll("#area button, #area textarea").forEach((el) => (el.disabled = true));

  let correct = ex.answers.some((a) => norm(a) === norm(given));
  let note = "";
  // Certo a menos de acentos (espanhol) ou ё (russo): aceita, mas mostra a grafia correta.
  if (!correct && st.lang) {
    const hit = ex.answers.find((a) => norm(a, st.lang) === norm(given, st.lang));
    if (hit) { correct = true; note = `Atenção à grafia: ${hit}`; }
  }
  // Russo digitado em letras latinas ("privet"): aceita e mostra em cirílico.
  if (!correct && st.lang === "ru" && ex.type === "translate") {
    const hit = ex.answers.find((a) => ruTranslitMatch(a, given));
    if (hit) { correct = true; note = `Em cirílico: ${hit}`; }
  }
  // Resposta curta de tema: aceita se contém a resposta esperada como palavra(s) inteira(s).
  if (!correct && ex.type === "typed") {
    const g = ` ${norm(given)} `;
    correct = ex.answers.some((a) => norm(a).length >= 3 && g.includes(` ${norm(a)} `));
  }
  // Tradução digitada fora das respostas conhecidas: a IA decide se é válida.
  if (!correct && ex.type === "translate" && aiInfo.mode !== "offline") {
    btn.textContent = "Corrigindo…";
    btn.disabled = true;
    const r = await ai.checkAnswer(st.langName, ex.prompt, ex.answers[0], given);
    if (r) {
      correct = r.correct;
      note = r.feedback;
    }
  }
  // Resposta curta de tema: aceita sinônimos/variações pela IA.
  if (!correct && ex.type === "typed" && aiInfo.mode !== "offline") {
    btn.textContent = "Corrigindo…";
    btn.disabled = true;
    const r = await ai.checkTopicAnswer(st.topic, ex.prompt, ex.answers, given);
    if (r) {
      correct = r.correct;
      note = r.feedback;
    }
  }

  st.queue.shift();
  if (correct) {
    st.doneCount++;
    st.resolved++;
    st.coins += st.redo ? city.COIN.redoCorrect : city.COIN.correct;
  } else {
    st.mistakes++;
    // Erro volta para o fim da fila uma vez, para revisar; na segunda vez, segue em frente.
    if (!st.retried.has(ex)) {
      st.retried.add(ex);
      st.queue.push(ex);
      st.total++;
    } else st.resolved++;
  }
  app.querySelector(".bar div").style.width = `${Math.round((st.resolved / st.initial) * 100)}%`;
  app.querySelector(".coins b").textContent = `+${st.coins}`;

  const foot = app.querySelector("#foot");
  foot.classList.add(correct ? "ok" : "bad");
  fb.innerHTML = correct
    ? `<strong>Correto!</strong>${note ? `<p>${esc(note)}</p>` : ""}`
    : `<strong>Resposta correta:</strong><p>${esc(ex.answers[0])}</p>${note ? `<p class="note">${esc(note)}</p>` : ""}`;

  btn.textContent = "Continuar";
  btn.disabled = false;
  btn.addEventListener(
    "click",
    () => {
      if (st.queue.length === 0) return renderEnd(st);
      renderExercise(st);
    },
    { once: true }
  );
  btn.focus();
}

function renderEnd(st) {
  progress.done[st.lesson.id] = true;
  progress.xp += XP_PER_LESSON;
  const earned = st.coins + (st.redo ? city.COIN.redoLesson : city.COIN.lesson);
  cityOf().coins += earned;
  const obras = city.tick(cityOf());
  const autoLog = progress.autoBuild ? city.autoBuild(cityOf()) : [];
  if (autoLog.length) cityMsg = "Construído: " + city.summarize(autoLog) + ".";
  if (obras.done || obras.started) cityMsg = (cityMsg ? cityMsg + " " : "") + `Obras: ${obras.done} reforma(s) concluída(s), ${obras.started} iniciada(s).`;
  bumpStreak();
  store.save(progress);
  const answered = st.doneCount + st.mistakes;
  const acc = answered ? Math.round((st.doneCount / answered) * 100) : 100;
  app.innerHTML = `
    <section class="end">
      <p class="eyebrow">${esc(st.lesson.title)}</p>
      <h1>Lição concluída</h1>
      <div class="summary">
        <div><strong>${acc}%</strong><span>acertos</span></div>
        <div><strong>+${earned}</strong><span>moedas</span></div>
        <div><strong>${progress.streak}</strong><span>dias seguidos</span></div>
      </div>
      ${autoLog.length ? `<p class="auto-note">Construção automática: ${esc(city.summarize(autoLog))}</p>` : ""}
      <button class="primary" id="back">${progress.autoBuild ? "Ver a cidade" : "Construir na cidade"}</button>
    </section>`;
  app.querySelector("#back").addEventListener("click", () => {
    tab = "city";
    renderHome();
  });
}

// ---------- Configurações ----------
// Provedores de IA online. "free" = tem plano gratuito (com limites).
const PROVIDERS = [
  { id: "gemini", name: "Gemini (Google)", short: "Gemini", key: "keyGemini", model: "modelGemini", ph: "AIza… ou AQ.…", free: true,
    help: "Chave grátis em aistudio.google.com (Get API key)." },
  { id: "groq", name: "Groq", short: "Groq", key: "keyGroq", model: "modelGroq", ph: "gsk_…", free: true,
    help: 'Chave grátis em console.groq.com (API Keys). Modelo "auto" escolhe o melhor disponível na sua conta.' },
  { id: "openrouter", name: "OpenRouter", short: "OpenRouter", key: "keyOpenrouter", model: "modelOpenrouter", ph: "sk-or-…", free: true,
    help: 'Chave em openrouter.ai/keys. O modelo "openrouter/free" escolhe sozinho um modelo gratuito disponível.' },
  { id: "openai", name: "ChatGPT (OpenAI)", short: "ChatGPT", key: "keyOpenai", model: "modelOpenai", ph: "sk-…", free: false, help: "Pago, chave em platform.openai.com." },
  { id: "claude", name: "Claude (Anthropic)", short: "Claude", key: "keyClaude", model: "modelClaude", ph: "sk-ant-…", free: false, help: "Pago, chave em console.anthropic.com." },
];
/** Adivinha o provedor pelo começo da chave colada. */
const guessProvider = (v) =>
  v.startsWith("sk-ant-") ? "claude" : v.startsWith("sk-or-") ? "openrouter" : v.startsWith("gsk_") ? "groq"
  : v.startsWith("AIza") || v.startsWith("AQ.") ? "gemini" : v.startsWith("sk-") ? "openai" : null;

const keyStatus = {}; // provedor -> {ok, msg} do último teste (só na sessão)
const mask = (k) => (k.length > 10 ? `${k.slice(0, 4)}…${k.slice(-4)}` : "••••");

// ---------- Sincronização (caixa nas configurações) ----------
const syncForm = { email: "", step: "login", busy: false, msg: "" };
const fmtTime = (t) => new Date(t).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

function renderSyncBox(el) {
  if (!el?.isConnected) return;
  const st = sync.getState();
  const f = syncForm;
  let inner;
  if (st.status === "off") {
    inner = `<p class="hint">Sincronização não configurada nesta versão do app (faltam as chaves do Supabase no arquivo <code>.env</code>).</p>`;
  } else if (st.status === "out") {
    const novo = f.step === "signup";
    inner = `<p class="hint">${novo ? "Crie uma conta para levar progresso, cidade e planos entre PC e celular." : "Entre para sincronizar progresso, cidade e planos entre PC e celular."}</p>
      <input id="sync-email" type="email" inputmode="email" autocomplete="email" placeholder="seu@email.com" value="${esc(f.email)}" />
      <input id="sync-pass" type="password" autocomplete="${novo ? "new-password" : "current-password"}" placeholder="${novo ? "Senha (mínimo 6 caracteres)" : "Senha"}" />
      <div class="sync-actions"><button class="primary" id="sync-go" ${f.busy ? "disabled" : ""}>${f.busy ? "Aguarde…" : novo ? "Criar conta" : "Entrar"}</button>
      <button class="link" id="sync-mode">${novo ? "Já tenho conta" : "Criar conta"}</button></div>
      ${novo ? "" : `<p class="hint">Esqueceu a senha? Quem administra o Supabase redefine em Authentication → Users.</p>`}`;
  } else {
    const line =
      st.status === "syncing" ? "Sincronizando…" : st.status === "error" ? esc(st.error) : st.at ? `Sincronizado às ${fmtTime(st.at)}` : "Conectado";
    inner = `<p class="sync-line ${st.status}"><i></i>${line}</p>
      <p class="hint">Conta: <b>${esc(sync.email() || "")}</b>. Tema e curso aberto ficam por aparelho; chaves de API nunca vão para a nuvem.</p>
      <div class="sync-actions"><button id="sync-now" ${st.status === "syncing" ? "disabled" : ""}>Sincronizar agora</button><button class="link danger" id="sync-out">Sair</button></div>`;
  }
  el.innerHTML = `<span class="eyebrow">Sincronização entre aparelhos</span>${inner}${f.msg ? `<p class="hint warn">${esc(f.msg)}</p>` : ""}`;

  const again = () => renderSyncBox(el);
  const act = async (fn) => {
    f.busy = true; f.msg = ""; again();
    try { await fn(); } catch (e) { f.msg = e.message || String(e); }
    f.busy = false; again();
  };
  const go = () => {
    f.email = el.querySelector("#sync-email").value.trim();
    const pass = el.querySelector("#sync-pass").value;
    if (!/^\S+@\S+\.\S+$/.test(f.email)) { f.msg = "E-mail inválido."; return again(); }
    if (pass.length < 6) { f.msg = "A senha precisa ter pelo menos 6 caracteres."; return again(); }
    act(() => (f.step === "signup" ? sync.signUp(f.email, pass) : sync.signIn(f.email, pass)));
  };
  el.querySelector("#sync-go")?.addEventListener("click", go);
  el.querySelectorAll("#sync-email, #sync-pass").forEach((i) => i.addEventListener("keydown", (e) => e.key === "Enter" && go()));
  el.querySelector("#sync-mode")?.addEventListener("click", () => { f.step = f.step === "signup" ? "login" : "signup"; f.msg = ""; again(); });
  el.querySelector("#sync-now")?.addEventListener("click", () => sync.now());
  el.querySelector("#sync-out")?.addEventListener("click", async () => {
    if (await confirmBox("O progresso continua neste aparelho, mas para de sincronizar.", { title: "Sair da conta?", ok: "Sair" })) act(() => sync.signOut());
  });
}
sync.onState(() => renderSyncBox(document.getElementById("sync-box")));

const SET_TABS = [["ia", "IA"], ["conta", "Conta"], ["geral", "Geral"]];
let settingsTab = "ia"; // subaba aberta (mantida quando a tela se redesenha)

async function renderSettings() {
  const s = await invoke("get_settings");
  const saved = PROVIDERS.filter((p) => (s[p.key] || "").trim());
  const main = saved.find((p) => p.id === s.provider) || saved[0];

  app.innerHTML = `
    <header class="lesson-top"><button class="icon" id="back">←</button><h2>Configurações</h2><span></span></header>
    <nav class="set-tabs" role="tablist">
      ${SET_TABS.map(([id, name]) => `<button role="tab" data-set="${id}" class="${settingsTab === id ? "on" : ""}" aria-selected="${settingsTab === id}">${name}</button>`).join("")}
    </nav>
    <section class="settings">
     <div class="set-panel" data-panel="ia" ${settingsTab === "ia" ? "" : "hidden"}>
      <label>Adicionar chave de API
        <div class="key-add">
          <input id="new-key" type="password" placeholder="Cole aqui a chave (Gemini, Groq, OpenRouter, ChatGPT ou Claude)" autocomplete="off" spellcheck="false" />
          <button class="primary" id="add-key" disabled>Adicionar</button>
        </div>
      </label>
      <div class="key-detect" id="key-detect"></div>

      ${
        saved.length
          ? `<div class="keys">
              <span class="eyebrow">Suas chaves · a principal é usada primeiro, as outras viram reserva</span>
              ${saved
                .map((p) => {
                  const st = keyStatus[p.id];
                  return `<div class="key-row ${p === main ? "main" : ""}">
                    <label class="key-main" title="Usar como principal"><input type="radio" name="main" value="${p.id}" ${p === main ? "checked" : ""} /><span>${p.short}</span></label>
                    <code>${esc(mask(s[p.key].trim()))}</code>
                    <span class="key-st ${st ? (st.ok ? "ok" : "bad") : ""}">${st ? esc(st.msg) : ""}</span>
                    <button class="mini" data-test="${p.id}">Testar</button>
                    <button class="mini danger" data-del="${p.id}" title="Remover chave">✕</button>
                    <details class="key-model"><summary>Modelo: ${esc(s[p.model] || "")}</summary>
                      <input data-model="${p.id}" value="${esc(s[p.model] || "")}" />
                      <p class="hint">${p.help}</p>
                    </details>
                  </div>`;
                })
                .join("")}
            </div>`
          : `<div class="keys empty">
              <p><b>Nenhuma chave ainda.</b> Sem chave, o app usa só Inglês e Alemão prontos. Chaves grátis:</p>
              <ul>${PROVIDERS.filter((p) => p.free).map((p) => `<li><b>${p.short}:</b> ${p.help}</li>`).join("")}</ul>
            </div>`
      }
      <p class="hint">As chaves ficam salvas só neste computador, em texto simples, na pasta de configuração do app.</p>

      <label>Geração de planos de estudo
        <select id="plan-mode">
          <option value="full" ${progress.planMode !== "lazy" ? "selected" : ""}>Tudo de uma vez (funciona offline depois)</option>
          <option value="lazy" ${progress.planMode === "lazy" ? "selected" : ""}>Cada lição ao abrir (menos chamadas à API)</option>
        </select>
      </label>
     </div>

     <div class="set-panel" data-panel="conta" ${settingsTab === "conta" ? "" : "hidden"}>
      <div class="sync-box" id="sync-box"></div>
      <div class="danger-zone">
        <span class="eyebrow">Progresso</span>
        <p class="hint">Apaga XP, ofensiva, lições concluídas e a cidade${sync.email() ? " — também nos outros aparelhos conectados" : ""}. Planos gerados continuam.</p>
        <button class="link danger" id="reset">Apagar progresso</button>
      </div>
     </div>

     <div class="set-panel" data-panel="geral" ${settingsTab === "geral" ? "" : "hidden"}>
      <label>Tema
        <select id="theme">
          <option value="system" ${!progress.theme || progress.theme === "system" ? "selected" : ""}>Igual ao sistema</option>
          <option value="light" ${progress.theme === "light" ? "selected" : ""}>Claro</option>
          <option value="dark" ${progress.theme === "dark" ? "selected" : ""}>Escuro</option>
        </select>
      </label>
      <label class="switch dbg-switch"><input type="checkbox" id="debug" ${progress.debug ? "checked" : ""} /><i></i>Modo depuração (controles de era na cidade)</label>
     </div>
    </section>`;

  const persist = async (changes) => {
    try {
      await invoke("save_settings", { settings: { ...s, ...changes } });
    } catch (e) {
      await alertBox(String(e), "Erro ao salvar");
      return false;
    }
    aiInfo = await ai.status();
    return true;
  };
  /** Testa uma chave; devolve {ok, msg} (não altera o status das chaves salvas). */
  const test = async (pid, key) => {
    try {
      const model = await invoke("test_key", { provider: pid, key });
      return { ok: true, msg: `✓ funcionando${model && model !== "auto" ? ` (${model})` : ""}` };
    } catch (e) {
      const m = String(e);
      return { ok: false, msg: /401|403|invalid|API key|unauthor/i.test(m) ? "✗ chave inválida" : /429|quota|rate/i.test(m) ? "✗ limite atingido (tente mais tarde)" : `✗ ${m.slice(0, 120)}` };
    }
  };

  // Detecção automática do provedor pelo formato da chave.
  const input = app.querySelector("#new-key");
  const addBtn = app.querySelector("#add-key");
  const detect = app.querySelector("#key-detect");
  let chosen = null;
  input.addEventListener("input", () => {
    const v = input.value.trim();
    chosen = guessProvider(v);
    addBtn.disabled = !v;
    if (!v) return (detect.innerHTML = "");
    detect.innerHTML = chosen
      ? `Detectado: <b>${PROVIDERS.find((p) => p.id === chosen).name}</b>`
      : `Não reconheci o formato. De qual serviço é? <select id="pick-provider">${PROVIDERS.map((p) => `<option value="${p.id}">${p.short}</option>`).join("")}</select>`;
    if (!chosen) {
      const pick = app.querySelector("#pick-provider");
      chosen = pick.value;
      pick.addEventListener("change", () => (chosen = pick.value));
    }
  });
  input.addEventListener("keydown", (e) => e.key === "Enter" && !addBtn.disabled && addBtn.click());
  addBtn.addEventListener("click", async () => {
    const key = input.value.trim();
    const prov = PROVIDERS.find((p) => p.id === chosen);
    if (!key || !prov) return;
    addBtn.disabled = true;
    detect.innerHTML = `Testando a chave do ${prov.short}…`;
    const st = await test(prov.id, key);
    if (!st.ok && !(await confirmBox(`O teste falhou: ${st.msg.replace("✗ ", "")}.`, { title: "Salvar mesmo assim?", ok: "Salvar" }))) {
      detect.innerHTML = `<span class="bad">${esc(st.msg)}</span> — a chave não foi salva.`;
      addBtn.disabled = false;
      return;
    }
    // A chave nova vira a principal (é a que a pessoa quer usar agora).
    if (await persist({ [prov.key]: key, provider: prov.id })) { keyStatus[prov.id] = st; renderSettings(); }
  });

  app.querySelectorAll('input[name="main"]').forEach((r) =>
    r.addEventListener("change", async () => { if (await persist({ provider: r.value })) renderSettings(); })
  );
  app.querySelectorAll("[data-test]").forEach((b) =>
    b.addEventListener("click", async () => {
      const prov = PROVIDERS.find((p) => p.id === b.dataset.test);
      b.disabled = true;
      b.closest(".key-row").querySelector(".key-st").textContent = "testando…";
      keyStatus[prov.id] = await test(prov.id, s[prov.key].trim());
      renderSettings();
    })
  );
  app.querySelectorAll("[data-del]").forEach((b) =>
    b.addEventListener("click", async () => {
      const prov = PROVIDERS.find((p) => p.id === b.dataset.del);
      if (!(await confirmBox(`A chave do ${prov.short} será apagada deste computador.`, { title: "Remover chave?", ok: "Remover", danger: true }))) return;
      delete keyStatus[prov.id];
      if (await persist({ [prov.key]: "" })) renderSettings();
    })
  );
  app.querySelectorAll("[data-model]").forEach((inp) =>
    inp.addEventListener("change", async () => {
      const prov = PROVIDERS.find((p) => p.id === inp.dataset.model);
      if (await persist({ [prov.model]: inp.value.trim() || s[prov.model] })) renderSettings();
    })
  );

  renderSyncBox(app.querySelector("#sync-box"));
  app.querySelectorAll(".set-tabs button").forEach((b) =>
    b.addEventListener("click", () => {
      settingsTab = b.dataset.set;
      app.querySelectorAll(".set-tabs button").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); });
      app.querySelectorAll(".set-panel").forEach((p) => (p.hidden = p.dataset.panel !== settingsTab));
    })
  );
  app.querySelector("#back").addEventListener("click", renderHome);
  app.querySelector("#theme").addEventListener("change", (e) => {
    progress.theme = e.target.value;
    store.save(progress);
    applyTheme();
  });
  app.querySelector("#plan-mode").addEventListener("change", (e) => {
    progress.planMode = e.target.value;
    store.save(progress);
  });
  app.querySelector("#debug").addEventListener("change", (e) => {
    progress.debug = e.target.checked;
    store.save(progress);
  });
  app.querySelector("#reset").addEventListener("click", async () => {
    if (!(await confirmBox("XP, ofensiva, lições concluídas e a cidade serão apagados. Planos gerados continuam.", { title: "Apagar progresso?", ok: "Apagar", danger: true }))) return;
    progress = { course: progress.course, xp: 0, streak: 0, lastDay: null, done: {}, planMode: progress.planMode, theme: progress.theme };
    store.save(progress);
    renderHome();
  });
}

// ---------- Início ----------
renderHome();
// Sincronização entre aparelhos (se configurada e com login).
window.addEventListener("plans-saved", () => sync.soon());
sync.init({
  read: () => ({ progress, plans: plans.all() }),
  apply: (m) => {
    // Tema, depuração e curso aberto são do aparelho: preserva os daqui.
    progress = { ...m.progress, theme: progress.theme, debug: progress.debug, course: progress.course };
    store.save(progress, { quiet: true });
    plans.replaceAll(m.plans);
    if (!plans.get(progress.course) && !COURSES[progress.course]) progress.course = "en";
    if (app.querySelector(".tab-body")) renderHome();
  },
});
// Rechecagem ao abrir e sempre que a janela volta ao foco.
const refreshAi = () =>
  ai.status().then((info) => {
    const changed = info.label !== aiInfo.label;
    aiInfo = info;
    // IA disponível: retoma a geração pendente dos planos "tudo de uma vez".
    if (info.mode !== "offline") plans.resume();
    if (changed && app.querySelector(".tab-body")) renderHome();
  });
refreshAi();
window.addEventListener("focus", refreshAi);
// Geração em segundo plano: atualiza a aba Lições quando uma lição fica pronta.
plans.setOnChange(() => {
  if (tab === "lessons" && app.querySelector(".path")) renderHome();
});
