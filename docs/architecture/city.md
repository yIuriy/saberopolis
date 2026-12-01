# Cidade

Mecânica principal: uma cidade única (compartilhada entre todos os cursos) cresce com as moedas do estudo. Regras e sprites — desenhados em código, sem imagens — ficam em `src/city.js`.

## Eras
8 eras: Aldeia, Vila Medieval, Reino, Cidade Industrial, Cidade Moderna, Metrópole, Futuro, Colônia Espacial. Cada uma exige habitantes e moedas, aumenta o terreno e libera 4 construções. O contorno muda por era: paliçada, muralha, grande muralha com torres, ferrovia com trem, avenida, rodovia, monotrilho, cerca de energia.

## Economia
- Moedas compram construções; cada uma traz habitantes. Demolir devolve 50%.
- Só se constrói o que é da era atual (`available()`). Prédios antigos mantêm habitantes e valor, mas são **reformados aos poucos** para o visual da era: a cada rodada que rende moedas (`tick()`), ~1/3 dos desatualizados entra em obra (andaime/guindaste) e fica pronto na rodada seguinte. Castelo e Catedral são monumentos e não mudam.
- **Automático:** gasta moedas sozinho, avança de era quando pode, junta para a próxima era e troca a construção mais fraca por uma melhor quando falta espaço.

## Layout
- Ruas nascem do centro (âncora `ax/ay`) e só aparecem onde há cidade, ligando construções à avenida do portão. Construções em lotes ao lado das ruas.
- Bairros residenciais automáticos crescem com a população; o resto é natureza. Nas eras urbanas surgem calçadas, postes, bancos e canteiros.
- Variações de cor por prédio a partir de hash (use `>>>`, não `>>`: hash grande com `>>` vira negativo e gera coordenadas inválidas).

## Interação
- Zoom em níveis inteiros (`ZOOMS`) para pixels nítidos; pinça e arrastar no toque (ver `renderCity` em `main.js`). Sem zoom, deslizar sobre o mapa rola a página.
- Toque sem mover = construir; arrasto/pinça nunca constroem.
- Modo depuração (Configurações → Geral): mudar de era, +500 moedas, avançar obras, encher/limpar.
