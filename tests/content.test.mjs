import { test } from "node:test";
import assert from "node:assert/strict";
import { COURSES } from "../src/lessons.js";
import { LEVELS } from "../src/levels-util.js";
import { PLACEMENT } from "../src/placement.js";

for (const lang of Object.keys(COURSES)) {
  const units = COURSES[lang].units;
  const lessons = units.flatMap((u) => u.lessons);

  test(`${lang}: ids de lição únicos`, () => {
    const ids = lessons.map((l) => l.id);
    assert.equal(new Set(ids).size, ids.length);
    for (const id of ids) assert.match(id, /^[a-z]{2}-\d+-\d+$/), assert.ok(id.startsWith(lang + "-"), id);
  });

  test(`${lang}: todos os níveis presentes e em ordem`, () => {
    // Unidades de preparação (ex.: alfabeto do russo) usam level "pre" e vêm antes do A1.
    const seen = [...new Set(units.map((u) => u.level).filter((l) => l !== "pre"))];
    assert.deepEqual(seen, LEVELS.map((l) => l.id));
  });

  test(`${lang}: vocabulário e frases bem formados`, () => {
    for (const l of lessons) {
      assert.ok(l.vocab.length >= 4, `${l.id}: vocabulário curto`);
      for (const v of l.vocab) assert.ok(v.length === 2 && v[0] && v[1], `${l.id}: par inválido`);
      assert.ok(l.sentences.length >= 2, `${l.id}: poucas frases`);
      for (const s of l.sentences) assert.ok(s.length >= 2 && s.every((x) => typeof x === "string" && x.trim()), `${l.id}: frase inválida`);
    }
  });

  test(`${lang}: teste de nível com 4 opções distintas por questão`, () => {
    for (const lv of LEVELS) {
      const qs = PLACEMENT[lang][lv.id];
      assert.ok(qs?.length >= 4, `${lv.id}: poucas questões`);
      for (const q of qs) assert.equal(new Set(q.o).size, 4, `${lv.id}: ${q.q}`);
    }
  });
}
