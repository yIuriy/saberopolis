# 0009 — Espanhol e russo: comparação tolerante e transliteração

**Status:** Aceito

## Contexto
Versão 0.2.0 adiciona espanhol e russo. No espanhol, exigir acento reprovaria respostas certas digitadas sem acento. No russo, a maioria dos usuários de PC não tem teclado cirílico.

## Decisão
- Comparação por idioma em `src/text.js` (`norm(s, lang)`): espanhol ignora acentos, mas não o ñ; russo trata ё = е e ignora acento tônico. A grafia correta é mostrada no feedback.
- Russo aceita a resposta em letras latinas (`privet` = `привет`): os dois lados viram uma forma latina canônica que absorve variações comuns (ya/ja, kh/h, ts/c, shch/sch, iy/ij/y, letras dobradas). O feedback mostra a forma em cirílico.
- Russo começa com uma unidade de preparação (`level: "pre"`, "Alfabeto"), antes do A1.
- Novos idiomas ficam num arquivo único (`lessons-es.js`, `lessons-ru.js`), com ids e temas paralelos aos de inglês/alemão.
- A barra de cursos virou um seletor (idiomas + planos), porque os chips não cabiam no celular.

## Consequências
- Mais respostas certas aceitas; a transliteração é tolerante e pode aceitar uma grafia latina ambígua — risco aceito, já que a forma correta sempre é mostrada.
- Conteúdo escrito sem revisão nativa (russo é o mais sensível: casos, aspecto verbal).
