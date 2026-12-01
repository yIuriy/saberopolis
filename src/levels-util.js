// Ajuda a escrever lições em formato compacto.
// L("en-6-1", "No aeroporto", "passaporte|passport; voo|flight", [[pt, resposta, ...alternativas]])
export function L(id, title, vocab, sentences) {
  return {
    id,
    title,
    vocab: vocab.split(";").map((p) => p.split("|").map((s) => s.trim())).filter((p) => p.length === 2 && p[0] && p[1]),
    sentences,
  };
}

/** Níveis do Quadro Europeu (CEFR), na ordem. */
export const LEVELS = [
  { id: "A1", name: "Iniciante" },
  { id: "A2", name: "Básico" },
  { id: "B1", name: "Intermediário" },
  { id: "B2", name: "Intermediário superior" },
];
export const levelIndex = (id) => Math.max(0, LEVELS.findIndex((l) => l.id === id));
