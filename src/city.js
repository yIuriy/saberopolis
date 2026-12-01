// Cidade em pixel art: estado, regras (moedas, população, eras), construção automática
// e desenho no canvas. Tudo é desenhado com retângulos em tiles de 32 px e ampliado com
// image-rendering: pixelated. Nenhuma imagem externa.

export const TILE = 32;
const HEAD = 72; // espaço acima do grid para prédios altos e céu

// ---------- Paleta e materiais ([base, luz, sombra]) ----------
const OUT = "#1a1c2c";
const SHADOW = "rgba(10,12,30,.28)";
const WARM = "#ffcd75";
const SKIN = ["#f2c09a", "#c98e64", "#8d5a3b"];
const M = {
  wood: ["#a0703c", "#c69c6d", "#6e4724"],
  plank: ["#c69c6d", "#e0bf8f", "#8b5a2b"],
  straw: ["#e6b450", "#ffd98a", "#b8862f"],
  stone: ["#94b0c2", "#c2d3dd", "#566c86"],
  brick: ["#b13e53", "#cf5a6d", "#7c2a3b"],
  plaster: ["#efe6d2", "#ffffff", "#c9bda3"],
  roofR: ["#b13e53", "#d8677a", "#7c2a3b"],
  roofS: ["#566c86", "#7c93ad", "#333c57"],
  white: ["#e9edf2", "#ffffff", "#b3bfcc"],
  concrete: ["#9aa3b5", "#c0c7d4", "#6b7489"],
  glass: ["#3b5dc9", "#73eff7", "#29366f"],
  leaf: ["#38b764", "#a7f070", "#257179"],
  metal: ["#5c6e8a", "#94b0c2", "#333c57"],
  water: ["#41a6f6", "#73eff7", "#3b5dc9"],
  sand: ["#d9b98c", "#efd7b0", "#a8865c"],
};

// ---------- Regras ----------
// Lição refeita rende bem menos; conversa com a IA tem limite diário.
export const COIN = { correct: 2, lesson: 10, redoCorrect: 1, redoLesson: 4, chatGood: 3, chatTry: 1, chatDailyCap: 30 };

export const ERAS = [
  { name: "Aldeia", cols: 10, rows: 7, sky: ["#41a6f6", "#bdeffa"], ground: "grass", next: { pop: 10, cost: 40 } },
  { name: "Vila Medieval", cols: 12, rows: 8, sky: ["#3b5dc9", "#9fd8f7"], ground: "path", next: { pop: 40, cost: 120 } },
  { name: "Reino", cols: 14, rows: 9, sky: ["#3b5dc9", "#c8e6f5"], ground: "path", next: { pop: 100, cost: 250 } },
  { name: "Cidade Industrial", cols: 16, rows: 10, sky: ["#6b7489", "#d6c7b0"], ground: "cobble", next: { pop: 200, cost: 450 } },
  { name: "Cidade Moderna", cols: 18, rows: 11, sky: ["#41a6f6", "#f7d9a8"], ground: "asphalt", next: { pop: 350, cost: 700 } },
  { name: "Metrópole", cols: 20, rows: 12, sky: ["#29366f", "#ef9f6a"], ground: "asphalt", next: { pop: 600, cost: 1000 } },
  { name: "Futuro", cols: 22, rows: 13, sky: ["#0e0f24", "#5d275d"], ground: "metal", next: { pop: 1000, cost: 1500 } },
  { name: "Colônia Espacial", cols: 24, rows: 14, sky: ["#000000", "#1a1c2c"], ground: "lunar", next: null },
];

// ---------- Primitivas de desenho ----------
// r(x, y, w, h, cor): retângulo relativo ao canto superior esquerdo do tile.
function box(r, x, y, w, h, m, outline = true) {
  if (outline) r(x - 1, y - 1, w + 2, h + 2, OUT);
  r(x, y, w, h, m[0]);
  r(x, y, w, 1, m[1]);
  r(x, y, 1, h, m[1]);
  r(x + w - 1, y, 1, h, m[2]);
  r(x, y + h - 1, w, 1, m[2]);
}
function gable(r, x, y, w, h, m) {
  const cx = x + w / 2;
  for (let i = 0; i < h; i++) {
    const half = Math.max(1, Math.round(((w / 2) * (i + 1)) / h));
    r(cx - half - 1, y + i, half * 2 + 2, 1, OUT);
    r(cx - half, y + i, half, 1, m[1]);
    r(cx, y + i, half, 1, m[0]);
    if (i % 3 === 2) r(cx - half, y + i, half * 2, 1, m[2]);
  }
  r(x - 1, y + h, w + 2, 1, OUT);
}
function circle(r, cx, cy, rad, m, outline = true) {
  for (let dy = -rad - 1; dy <= rad + 1; dy++) {
    const wo = Math.floor(Math.sqrt(Math.max(0, (rad + 1) ** 2 - dy * dy)));
    if (outline && wo > 0) r(cx - wo, cy + dy, wo * 2, 1, OUT);
  }
  for (let dy = -rad; dy <= rad; dy++) {
    const w = Math.floor(Math.sqrt(rad * rad - dy * dy));
    if (w <= 0) continue;
    r(cx - w, cy + dy, w * 2, 1, dy > rad / 3 ? m[2] : m[0]);
    if (dy < -rad / 4) r(cx - w, cy + dy, Math.max(1, w - 1), 1, m[1]);
  }
}
function line(r, x0, y0, x1, y1, c, t = 1) {
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
  let err = dx + dy;
  for (let n = 0; n < 200; n++) {
    r(x0, y0, t, t, c);
    if (x0 === x1 && y0 === y1) break;
    const e2 = 2 * err;
    if (e2 >= dy) { err += dy; x0 += sx; }
    if (e2 <= dx) { err += dx; y0 += sy; }
  }
}
function win(r, x, y, w, h, lit, frame = M.white) {
  r(x - 1, y - 1, w + 2, h + 2, frame[2]);
  r(x, y, w, h, lit ? WARM : "#29366f");
  r(x, y, 1, 1, lit ? "#fff3c4" : "#3b5dc9");
  if (w > 3) r(x + Math.floor(w / 2), y, 1, h, frame[2]);
  r(x - 1, y + h + 1, w + 2, 1, frame[1]);
}
const shadow = (r, x, y, w, h) => r(x, y, w, h, SHADOW);
// Variações por prédio: cada lote sorteia (de forma estável) uma destas paletas.
const ROOFS = [M.roofR, M.roofS, ["#38795b", "#56a37a", "#245540"], ["#8b5a2b", "#b07a45", "#5c3a1e"]];
const BRICKS = [M.brick, ["#8b5a2b", "#a87245", "#5c3a1e"], ["#c69c6d", "#ddb98d", "#8b6a44"], ["#6b7489", "#8b94a6", "#4a5468"]];
const FACADES = [M.concrete, M.sand, ["#b8a0c8", "#d4c2e0", "#8a72a0"], ["#9fc3b5", "#c0dccf", "#6f9585"]];
const GLASSES = [M.glass, ["#257179", "#73eff7", "#1a4a50"], ["#5d275d", "#c79ae0", "#3a173a"], ["#566c86", "#c2d3dd", "#333c57"]];
const AWNINGS = ["#b13e53", "#3b5dc9", "#38b764", "#ef7d57"];
// Pseudoaleatório estável por posição (janelas acesas etc.)
const hash = (a, b) => ((a * 73856093) ^ (b * 19349663)) >>> 0;

// ---------- Construções ----------
// draw(r, t): t = quadro da animação. smoke: [dx, dy] de onde sai fumaça.
export const BUILDINGS = {
  // Era 1 — Aldeia
  tree: { era: 0, name: "Árvore", cost: 5, pop: 0, draw(r) {
    shadow(r, 9, 26, 20, 4);
    box(r, 14, 17, 4, 12, M.wood);
    circle(r, 11, 15, 6, M.leaf); circle(r, 21, 15, 6, M.leaf); circle(r, 16, 10, 8, M.leaf);
    r(13, 6, 2, 2, M.leaf[1]); r(9, 13, 2, 1, M.leaf[1]); r(18, 12, 1, 1, "#b13e53"); r(12, 17, 1, 1, "#b13e53");
  } },
  hut: { era: 0, name: "Cabana", cost: 10, pop: 2, draw(r, t = 0, v = 0) {
    shadow(r, 7, 27, 24, 4);
    box(r, 6, 17, 20, 12, M.plank);
    for (let i = 0; i < 4; i++) r(10 + i * 4, 18, 1, 10, M.plank[2]);
    r(14, 21, 5, 8, OUT); r(15, 22, 3, 7, "#3b2414"); r(17, 25, 1, 1, WARM);
    gable(r, 3, 4, 26, 14, v % 2 ? ["#d9a441", "#f2c46b", "#a8792b"] : M.straw);
    for (let i = 0; i < 5; i++) line(r, 16, 5, 6 + i * 5, 17, M.straw[2]);
    r(15, 1, 2, 4, M.wood[2]); r(14, 2, 4, 1, M.wood[2]);
  } },
  fire: { era: 0, name: "Fogueira", cost: 15, pop: 3, smoke: [16, 10], draw(r, t) {
    shadow(r, 6, 24, 22, 5);
    box(r, 3, 22, 6, 3, M.wood); box(r, 23, 22, 6, 3, M.wood);
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; box(r, 15 + Math.cos(a) * 6, 23 + Math.sin(a) * 3, 3, 2, M.stone); }
    line(r, 11, 25, 21, 21, M.wood[2], 2); line(r, 11, 21, 21, 25, M.wood[0], 2);
    const f = t % 4, h = 9 + (f === 1 ? 2 : f === 3 ? -1 : 0);
    r(12, 22 - h + 3, 8, h - 3, "#b13e53"); r(13, 22 - h, 6, h, "#ef7d57"); r(14, 22 - h + 3, 4, h - 3, WARM); r(15, 22 - h + 6, 2, h - 6, "#fff3c4");
    r(12 + (t % 7), 10 - (t % 5), 1, 1, WARM); r(19 - (t % 6), 8 - (t % 4), 1, 1, "#ef7d57");
  } },
  farm: { era: 0, name: "Plantação", cost: 20, pop: 4, draw(r, t) {
    r(1, 5, 30, 25, OUT); r(2, 6, 28, 23, "#6e4724");
    for (let i = 0; i < 5; i++) {
      r(2, 8 + i * 4, 28, 1, "#8b5a2b");
      for (let j = 0; j < 7; j++) {
        const x = 3 + j * 4, y = 6 + i * 4, wheat = i % 2;
        r(x, y + 1, 1, 2, wheat ? M.straw[2] : M.leaf[2]); r(x + 1, y, 1, 3, wheat ? M.straw[0] : M.leaf[0]);
        r(x + 1, y - (((t >>> 2) + j) % 6 === 0 ? 1 : 0), 1, 1, wheat ? M.straw[1] : M.leaf[1]);
      }
    }
    for (let i = 0; i < 8; i++) { r(1 + i * 4, 3, 1, 4, M.wood[2]); r(1 + i * 4, 29, 1, 3, M.wood[2]); }
    r(1, 4, 30, 1, M.wood[1]);
    r(25, 0, 1, 10, M.wood[2]); r(22, 3, 7, 1, M.wood[2]); r(24, -2, 3, 3, M.straw[0]); r(24, 4, 3, 4, "#3b5dc9");
  } },

  // Era 2 — Vila Medieval
  well: { era: 1, name: "Poço", cost: 25, pop: 4, draw(r, t = 0, v = 0) {
    shadow(r, 9, 26, 20, 4);
    box(r, 9, 6, 2, 13, M.wood); box(r, 21, 6, 2, 13, M.wood);
    gable(r, 6, 0, 20, 7, ROOFS[v]);
    r(11, 9, 10, 1, M.wood[2]); r(16, 10, 1, 4 + (t % 8 < 4 ? 0 : 1), M.plank[1]); box(r, 14, 14 + (t % 8 < 4 ? 0 : 1), 4, 3, M.wood);
    box(r, 8, 18, 16, 10, M.stone);
    for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) r(9 + i * 4 + (j % 2) * 2, 20 + j * 3, 1, 2, M.stone[2]);
    r(9, 18, 14, 2, M.water[0]); r(10 + (t % 10), 18, 2, 1, M.water[1]);
  } },
  house: { era: 1, name: "Casa", cost: 35, pop: 6, smoke: [23, -3], draw(r, t = 0, v = 0) {
    shadow(r, 6, 27, 26, 4);
    box(r, 4, 12, 24, 17, M.plaster);
    const beam = M.wood[2];
    r(4, 12, 24, 1, beam); r(4, 20, 24, 1, beam);
    for (const x of [4, 10, 21, 27]) r(x, 12, 1, 17, beam);
    line(r, 4, 20, 10, 12, beam); line(r, 21, 12, 27, 20, beam);
    win(r, 6, 14, 3, 4, true, M.wood); win(r, 23, 14, 3, 4, false, M.wood); win(r, 6, 22, 3, 4, true, M.wood);
    r(5, 27, 5, 1, M.leaf[0]); r(6, 26, 1, 1, "#b13e53"); r(8, 26, 1, 1, WARM);
    box(r, 14, 21, 5, 8, M.wood); r(17, 25, 1, 1, WARM);
    box(r, 21, -4, 4, 9, M.brick);
    gable(r, 1, 0, 30, 12, ROOFS[v]);
    r(15, 4, 2, 3, OUT); r(15, 5, 2, 2, WARM);
  } },
  mill: { era: 1, name: "Moinho", cost: 50, pop: 8, draw(r, t) {
    shadow(r, 9, 27, 22, 4);
    for (let y = 4; y < 29; y++) {
      const w = 12 + Math.floor((y - 4) / 4);
      r(16 - w / 2 - 1, y, w + 2, 1, OUT);
      r(16 - w / 2, y, w, 1, M.plaster[0]); r(16 - w / 2, y, 2, 1, M.plaster[1]); r(16 + w / 2 - 2, y, 2, 1, M.plaster[2]);
    }
    r(9, 28, 14, 1, OUT);
    box(r, 14, 21, 4, 7, M.wood); win(r, 15, 12, 2, 3, true, M.wood);
    gable(r, 8, -5, 16, 9, M.roofS);
    const a0 = t * 0.12;
    for (let k = 0; k < 4; k++) {
      const a = a0 + (k * Math.PI) / 2, dx = Math.cos(a), dy = Math.sin(a), px = -dy, py = dx;
      line(r, 16, 0, 16 + dx * 16, dy * 16, M.wood[2]);
      for (let s = 5; s <= 15; s++) { r(16 + dx * s + px * 1.5, dy * s + py * 1.5, 1, 1, M.white[0]); r(16 + dx * s + px * 3, dy * s + py * 3, 1, 1, M.white[2]); }
    }
    box(r, 15, -1, 3, 3, M.wood);
  } },
  tower: { era: 1, name: "Torre", cost: 80, pop: 12, draw(r, t) {
    shadow(r, 10, 27, 22, 4);
    box(r, 8, -22, 16, 51, M.stone);
    for (let j = 0; j < 12; j++) { r(9, -19 + j * 4, 14, 1, M.stone[2]); for (let i = 0; i < 3; i++) r(11 + i * 5 + (j % 2) * 2, -22 + j * 4, 1, 3, M.stone[2]); }
    for (let i = 0; i < 4; i++) box(r, 7 + i * 5, -27, 3, 5, M.stone);
    box(r, 7, -23, 18, 2, M.stone);
    r(15, -14, 2, 6, OUT); r(15, 1, 2, 6, OUT); r(15, -12, 2, 1, WARM);
    r(11, 18, 10, 11, OUT); r(12, 19, 8, 10, "#3b2414");
    for (let i = 0; i < 3; i++) r(13 + i * 3, 19, 1, 10, M.metal[2]);
    r(12, 22, 8, 1, M.metal[2]); r(12, 18, 8, 1, M.stone[1]);
    r(16, -42, 1, 16, M.wood[2]);
    for (let i = 0; i < 9; i++) { const o = Math.round(Math.sin(t * 0.35 + i * 0.7)); r(17 + i, -41 + o, 1, 6, i < 2 ? "#7c2a3b" : "#b13e53"); r(17 + i, -41 + o, 1, 1, "#d8677a"); }
  } },

  // Era 3 — Cidade Industrial
  square: { era: 3, name: "Praça", cost: 160, pop: 22, draw(r, t) {
    r(1, 3, 30, 27, M.stone[2]);
    for (let j = 0; j < 7; j++) for (let i = 0; i < 8; i++) r(1 + i * 4 - (j % 2) * 2, 3 + j * 4, 3, 3, (hash(i, j) % 4) ? M.stone[0] : M.stone[1]);
    shadow(r, 9, 22, 16, 3);
    box(r, 8, 14, 16, 8, M.stone); r(9, 15, 14, 3, M.water[0]);
    r(10 + (t % 12), 15, 2, 1, M.water[1]); r(20 - (t % 9), 16, 1, 1, M.water[1]);
    box(r, 15, 6, 2, 9, M.stone);
    const j = t % 6;
    r(15, 3 - (j % 3), 2, 3, M.water[1]); r(13 - (j % 2), 6 + j, 1, 1, M.water[1]); r(18 + (j % 2), 6 + j, 1, 1, M.water[1]);
    for (const x of [3, 28]) { r(x, 6, 1, 14, OUT); r(x - 1, 3, 3, 3, OUT); r(x, 4, 1, 1, WARM); }
    box(r, 4, 25, 8, 2, M.wood); r(5, 27, 1, 2, OUT); r(10, 27, 1, 2, OUT);
    box(r, 21, 25, 8, 2, M.wood); r(22, 27, 1, 2, OUT); r(27, 27, 1, 2, OUT);
  } },
  brick: { era: 3, name: "Sobrado", cost: 180, pop: 28, smoke: [24, -24], draw(r, t = 0, v = 0) {
    shadow(r, 6, 27, 26, 4);
    box(r, 22, -23, 4, 8, M.brick);
    const B = BRICKS[v];
    box(r, 4, -14, 24, 43, B);
    for (let j = 0; j < 14; j++) for (let i = 0; i < 6; i++) r(5 + i * 4 + (j % 2) * 2, -12 + j * 3, 1, 1, B[2]);
    box(r, 3, -17, 26, 3, M.stone); box(r, 3, 5, 26, 1, M.stone);
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) win(r, 7 + i * 7, -10 + j * 9, 4, 5, hash(i, j + 3) % 3 !== 0);
    box(r, 13, 20, 6, 9, M.wood); r(14, 20, 4, 3, WARM); r(17, 25, 1, 1, WARM);
    r(11, 29, 10, 1, M.stone[1]); r(12, 28, 8, 1, M.stone[0]);
  } },
  factory: { era: 3, name: "Fábrica", cost: 240, pop: 38, smoke: [27, -26], draw(r) {
    shadow(r, 4, 27, 28, 4);
    box(r, 25, -24, 5, 53, M.brick);
    for (const y of [-20, -8, 4]) r(25, y, 5, 2, M.stone[2]);
    box(r, 2, 8, 22, 21, M.brick);
    for (let i = 0; i < 3; i++) {
      const x0 = 2 + i * 7;
      for (let j = 0; j < 6; j++) { r(x0 - 1, 7 - j, 8 - j, 1, OUT); r(x0, 7 - j, 6 - j, 1, M.roofS[j < 3 ? 0 : 1]); }
      r(x0 + 6, 2, 1, 6, M.glass[1]);
    }
    for (let i = 0; i < 3; i++) win(r, 4 + i * 7, 11, 4, 6, true, M.stone);
    box(r, 9, 20, 9, 9, M.metal);
    for (let i = 0; i < 4; i++) r(10, 22 + i * 2, 7, 1, M.metal[2]);
  } },
  station: { era: 3, name: "Estação", cost: 280, pop: 44, landmark: true, draw(r, t) {
    shadow(r, 3, 27, 29, 4);
    box(r, 11, -16, 10, 22, M.sand);
    gable(r, 10, -25, 12, 9, M.roofS);
    circle(r, 16, -8, 3, M.white);
    const a = t * 0.05;
    line(r, 16, -8, 16 + Math.cos(a) * 2, -8 + Math.sin(a) * 2, OUT); r(16, -10, 1, 2, OUT);
    box(r, 1, 4, 30, 25, M.sand);
    box(r, 0, 2, 32, 3, M.roofS);
    for (let i = 0; i < 3; i++) {
      const x = 4 + i * 9;
      r(x - 1, 10, 7, 14, OUT); r(x, 12, 5, 12, "#29366f"); r(x + 1, 11, 3, 1, "#29366f");
      r(x, 16, 5, 1, M.sand[2]); r(x + 2, 12, 1, 12, M.sand[2]); r(x, 12, 1, 3, WARM);
    }
    r(12, 24, 8, 5, OUT); r(13, 25, 6, 4, M.metal[0]);
    r(1, 28, 30, 1, M.sand[2]);
  } },

  // Era 4 — Metrópole
  park: { era: 5, name: "Parque", cost: 300, pop: 40, draw(r, t) {
    r(0, 2, 32, 28, M.leaf[0]);
    for (let i = 0; i < 20; i++) r(hash(i, 1) % 30, 3 + (hash(i, 2) % 26), 1, 1, i % 3 ? M.leaf[2] : M.leaf[1]);
    for (let y = 2; y < 30; y++) r(4 + Math.round(Math.sin(y / 5) * 4) + y / 3, y, 4, 1, M.sand[0]);
    for (let dy = -3; dy <= 3; dy++) { const w = Math.round(7 * Math.sqrt(1 - (dy * dy) / 16)); r(22 - w, 22 + dy, w * 2, 1, dy < 0 ? M.water[1] : M.water[0]); }
    r(19 + (t % 6), 22, 2, 1, "#ffffff");
    shadow(r, 22, 12, 9, 2); box(r, 25, 7, 2, 5, M.wood); circle(r, 26, 5, 4, M.leaf);
    shadow(r, 2, 26, 8, 2); box(r, 4, 21, 2, 5, M.wood); circle(r, 5, 18, 4, M.leaf);
    box(r, 12, 14, 7, 2, M.wood); r(13, 16, 1, 2, OUT); r(17, 16, 1, 2, OUT);
    for (let i = 0; i < 6; i++) r(hash(i, 9) % 28 + 2, 4 + (hash(i, 7) % 8), 1, 1, ["#b13e53", WARM, "#ffffff"][i % 3]);
  } },
  apartments: { era: 5, name: "Apartamentos", cost: 420, pop: 68, draw(r, t = 0, v = 0) {
    shadow(r, 5, 27, 27, 4);
    box(r, 18, -49, 7, 6, M.metal); r(19, -43, 1, 3, OUT); r(23, -43, 1, 3, OUT);
    const F = FACADES[v];
    box(r, 3, -40, 26, 69, F);
    for (let f = 0; f < 8; f++) {
      const y = -37 + f * 8;
      for (let i = 0; i < 3; i++) win(r, 6 + i * 8, y, 4, 4, (hash(i, f) + (t >>> 6)) % 4 !== 0, F);
      r(4, y + 6, 24, 1, F[2]);
      if (f % 2) { r(5, y + 5, 6, 1, M.metal[1]); r(21, y + 5, 6, 1, M.metal[1]); }
    }
    box(r, 12, 22, 8, 7, M.glass); r(16, 22, 1, 7, M.glass[2]);
  } },
  hospital: { era: 5, name: "Hospital", cost: 500, pop: 80, draw(r, t) {
    shadow(r, 4, 27, 28, 4);
    box(r, 2, -8, 28, 37, M.white);
    r(2, -8, 28, 3, "#41a6f6");
    box(r, 11, -18, 10, 10, M.white);
    r(15, -16, 2, 6, "#b13e53"); r(13, -14, 6, 2, "#b13e53");
    for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) { r(4 + i * 5, -3 + j * 7, 3, 4, M.glass[0]); r(4 + i * 5, -3 + j * 7, 1, 1, M.glass[1]); }
    box(r, 9, 20, 14, 2, M.concrete); box(r, 12, 22, 8, 7, M.glass);
    if (t % 16 < 8) r(26, 23, 2, 2, "#b13e53"); else r(26, 23, 2, 2, "#3b5dc9");
  } },
  skyscraper: { era: 5, name: "Arranha-céu", cost: 650, pop: 105, draw(r, t = 0, v = 0) {
    shadow(r, 7, 27, 25, 4);
    r(16, -72, 1, 12, M.metal[1]);
    r(15, -73, 3, 2, t % 12 < 6 ? "#ff4d4d" : "#7c2a3b");
    box(r, 10, -60, 12, 9, GLASSES[v]);
    box(r, 5, -52, 22, 81, GLASSES[v]);
    for (let y = -50; y < 28; y++) {
      if (y % 4 === 0) r(6, y, 20, 1, GLASSES[v][2]);
      for (let x = 6; x < 26; x++) if ((x + y + 200) % 14 < 2) r(x, y, 1, 1, GLASSES[v][1]);
    }
    for (let x = 10; x < 26; x += 5) r(x, -51, 1, 79, GLASSES[v][2]);
    box(r, 12, 22, 8, 7, M.metal);
  } },

  // Era 5 — Futuro
  turbine: { era: 6, name: "Turbina", cost: 600, pop: 90, draw(r, t) {
    shadow(r, 8, 27, 22, 4);
    box(r, 9, 25, 14, 4, M.concrete);
    for (let y = -50; y < 25; y++) { const w = 3 + Math.floor((y + 50) / 25); r(16 - w / 2 - 1, y, w + 2, 1, OUT); r(16 - w / 2, y, w, 1, M.white[0]); r(16 - w / 2, y, 1, 1, M.white[1]); }
    box(r, 12, -55, 10, 5, M.white);
    const a0 = t * 0.18;
    for (let k = 0; k < 3; k++) {
      const a = a0 + (k * 2 * Math.PI) / 3;
      line(r, 12, -53, 12 + Math.cos(a) * 21, -53 + Math.sin(a) * 21, OUT, 2);
      line(r, 12, -53, 12 + Math.cos(a) * 20, -53 + Math.sin(a) * 20, M.white[1]);
    }
    box(r, 11, -54, 3, 3, M.metal);
  } },
  garden: { era: 6, name: "Jardim Suspenso", cost: 700, pop: 110, draw(r, t) {
    shadow(r, 4, 27, 28, 4);
    for (let i = 0; i < 5; i++) {
      const x = 2 + i * 2, w = 28 - i * 4, y = 22 - i * 10;
      box(r, x, y, w, 8, M.white);
      r(x, y - 2, w, 3, M.leaf[0]); r(x, y - 2, w, 1, M.leaf[1]);
      for (let k = 0; k < w; k += 3) r(x + k, y + 1, 1, 2 + (hash(k, i) % 4), M.leaf[2]);
      for (let k = 2; k < w - 2; k += 6) r(x + k, y + 3, 3, 3, (hash(k, i) % 3) ? WARM : M.glass[1]);
    }
    for (let y = -16; y < 30; y++) if ((y + t) % 5 !== 0) r(29, y, 2, 1, M.water[(y + t) % 3 === 0 ? 1 : 0]);
    circle(r, 16, -24, 4, M.leaf);
  } },
  glass: { era: 6, name: "Torre de Vidro", cost: 850, pop: 140, draw(r, t = 0, v = 0) {
    shadow(r, 7, 27, 25, 4);
    for (let j = 0; j < 92; j++) {
      const y = 28 - j, w = 22 - Math.floor(j / 8) * 2;
      if (w < 4) break;
      const x = 16 - w / 2;
      r(x - 1, y, w + 2, 1, OUT);
      r(x, y, w, 1, GLASSES[(v + 1) % 4][0]); r(x, y, 2, 1, GLASSES[(v + 1) % 4][1]); r(x + w - 2, y, 2, 1, GLASSES[(v + 1) % 4][2]);
      if (j % 6 === 0) r(x, y, w, 1, (Math.floor(j / 6) + (t >>> 1)) % 6 === 0 ? "#f4f4f4" : "#73eff7");
    }
    r(15, -70, 2, 6, "#a7f070"); r(16, -76, 1, 6, M.metal[1]);
  } },
  dome: { era: 6, name: "Domo", cost: 1000, pop: 165, draw(r, t) {
    shadow(r, 2, 27, 30, 4);
    const R = 15;
    for (let dy = -R - 1; dy <= 0; dy++) { const w = Math.floor(Math.sqrt((R + 1) ** 2 - dy * dy)); r(16 - w, 20 + dy, w * 2, 1, OUT); }
    for (let dy = -R; dy <= 0; dy++) {
      const w = Math.floor(Math.sqrt(R * R - dy * dy));
      r(16 - w, 20 + dy, w * 2, 1, "rgba(115,239,247,.55)");
      if (dy % 5 === 0) r(16 - w, 20 + dy, w * 2, 1, M.metal[1]);
    }
    for (const k of [-10, -5, 0, 5, 10]) for (let dy = -R; dy <= 0; dy++) { const w = Math.sqrt(R * R - dy * dy); r(16 + Math.round((k / R) * w), 20 + dy, 1, 1, M.metal[1]); }
    circle(r, 11, 15, 3, M.leaf, false); circle(r, 20, 13, 4, M.leaf, false); r(10, 18, 1, 2, M.wood[2]); r(20, 17, 1, 3, M.wood[2]);
    r(9, 8 + (t % 3), 2, 1, "#ffffff"); r(8, 10, 1, 3, "#ffffff");
    box(r, 0, 20, 32, 9, M.metal);
    for (let i = 0; i < 6; i++) r(3 + i * 5, 23, 3, 2, (i + (t >>> 2)) % 6 === 0 ? "#a7f070" : M.glass[1]);
  } },

  // Era 3 — Reino
  market: { era: 2, name: "Mercado", cost: 90, pop: 14, draw(r, t) {
    shadow(r, 3, 27, 29, 4);
    const tents = [[1, "#b13e53"], [11, "#3b5dc9"], [21, "#38b764"]];
    for (const [x, c] of tents) {
      box(r, x + 1, 17, 1, 11, M.wood); box(r, x + 8, 17, 1, 11, M.wood);
      for (let i = 0; i < 7; i++) { const w = 2 + i; r(x + 5 - w / 2 - 1, 10 + i, w + 2, 1, OUT); for (let k = 0; k < w; k++) r(x + 5 - w / 2 + k, 10 + i, 1, 1, (k + i) % 2 ? c : "#f4f4f4"); }
      r(x, 17, 10, 1, OUT);
      box(r, x + 2, 22, 6, 3, M.plank); r(x + 3, 21, 1, 1, ["#ef7d57", "#ffcd75", "#a7f070"][(x + (t >>> 4)) % 3]); r(x + 5, 21, 1, 1, "#b13e53");
    }
    box(r, 27, 25, 4, 4, M.wood); r(27, 26, 4, 1, M.metal[2]);
  } },
  tavern: { era: 2, name: "Taverna", cost: 110, pop: 18, smoke: [8, -14], draw(r, t = 0, v = 0) {
    shadow(r, 5, 27, 27, 4);
    box(r, 6, -13, 4, 8, M.stone);
    box(r, 3, 6, 26, 23, M.plaster);
    box(r, 2, -2, 28, 9, M.plaster);
    const beam = M.wood[2];
    for (const y of [-2, 6, 14]) r(2, y, 28, 1, beam);
    for (const x of [2, 9, 16, 23, 29]) r(x, -2, 1, 31, beam);
    gable(r, 0, -12, 32, 11, ROOFS[(v + 1) % 4]);
    for (let i = 0; i < 3; i++) win(r, 4 + i * 7, 0, 3, 4, true, M.wood);
    win(r, 4, 16, 3, 4, true, M.wood); win(r, 24, 16, 3, 4, true, M.wood);
    box(r, 13, 19, 6, 10, M.wood); r(17, 24, 1, 1, WARM);
    r(20, 9, 6, 1, M.wood[2]); const sw = Math.round(Math.sin(t * 0.2));
    r(22 + sw, 10, 1, 2, OUT); r(25 + sw, 10, 1, 2, OUT); box(r, 21 + sw, 12, 6, 4, M.plank); r(23 + sw, 13, 2, 2, "#b13e53");
    box(r, 27, 24, 4, 5, M.wood); r(27, 26, 4, 1, M.metal[2]);
  } },
  castle: { era: 2, name: "Castelo", cost: 150, pop: 25, landmark: true, monument: true, draw(r, t) {
    shadow(r, 2, 27, 30, 4);
    box(r, 7, -26, 18, 55, M.stone);
    for (let j = 0; j < 13; j++) for (let i = 0; i < 4; i++) r(8 + i * 4 + (j % 2) * 2, -24 + j * 4, 1, 1, M.stone[2]);
    for (let i = 0; i < 4; i++) box(r, 7 + i * 5, -31, 3, 5, M.stone);
    for (const x of [1, 24]) {
      box(r, x, -18, 7, 47, M.stone);
      r(x, -6, 7, 1, M.stone[2]); r(x, 8, 7, 1, M.stone[2]);
      gable(r, x - 1, -30, 9, 12, M.roofR);
      r(x + 3, -8, 1, 4, OUT); r(x + 3, 4, 1, 4, OUT);
    }
    r(14, -14, 4, 6, OUT); r(15, -13, 2, 4, WARM);
    r(11, 16, 10, 13, OUT); r(12, 17, 8, 12, "#3b2414");
    for (let i = 0; i < 3; i++) r(13 + i * 3, 17, 1, 12, M.metal[2]);
    r(16, -46, 1, 15, M.wood[2]);
    for (let i = 0; i < 8; i++) { const o = Math.round(Math.sin(t * 0.3 + i * 0.7)); r(17 + i, -45 + o, 1, 5, "#3b5dc9"); r(17 + i, -43 + o, 1, 1, WARM); }
  } },
  cathedral: { era: 2, name: "Catedral", cost: 200, pop: 30, landmark: true, monument: true, draw(r) {
    shadow(r, 3, 27, 29, 4);
    box(r, 3, -2, 26, 31, M.stone);
    gable(r, 2, -12, 28, 10, M.roofS);
    box(r, 12, -40, 8, 40, M.stone);
    gable(r, 11, -62, 10, 22, M.roofS);
    r(15, -66, 2, 5, WARM); r(14, -64, 4, 1, WARM);
    circle(r, 16, -24, 3, ["#5d275d", "#ffcd75", "#3b5dc9"]);
    for (const x of [5, 23]) { r(x - 1, 2, 5, 12, OUT); r(x, 4, 3, 10, "#5d275d"); r(x, 6, 3, 2, "#3b5dc9"); r(x + 1, 3, 1, 1, "#5d275d"); r(x, 10, 3, 1, "#ffcd75"); }
    r(12, 15, 8, 14, OUT); r(13, 17, 6, 12, M.wood[0]); r(14, 16, 4, 1, M.wood[0]); r(16, 17, 1, 12, M.wood[2]);
  } },

  // Era 5 — Cidade Moderna
  shop: { era: 4, name: "Loja", cost: 260, pop: 38, draw(r, t = 0, v = 0) {
    shadow(r, 3, 27, 29, 4);
    box(r, 2, 4, 28, 25, M.sand);
    box(r, 2, 0, 28, 5, M.white);
    for (let i = 0; i < 7; i++) r(4 + i * 4, 2, 2, 1, (i + (t >>> 3)) % 7 === 0 ? "#ffcd75" : "#b13e53");
    for (let i = 0; i < 14; i++) r(1 + i * 2, 9, 2, 3, i % 2 ? AWNINGS[v] : "#f4f4f4");
    r(1, 12, 28, 1, "#7c2a3b");
    box(r, 4, 14, 14, 10, M.glass); r(5, 20, 12, 3, "#ffcd75"); r(7, 18, 3, 2, "#ef7d57"); r(12, 17, 3, 3, "#a7f070");
    box(r, 21, 14, 6, 15, M.glass); r(24, 14, 1, 15, M.glass[2]);
  } },
  cinema: { era: 4, name: "Cinema", cost: 300, pop: 46, draw(r, t) {
    shadow(r, 3, 27, 29, 4);
    box(r, 2, -10, 28, 39, M.brick);
    box(r, 22, -26, 6, 30, ["#5d275d", "#8b3f8b", "#3a173a"]);
    for (let i = 0; i < 5; i++) r(24, -23 + i * 5, 2, 3, (i + (t >>> 2)) % 5 === 0 ? "#f4f4f4" : WARM);
    box(r, 1, 6, 30, 6, M.white);
    for (let i = 0; i < 14; i++) r(2 + i * 2, 6, 1, 1, (i + t) % 3 === 0 ? "#ffcd75" : "#b13e53");
    for (let i = 0; i < 14; i++) r(2 + i * 2, 11, 1, 1, (i + t + 1) % 3 === 0 ? "#ffcd75" : "#b13e53");
    r(4, 8, 22, 2, OUT); for (let i = 0; i < 6; i++) r(5 + i * 4, 8, 2, 2, "#f4f4f4");
    box(r, 4, 16, 5, 8, M.white); r(5, 17, 3, 6, "#3b5dc9");
    box(r, 23, 16, 5, 8, M.white); r(24, 17, 3, 6, "#38b764");
    box(r, 11, 17, 10, 12, M.glass); r(16, 17, 1, 12, M.glass[2]);
  } },
  housing: { era: 4, name: "Conjunto", cost: 340, pop: 54, draw(r, t = 0, v = 0) {
    shadow(r, 4, 27, 28, 4);
    box(r, 2, -22, 28, 51, FACADES[(v + 1) % 4]);
    for (let f = 0; f < 5; f++) {
      const y = -19 + f * 9;
      for (let i = 0; i < 4; i++) win(r, 4 + i * 7, y, 4, 4, (hash(i, f + 11) + (t >>> 7)) % 3 !== 0, FACADES[(v + 1) % 4]);
      r(3, y + 7, 26, 1, M.metal[1]); for (let k = 0; k < 13; k++) r(3 + k * 2, y + 6, 1, 1, M.metal[2]);
    }
    box(r, 12, 23, 8, 6, M.wood);
    r(2, -24, 28, 2, FACADES[(v + 1) % 4][2]);
  } },
  school: { era: 4, name: "Escola", cost: 380, pop: 60, draw(r, t) {
    shadow(r, 2, 27, 30, 4);
    box(r, 1, -6, 30, 35, M.brick);
    box(r, 0, -8, 32, 3, M.white);
    box(r, 12, -18, 8, 11, M.brick); gable(r, 11, -24, 10, 6, M.roofS);
    circle(r, 16, -13, 2, M.white); r(16, -14, 1, 1, OUT);
    for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) if (!(j === 1 && (i === 1 || i === 2))) win(r, 3 + i * 7, -2 + j * 11, 5, 5, true, M.white);
    box(r, 12, 18, 8, 11, M.wood); r(16, 18, 1, 11, M.wood[2]);
    r(27, -30, 1, 22, M.metal[1]);
    for (let i = 0; i < 6; i++) { const o = Math.round(Math.sin(t * 0.3 + i)); r(28 + (i > 3 ? 0 : 0) , -30 + o, 4, 1, i < 2 ? "#38b764" : i < 4 ? "#ffcd75" : "#3b5dc9"); }
  } },

  // Era 8 — Colônia Espacial
  habitat: { era: 7, name: "Habitat", cost: 1100, pop: 185, draw(r, t) {
    shadow(r, 2, 27, 30, 4);
    box(r, 2, 12, 12, 16, M.white); box(r, 18, 6, 12, 22, M.white);
    r(13, 18, 6, 4, OUT); r(13, 19, 6, 2, M.metal[1]);
    for (let dy = -6; dy <= 0; dy++) { const w = Math.floor(Math.sqrt(36 - dy * dy)); r(8 - w, 12 + dy, w * 2, 1, M.white[dy < -3 ? 1 : 0]); }
    for (let dy = -6; dy <= 0; dy++) { const w = Math.floor(Math.sqrt(36 - dy * dy)); r(24 - w, 6 + dy, w * 2, 1, M.white[dy < -3 ? 1 : 0]); }
    for (const [x, y] of [[5, 16], [9, 16], [21, 10], [25, 10], [21, 18], [25, 18]]) { circle(r, x, y, 1, ["#73eff7", "#ffffff", "#3b5dc9"]); }
    r(2, 24, 12, 1, "#ef7d57"); r(18, 24, 12, 1, "#ef7d57");
    r(24, -4, 1, 4, M.metal[1]); r(23, -5, 3, 1, (t % 10 < 5) ? "#ff4d4d" : "#7c2a3b");
  } },
  antenna: { era: 7, name: "Antena", cost: 900, pop: 150, draw(r, t) {
    shadow(r, 6, 27, 24, 4);
    box(r, 10, 22, 12, 7, M.metal);
    box(r, 14, 6, 4, 16, M.white);
    const tilt = Math.round(Math.sin(t * 0.04) * 3);
    for (let dy = -9; dy <= 3; dy++) { const w = Math.floor(Math.sqrt(Math.max(0, 100 - (dy + 3) ** 2)) * (dy < -6 ? 0.7 : 1)); r(16 - w + tilt, 4 + dy, w * 2, 1, dy > 0 ? M.white[2] : M.white[0]); }
    r(6 + tilt, 3, 20, 1, OUT);
    line(r, 16 + tilt, 0, 16 + tilt * 2, -10, M.metal[2]);
    r(15 + tilt * 2, -12, 3, 3, (t % 8) < 4 ? "#a7f070" : "#257179");
    if (t % 20 < 6) for (let k = 1; k < 4; k++) r(16 + tilt * 2 - k * 2, -14 - k * 3, k * 4, 1, "rgba(167,240,112,.6)");
  } },
  greenhouse: { era: 7, name: "Estufa", cost: 1300, pop: 220, draw(r, t) {
    shadow(r, 1, 27, 31, 4);
    for (const [cx, R] of [[9, 8], [23, 8], [16, 11]]) {
      for (let dy = -R - 1; dy <= 0; dy++) { const w = Math.floor(Math.sqrt((R + 1) ** 2 - dy * dy)); r(cx - w, 24 + dy, w * 2, 1, OUT); }
      for (let dy = -R; dy <= 0; dy++) { const w = Math.floor(Math.sqrt(R * R - dy * dy)); r(cx - w, 24 + dy, w * 2, 1, "rgba(115,239,247,.5)"); }
      for (let k = -R + 2; k < R - 1; k += 3) { const h = 2 + (hash(k + cx, 3) % (R - 2)); r(cx + k, 24 - h, 2, h, M.leaf[(k + cx) % 3 === 0 ? 1 : 0]); }
      r(cx - 2, 24 - R + 1, 2, 1, "#ffffff");
    }
    box(r, 0, 24, 32, 5, M.metal);
    for (let i = 0; i < 8; i++) r(2 + i * 4, 26, 2, 1, (i + (t >>> 2)) % 8 === 0 ? "#a7f070" : "#257179");
  } },
  rocket: { era: 7, name: "Foguete", cost: 1500, pop: 260, draw(r, t) {
    shadow(r, 2, 27, 30, 4);
    box(r, 2, 24, 28, 5, M.concrete);
    box(r, 24, -50, 3, 74, M.metal);
    for (let y = -48; y < 24; y += 6) { line(r, 24, y, 21, y + 6, M.metal[2]); }
    for (let y = -44; y < 18; y++) { const w = y < -38 ? Math.max(1, Math.floor((y + 44) * 1.2)) : 8; r(14 - w / 2 - 1, y, w + 2, 1, OUT); r(14 - w / 2, y, w, 1, M.white[0]); r(14 - w / 2, y, 1, 1, M.white[1]); }
    r(10, -20, 8, 2, "#b13e53"); r(10, 4, 8, 2, "#b13e53");
    circle(r, 14, -28, 2, ["#73eff7", "#ffffff", "#3b5dc9"]);
    for (const s of [-1, 1]) { const x0 = s < 0 ? 6 : 18; r(x0, 10, 4, 8, OUT); r(x0 + (s < 0 ? 1 : 0), 11, 3, 7, "#b13e53"); }
    r(11, 18, 6, 3, M.metal[2]);
    const f = t % 4;
    for (let i = 0; i < 3; i++) r(9 + (hash(i, t) % 10), 21 + (i + f) % 3, 2, 2, ["#c2c9d1", "#94b0c2", "#f4f4f4"][i]);
  } },
};

export const DEMOLISH = "demolish";

// ---------- Estado e regras ----------
export function newCity() {
  const c = { coins: 25, era: 0, items: [], v: 3 };
  anchor(c);
  return c;
}
export const population = (city) => city.items.reduce((s, it) => s + (BUILDINGS[it.t]?.pop || 0), 0);
// Só construções da era atual (as antigas são reformadas, não construídas de novo).
export const available = (city) => Object.entries(BUILDINGS).filter(([, b]) => b.era === city.era);
export const at = (city, x, y) => city.items.find((it) => it.x === x && it.y === y);

export function canAdvance(city) {
  const next = ERAS[city.era].next;
  if (!next) return { ok: false, reason: "Era final alcançada" };
  const pop = population(city);
  if (pop < next.pop) return { ok: false, reason: `Precisa de ${next.pop} habitantes (tem ${pop})` };
  if (city.coins < next.cost) return { ok: false, reason: `Custa ${next.cost} moedas` };
  return { ok: true };
}
/** Avança de era. O terreno cresce e a cidade existente é recentralizada. */
export function advance(city) {
  if (!canAdvance(city).ok) return false;
  const a = ERAS[city.era];
  city.coins -= a.next.cost;
  city.era++;
  const b = ERAS[city.era];
  const dx = Math.floor((b.cols - a.cols) / 2), dy = Math.floor((b.rows - a.rows) / 2);
  for (const it of city.items) { it.x += dx; it.y += dy; }
  anchor(city);
  city.ax += dx; city.ay += dy;
  return true;
}

// ---------- Reformas ----------
// Cada construção guarda a era do seu visual (it.v). Quando a cidade muda de era, as antigas
// entram em obra aos poucos (it.rs = rodadas restantes) e passam a ter o visual equivalente
// da era atual: mesmo "porte" (posição por custo entre as construções da era). Habitantes e
// valor continuam os da construção original.
const tierList = (era) => Object.entries(BUILDINGS).filter(([, b]) => b.era === era && b.pop > 0 && !b.monument).sort((a, b) => a[1].cost - b[1].cost).map(([k]) => k);
export function equivalent(type, era) {
  const b = BUILDINGS[type];
  if (!b || b.pop === 0 || b.monument || era <= b.era) return type;
  const list = tierList(era), i = tierList(b.era).indexOf(type);
  return list[Math.min(Math.max(i, 0), list.length - 1)] || type;
}
const lookEra = (it) => it.v ?? BUILDINGS[it.t]?.era ?? 0;
/** Tipo cujo desenho aparece no mapa. */
export const shownType = (it) => equivalent(it.t, lookEra(it));
const needsReno = (city, it) => { const b = BUILDINGS[it.t]; return b && b.pop > 0 && !b.monument && lookEra(it) < city.era; };

/**
 * Uma rodada de obras (chamada a cada lição/mensagem que rende moedas): termina as obras em
 * andamento e começa novas em ~1/3 das construções desatualizadas, do centro para fora.
 * Devolve {done, started}.
 */
export function tick(city, rounds = 1) {
  let done = 0, started = 0;
  const [ax, ay] = anchor(city);
  for (let n = 0; n < rounds; n++) {
    for (const it of city.items) if (it.rs) { it.rs--; if (!it.rs) { delete it.rs; it.v = city.era; done++; } }
    const todo = city.items.filter((it) => !it.rs && needsReno(city, it))
      .sort((a, b) => Math.hypot(a.x - ax, a.y - ay) - Math.hypot(b.x - ax, b.y - ay));
    for (const it of todo.slice(0, Math.max(1, Math.ceil(todo.length / 3)))) { it.rs = 1; started++; }
  }
  return { done, started };
}
export const renovating = (city) => city.items.filter((it) => it.rs).length;
export const outdated = (city) => city.items.filter((it) => needsReno(city, it)).length;

// Altura do desenho de cada tipo (para o andaime cobrir o prédio inteiro).
const topCache = {};
function spriteTop(type) {
  if (topCache[type] != null) return topCache[type];
  const c = document.createElement("canvas");
  c.width = TILE + 8; c.height = TILE + HEAD + 8;
  const g = c.getContext("2d");
  BUILDINGS[type].draw(painter(g, 4, HEAD + 4), 0, 0);
  const d = g.getImageData(0, 0, c.width, c.height).data;
  let top = c.height;
  for (let y = 0; y < c.height && top === c.height; y++) for (let x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3] > 0) { top = y; break; }
  return (topCache[type] = Math.min(4, top - HEAD - 4));
}
// Andaime com lona, tapume listrado e (eras modernas) guindaste com gancho balançando.
function scaffold(r, top, era, t, v) {
  const y0 = Math.max(top - 2, -60), pole = era >= 3 ? "#94b0c2" : "#8b5a2b";
  r(3, y0 + 4, 26, 28 - y0 - 4, "rgba(56,183,100,.35)");
  for (let x = 3; x <= 28; x += 5) r(x, y0, 1, 29 - y0, pole);
  for (let y = y0 + 2; y < 28; y += 6) { r(2, y, 28, 1, pole); r(4, y + 1, 24, 1, "rgba(26,28,44,.35)"); }
  for (let y = y0 + 2; y + 6 < 28; y += 12) { for (let k = 0; k < 6; k++) r(4 + k * 4, y + k, 1, 1, pole); }
  for (let i = 0; i < 8; i++) r(1 + i * 4, 27, 4, 3, i % 2 ? "#f4f4f4" : "#ef7d57");
  r(1, 26, 31, 1, OUT);
  // Operário
  const wx = 8 + ((t >>> 2) + v * 3) % 14, wy = y0 + 2 + 6 * (v % Math.max(1, Math.floor((26 - y0) / 6)));
  r(wx, wy - 4, 2, 1, WARM); r(wx, wy - 3, 2, 1, SKIN[v % 3]); r(wx, wy - 2, 2, 2, "#ef7d57");
  if (era >= 3) {
    const cy = y0 - 18;
    r(25, cy, 2, 29 - cy, "#ffcd75");
    for (let y = cy + 2; y < 28; y += 3) r(25 + (y % 2), y, 1, 1, OUT);
    r(4, cy, 30, 2, "#ffcd75"); r(27, cy + 2, 4, 3, OUT);
    const hx = 8 + Math.round(Math.sin(t * 0.05 + v) * 4), hy = cy + 8 + Math.round(Math.sin(t * 0.08) * 2);
    r(hx, cy + 2, 1, hy - cy - 2, OUT); r(hx - 2, hy, 5, 3, "#566c86");
  } else {
    r(26, y0 - 6, 1, 8, M.wood[2]); r(22, y0 - 6, 5, 1, M.wood[2]); r(22, y0 - 5, 1, 4 + (t >>> 3) % 3, M.plank[1]);
  }
}

/**
 * Depuração: muda de era sem custo, para frente ou para trás. O terreno cresce/encolhe
 * mantendo o centro. Ao voltar, somem as construções que não cabem no terreno menor ou que
 * pertencem a eras posteriores. Devolve quantas foram removidas.
 */
export function setEra(city, era) {
  era = Math.max(0, Math.min(ERAS.length - 1, era));
  anchor(city);
  while (city.era !== era) {
    const a = ERAS[city.era], up = era > city.era, b = ERAS[city.era + (up ? 1 : -1)];
    const big = up ? b : a, small = up ? a : b, sign = up ? 1 : -1;
    const dx = sign * Math.floor((big.cols - small.cols) / 2), dy = sign * Math.floor((big.rows - small.rows) / 2);
    for (const it of city.items) { it.x += dx; it.y += dy; }
    city.ax += dx; city.ay += dy;
    city.era += up ? 1 : -1;
  }
  const e = ERAS[city.era], before = city.items.length;
  city.items = city.items.filter((it) => it.x > 0 && it.y > 0 && it.x < e.cols - 1 && it.y < e.rows - 1 && BUILDINGS[it.t].era <= city.era && !isRoad(city, it.x, it.y));
  return before - city.items.length;
}

/** Ação num tile: constrói o tipo escolhido ou demole. Devolve mensagem para o usuário. */
export function act(city, tool, x, y) {
  const here = at(city, x, y);
  if (tool === DEMOLISH) {
    if (!here) return "Nada para demolir aqui.";
    const b = BUILDINGS[here.t];
    const back = Math.floor(b.cost / 2);
    city.items = city.items.filter((it) => it !== here);
    city.coins += back;
    return `${b.name} demolida. +${back} moedas.`;
  }
  if (isRing(city, x, y)) return `${RING_NAMES[city.era]}: área reservada da era.`;
  if (isRoad(city, x, y) && tool !== DEMOLISH) return "Aqui passa uma rua. Escolha um lote ao lado.";
  const b = BUILDINGS[tool];
  if (!b) return here ? BUILDINGS[here.t].name : "Escolha uma construção abaixo.";
  if (here) return "Este terreno já está ocupado.";
  if (city.coins < b.cost) return `Faltam ${b.cost - city.coins} moedas. Faça lições para ganhar mais.`;
  city.coins -= b.cost;
  city.items.push({ x, y, t: tool });
  return `${b.name} construída! +${b.pop} habitantes.`;
}

/** Melhor lote livre: perto do centro e colado numa rua (a cidade cresce em quarteirões). */
function freeSpot(city) {
  const e = ERAS[city.era], L = layout(city);
  let best = null, bd = Infinity;
  for (let y = 1; y < e.rows - 1; y++)
    for (let x = 1; x < e.cols - 1; x++) {
      if (at(city, x, y) || isRoad(city, x, y)) continue;
      const d = lotScore(city, L, x, y);
      if (d < bd) { bd = d; best = { x, y }; }
    }
  return best;
}

/**
 * Construção automática: gasta as moedas sozinha.
 * Ordem: avança de era quando possível; se já tem população para a próxima era, guarda
 * moedas; senão junta moedas para a construção da era atual menos repetida. Sem espaço,
 * troca a construção mais fraca por uma melhor. Devolve a lista do que foi feito.
 */
export function autoBuild(city, opts = {}) {
  const log = [];
  // opts.fill (depuração): ocupa todo o espaço da era atual, sem avançar nem guardar moedas.
  for (let guard = 0; guard < 600; guard++) {
    if (!opts.fill && canAdvance(city).ok) { advance(city); log.push(`era ${ERAS[city.era].name}`); continue; }
    const next = ERAS[city.era].next;
    if (!opts.fill && next && population(city) >= next.pop) break;
    // Alterna as construções da era atual (a menos repetida primeiro) e junta moedas
    // até poder comprá-la, em vez de gastar no que for mais barato.
    const count = (k) => city.items.filter((i) => i.t === k).length;
    const pick = available(city)
      .filter(([, b]) => b.pop > 0 && b.era === city.era)
      .sort((a, b) => count(a[0]) - count(b[0]) || a[1].cost - b[1].cost)[0];
    // Renovação: troca construções de 3+ eras atrás (exceto marcos históricos), do centro para fora.
    const L = layout(city);
    const old = pick && city.items
      .filter((i) => BUILDINGS[i.t].era <= city.era - 3 && !BUILDINGS[i.t].landmark)
      .sort((a, b) => Math.hypot(a.x - L.ax, a.y - L.ay) - Math.hypot(b.x - L.ax, b.y - L.ay))[0];
    if (old) {
      const refund = Math.floor(BUILDINGS[old.t].cost / 2);
      if (pick[1].cost - refund > city.coins) break;
      city.coins += refund - pick[1].cost;
      old.t = pick[0];
      old.v = city.era;
      delete old.rs;
      log.push(pick[1].name);
      continue;
    }
    const spot = freeSpot(city);
    if (spot && pick) {
      const [k, b] = pick;
      if (b.cost > city.coins) break;
      city.coins -= b.cost;
      city.items.push({ x: spot.x, y: spot.y, t: k });
      log.push(b.name);
      continue;
    }
    if (spot || opts.fill) break;
    // Sem espaço: substitui a construção de menor população.
    const worst = [...city.items].sort((a, b) => BUILDINGS[a.t].pop - BUILDINGS[b.t].pop)[0];
    if (!worst) break;
    const refund = Math.floor(BUILDINGS[worst.t].cost / 2);
    const up = available(city)
      .filter(([, b]) => b.pop > BUILDINGS[worst.t].pop && b.cost <= city.coins + refund)
      .sort((a, b) => b[1].pop - a[1].pop)[0];
    if (!up) break;
    city.coins += refund - up[1].cost;
    worst.t = up[0];
    worst.v = city.era;
    delete worst.rs;
    log.push(up[1].name);
  }
  return log;
}

/** Resume a lista do autoBuild: "2× Cabana, Plantação, era Vila Medieval". */
export function summarize(log) {
  const count = new Map();
  for (const s of log) count.set(s, (count.get(s) || 0) + 1);
  return [...count].map(([s, n]) => (n > 1 ? `${n}× ${s}` : s)).join(", ");
}

// ---------- Desenho ----------
function painter(ctx, ox, oy) {
  return (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(ox + x), Math.round(oy + y), Math.round(w), Math.round(h));
  };
}
function mix(a, b, k) {
  const p = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, "0")).join("");
}

function ground(r, kind, x, y, t) {
  const v = hash(x, y);
  switch (kind) {
    case "grass":
      r(0, 0, 32, 32, "#38b764");
      for (let i = 0; i < 14; i++) { const h = hash(v, i); r(h % 32, (h >>> 5) % 32, 1, 1, i % 3 ? "#2e9e57" : "#a7f070"); }
      for (let i = 0; i < 3; i++) { const h = hash(v, i + 20); r(h % 30, (h >>> 6) % 30, 2, 1, "#2e9e57"); r(h % 30 + 1, (h >>> 6) % 30 - 1, 1, 1, "#2e9e57"); }
      if (v % 3 === 0) r(v % 28 + 2, (v >>> 4) % 28 + 2, 1, 1, ["#ffcd75", "#f4f4f4", "#ef7d57"][v % 3]);
      break;
    case "pave":
      r(0, 0, 32, 32, "#b3bccb");
      for (let i = 0; i < 32; i += 8) { r(i, 0, 1, 32, "#a3acbd"); r(0, i, 32, 1, "#c3cad7"); }
      break;
    case "lunar":
      r(0, 0, 32, 32, "#566c86");
      for (let i = 0; i < 10; i++) { const h = hash(v, i); r(h % 31, (h >>> 5) % 31, 2, 1, i % 2 ? "#6b7c96" : "#4a5a72"); }
      if (v % 4 === 0) { const cx = 8 + (v % 16), cy = 8 + ((v >>> 4) % 14); r(cx - 4, cy - 1, 8, 3, "#3f4d63"); r(cx - 3, cy - 2, 6, 1, "#7e8fa8"); r(cx - 3, cy + 2, 6, 1, "#7e8fa8"); }
      break;
    case "metal":
      r(0, 0, 32, 32, "#29366f");
      r(0, 0, 32, 1, "#3b5dc9"); r(0, 0, 1, 32, "#3b5dc9");
      r(15, 15, 2, 2, (v + (t >>> 1)) % 8 === 0 ? "#a7f070" : "#257179");
      break;
  }
}

// Pessoas e veículos andando só pelas ruas ativas (posição contínua, some onde a rua acaba).
function mover(r, city, x, y, horiz, dir, car, seed, t) {
  const era = city.era, hw = ROAD[era].hw;
  if (car) {
    const col = era >= 6 ? "#e9edf2" : ["#b13e53", "#f4f4f4", "#ffcd75", "#3b5dc9", "#38b764"][seed % 5];
    const off = dir > 0 ? 3 : -3;
    if (horiz) { r(x - 5, y + off - 2, 10, 5, OUT); r(x - 4, y + off - 1, 8, 3, col); r(x + (dir > 0 ? 0 : -2), y + off - 1, 2, 3, era >= 6 ? "#73eff7" : "#29366f"); r(dir > 0 ? x + 4 : x - 5, y + off, 1, 1, WARM); }
    else { r(x - off - 2, y - 5, 5, 10, OUT); r(x - off - 1, y - 4, 3, 8, col); r(x - off - 1, y + (dir > 0 ? 0 : -2), 3, 2, era >= 6 ? "#73eff7" : "#29366f"); }
    if (era >= 6) r(horiz ? x - 3 : x - off - 1, horiz ? y + off + 3 : y + 5, horiz ? 6 : 3, 1, "rgba(115,239,247,.5)");
    return;
  }
  const side = (dir > 0 ? 1 : -1) * (hw + (ROAD[era].walk ? 2 : 1));
  const px = horiz ? x : x + side, feet = horiz ? y + side + 3 : y + 3;
  const step = (t + seed) % 6 < 3;
  const shirt = ["#b13e53", "#3b5dc9", "#ffcd75", "#38b764", "#5d275d", "#ef7d57"][seed % 6];
  r(px, feet - 8, 2, 2, SKIN[seed % 3]); r(px, feet - 6, 2, 3, shirt);
  r(px + (step ? 0 : 1), feet - 3, 1, 3, OUT); r(px + (step ? 1 : 0), feet - 3, 1, 2, OUT);
}
function traffic(ctx, city, L, row, t) {
  const r = painter(ctx, 0, 0), e = L.e, pop = population(city);
  const W = e.cols * TILE, H = e.rows * TILE;
  const on = (x, y) => L.active.has(L.id(x, y));
  const n = Math.min(5, 1 + Math.floor(pop / 50));
  if (mod(row - L.ay, 3) === 0)
    for (let i = 0; i < n; i++) {
      const seed = hash(row * 13 + 1, i), car = city.era >= 4 && i % 2 === 0, dir = seed % 2 ? 1 : -1;
      const sp = car ? 0.9 + (seed % 5) / 10 : 0.22 + (seed % 4) / 20;
      const px = (((seed % W) + t * sp * dir) % W + W) % W;
      if (on(Math.floor(px / TILE), row)) mover(r, city, px, HEAD + row * TILE + 16, true, dir, car, seed, t);
    }
  for (let x = 1; x < e.cols - 1; x++) {
    if (mod(x - L.ax, 4) !== 0) continue;
    for (let i = 0; i < n; i++) {
      const seed = hash(x * 17 + 5, i), car = city.era >= 4 && i % 2 === 1, dir = seed % 2 ? 1 : -1;
      const sp = car ? 0.8 + (seed % 5) / 10 : 0.2 + (seed % 4) / 20;
      const py = (((seed % H) + t * sp * dir) % H + H) % H, ty = Math.floor(py / TILE);
      if (ty === row && on(x, ty)) mover(r, city, x * TILE + 16, HEAD + py, false, dir, car, seed, t);
    }
  }
}

function smoke(ctx, x, y, t) {
  for (let k = 0; k < 5; k++) {
    const ph = (t * 0.7 + k * 7) % 34;
    const s = 2 + Math.floor(ph / 9);
    ctx.globalAlpha = Math.max(0, 0.75 - ph / 40);
    ctx.fillStyle = k % 2 ? "#c2c9d1" : "#94b0c2";
    ctx.fillRect(Math.round(x + Math.sin(ph / 5 + k) * 2 + ph / 6 - s / 2), Math.round(y - ph), s, s);
  }
  ctx.globalAlpha = 1;
}

// ---------- Contorno do terreno (muda a cada era, automático) ----------
// O anel externo do grid não recebe construções: nele ficam paliçada, muralhas, trilhos,
// rodovias etc. Veículos percorrem o anel.
export const isRing = (city, x, y) => {
  const e = ERAS[city.era];
  return x === 0 || y === 0 || x === e.cols - 1 || y === e.rows - 1;
};
export const RING_NAMES = ["Paliçada", "Muralha", "Grande muralha", "Ferrovia", "Avenida", "Rodovia", "Monotrilho", "Cerca de energia"];

function stakes(r, horiz) {
  for (let i = 0; i < 8; i++) {
    const p = i * 4;
    if (horiz) { r(p, 12, 3, 12, OUT); r(p + 1, 13, 1, 11, M.wood[1]); r(p + 2, 13, 1, 11, M.wood[0]); r(p + 1, 11, 1, 1, OUT); }
    else { r(12, p, 8, 4, OUT); r(13, p + 1, 6, 2, M.wood[0]); r(13, p + 1, 6, 1, M.wood[1]); }
  }
  if (horiz) r(0, 17, 32, 1, M.wood[2]);
}
function wallSeg(r, horiz, tall, gate) {
  const h = tall ? 20 : 12, y0 = 24 - h;
  if (horiz) {
    box(r, 0, y0, 32, h, M.stone);
    for (let j = 0; j < h / 4; j++) for (let i = 0; i < 4; i++) r(2 + i * 8 + (j % 2) * 4, y0 + 2 + j * 4, 1, 3, M.stone[2]);
    for (let i = 0; i < 4; i++) box(r, 1 + i * 8, y0 - 4, 4, 4, M.stone);
    if (gate) { r(10, 10, 12, 14, OUT); r(11, 11, 10, 13, "#3b2414"); for (let i = 0; i < 3; i++) r(13 + i * 3, 11, 1, 13, M.metal[2]); }
  } else {
    box(r, 10, 0, 12, 32, M.stone);
    for (let j = 0; j < 8; j++) r(11, 2 + j * 4, 10, 1, M.stone[2]);
    for (let j = 0; j < 4; j++) box(r, tall ? 8 : 9, 1 + j * 8, 3, 4, M.stone);
  }
}
function tower(r, tall, t) {
  const h = tall ? 34 : 22;
  box(r, 6, 26 - h, 20, h, M.stone);
  for (let i = 0; i < 4; i++) box(r, 5 + i * 6, 22 - h, 4, 4, M.stone);
  r(15, 30 - h, 2, 5, OUT);
  if (tall) { r(16, -18, 1, 10, M.wood[2]); for (let i = 0; i < 6; i++) r(17 + i, -17 + Math.round(Math.sin(t * 0.3 + i)), 1, 4, "#b13e53"); }
}
function track(r, horiz) {
  if (horiz) { for (let i = 0; i < 8; i++) r(i * 4, 14, 2, 9, M.wood[2]); r(0, 15, 32, 1, M.metal[1]); r(0, 21, 32, 1, M.metal[1]); }
  else { for (let i = 0; i < 8; i++) r(11, i * 4, 10, 2, M.wood[2]); r(12, 0, 1, 32, M.metal[1]); r(19, 0, 1, 32, M.metal[1]); }
}
function road(r, horiz, wide) {
  const a = wide ? 7 : 10, b = wide ? 25 : 22;
  if (horiz) { r(0, a - 1, 32, 1, "#c0c7d4"); r(0, a, 32, b - a, "#333c57"); r(0, b, 32, 1, "#c0c7d4"); r(4, 15, 6, 1, WARM); r(20, 15, 6, 1, WARM); if (wide) { r(0, 4, 32, 1, M.metal[1]); r(0, 27, 32, 1, M.metal[1]); } }
  else { r(a - 1, 0, 1, 32, "#c0c7d4"); r(a, 0, b - a, 32, "#333c57"); r(b, 0, 1, 32, "#c0c7d4"); r(15, 4, 1, 6, WARM); r(15, 20, 1, 6, WARM); if (wide) { r(4, 0, 1, 32, M.metal[1]); r(27, 0, 1, 32, M.metal[1]); } }
}
function rail(r, horiz, t) {
  if (horiz) { r(0, 8, 32, 3, OUT); r(0, 8, 32, 2, M.white[0]); r(0, 10, 32, 1, "#73eff7"); box(r, 14, 11, 4, 14, M.white); }
  else { r(14, 0, 4, 32, OUT); r(15, 0, 2, 32, M.white[0]); }
}
function pylonFence(r, horiz, t, x, y) {
  const on = (t + x * 3 + y * 5) % 12 < 9;
  if (horiz) { if (on) { r(0, 13, 32, 1, "#73eff7"); r(0, 17, 32, 1, "rgba(115,239,247,.5)"); } }
  else if (on) { r(15, 0, 1, 32, "#73eff7"); r(18, 0, 1, 32, "rgba(115,239,247,.5)"); }
  if ((x + y) % 2 === 0) { box(r, 13, 6, 6, 18, M.metal); r(14, 7, 4, 2, on ? "#73eff7" : "#257179"); }
}

/** Desenha o segmento do contorno no tile (x, y) do anel. */
function ringTile(r, city, x, y, t) {
  const e = ERAS[city.era];
  const top = y === 0, bottom = y === e.rows - 1, left = x === 0, right = x === e.cols - 1;
  const corner = (top || bottom) && (left || right);
  const horiz = top || bottom;
  const gate = bottom && x === Math.floor(e.cols / 2);
  switch (city.era) {
    case 0: if (corner) { stakes(r, true); stakes(r, false); } else stakes(r, horiz); break;
    case 1: if (corner) tower(r, false, t); else wallSeg(r, horiz, false, gate); break;
    case 2: if (corner || gate) tower(r, true, t); else wallSeg(r, horiz, true, false); break;
    case 3: track(r, horiz); if (corner) track(r, !horiz); break;
    case 4: road(r, horiz, false); if (corner) road(r, !horiz, false); break;
    case 5: road(r, horiz, true); if (corner) road(r, !horiz, true); if (x % 3 === 0 && horiz) { r(2, -6, 1, 12, M.metal[2]); r(1, -7, 4, 2, WARM); } break;
    case 6: rail(r, horiz, t); if (corner) rail(r, !horiz, t); break;
    case 7: pylonFence(r, horiz, t, x, y); if (corner) pylonFence(r, !horiz, t, x, y); break;
  }
}

// Veículos do anel (carroça, trem, carros, cápsulas) andando no sentido horário.
function loopPoint(city, s) {
  const e = ERAS[city.era];
  const x0 = 16, y0 = HEAD + 16, W = (e.cols - 1) * TILE, H = (e.rows - 1) * TILE, P = 2 * (W + H);
  s = ((s % P) + P) % P;
  if (s < W) return { x: x0 + s, y: y0, row: 0, dx: 1, dy: 0 };
  if ((s -= W) < H) return { x: x0 + W, y: y0 + s, row: Math.floor(s / TILE + 0.5), dx: 0, dy: 1 };
  if ((s -= H) < W) return { x: x0 + W - s, y: y0 + H, row: e.rows - 1, dx: -1, dy: 0 };
  s -= W;
  return { x: x0, y: y0 + H - s, row: Math.floor((H - s) / TILE + 0.5), dx: 0, dy: -1 };
}
function ringVehicles(ctx, city, row, t) {
  const r = painter(ctx, 0, 0);
  const era = city.era;
  const kinds = { 0: null, 1: "cart", 2: "cart", 3: "train", 4: "car", 5: "car", 6: "pod", 7: "pod" };
  const kind = kinds[era];
  if (!kind) return;
  const n = kind === "train" ? 1 : kind === "cart" ? 1 : 3;
  const speed = { cart: 0.4, train: 1.6, car: 1.4, pod: 2.2 }[kind];
  for (let v = 0; v < n; v++) {
    const segs = kind === "train" ? 4 : 1;
    for (let k = 0; k < segs; k++) {
      const p = loopPoint(city, t * speed + v * 260 - k * 12);
      if (p.row !== row) continue;
      const hz = p.dy === 0;
      if (kind === "cart") {
        r(p.x - 5, p.y - 2, 10, 5, OUT); r(p.x - 4, p.y - 1, 8, 3, M.wood[0]); r(p.x - 3, p.y + 2, 2, 2, OUT); r(p.x + 2, p.y + 2, 2, 2, OUT);
        r(p.x + (p.dx >= 0 ? 6 : -9), p.y - 3, 4, 4, M.wood[2]);
      } else if (kind === "train") {
        const c = k === 0 ? OUT : "#7c2a3b";
        if (hz) { r(p.x - 5, p.y - 5, 11, 8, c); r(p.x - 4, p.y - 3, 9, 2, k === 0 ? "#333c57" : WARM); }
        else { r(p.x - 4, p.y - 5, 8, 11, c); r(p.x - 2, p.y - 4, 4, 9, k === 0 ? "#333c57" : WARM); }
        if (k === 0) smoke(ctx, p.x, p.y - 6, t);
      } else if (kind === "car") {
        const col = ["#b13e53", "#ffcd75", "#3b5dc9"][v];
        const off = p.dx > 0 || p.dy > 0 ? -3 : 3;
        if (hz) { r(p.x - 5, p.y + off - 2, 10, 5, OUT); r(p.x - 4, p.y + off - 1, 8, 3, col); r(p.x - 1, p.y + off - 1, 3, 3, "#73eff7"); }
        else { r(p.x - off - 2, p.y - 5, 5, 10, OUT); r(p.x - off - 1, p.y - 4, 3, 8, col); r(p.x - off - 1, p.y - 1, 3, 3, "#73eff7"); }
      } else {
        const yy = era === 6 ? p.y - 8 : p.y;
        r(p.x - 5, yy - 3, 10, 5, OUT); r(p.x - 4, yy - 2, 8, 3, "#e9edf2"); r(p.x - 2, yy - 2, 4, 1, "#73eff7");
        r(p.x - 3, yy + 3, 6, 1, "rgba(115,239,247,.5)");
      }
    }
  }
}

/** Converte cidades salvas antes das 8 eras e do terreno com contorno. */
export function migrate(city) {
  if (city.v === 3) return city;
  if (city.v === 2) return migrateLots(city);
  const map = [0, 1, 3, 5, 6];
  city.era = map[city.era] ?? 0;
  const e = ERAS[city.era];
  if (city.items.length) {
    const xs = city.items.map((i) => i.x), ys = city.items.map((i) => i.y);
    const bw = Math.max(...xs) - Math.min(...xs) + 1, bh = Math.max(...ys) - Math.min(...ys) + 1;
    const dx = 1 + Math.floor((e.cols - 2 - bw) / 2) - Math.min(...xs), dy = 1 + Math.floor((e.rows - 2 - bh) / 2) - Math.min(...ys);
    for (const it of city.items) { it.x += dx; it.y += dy; }
    city.items = city.items.filter((it) => !isRing(city, it.x, it.y) && it.x > 0 && it.y > 0 && it.x < e.cols - 1 && it.y < e.rows - 1);
  }
  city.v = 2;
  return migrateLots(city);
}
// v3: ruas reservadas. Prédios que caíram em cima de uma rua vão para o lote livre mais próximo.
function migrateLots(city) {
  const e = ERAS[city.era];
  anchor(city);
  for (const it of city.items) {
    if (!isRoad(city, it.x, it.y)) continue;
    let best = null, bd = Infinity;
    for (let y = 1; y < e.rows - 1; y++) for (let x = 1; x < e.cols - 1; x++) {
      if (isRoad(city, x, y) || at(city, x, y)) continue;
      const d = (x - it.x) ** 2 + (y - it.y) ** 2;
      if (d < bd) { bd = d; best = { x, y }; }
    }
    if (best) { it.x = best.x; it.y = best.y; } else it.gone = true;
  }
  city.items = city.items.filter((it) => !it.gone);
  city.v = 3;
  return city;
}

// ---------- Traçado: ruas, lotes e decoração ----------
// A malha de ruas é fixa em relação à "âncora" (centro original da cidade, que acompanha a
// recentralização a cada era), mas só aparece onde há cidade: em volta das construções e no
// caminho delas até a avenida central, que leva ao portão do contorno.
const mod = (n, m) => ((n % m) + m) % m;
function anchor(city) {
  if (city.ax == null) { const e = ERAS[city.era]; city.ax = Math.floor(e.cols / 2); city.ay = Math.floor(e.rows / 2); }
  return [city.ax, city.ay];
}
/** Tile reservado para rua (mesmo que ainda não construída). */
export function isRoad(city, x, y) {
  if (isRing(city, x, y)) return false;
  const [ax, ay] = anchor(city);
  return mod(x - ax, 4) === 0 || mod(y - ay, 3) === 0;
}

let layoutCache = { key: "", L: null };
/** Calcula (com cache) ruas ativas, tiles ocupados e tiles "urbanos" (perto de construções). */
function layout(city) {
  const e = ERAS[city.era];
  const key = city.era + "|" + city.ax + "," + city.ay + "|" + city.items.map((i) => i.x + "," + i.y + i.t).join(";");
  if (layoutCache.key === key) return layoutCache.L;
  const [ax, ay] = anchor(city);
  const id = (x, y) => y * e.cols + x;
  const occ = new Set(city.items.map((i) => id(i.x, i.y)));
  const urban = new Set();
  for (const it of city.items) for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) urban.add(id(it.x + dx, it.y + dy));
  // BFS na malha a partir da âncora: caminho de qualquer rua até o centro.
  const parent = new Map([[id(ax, ay), -1]]);
  const queue = [[ax, ay]];
  while (queue.length) {
    const [x, y] = queue.shift();
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy, k = id(nx, ny);
      if (nx < 1 || ny < 1 || nx > e.cols - 2 || ny > e.rows - 2 || parent.has(k) || !isRoad(city, nx, ny)) continue;
      parent.set(k, id(x, y));
      queue.push([nx, ny]);
    }
  }
  const active = new Set();
  const trace = (k) => { while (k !== -1 && k !== undefined && !active.has(k)) { active.add(k); k = parent.get(k); } };
  // Avenida principal: do centro até o portão (sul) — sempre existe.
  for (let y = ay; y <= e.rows - 2; y++) if (isRoad(city, ax, y)) active.add(id(ax, y));
  for (const it of city.items)
    for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) {
      const nx = it.x + dx, ny = it.y + dy;
      if (parent.has(id(nx, ny))) trace(id(nx, ny));
    }
  // Bairros residenciais: crescem em volta do centro conforme a população (a partir da Vila).
  const R = city.era >= 1 ? Math.sqrt(population(city)) / 4 + 0.5 : 0;
  const suburb = new Set();
  for (let y = 1; y < e.rows - 1; y++) for (let x = 1; x < e.cols - 1; x++) {
    if (Math.hypot(x - ax, (y - ay) * 1.3) > R) continue;
    const k = id(x, y);
    if (isRoad(city, x, y)) { if (parent.has(k)) trace(k); }
    else if (!occ.has(k)) suburb.add(k);
  }
  const L = { e, id, occ, urban, active, suburb, ax, ay, gate: id(ax, e.rows - 1) };
  layoutCache = { key, L };
  return L;
}

// Estilo das ruas por era: meia largura, cor, calçada, meio-fio e detalhe.
const ROAD = [
  { hw: 3, base: "#c9a877", edge: "#a8865c" },
  { hw: 4, base: "#c9a877", edge: "#8b6a44", ruts: "#b39066" },
  { hw: 5, base: "#b0a58f", edge: "#6b7489", stones: ["#c2b9a5", "#9a8f7a"] },
  { hw: 5, base: "#6b7489", edge: "#4a5468", stones: ["#94b0c2", "#b8ccd8"] },
  { hw: 5, base: "#3d4560", walk: "#c0c7d4", walkEdge: "#9aa3b5", line: WARM, cross: true },
  { hw: 6, base: "#333c57", walk: "#c0c7d4", walkEdge: "#9aa3b5", line: "#f4f4f4", cross: true },
  { hw: 5, base: "#0e0f24", walk: "#3b5dc9", walkEdge: "#29366f", glow: "#73eff7" },
  { hw: 4, base: "#333c57", walk: "#4a5a72", walkEdge: "#3f4d63", lights: "#ef7d57" },
];

function roadTile(r, era, n, e, s, w, x, y, t) {
  const st = ROAD[era];
  const shape = (hw, c) => {
    const a = 16 - hw, b = 16 + hw;
    r(a, a, b - a, b - a, c);
    if (n) r(a, 0, b - a, a, c);
    if (s) r(a, b, b - a, 32 - b, c);
    if (w) r(0, a, a, b - a, c);
    if (e) r(b, a, 32 - b, b - a, c);
  };
  if (st.walk) { shape(st.hw + 4, st.walkEdge); shape(st.hw + 3, st.walk); }
  if (st.edge) shape(st.hw + 1, st.edge);
  shape(st.hw, st.base);
  const a = 16 - st.hw, b = 16 + st.hw, v = hash(x, y);
  const links = n + e + s + w;
  if (st.ruts) {
    const y0 = n ? 0 : a, y1 = s ? 32 : b, x0 = w ? 0 : a, x1 = e ? 32 : b;
    if (n || s) { r(a + 2, y0, 1, y1 - y0, st.ruts); r(b - 3, y0, 1, y1 - y0, st.ruts); }
    if (e || w) { r(x0, a + 2, x1 - x0, 1, st.ruts); r(x0, b - 3, x1 - x0, 1, st.ruts); }
  }
  if (st.stones) {
    const inside = (px, py) => {
      const cx = px >= a && px + 1 < b, cy = py >= a && py + 1 < b;
      return (cx && cy) || (cx && ((n && py < a) || (s && py >= b))) || (cy && ((w && px < a) || (e && px >= b)));
    };
    for (let j = 0; j < 32; j += 3) for (let i = 0; i < 32; i += 3) {
      const px = i + ((j / 3) % 2);
      if (inside(px, j)) r(px, j, 2, 2, st.stones[hash(v + i, j) % 3 ? 0 : 1]);
    }
  }
  if (st.line && links <= 2) {
    if (n && s) for (let j = 2; j < 32; j += 8) r(15, j, 1, 4, st.line);
    else if (e && w) for (let i = 2; i < 32; i += 8) r(i, 15, 4, 1, st.line);
  }
  if (st.cross && links >= 3) {
    if (n) for (let i = a + 1; i < b - 1; i += 2) r(i, a - 3, 1, 3, "#f4f4f4");
    if (s) for (let i = a + 1; i < b - 1; i += 2) r(i, b, 1, 3, "#f4f4f4");
    if (w) for (let j = a + 1; j < b - 1; j += 2) r(a - 3, j, 3, 1, "#f4f4f4");
    if (e) for (let j = a + 1; j < b - 1; j += 2) r(b, j, 3, 1, "#f4f4f4");
  }
  if (st.glow) {
    const on = (x + y + (t >>> 1)) % 4 === 0 ? "#f4f4f4" : st.glow;
    if (n || s) r(15, n ? 0 : 16, 1, n && s ? 32 : 16, on);
    if (e || w) r(w ? 0 : 16, 15, e && w ? 32 : 16, 1, on);
  }
  if (st.lights) for (const [px, py] of [[a - 2, a - 2], [b + 1, b + 1]]) r(px, py, 1, 1, (t + v) % 10 < 5 ? st.lights : "#5d275d");
}

// Árvore pequena da decoração (copa redonda, pinheiro ou outono).
function smallTree(r, x, y, s, kind) {
  r(x - 4, y, 9, 2, SHADOW);
  if (kind === 1) {
    r(x, y - 3, 1, 3, M.wood[2]);
    for (let i = 0; i < s + 3; i++) { const w = 1 + Math.floor(i / 1.4); r(x - w, y - 4 - (s + 3) + i, w * 2 + 1, 1, i % 3 === 2 ? "#1e5e45" : "#257179"); }
    r(x - 1, y - 4 - (s + 3) + 1, 1, 2, "#38b764");
  } else {
    r(x, y - 3, 1, 3, M.wood[2]);
    const pal = kind === 2 ? ["#ef7d57", "#ffcd75", "#b13e53"] : M.leaf;
    circle(r, x, y - 4 - s, s, pal);
  }
}
// Casa de bairro (decoração), no estilo da era. Até 2 por lote.
function suburbHouse(r, era, x0, y0, v, t) {
  const roof = ROOFS[v % 4];
  if (era <= 2) {
    shadow(r, x0 + 1, y0 + 10, 14, 2);
    box(r, x0 + 2, y0 + 3, 10, 7, v % 2 ? M.plaster : M.plank);
    gable(r, x0, y0 - 4, 14, 7, roof);
    r(x0 + 6, y0 + 6, 2, 4, OUT); r(x0 + 3, y0 + 5, 2, 2, (v + (t >>> 5)) % 3 ? WARM : "#29366f");
  } else if (era === 3) {
    shadow(r, x0 + 1, y0 + 10, 14, 2);
    box(r, x0 + 1, y0 - 6, 13, 16, BRICKS[v % 4]);
    r(x0, y0 - 8, 15, 2, M.stone[2]);
    for (let j = 0; j < 2; j++) { r(x0 + 3, y0 - 4 + j * 6, 2, 3, WARM); r(x0 + 9, y0 - 4 + j * 6, 2, 3, "#29366f"); }
    r(x0 + 6, y0 + 5, 3, 5, OUT);
  } else if (era <= 5) {
    shadow(r, x0 + 1, y0 + 10, 14, 2);
    box(r, x0 + 1, y0 + 1, 13, 9, FACADES[v % 4]);
    gable(r, x0, y0 - 5, 15, 6, roof);
    r(x0 + 3, y0 + 3, 3, 3, M.glass[1]); r(x0 + 9, y0 + 4, 3, 6, M.wood[0]);
    for (let i = 0; i < 4; i++) r(x0 + i * 4, y0 + 11, 1, 3, "#f4f4f4");
    r(x0, y0 + 12, 15, 1, "#f4f4f4");
  } else if (era === 6) {
    shadow(r, x0 + 1, y0 + 10, 14, 2);
    for (let dy = -6; dy <= 0; dy++) { const w = Math.floor(Math.sqrt(36 - dy * dy)); r(x0 + 7 - w, y0 + 9 + dy, w * 2, 1, dy < -3 ? M.white[1] : M.white[0]); }
    r(x0 + 1, y0 + 9, 12, 1, OUT); r(x0 + 4, y0 + 5, 6, 2, "#73eff7");
  } else {
    for (let dy = -5; dy <= 0; dy++) { const w = Math.floor(Math.sqrt(25 - dy * dy)); r(x0 + 7 - w, y0 + 9 + dy, w * 2, 1, "rgba(115,239,247,.55)"); }
    r(x0 + 1, y0 + 9, 12, 2, M.metal[0]); r(x0 + 5, y0 + 6, 2, 3, M.leaf[0]);
  }
}

function decorTile(r, city, L, x, y, t) {
  const era = city.era, v = hash(x * 7 + 3, y * 11 + 5);
  if (L.suburb.has(L.id(x, y))) {
    // Uma ou duas casas, com uma árvore no quintal às vezes.
    if (v % 4 === 0) { suburbHouse(r, era, 9, 14, v, t); smallTree(r, 26, 28, 3, 0); }
    else { suburbHouse(r, era, 1, 8, v, t); suburbHouse(r, era, 16, 17, v >>> 3, t); }
    return;
  }
  const urban = L.urban.has(L.id(x, y));
  const dist = Math.hypot(x - L.ax, (y - L.ay) * 1.3);
  if (era === 7) {
    if (urban && v % 3 === 0) { box(r, 6, 18, 20, 8, M.metal); for (let i = 0; i < 4; i++) r(8 + i * 5, 19, 4, 6, (i + (t >>> 3)) % 4 === 0 ? "#73eff7" : "#3b5dc9"); }
    else if (v % 4 === 0) { box(r, (v % 18) + 4, 20 + (v >>> 3) % 6, 5, 3, M.stone); }
    return;
  }
  if (urban && era >= 3) {
    // Mobiliário urbano: canteiro, poste, banco ou árvore em vaso.
    const k = v % 6;
    if (k === 0) { box(r, 6, 22, 20, 5, M.stone); for (let i = 0; i < 6; i++) r(8 + i * 3, 21, 2, 2, ["#b13e53", WARM, "#f4f4f4"][i % 3]); r(7, 22, 18, 1, M.leaf[0]); }
    else if (k === 1) { r(8, 8, 1, 20, OUT); r(7, 6, 3, 3, OUT); r(8, 7, 1, 1, WARM); box(r, 14, 22, 9, 2, M.wood); r(15, 24, 1, 3, OUT); r(21, 24, 1, 3, OUT); }
    else if (k === 2) { box(r, 11, 23, 9, 5, M.concrete); smallTree(r, 15, 23, 4, 0); }
    else if (k === 3 && era >= 4) { r(22, 6, 1, 22, OUT); r(18, 5, 5, 2, OUT); r(18, 6, 2, 1, WARM); smallTree(r, 9, 26, 4, 0); }
    else { smallTree(r, 10, 26, 4, 0); smallTree(r, 22, 22, 3, 0); }
    return;
  }
  // Natureza: bosques mais densos longe do centro.
  const dens = Math.min(0.95, Math.max(0.2, (dist - 1) / 3.5));
  if ((v % 100) / 100 < dens) {
    const n = 1 + (v % 2) + (dens > 0.6 ? 1 + (v % 2) : 0);
    for (let i = 0; i < n; i++) {
      const h = hash(v, i + 1);
      smallTree(r, 6 + (h % 20), 14 + ((h >>> 5) % 14), 3 + (h % 3), era >= 1 && (h >>> 9) % 4 === 0 ? 1 : (h >>> 11) % 9 === 0 ? 2 : 0);
    }
  } else {
    const k = v % 5;
    if (k === 0) { r(10, 22, 6, 4, M.leaf[2]); r(11, 21, 4, 2, M.leaf[0]); r(12, 21, 1, 1, M.leaf[1]); }
    else if (k === 1) for (let i = 0; i < 5; i++) { const h = hash(v, i + 7); r(4 + (h % 24), 6 + ((h >>> 4) % 22), 1, 1, ["#ffcd75", "#f4f4f4", "#ef7d57", "#b13e53"][i % 4]); }
    else if (k === 2) { box(r, 12, 22, 6, 4, M.stone); box(r, 18, 24, 3, 2, M.stone); }
  }
}

/** Tipo de chão de cada tile, conforme a era e se está perto de construções. */
function groundKind(city, L, x, y) {
  if (city.era === 7) return "lunar";
  const urban = L.urban.has(L.id(x, y));
  if (city.era >= 6 && urban) return "metal";
  if (city.era >= 4 && urban) return "pave";
  return "grass";
}

/** Lote livre para construir: fora de rua e contorno, perto do centro e de ruas. */
export function lotScore(city, L, x, y) {
  const near = [[0, 1], [1, 0], [-1, 0], [0, -1]].some(([dx, dy]) => L.active.has(L.id(x + dx, y + dy)));
  return Math.hypot(x - L.ax, (y - L.ay) * 1.3) + (near ? 0 : 3) + (hash(x, y) % 100) / 300;
}

export function canvasSize(city) {
  const e = ERAS[city.era];
  return { w: e.cols * TILE, h: e.rows * TILE + HEAD };
}

/** Desenha a cidade inteira. hover = {x, y} do tile sob o mouse, ou null. t = quadro. */
export function draw(ctx, city, hover, tool, t = 0) {
  const e = ERAS[city.era];
  const { w } = canvasSize(city);
  ctx.imageSmoothingEnabled = false;
  const r0 = painter(ctx, 0, 0);

  // Céu em faixas (degradê em degraus)
  const bands = 9;
  for (let i = 0; i < bands; i++) r0(0, Math.floor((HEAD * i) / bands), w, Math.ceil(HEAD / bands) + 1, mix(e.sky[0], e.sky[1], i / (bands - 1)));
  if (city.era >= 6) {
    for (let i = 0; i < 24; i++) { const h = hash(i, 3); if ((h + (t >>> 2)) % 9) r0(h % w, (h >>> 7) % (HEAD - 8), 1, 1, "#f4f4f4"); }
    if (city.era === 7) { circle(r0, w - 30, 26, 12, ["#3b5dc9", "#73eff7", "#29366f"]); r0(w - 36, 20, 6, 4, "#38b764"); r0(w - 28, 28, 7, 5, "#38b764"); r0(w - 34, 31, 4, 2, "#a7f070"); }
    else { circle(r0, w - 22, 16, 7, ["#f4f4f4", "#ffffff", "#c2c9d1"]); r0(w - 24, 14, 2, 2, "#c2c9d1"); }
  } else {
    const sx = w - 24, sy = 16;
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + t * 0.01; r0(sx + Math.cos(a) * 11, sy + Math.sin(a) * 11, 2, 2, WARM); }
    circle(r0, sx, sy, 7, [WARM, "#fff3c4", "#ef7d57"], false);
  }
  // Nuvens à deriva
  for (let i = 0; i < 3; i++) {
    const cw = 22 + i * 6, x = ((i * 97 + t * (0.15 + i * 0.05)) % (w + cw + 20)) - cw - 10, y = 10 + i * 14;
    if (city.era === 7) break;
    const cl = city.era >= 6 ? "rgba(244,244,244,.25)" : "#f4f4f4", sh = city.era >= 6 ? "rgba(194,201,209,.2)" : "#c2d3dd";
    r0(x, y + 3, cw, 5, cl); r0(x + 4, y, cw - 10, 4, cl); r0(x + 8, y - 2, 8, 3, cl); r0(x + 2, y + 7, cw - 4, 1, sh);
  }
  // Horizonte distante (silhueta da era)
  for (let x = 0; x < w; x += 4) {
    const h = city.era === 7 ? 3 + Math.round(Math.abs(Math.sin(x / 23)) * 8) : city.era >= 4 ? 6 + (hash(x, 9) % 14) : city.era === 3 ? 3 + (hash(x, 9) % 6) : 2 + Math.round(Math.sin(x / 13) * 2 + 2);
    r0(x, HEAD - h, 4, h, mix(e.sky[1], e.sky[0], 0.55));
  }

  const L = layout(city);
  for (let y = 0; y < e.rows; y++) for (let x = 0; x < e.cols; x++) {
    const rr = painter(ctx, x * TILE, HEAD + y * TILE);
    ground(rr, isRing(city, x, y) ? (city.era === 7 ? "lunar" : "grass") : groundKind(city, L, x, y), x, y, t);
    if (L.active.has(L.id(x, y))) {
      const a = (dx, dy) => L.active.has(L.id(x + dx, y + dy)) || (dy === 1 && L.id(x, y + 1) === L.gate);
      roadTile(rr, city.era, a(0, -1), a(1, 0), a(0, 1), a(-1, 0), x, y, t);
    }
  }

  // Linha por linha, de trás para frente: prédios, depois pessoas/carros daquela linha.
  const sorted = [...city.items].sort((a, b) => a.y - b.y || a.x - b.x);
  let i = 0;
  for (let row = 0; row < e.rows; row++) {
    for (let x = 0; x < e.cols; x++) if (isRing(city, x, row)) ringTile(painter(ctx, x * TILE, HEAD + row * TILE), city, x, row, t);
    ringVehicles(ctx, city, row, t);
    for (let x = 1; x < e.cols - 1; x++) {
      const k = L.id(x, row);
      if (!L.occ.has(k) && !L.active.has(k) && !isRing(city, x, row)) decorTile(painter(ctx, x * TILE, HEAD + row * TILE), city, L, x, row, t);
    }
    for (; i < sorted.length && sorted[i].y === row; i++) {
      const it = sorted[i], b = BUILDINGS[it.t];
      if (!b) continue;
      const shown = shownType(it), rr = painter(ctx, it.x * TILE, HEAD + it.y * TILE);
      BUILDINGS[shown].draw(rr, t, hash(it.x, it.y) % 4);
      if (it.rs) scaffold(rr, Math.min(spriteTop(shown), spriteTop(equivalent(it.t, city.era))), city.era, t, hash(it.x, it.y) % 7);
    }
    traffic(ctx, city, L, row, t);
  }
  for (const it of sorted) {
    const b = BUILDINGS[shownType(it)];
    if (b?.smoke && !it.rs) smoke(ctx, it.x * TILE + b.smoke[0], HEAD + it.y * TILE + b.smoke[1], t + it.x * 5);
  }

  if (hover && hover.x < e.cols && hover.y < e.rows) {
    const r = painter(ctx, hover.x * TILE, HEAD + hover.y * TILE);
    const busy = !!at(city, hover.x, hover.y) || isRoad(city, hover.x, hover.y) || isRing(city, hover.x, hover.y);
    const col = tool === DEMOLISH ? (busy ? "#ff4d4d" : "#94b0c2") : busy ? "#94b0c2" : "#ffcd75";
    r(0, 0, 32, 2, col); r(0, 30, 32, 2, col); r(0, 0, 2, 32, col); r(30, 0, 2, 32, col);
    if (BUILDINGS[tool] && !busy) {
      ctx.globalAlpha = 0.55;
      BUILDINGS[tool].draw(r, t, hash(hover.x, hover.y) % 4);
      ctx.globalAlpha = 1;
    }
  }
}

/** Converte posição do mouse (px na tela) em tile, ou null fora do terreno. */
export function tileAt(canvas, city, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const { w, h } = canvasSize(city);
  const lx = ((clientX - rect.left) / rect.width) * w;
  const ly = ((clientY - rect.top) / rect.height) * h - HEAD;
  const e = ERAS[city.era];
  const x = Math.floor(lx / TILE), y = Math.floor(ly / TILE);
  return x >= 0 && y >= 0 && x < e.cols && y < e.rows ? { x, y } : null;
}

/** Ícone de um prédio, recortado e ampliado sem suavização para caber no card. */
export function drawIcon(canvas, type) {
  const off = document.createElement("canvas");
  off.width = TILE + 8;
  off.height = TILE + HEAD + 8;
  const octx = off.getContext("2d");
  BUILDINGS[type].draw(painter(octx, 4, HEAD + 4), 0);
  const data = octx.getImageData(0, 0, off.width, off.height).data;
  let top = off.height;
  for (let y = 0; y < off.height && top === off.height; y++)
    for (let x = 0; x < off.width; x++) if (data[(y * off.width + x) * 4 + 3] > 0) { top = y; break; }
  const srcH = off.height - top;
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  const s = Math.min(64 / off.width, 64 / srcH);
  const dw = off.width * s, dh = srcH * s;
  ctx.drawImage(off, 0, top, off.width, srcH, (64 - dw) / 2, 64 - dh, dw, dh);
}
