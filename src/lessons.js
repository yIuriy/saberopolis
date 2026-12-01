import { EXTRA } from "./lessons-extra.js";
import { EN_LEVELS } from "./levels-en.js";
import { DE_LEVELS } from "./levels-de.js";
import { ES } from "./lessons-es.js";
import { RU } from "./lessons-ru.js";

// Conteúdo base (funciona sem IA). Cada lição tem vocabulário [pt, alvo] e frases
// [pt, resposta principal, ...respostas alternativas aceitas].
// Unidades 3+ ficam em lessons-extra.js.
// A IA, quando disponível, cria exercícios extras a partir do tema e do vocabulário.

export const COURSES = {
  en: {
    name: "Inglês",
    flag: "EN",
    units: [
      {
        title: "Unidade 1 — Primeiros passos",
        lessons: [
          {
            id: "en-1-1",
            title: "Saudações",
            vocab: [["olá", "hello"], ["tchau", "goodbye"], ["obrigado", "thank you"], ["por favor", "please"], ["sim", "yes"], ["não", "no"]],
            sentences: [
              ["Olá, tudo bem?", "Hello, how are you?", "Hi, how are you?"],
              ["Obrigado, tchau!", "Thank you, goodbye!", "Thanks, goodbye!", "Thank you, bye!", "Thanks, bye!"],
              ["Bom dia", "Good morning"],
              ["Boa noite", "Good night", "Good evening"],
            ],
          },
          {
            id: "en-1-2",
            title: "Apresentação",
            vocab: [["eu", "I"], ["nome", "name"], ["meu", "my"], ["você", "you"], ["sou", "am"], ["de", "from"]],
            sentences: [
              ["Meu nome é Ana", "My name is Ana"],
              ["Eu sou do Brasil", "I am from Brazil", "I'm from Brazil"],
              ["Qual é o seu nome?", "What is your name?", "What's your name?"],
              ["Prazer em conhecer você", "Nice to meet you"],
            ],
          },
          {
            id: "en-1-3",
            title: "Comida",
            vocab: [["água", "water"], ["pão", "bread"], ["maçã", "apple"], ["café", "coffee"], ["leite", "milk"], ["arroz", "rice"]],
            sentences: [
              ["Eu bebo água", "I drink water"],
              ["Eu como pão", "I eat bread"],
              ["Ela come uma maçã", "She eats an apple"],
              ["Eu gosto de café", "I like coffee"],
            ],
          },
        ],
      },
      {
        title: "Unidade 2 — Dia a dia",
        lessons: [
          {
            id: "en-2-1",
            title: "Família",
            vocab: [["mãe", "mother"], ["pai", "father"], ["irmão", "brother"], ["irmã", "sister"], ["filho", "son"], ["filha", "daughter"]],
            sentences: [
              ["Esta é minha mãe", "This is my mother", "This is my mom"],
              ["Eu tenho um irmão", "I have a brother"],
              ["Meu pai é alto", "My father is tall", "My dad is tall"],
              ["Ela é minha irmã", "She is my sister", "She's my sister"],
            ],
          },
          {
            id: "en-2-2",
            title: "Números",
            vocab: [["um", "one"], ["dois", "two"], ["três", "three"], ["quatro", "four"], ["cinco", "five"], ["dez", "ten"]],
            sentences: [
              ["Eu tenho dois gatos", "I have two cats"],
              ["Ela tem três livros", "She has three books"],
              ["Nós somos cinco", "We are five", "There are five of us"],
              ["Eu tenho dez anos", "I am ten years old", "I'm ten years old", "I am ten"],
            ],
          },
        ],
      },
    ],
  },
  de: {
    name: "Alemão",
    flag: "DE",
    units: [
      {
        title: "Einheit 1 — Primeiros passos",
        lessons: [
          {
            id: "de-1-1",
            title: "Saudações",
            vocab: [["olá", "hallo"], ["tchau", "tschüss"], ["obrigado", "danke"], ["por favor", "bitte"], ["sim", "ja"], ["não", "nein"]],
            sentences: [
              ["Olá, tudo bem?", "Hallo, wie geht's?", "Hallo, wie geht es dir?"],
              ["Obrigado, tchau!", "Danke, tschüss!"],
              ["Bom dia", "Guten Morgen"],
              ["Boa noite", "Gute Nacht", "Guten Abend"],
            ],
          },
          {
            id: "de-1-2",
            title: "Apresentação",
            vocab: [["eu", "ich"], ["nome", "Name"], ["meu", "mein"], ["você", "du"], ["sou", "bin"], ["de", "aus"]],
            sentences: [
              ["Meu nome é Ana", "Mein Name ist Ana", "Ich heiße Ana"],
              ["Eu sou do Brasil", "Ich bin aus Brasilien", "Ich komme aus Brasilien"],
              ["Qual é o seu nome?", "Wie heißt du?", "Wie ist dein Name?"],
              ["Prazer em conhecer você", "Freut mich", "Schön, dich kennenzulernen"],
            ],
          },
          {
            id: "de-1-3",
            title: "Comida",
            vocab: [["água", "Wasser"], ["pão", "Brot"], ["maçã", "Apfel"], ["café", "Kaffee"], ["leite", "Milch"], ["arroz", "Reis"]],
            sentences: [
              ["Eu bebo água", "Ich trinke Wasser"],
              ["Eu como pão", "Ich esse Brot"],
              ["Ela come uma maçã", "Sie isst einen Apfel"],
              ["Eu gosto de café", "Ich mag Kaffee", "Ich trinke gern Kaffee"],
            ],
          },
        ],
      },
      {
        title: "Einheit 2 — Dia a dia",
        lessons: [
          {
            id: "de-2-1",
            title: "Família",
            vocab: [["mãe", "Mutter"], ["pai", "Vater"], ["irmão", "Bruder"], ["irmã", "Schwester"], ["filho", "Sohn"], ["filha", "Tochter"]],
            sentences: [
              ["Esta é minha mãe", "Das ist meine Mutter"],
              ["Eu tenho um irmão", "Ich habe einen Bruder"],
              ["Meu pai é alto", "Mein Vater ist groß"],
              ["Ela é minha irmã", "Sie ist meine Schwester"],
            ],
          },
          {
            id: "de-2-2",
            title: "Números",
            vocab: [["um", "eins"], ["dois", "zwei"], ["três", "drei"], ["quatro", "vier"], ["cinco", "fünf"], ["dez", "zehn"]],
            sentences: [
              ["Eu tenho dois gatos", "Ich habe zwei Katzen"],
              ["Ela tem três livros", "Sie hat drei Bücher"],
              ["Nós somos cinco", "Wir sind fünf"],
              ["Eu tenho dez anos", "Ich bin zehn Jahre alt", "Ich bin zehn"],
            ],
          },
        ],
      },
    ],
  },
};

for (const k of Object.keys(EXTRA)) COURSES[k].units.push(...EXTRA[k]);
// Unidades 1–5 formam o A1; as demais vêm com o nível marcado.
for (const k of Object.keys(COURSES)) for (const u of COURSES[k].units) u.level ??= "A1";
COURSES.en.units.push(...EN_LEVELS);
COURSES.de.units.push(...DE_LEVELS);
// Idiomas novos já vêm completos (A1–B2) num arquivo só.
COURSES.es = ES;
COURSES.ru = RU;

export function allLessons(lang) {
  return COURSES[lang].units.flatMap((u) => u.lessons);
}
