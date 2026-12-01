# Prompt: escrever lições novas

Use ao pedir a um modelo que rascunhe conteúdo (sempre revise antes de colar no código).

```
Escreva <N> lições de <inglês|alemão> nível <A2|B1|B2> para falantes de português do Brasil,
tema "<tema>". Para cada lição devolva uma chamada JavaScript no formato:

L("<id>", "<título curto na língua-alvo ou em pt>", "pt|alvo; pt|alvo; ... (6 pares)", [
  ["frase em pt", "tradução principal", "alternativa aceita", ...],
  ... (4 frases)
])

Regras: frases naturais e corretas; no B1/B2, frases completas com conectivos; inclua
alternativas comuns (contrações, sinônimos, ordem de palavras válida); em alemão, artigo
junto do substantivo no vocabulário (der/die/das). Não invente ids: use <ids>.
```
