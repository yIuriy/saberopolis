# Conteúdo de aprendizagem

## Cursos de idioma (inglês, alemão, espanhol, russo)
- 4 níveis CEFR: **A1** (14 lições, unidades 1–5), **A2** (12), **B1** (12), **B2** (9) — 47 lições por idioma.
- Cada unidade tem `level`. Inglês/alemão: A1 em `lessons.js` + `lessons-extra.js`, A2–B2 em `levels-en.js` / `levels-de.js`. Idiomas novos ficam num arquivo só (`lessons-es.js`, `lessons-ru.js`), registrados em `lessons.js`.
- Russo tem uma unidade de preparação antes do A1 (`level: "pre"`, alfabeto cirílico, ids `ru-0-*`).
- Temas e ids são paralelos entre idiomas (`en-6-1`, `de-6-1`, `es-6-1` = "No aeroporto").
- Comparação de respostas em `src/text.js` (`norm(s, lang)`): espanhol ignora acentos mas não o ñ (e mostra a grafia certa); russo trata ё = е e aceita letras latinas (`privet` = `привет`) via `ruTranslitMatch` ([ADR 0009](../adr/0009-idiomas-novos-espanhol-e-russo.md)).
- Formato de lição: `{ id, title, vocab: [[pt, alvo]], sentences: [[pt, resposta, ...alternativas]] }`. O helper `L(id, título, "pt|alvo; …", frases)` gera isso.
- **IDs são permanentes** (`en-6-1`, `de-12-3`…): o progresso (`progress.done`) usa o id. Nunca renomeie nem reutilize um id.
- Do B1 em diante as frases são completas e longas; sempre ofereça alternativas de resposta aceitas.

### Exercícios gerados por lição (`buildExercises`)
- 2 de múltipla escolha a partir do vocabulário.
- Frases alternam "monte a frase" (chips) e "escreva a tradução".
- Com IA: frases extras e correção de traduções fora da lista de respostas (`ai.checkAnswer`).
- Erro volta uma vez para o fim da fila; a barra de progresso nunca anda para trás.

### Trilha e desbloqueio
- Lição aberta = primeira não feita (a partir do nível do teste). Feitas e liberadas aparecem em verde; a atual tem destaque "Você está aqui"; o resto fica bloqueado.

## Teste de nível (`placement.js`)
- 6 questões por nível, múltipla escolha, com botão "Não sei". Passa com 4 (`PASS`).
- Sobe nível por nível e para no primeiro reprovado — esse é o nível inicial. Passou em tudo: B2.
- Resultado em `progress.level[lang]`. Lições abaixo ficam "liberadas pelo teste".
- Limite conhecido: só múltipla escolha, não mede produção escrita.

## Planos de estudo (`plans.js` + `ai.js`)
- Tema, nível, objetivo e 3/5/8 fases de 3 lições. Cada lição: teoria curta + exercícios (múltipla escolha, V/F, resposta curta corrigida pela IA).
- Geração "tudo de uma vez" (padrão, ver [ADR 0003](../adr/0003-geracao-completa-de-planos.md)) ou "ao abrir". Fila com retentativa; pausa durante exercícios e conversa.
- Outline em uma chamada para ≤3 fases; acima disso, em etapas.

## Conversa
- Idioma: a IA corrige cada mensagem (frase corrigida, explicação, dica, resposta, tradução escondida).
- Tema: tutor que responde e faz perguntas.

## Moedas (`city.COIN`)
Acerto em lição nova 2 · lição nova concluída +10 · refazendo: 1 por acerto, +4 no fim · conversa: frase certa 3, com erro 1, teto de 30/dia.
