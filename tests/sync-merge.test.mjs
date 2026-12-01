import { test } from "node:test";
import assert from "node:assert/strict";
import { mergeProgress, mergePlans, shareable } from "../src/sync-merge.js";

const base = { done: { a: true }, xp: 10, city: { coins: 20, items: [1] }, streak: 2, lastDay: "2026-11-28", savedAt: 1 };

test("os dois aparelhos mudaram: lições somam, XP e moedas somam os ganhos", () => {
  const local = { done: { a: true, b: true }, xp: 20, city: { coins: 30, items: [1] }, streak: 3, lastDay: "2026-11-29", savedAt: 5, theme: "dark" };
  const remote = { done: { a: true, c: true }, xp: 15, city: { coins: 10, items: [1, 2] }, streak: 3, lastDay: "2026-11-30", savedAt: 9 };
  const m = mergeProgress(base, shareable(local), remote);
  assert.deepEqual(Object.keys(m.done).sort(), ["a", "b", "c"]);
  assert.equal(m.xp, 25);
  assert.deepEqual(m.city, { coins: 20, items: [1, 2] }); // construções do mais recente; moedas 20 + 10 - 10
  assert.equal(m.lastDay, "2026-11-30");
});

test("campos só do aparelho não são enviados", () => {
  const p = shareable({ theme: "dark", debug: true, course: "de", xp: 1 });
  assert.deepEqual(p, { xp: 1 });
});

test("sem base não conta XP duas vezes", () => {
  const same = { done: { a: true }, xp: 20, city: { coins: 30 } };
  const m = mergeProgress(null, same, { ...same, savedAt: 1 });
  assert.equal(m.xp, 20);
  assert.equal(m.city.coins, 30);
});

test("apagar progresso em um aparelho propaga", () => {
  const m = mergeProgress(base, { ...base, done: {}, xp: 0, savedAt: 3 }, base);
  assert.deepEqual(m.done, {});
  assert.equal(m.xp, 0);
});

test("primeira gravação normaliza o formato", () => {
  const m = mergeProgress(null, { done: {}, xp: 1 }, null);
  assert.equal(m.streak, 0);
  assert.equal(m.lastDay, null);
});

test("planos: apagado de um lado some, novo do outro entra", () => {
  const P = (id, v = 0) => ({ id, v, created: 1 });
  const out = mergePlans([P(1), P(2)], [P(1)], [P(1), P(2), P(3)]);
  assert.deepEqual(out.map((p) => p.id), [1, 3]);
});

test("planos: mudado nos dois lados vence o mais novo", () => {
  const b = { id: 1, t: "a", created: 1 };
  const out = mergePlans([b], [{ ...b, t: "local", updatedAt: 5 }], [{ ...b, t: "remoto", updatedAt: 9 }]);
  assert.equal(out[0].t, "remoto");
});
