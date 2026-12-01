# 0002 — IA só online

**Status:** Aceito (substitui a ideia inicial de IA local)

## Contexto
O protótipo usava Ollama (modelos de 3B/7B). Na máquina de desenvolvimento (16 GB RAM, sem GPU) era lento, entrava em loop e errava correções — ruim para quem está aprendendo. No celular, IA local é inviável.

## Decisão
Remover IA local. Suportar provedores online com chave do usuário: Gemini, Groq e OpenRouter (com planos grátis), OpenAI e Claude, com fallback automático entre os que têm chave.

## Consequências
- Qualidade e velocidade melhores; depende de internet e de chave.
- Sem chave, o app segue útil (idiomas embutidos, planos já gerados).
- Chaves ficam só no aparelho; cada amigo usa a sua.
