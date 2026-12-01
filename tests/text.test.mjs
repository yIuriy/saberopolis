import { test } from "node:test";
import assert from "node:assert/strict";
import { norm } from "../src/text.js";

test("pontuação, caixa e espaços não contam", () => {
  assert.equal(norm("  Hello,   how are YOU? "), norm("hello how are you"));
  assert.equal(norm("¿Cómo estás?", "es"), norm("como estas", "es"));
});

test("espanhol: acento não conta, ñ conta", () => {
  assert.equal(norm("canción", "es"), norm("cancion", "es"));
  assert.equal(norm("pingüino", "es"), norm("pinguino", "es"));
  assert.notEqual(norm("año", "es"), norm("ano", "es"));
});

test("sem idioma, acento conta (inglês/alemão)", () => {
  assert.notEqual(norm("schön"), norm("schon"));
  assert.equal(norm("Straße"), norm("strasse"));
});

test("russo: ё = е e acento tônico ignorado, й preservado", () => {
  assert.equal(norm("Ёлка", "ru"), norm("елка", "ru"));
  assert.equal(norm("моло́ко", "ru"), norm("молоко", "ru"));
  assert.notEqual(norm("мой", "ru"), norm("мои", "ru"));
});

import { ruTranslitMatch } from "../src/text.js";

test("russo em letras latinas: variações comuns contam", () => {
  const ok = [
    ["Привет!", "privet"],
    ["Меня зовут Анна", "menya zovut anna"],
    ["Меня зовут Анна", "menja zovut ana"],
    ["Я из Бразилии", "ya iz brazilii"],
    ["Я из Бразилии", "ja iz brazilii"],
    ["Хорошо", "khorosho"],
    ["Хорошо", "horosho"],
    ["Русский язык", "russkiy yazyk"],
    ["Русский язык", "russkij jazyk"],
    ["Щи", "shchi"],
    ["Щи", "schi"],
    ["Улица", "ulitsa"],
    ["Улица", "ulica"],
    ["Жена", "zhena"],
    ["Ещё", "eshche"],
    ["Ещё", "yeshchyo"],
  ];
  for (const [ru, lat] of ok) assert.ok(ruTranslitMatch(ru, lat), `${lat} ≠ ${ru}`);
});

test("russo em letras latinas: palavra errada continua errada", () => {
  assert.ok(!ruTranslitMatch("Привет", "poka"));
  assert.ok(!ruTranslitMatch("мама", "papa"));
  assert.ok(!ruTranslitMatch("Привет", "привет")); // cirílico não passa por aqui (usa a comparação normal)
});
