// Sincronização com o Supabase: login com e-mail e senha e um registro por pessoa
// (tabela "saves": user_id, data jsonb, rev). Funciona offline; sincroniza ao abrir, ao voltar o foco
// e alguns segundos depois de cada mudança. Conflitos são resolvidos em sync-merge.js.
import { createClient } from "@supabase/supabase-js";
import { mergeProgress, mergePlans, shareable } from "./sync-merge.js";

const URL = import.meta.env.VITE_SUPABASE_URL;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const BASE_KEY = "syncBase"; // último estado combinado com a nuvem (base do merge de 3 vias)

export const configured = !!(URL && KEY);
const sb = configured ? createClient(URL, KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } }) : null;

let hooks = null; // { read(): {progress, plans}, apply({progress, plans}) }
let user = null;
let state = { status: configured ? "out" : "off", at: null, error: null }; // off | out | idle | syncing | error
let listeners = [];
let timer = null;
let running = null;

const emit = () => listeners.forEach((f) => f(state));
const set = (s) => { state = { ...state, ...s }; emit(); };
export const onState = (f) => listeners.push(f);
export const getState = () => state;
export const email = () => user?.email || null;

function readBase() {
  try { return JSON.parse(localStorage.getItem(BASE_KEY)) || null; } catch { return null; }
}
function writeBase(b) {
  try { b ? localStorage.setItem(BASE_KEY, JSON.stringify(b)) : localStorage.removeItem(BASE_KEY); } catch {}
}

/** Liga a sincronização ao app. */
export async function init(h) {
  hooks = h;
  if (!sb) return;
  const { data } = await sb.auth.getSession();
  user = data.session?.user || null;
  set({ status: user ? "idle" : "out" });
  sb.auth.onAuthStateChange((_e, session) => {
    const had = !!user;
    user = session?.user || null;
    if (!user) set({ status: "out" });
    else if (!had) { set({ status: "idle" }); now(); }
  });
  if (user) now();
  window.addEventListener("focus", () => user && now());
  window.addEventListener("online", () => user && now());
}

/** Agenda uma sincronização (chamado a cada salvamento). */
export function soon(ms = 4000) {
  if (!user) return;
  clearTimeout(timer);
  timer = setTimeout(now, ms);
}

/** Sincroniza agora. Reaproveita uma sincronização em andamento. */
export function now() {
  if (!user || !hooks) return Promise.resolve();
  if (running) return running.then(() => (clearTimeout(timer), now()));
  clearTimeout(timer);
  running = run().finally(() => (running = null));
  return running;
}

async function run() {
  set({ status: "syncing", error: null });
  try {
    for (let attempt = 0; attempt < 3; attempt++) {
      const { data: row, error } = await sb.from("saves").select("data, rev").eq("user_id", user.id).maybeSingle();
      if (error) throw error;
      const local = hooks.read();
      const base = readBase();
      const remote = row?.data || null;
      const merged = {
        progress: mergeProgress(base?.progress, shareable(local.progress), remote?.progress),
        plans: mergePlans(base?.plans, local.plans, remote?.plans),
      };
      const changedLocal = JSON.stringify(merged.progress) !== JSON.stringify(shareable(local.progress)) || JSON.stringify(merged.plans) !== JSON.stringify(local.plans);
      const changedRemote = !remote || JSON.stringify(merged) !== JSON.stringify(remote);
      if (changedRemote) {
        // Grava só se ninguém gravou no meio (rev igual ao lido); senão, lê de novo e junta outra vez.
        if (row) {
          const { data: upd, error: e2 } = await sb.from("saves").update({ data: merged, rev: row.rev + 1, updated_at: new Date().toISOString() }).eq("user_id", user.id).eq("rev", row.rev).select("rev");
          if (e2) throw e2;
          if (!upd?.length) continue;
        } else {
          const { error: e3 } = await sb.from("saves").insert({ user_id: user.id, data: merged, rev: 1 });
          if (e3) { if (e3.code === "23505") continue; throw e3; } // outro aparelho criou antes
        }
      }
      writeBase(merged);
      if (changedLocal) hooks.apply(merged);
      set({ status: "idle", at: Date.now() });
      return;
    }
    throw new Error("Outro aparelho está gravando ao mesmo tempo. Tente de novo.");
  } catch (e) {
    console.warn("Sincronização falhou:", e?.code || "", e?.message || e);
    const offline = !navigator.onLine || /fetch|network/i.test(e?.message || "");
    set({ status: "error", error: offline ? "Sem internet: sincroniza quando a conexão voltar." : e?.message || String(e) });
  }
}

/** Traduz os erros mais comuns do Supabase Auth. */
function authError(error) {
  const m = error?.message || String(error);
  if (/invalid login credentials/i.test(m)) return "E-mail ou senha incorretos.";
  if (/already registered|already exists/i.test(m)) return "Esse e-mail já tem conta. Use \"Entrar\".";
  if (/password should be|at least/i.test(m)) return "A senha precisa ter pelo menos 6 caracteres.";
  if (/email not confirmed/i.test(m)) return "E-mail não confirmado. No Supabase, desligue \"Confirm email\" (veja docs/operations/supabase-setup.md).";
  if (/rate|seconds/i.test(m)) return "Muitas tentativas seguidas. Espere um pouco.";
  if (/fetch|network/i.test(m)) return "Sem conexão com o servidor.";
  return m;
}

async function afterLogin(u) {
  user = u;
  // Primeira vez neste aparelho com esta conta: sem base, o merge junta tudo (nada se perde).
  writeBase(null);
  set({ status: "idle" });
  await now();
}

/** Entrar com e-mail e senha. */
export async function signIn(addr, password) {
  const { data, error } = await sb.auth.signInWithPassword({ email: addr.trim(), password });
  if (error) throw new Error(authError(error));
  await afterLogin(data.user);
}

/** Criar conta. Requer "Confirm email" desligado no Supabase (senão não há sessão). */
export async function signUp(addr, password) {
  const { data, error } = await sb.auth.signUp({ email: addr.trim(), password });
  if (error) throw new Error(authError(error));
  if (!data.session) throw new Error("Conta criada, mas o Supabase pediu confirmação por e-mail. Desligue \"Confirm email\" no painel (veja docs/operations/supabase-setup.md) e entre de novo.");
  await afterLogin(data.user);
}

export async function signOut() {
  await sb.auth.signOut();
  user = null;
  writeBase(null);
  set({ status: "out", at: null, error: null });
}
