// Junta o estado de dois aparelhos usando o último estado sincronizado como base (merge de 3 vias).
// Campo que só um lado mudou: vale esse lado. Os dois mudaram: regra por campo, para não perder nada
// (lições feitas somam, XP e moedas somam o que cada lado ganhou, o resto fica com o mais recente).

/** Campos que ficam só no aparelho (não sincronizam). */
export const LOCAL_ONLY = ["theme", "debug", "course"]; // curso aberto também é de cada aparelho

const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
const num = (v) => (typeof v === "number" && isFinite(v) ? v : 0);

function pick3(base, local, remote, onConflict) {
  if (same(local, remote)) return local;
  if (same(base, local)) return remote;
  if (same(base, remote)) return local;
  return onConflict(base, local, remote);
}

const RULES = {
  // Lições feitas: união (uma lição feita em qualquer aparelho conta).
  done: (b, l, r) => ({ ...(r || {}), ...(l || {}) }),
  // XP: base + o que cada lado ganhou.
  // Sem base (primeira sincronização deste aparelho): fica o maior, para não contar duas vezes.
  xp: (b, l, r, _n, noBase) => (noBase ? Math.max(num(l), num(r)) : Math.max(0, num(b) + (num(l) - num(b)) + (num(r) - num(b)))),
  // Nível por idioma: junta; no mesmo idioma, fica o do lado mais recente (tratado em merge()).
  level: (b, l, r, newerIsLocal) => (newerIsLocal ? { ...(r || {}), ...(l || {}) } : { ...(l || {}), ...(r || {}) }),
  // Cidade: construções do lado mais recente; moedas = base + ganhos/gastos dos dois lados.
  city: (b, l, r, newerIsLocal, noBase) => {
    const out = structuredClone(newerIsLocal ? l : r);
    if (out && typeof out === "object" && !noBase) out.coins = Math.max(0, num(b?.coins) + (num(l?.coins) - num(b?.coins)) + (num(r?.coins) - num(b?.coins)));
    return out;
  },
  // Moedas da conversa no dia: maior valor do mesmo dia; dia mais novo vence.
  chatDay: (b, l, r) => {
    if (!l) return r;
    if (!r) return l;
    if (l.date !== r.date) return l.date > r.date ? l : r;
    return { date: l.date, coins: Math.max(num(l.coins), num(r.coins)) };
  },
};

/** Junta progresso. `savedAt` de cada lado decide quem é "mais recente" nos conflitos. */
export function mergeProgress(base, local, remote) {
  const noBase = !base;
  base ||= {};
  remote ||= local; // primeira gravação: normaliza o formato (ofensiva etc.) passando pelo mesmo caminho
  const newerIsLocal = num(local.savedAt) >= num(remote.savedAt);
  const out = {};
  const keys = new Set([...Object.keys(local), ...Object.keys(remote)]);
  for (const k of keys) {
    if (LOCAL_ONLY.includes(k)) { if (k in local) out[k] = local[k]; continue; }
    if (k === "streak" || k === "lastDay" || k === "savedAt") continue;
    const rule = RULES[k];
    const v = pick3(base[k], local[k], remote[k], (b, l, r) => (rule ? rule(b, l, r, newerIsLocal, noBase) : newerIsLocal ? l : r));
    if (v !== undefined) out[k] = v;
  }
  // Ofensiva: vale o lado com o último dia de estudo mais recente (empate: maior sequência).
  const ld = local.lastDay || "", rd = remote.lastDay || "";
  const src = ld > rd ? local : rd > ld ? remote : num(local.streak) >= num(remote.streak) ? local : remote;
  out.streak = num(src.streak);
  out.lastDay = src.lastDay ?? null;
  out.savedAt = Math.max(num(local.savedAt), num(remote.savedAt));
  return out;
}

/** Junta planos por id. Apagado num lado e intocado no outro: some. Mudado nos dois: o mais novo vence. */
export function mergePlans(base, local, remote) {
  base ||= [];
  if (!remote) return local;
  const B = new Map(base.map((p) => [p.id, p]));
  const L = new Map(local.map((p) => [p.id, p]));
  const R = new Map(remote.map((p) => [p.id, p]));
  const order = [...new Set([...local.map((p) => p.id), ...remote.map((p) => p.id)])];
  const out = [];
  for (const id of order) {
    const b = B.get(id), l = L.get(id), r = R.get(id);
    let v;
    if (l && r) v = pick3(b, l, r, () => (num(l.updatedAt || l.created) >= num(r.updatedAt || r.created) ? l : r));
    else if (l) v = b && same(b, l) ? null : l; // remoto apagou; local não mexeu → apaga
    else v = b && same(b, r) ? null : r; // local apagou; remoto não mexeu → apaga
    if (v) out.push(v);
  }
  return out;
}

/** Remove os campos só-do-aparelho antes de enviar. */
export function shareable(progress) {
  const p = { ...progress };
  for (const k of LOCAL_ONLY) delete p[k];
  return p;
}
