// Inglês A2–B2. Formato compacto: L(id, título, "pt|alvo; pt|alvo", [[pt, resposta, ...alternativas]]).
// Do B1 em diante as frases ficam completas e mais longas.
import { L } from "./levels-util.js";

export const EN_LEVELS = [
  { level: "A2", title: "Unidade 6 — Viagem", lessons: [
    L("en-6-1", "No aeroporto", "passaporte|passport; voo|flight; mala|suitcase; portão|gate; atrasado|delayed; bilhete|ticket", [
      ["Onde fica o portão doze?", "Where is gate twelve?"],
      ["Meu voo está atrasado", "My flight is delayed"],
      ["Posso ver seu passaporte?", "Can I see your passport?", "May I see your passport?"],
      ["Minha mala é muito pesada", "My suitcase is very heavy"]]),
    L("en-6-2", "No hotel", "quarto|room; chave|key; reserva|reservation; café da manhã|breakfast; andar|floor; toalha|towel", [
      ["Eu tenho uma reserva para duas noites", "I have a reservation for two nights", "I have a booking for two nights"],
      ["O café da manhã está incluído?", "Is breakfast included?"],
      ["Meu quarto fica no terceiro andar", "My room is on the third floor"],
      ["Você pode me dar outra toalha?", "Can you give me another towel?", "Could you give me another towel?"]]),
    L("en-6-3", "Direções", "esquerda|left; direita|right; reto|straight; esquina|corner; perto|near; longe|far", [
      ["Vire à esquerda na esquina", "Turn left at the corner"],
      ["Siga reto por dois quarteirões", "Go straight for two blocks"],
      ["A estação fica longe daqui?", "Is the station far from here?"],
      ["O museu fica perto do parque", "The museum is near the park"]]),
  ]},
  { level: "A2", title: "Unidade 7 — No passado", lessons: [
    L("en-7-1", "Ontem", "ontem|yesterday; fui|went; comi|ate; vi|saw; comprei|bought; fiz|did", [
      ["Ontem eu fui ao cinema", "Yesterday I went to the cinema", "Yesterday I went to the movies", "I went to the cinema yesterday"],
      ["Eu comprei um livro novo", "I bought a new book"],
      ["Nós vimos um filme engraçado", "We saw a funny movie", "We watched a funny movie"],
      ["O que você fez ontem?", "What did you do yesterday?"]]),
    L("en-7-2", "Fim de semana", "visitei|visited; joguei|played; dormi|slept; cozinhei|cooked; até tarde|late; avós|grandparents", [
      ["No sábado passado eu visitei meus avós", "Last Saturday I visited my grandparents", "I visited my grandparents last Saturday"],
      ["Eu dormi até tarde no domingo", "I slept late on Sunday"],
      ["Eles jogaram futebol no parque", "They played soccer in the park", "They played football in the park"],
      ["Ela cozinhou um jantar delicioso", "She cooked a delicious dinner"]]),
    L("en-7-3", "Férias", "férias|vacation; praia|beach; viajei|traveled; mar|sea; fotos|photos; incrível|amazing", [
      ["Nas férias eu viajei para a praia", "On vacation I traveled to the beach", "I traveled to the beach on vacation"],
      ["O mar estava muito frio", "The sea was very cold"],
      ["Nós tiramos muitas fotos", "We took a lot of photos", "We took many photos"],
      ["Foi uma viagem incrível", "It was an amazing trip"]]),
  ]},
  { level: "A2", title: "Unidade 8 — Saúde", lessons: [
    L("en-8-1", "O corpo", "cabeça|head; braço|arm; perna|leg; mão|hand; olho|eye; costas|back", [
      ["Minha cabeça dói", "My head hurts", "I have a headache"],
      ["Ele quebrou o braço", "He broke his arm"],
      ["Lave as mãos antes de comer", "Wash your hands before eating"],
      ["Estou com dor nas costas", "I have a backache", "My back hurts"]]),
    L("en-8-2", "No médico", "médico|doctor; febre|fever; tosse|cough; remédio|medicine; doente|sick; descansar|rest", [
      ["Eu preciso ver um médico", "I need to see a doctor"],
      ["Estou com febre e tosse", "I have a fever and a cough"],
      ["Tome este remédio duas vezes por dia", "Take this medicine twice a day"],
      ["Você deveria descansar em casa", "You should rest at home"]]),
    L("en-8-3", "Hábitos saudáveis", "exercício|exercise; dormir|sleep; legumes|vegetables; açúcar|sugar; caminhar|walk; saudável|healthy", [
      ["Eu caminho trinta minutos todos os dias", "I walk thirty minutes every day", "I walk for thirty minutes every day"],
      ["Coma mais legumes e menos açúcar", "Eat more vegetables and less sugar"],
      ["Dormir bem é muito importante", "Sleeping well is very important"],
      ["Ela faz exercício três vezes por semana", "She exercises three times a week"]]),
  ]},
  { level: "A2", title: "Unidade 9 — Planos", lessons: [
    L("en-9-1", "Amanhã", "amanhã|tomorrow; reunião|meeting; cedo|early; ligar|call; chover|rain; acordar|wake up", [
      ["Amanhã eu vou acordar cedo", "Tomorrow I am going to wake up early", "Tomorrow I'm going to wake up early", "I am going to wake up early tomorrow"],
      ["Vai chover amanhã", "It is going to rain tomorrow", "It's going to rain tomorrow", "It will rain tomorrow"],
      ["Eu vou te ligar à noite", "I am going to call you tonight", "I'll call you tonight", "I will call you tonight"],
      ["Nós temos uma reunião às nove", "We have a meeting at nine"]]),
    L("en-9-2", "Convites", "festa|party; convidar|invite; livre|free; aniversário|birthday; claro|of course; talvez|maybe", [
      ["Você quer vir à minha festa?", "Do you want to come to my party?", "Would you like to come to my party?"],
      ["Você está livre no sábado?", "Are you free on Saturday?"],
      ["Claro, eu adoraria ir", "Of course, I would love to go", "Of course, I'd love to go"],
      ["Talvez no próximo fim de semana", "Maybe next weekend"]]),
    L("en-9-3", "O futuro", "próximo ano|next year; sonho|dream; aprender|learn; mudar|move; esperar|hope; emprego|job", [
      ["No próximo ano eu quero aprender a dirigir", "Next year I want to learn to drive", "Next year I want to learn how to drive"],
      ["Meu sonho é morar em outro país", "My dream is to live in another country"],
      ["Eu espero encontrar um emprego melhor", "I hope to find a better job"],
      ["Eles vão se mudar para uma casa maior", "They are going to move to a bigger house", "They're going to move to a bigger house"]]),
  ]},

  { level: "B1", title: "Unidade 10 — Trabalho", lessons: [
    L("en-10-1", "Entrevista", "experiência|experience; vaga|position; salário|salary; habilidades|skills; equipe|team; candidatar-se|apply", [
      ["Eu gostaria de me candidatar a esta vaga", "I would like to apply for this position", "I'd like to apply for this position"],
      ["Tenho cinco anos de experiência em vendas", "I have five years of experience in sales"],
      ["Gosto de trabalhar em equipe", "I like working in a team", "I like to work in a team"],
      ["Quais são suas principais habilidades?", "What are your main skills?"]]),
    L("en-10-2", "No escritório", "prazo|deadline; relatório|report; chefe|boss; colega|coworker; terminar|finish; ocupado|busy", [
      ["Preciso terminar este relatório até sexta-feira", "I need to finish this report by Friday"],
      ["Minha chefe está ocupada agora", "My boss is busy right now", "My boss is busy now"],
      ["O prazo foi adiado para a próxima semana", "The deadline was postponed to next week", "The deadline was moved to next week"],
      ["Meu colega me ajudou com o projeto", "My coworker helped me with the project", "My colleague helped me with the project"]]),
    L("en-10-3", "E-mails", "anexo|attachment; responder|reply; assunto|subject; atenciosamente|best regards; enviar|send; confirmar|confirm", [
      ["Segue em anexo o documento", "Please find the document attached", "The document is attached"],
      ["Você poderia confirmar o horário da reunião?", "Could you confirm the time of the meeting?", "Could you confirm the meeting time?"],
      ["Vou responder ao seu e-mail ainda hoje", "I will reply to your email later today", "I'll reply to your email later today"],
      ["Obrigado pela resposta rápida", "Thank you for the quick reply", "Thanks for the quick reply"]]),
  ]},
  { level: "B1", title: "Unidade 11 — Opiniões", lessons: [
    L("en-11-1", "Concordar e discordar", "eu concordo|I agree; eu discordo|I disagree; ponto|point; verdade|true; eu acho|I think; depende|it depends", [
      ["Eu acho que você tem razão", "I think you are right", "I think you're right"],
      ["Eu não concordo com essa ideia", "I don't agree with that idea", "I do not agree with that idea", "I disagree with that idea"],
      ["Depende da situação", "It depends on the situation"],
      ["Esse é um bom ponto, mas não é sempre verdade", "That is a good point, but it is not always true", "That's a good point, but it's not always true"]]),
    L("en-11-2", "Comparações", "melhor|better; pior|worse; mais barato|cheaper; mais caro|more expensive; o melhor|the best; o pior|the worst", [
      ["Este celular é mais barato do que aquele", "This phone is cheaper than that one"],
      ["A cidade é mais cara do que o campo", "The city is more expensive than the countryside"],
      ["Hoje está tão quente quanto ontem", "Today is as hot as yesterday"],
      ["Este é o melhor restaurante da cidade", "This is the best restaurant in the city", "This is the best restaurant in town"]]),
    L("en-11-3", "Preferências", "eu prefiro|I prefer; em vez de|instead of; eu odeio|I hate; eu adoro|I love; tanto faz|I don't mind; preferido|favorite", [
      ["Eu prefiro chá em vez de café", "I prefer tea instead of coffee", "I prefer tea to coffee"],
      ["Tanto faz para mim, você escolhe", "I don't mind, you choose", "It doesn't matter to me, you choose"],
      ["Eu adoro ler antes de dormir", "I love reading before bed", "I love reading before going to sleep", "I love to read before going to sleep"],
      ["Qual é o seu filme preferido?", "What is your favorite movie?", "What's your favorite movie?"]]),
  ]},
  { level: "B1", title: "Unidade 12 — Experiências", lessons: [
    L("en-12-1", "Já e nunca", "já|ever; nunca|never; ainda não|not yet; acabei de|have just; vezes|times; experimentar|try", [
      ["Você já esteve no Japão?", "Have you ever been to Japan?"],
      ["Eu nunca experimentei sushi", "I have never tried sushi", "I've never tried sushi"],
      ["Ainda não terminei o livro", "I haven't finished the book yet", "I have not finished the book yet"],
      ["Ela acabou de chegar em casa", "She has just arrived home", "She has just got home", "She's just got home"]]),
    L("en-12-2", "Desde e há", "desde|since; há|for; morar|live; conhecer|know; muito tempo|a long time; estudar|study", [
      ["Eu moro aqui há dez anos", "I have lived here for ten years", "I've lived here for ten years", "I have been living here for ten years"],
      ["Nós nos conhecemos desde a escola", "We have known each other since school", "We've known each other since school"],
      ["Faz muito tempo que não te vejo", "I haven't seen you for a long time", "I haven't seen you in a long time", "Long time no see"],
      ["Ela estuda inglês desde janeiro", "She has been studying English since January", "She's been studying English since January", "She has studied English since January"]]),
    L("en-12-3", "Contando histórias", "de repente|suddenly; enquanto|while; quando|when; aconteceu|happened; perdi|lost; carteira|wallet", [
      ["Enquanto eu caminhava, começou a chover", "While I was walking, it started to rain", "While I was walking, it began to rain"],
      ["De repente, as luzes se apagaram", "Suddenly, the lights went out"],
      ["Eu perdi minha carteira no ônibus", "I lost my wallet on the bus"],
      ["O que aconteceu quando você chegou?", "What happened when you arrived?"]]),
  ]},
  { level: "B1", title: "Unidade 13 — O mundo", lessons: [
    L("en-13-1", "Notícias", "notícias|news; governo|government; eleição|election; jornal|newspaper; aumentar|increase; segundo|according to", [
      ["Segundo o jornal, os preços vão aumentar", "According to the newspaper, prices are going to rise", "According to the newspaper, prices are going to increase", "According to the newspaper, prices will increase"],
      ["Eu leio as notícias todas as manhãs", "I read the news every morning"],
      ["O governo anunciou novas regras", "The government announced new rules"],
      ["A eleição será no próximo mês", "The election will be next month", "The election is next month"]]),
    L("en-13-2", "Meio ambiente", "lixo|trash; reciclar|recycle; poluição|pollution; energia|energy; desperdiçar|waste; clima|climate", [
      ["Devemos reciclar mais o nosso lixo", "We should recycle our trash more", "We should recycle more of our trash"],
      ["A poluição é um grande problema nas cidades", "Pollution is a big problem in cities"],
      ["Não desperdice água nem energia", "Don't waste water or energy", "Do not waste water or energy"],
      ["As mudanças climáticas afetam todos nós", "Climate change affects all of us", "Climate change affects us all"]]),
    L("en-13-3", "Tecnologia", "aplicativo|app; senha|password; baixar|download; tela|screen; atualizar|update; dados|data", [
      ["Esqueci minha senha de novo", "I forgot my password again"],
      ["Você precisa atualizar o aplicativo", "You need to update the app"],
      ["Eu passo muito tempo na frente da tela", "I spend a lot of time in front of the screen"],
      ["Proteja seus dados pessoais", "Protect your personal data"]]),
  ]},

  { level: "B2", title: "Unidade 14 — Hipóteses", lessons: [
    L("en-14-1", "Se eu fosse", "se|if; eu fosse|I were; poderia|could; ganhar|win; loteria|lottery; viajaria|would travel", [
      ["Se eu ganhasse na loteria, viajaria pelo mundo", "If I won the lottery, I would travel around the world", "If I won the lottery, I'd travel around the world"],
      ["Se eu fosse você, aceitaria a oferta", "If I were you, I would accept the offer", "If I were you, I'd accept the offer"],
      ["O que você faria se pudesse voar?", "What would you do if you could fly?"],
      ["Se eu tivesse mais tempo, aprenderia piano", "If I had more time, I would learn the piano", "If I had more time, I'd learn the piano", "If I had more time, I would learn piano"]]),
    L("en-14-2", "Arrependimentos", "deveria ter|should have; teria|would have; arrependimento|regret; perder|miss; perceber|realize; conselho|advice", [
      ["Eu deveria ter estudado mais para a prova", "I should have studied more for the exam", "I should have studied more for the test"],
      ["Se eu tivesse saído mais cedo, não teria perdido o trem", "If I had left earlier, I would not have missed the train", "If I had left earlier, I wouldn't have missed the train"],
      ["Ela queria ter escutado o conselho", "She wishes she had listened to the advice", "She wished she had listened to the advice"],
      ["Eu não percebi que era tão tarde", "I didn't realize it was so late", "I did not realize it was so late"]]),
    L("en-14-3", "Condições", "quem dera|I wish; contanto que|as long as; caso|in case; a menos que|unless; guarda-chuva|umbrella; fluentemente|fluently", [
      ["Quem dera eu falasse inglês fluentemente", "I wish I spoke English fluently", "I wish I could speak English fluently"],
      ["Leve um guarda-chuva caso chova", "Take an umbrella in case it rains"],
      ["Pode ir, contanto que volte antes da meia-noite", "You can go as long as you come back before midnight", "You can go, as long as you come back before midnight"],
      ["Não vou sair a menos que você venha comigo", "I won't go out unless you come with me", "I will not go out unless you come with me"]]),
  ]},
  { level: "B2", title: "Unidade 15 — Argumentação", lessons: [
    L("en-15-1", "Conectivos", "embora|although; portanto|therefore; além disso|moreover; no entanto|however; apesar de|despite; por outro lado|on the other hand", [
      ["Embora estivesse cansado, ele terminou o trabalho", "Although he was tired, he finished the work", "Although he was tired, he finished the job"],
      ["Apesar da chuva, o jogo continuou", "Despite the rain, the game continued"],
      ["O plano é caro; no entanto, vale a pena", "The plan is expensive; however, it is worth it", "The plan is expensive; however, it's worth it"],
      ["Por outro lado, há muitas vantagens", "On the other hand, there are many advantages"]]),
    L("en-15-2", "Debater", "argumento|argument; evidência|evidence; convencer|convince; apoiar|support; pesquisa|research; conclusão|conclusion", [
      ["A pesquisa mostra evidências claras", "The research shows clear evidence"],
      ["Não estou convencido pelo seu argumento", "I'm not convinced by your argument", "I am not convinced by your argument"],
      ["Muitas pessoas apoiam essa mudança", "Many people support this change"],
      ["Em conclusão, precisamos agir agora", "In conclusion, we need to act now"]]),
    L("en-15-3", "Causa e efeito", "devido a|due to; como resultado|as a result; causar|cause; consequência|consequence; levar a|lead to; por causa de|because of", [
      ["O voo foi cancelado devido ao mau tempo", "The flight was canceled due to bad weather", "The flight was cancelled due to bad weather"],
      ["Como resultado, as vendas caíram", "As a result, sales fell", "As a result, sales dropped"],
      ["A falta de sono pode levar a problemas de saúde", "Lack of sleep can lead to health problems"],
      ["Por causa do trânsito, chegamos atrasados", "Because of the traffic, we arrived late"]]),
  ]},
  { level: "B2", title: "Unidade 16 — Registro e expressões", lessons: [
    L("en-16-1", "Linguagem formal", "prezado|dear; solicitar|request; agradeceria|would appreciate; disponível|available; informar|inform; lamentar|regret", [
      ["Prezado senhor, gostaria de solicitar informações", "Dear Sir, I would like to request information", "Dear Sir, I'd like to request information"],
      ["Agradeceria se pudesse me responder em breve", "I would appreciate it if you could reply soon", "I'd appreciate it if you could reply soon"],
      ["Lamentamos informar que o produto não está disponível", "We regret to inform you that the product is not available", "We regret to inform you that the product is unavailable"],
      ["Fico à disposição para qualquer dúvida", "Please let me know if you have any questions", "I remain available for any questions"]]),
    L("en-16-2", "Expressões idiomáticas", "moleza|a piece of cake; quebrar o gelo|break the ice; custar os olhos da cara|cost an arm and a leg; chover canivete|rain cats and dogs; ao pé da letra|literally; cair a ficha|sink in", [
      ["A prova foi moleza", "The exam was a piece of cake", "The test was a piece of cake"],
      ["Está chovendo canivete lá fora", "It's raining cats and dogs outside", "It is raining cats and dogs outside"],
      ["Uma piada pode quebrar o gelo", "A joke can break the ice"],
      ["Esse carro custou os olhos da cara", "That car cost an arm and a leg"]]),
    L("en-16-3", "Phrasal verbs", "desistir|give up; descobrir|find out; adiar|put off; cuidar de|look after; continuar|carry on; se dar bem|get along", [
      ["Nunca desista dos seus sonhos", "Never give up on your dreams"],
      ["Eu descobri a verdade ontem", "I found out the truth yesterday"],
      ["Pare de adiar suas tarefas", "Stop putting off your tasks"],
      ["Eu me dou bem com meus colegas", "I get along with my coworkers", "I get along with my colleagues", "I get along well with my colleagues"]]),
  ]},
];
