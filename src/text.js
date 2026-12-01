// Normalização de respostas digitadas (sem dependências: testável no Node).
export const norm = (s, lang) =>
  fold(s.toLowerCase().replace(/[’`´]/g, "'").replace(/ß/g, "ss").replace(/[.,!?¿¡;:"'()\-«»—]/g, "").replace(/\s+/g, " ").trim(), lang);

/** Diferenças que não contam como erro em cada idioma. Espanhol: acentos (mas ñ conta). Russo: ё = е e acento tônico. */
export function fold(s, lang) {
  if (lang === "es") return s.normalize("NFD").replace(/[̀́̈]/g, "").normalize("NFC");
  if (lang === "ru") return s.replace(/ё/g, "е").normalize("NFD").replace(/́/g, "").normalize("NFC");
  return s;
}

// ---------- Russo em letras latinas ----------
// Quem não tem teclado cirílico pode digitar "privet" para "привет". Os dois lados viram uma forma
// latina "solta" e são comparados assim; variações comuns de transliteração contam como iguais.
const CYR = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh", з: "z", и: "i", й: "y", к: "k", л: "l", м: "m",
  н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "kh", ц: "ts", ч: "ch", ш: "sh", щ: "shch",
  ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
};

/** Tem letra latina? (aí vale tentar a transliteração) */
export const hasLatin = (s) => /[a-z]/i.test(s);

/** Forma latina canônica de um texto russo (cirílico ou já transliterado). */
export function ruLatin(s) {
  let t = norm(s, "ru").replace(/[ъь']/g, "");
  t = [...t].map((ch) => CYR[ch] ?? ch).join("");
  return t
    .replace(/shch|sch|shh|ssh/g, "§") // щ
    .replace(/zh/g, "ž").replace(/ch/g, "č").replace(/sh/g, "š") // protege dígrafos antes de mexer em c/h/j
    .replace(/kh|h/g, "x").replace(/x/g, "x") // х: kh, h ou x
    .replace(/tz|ts|c/g, "ц") // ц: ts, tz ou c
    .replace(/j/g, "y") // ja/jo/ju/j → ya/yo/yu/y
    .replace(/iy|yy|yi|ij/g, "y") // -ый/-ий: y, iy, yj…
    .replace(/ia/g, "ya").replace(/iu/g, "yu")
    .replace(/ye/g, "e").replace(/yo/g, "e") // е/ё às vezes escritos ye/yo
    .replace(/w/g, "v")
    .replace(/(.)\1+/g, "$1"); // letras dobradas: "russkiy" = "ruskiy"
}

/** Resposta em letras latinas bate com a esperada em cirílico? */
export const ruTranslitMatch = (expected, given) => hasLatin(given) && ruLatin(expected) === ruLatin(given);
