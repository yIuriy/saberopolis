// Alemão A2–B2. Mesmo formato compacto de levels-en.js.
import { L } from "./levels-util.js";

export const DE_LEVELS = [
  { level: "A2", title: "Einheit 6 — Reisen", lessons: [
    L("de-6-1", "Am Flughafen", "passaporte|der Reisepass; voo|der Flug; mala|der Koffer; portão|das Gate; atrasado|verspätet; bilhete|das Ticket", [
      ["Onde fica o portão doze?", "Wo ist Gate zwölf?"],
      ["Meu voo está atrasado", "Mein Flug ist verspätet", "Mein Flug hat Verspätung"],
      ["Posso ver seu passaporte?", "Kann ich Ihren Reisepass sehen?", "Darf ich Ihren Reisepass sehen?"],
      ["Minha mala é muito pesada", "Mein Koffer ist sehr schwer"]]),
    L("de-6-2", "Im Hotel", "quarto|das Zimmer; chave|der Schlüssel; reserva|die Reservierung; café da manhã|das Frühstück; andar|der Stock; toalha|das Handtuch", [
      ["Eu tenho uma reserva para duas noites", "Ich habe eine Reservierung für zwei Nächte"],
      ["O café da manhã está incluído?", "Ist das Frühstück inklusive?", "Ist das Frühstück inbegriffen?"],
      ["Meu quarto fica no terceiro andar", "Mein Zimmer ist im dritten Stock"],
      ["Você pode me dar outra toalha?", "Können Sie mir noch ein Handtuch geben?", "Kannst du mir noch ein Handtuch geben?"]]),
    L("de-6-3", "Wegbeschreibung", "esquerda|links; direita|rechts; reto|geradeaus; esquina|die Ecke; perto|nah; longe|weit", [
      ["Vire à esquerda na esquina", "Biegen Sie an der Ecke links ab", "Bieg an der Ecke links ab"],
      ["Siga reto por dois quarteirões", "Gehen Sie zwei Straßen geradeaus", "Geh zwei Straßen geradeaus"],
      ["A estação fica longe daqui?", "Ist der Bahnhof weit von hier?"],
      ["O museu fica perto do parque", "Das Museum ist nah am Park", "Das Museum ist in der Nähe des Parks"]]),
  ]},
  { level: "A2", title: "Einheit 7 — Vergangenheit", lessons: [
    L("de-7-1", "Gestern", "ontem|gestern; fui|ich bin gegangen; comi|ich habe gegessen; vi|ich habe gesehen; comprei|ich habe gekauft; fiz|ich habe gemacht", [
      ["Ontem eu fui ao cinema", "Gestern bin ich ins Kino gegangen", "Ich bin gestern ins Kino gegangen"],
      ["Eu comprei um livro novo", "Ich habe ein neues Buch gekauft"],
      ["Nós vimos um filme engraçado", "Wir haben einen lustigen Film gesehen"],
      ["O que você fez ontem?", "Was hast du gestern gemacht?"]]),
    L("de-7-2", "Wochenende", "visitei|ich habe besucht; joguei|ich habe gespielt; dormi|ich habe geschlafen; cozinhei|ich habe gekocht; até tarde|lange; avós|die Großeltern", [
      ["No sábado passado eu visitei meus avós", "Letzten Samstag habe ich meine Großeltern besucht", "Ich habe letzten Samstag meine Großeltern besucht"],
      ["Eu dormi até tarde no domingo", "Am Sonntag habe ich lange geschlafen", "Ich habe am Sonntag lange geschlafen"],
      ["Eles jogaram futebol no parque", "Sie haben im Park Fußball gespielt"],
      ["Ela cozinhou um jantar delicioso", "Sie hat ein leckeres Abendessen gekocht"]]),
    L("de-7-3", "Urlaub", "férias|der Urlaub; praia|der Strand; viajei|ich bin gereist; mar|das Meer; fotos|die Fotos; incrível|unglaublich", [
      ["Nas férias eu viajei para a praia", "Im Urlaub bin ich an den Strand gefahren", "Im Urlaub bin ich an den Strand gereist"],
      ["O mar estava muito frio", "Das Meer war sehr kalt"],
      ["Nós tiramos muitas fotos", "Wir haben viele Fotos gemacht"],
      ["Foi uma viagem incrível", "Es war eine unglaubliche Reise", "Das war eine unglaubliche Reise"]]),
  ]},
  { level: "A2", title: "Einheit 8 — Gesundheit", lessons: [
    L("de-8-1", "Der Körper", "cabeça|der Kopf; braço|der Arm; perna|das Bein; mão|die Hand; olho|das Auge; costas|der Rücken", [
      ["Minha cabeça dói", "Mein Kopf tut weh", "Ich habe Kopfschmerzen"],
      ["Ele quebrou o braço", "Er hat sich den Arm gebrochen"],
      ["Lave as mãos antes de comer", "Wasch dir die Hände vor dem Essen", "Waschen Sie sich die Hände vor dem Essen"],
      ["Estou com dor nas costas", "Ich habe Rückenschmerzen", "Mein Rücken tut weh"]]),
    L("de-8-2", "Beim Arzt", "médico|der Arzt; febre|das Fieber; tosse|der Husten; remédio|das Medikament; doente|krank; descansar|sich ausruhen", [
      ["Eu preciso ver um médico", "Ich muss zum Arzt", "Ich muss zum Arzt gehen"],
      ["Estou com febre e tosse", "Ich habe Fieber und Husten"],
      ["Tome este remédio duas vezes por dia", "Nehmen Sie dieses Medikament zweimal am Tag", "Nimm dieses Medikament zweimal am Tag"],
      ["Você deveria descansar em casa", "Du solltest dich zu Hause ausruhen", "Sie sollten sich zu Hause ausruhen"]]),
    L("de-8-3", "Gesund leben", "exercício|der Sport; dormir|schlafen; legumes|das Gemüse; açúcar|der Zucker; caminhar|spazieren gehen; saudável|gesund", [
      ["Eu caminho trinta minutos todos os dias", "Ich gehe jeden Tag dreißig Minuten spazieren"],
      ["Coma mais legumes e menos açúcar", "Iss mehr Gemüse und weniger Zucker"],
      ["Dormir bem é muito importante", "Gut schlafen ist sehr wichtig", "Gut zu schlafen ist sehr wichtig"],
      ["Ela faz exercício três vezes por semana", "Sie macht dreimal pro Woche Sport", "Sie macht dreimal in der Woche Sport"]]),
  ]},
  { level: "A2", title: "Einheit 9 — Pläne", lessons: [
    L("de-9-1", "Morgen", "amanhã|morgen; reunião|das Meeting; cedo|früh; ligar|anrufen; chover|regnen; acordar|aufwachen", [
      ["Amanhã eu vou acordar cedo", "Morgen wache ich früh auf", "Ich wache morgen früh auf", "Morgen werde ich früh aufwachen"],
      ["Vai chover amanhã", "Morgen regnet es", "Es wird morgen regnen", "Morgen wird es regnen"],
      ["Eu vou te ligar à noite", "Ich rufe dich heute Abend an", "Ich werde dich heute Abend anrufen"],
      ["Nós temos uma reunião às nove", "Wir haben um neun ein Meeting", "Wir haben ein Meeting um neun"]]),
    L("de-9-2", "Einladungen", "festa|die Party; convidar|einladen; livre|frei; aniversário|der Geburtstag; claro|natürlich; talvez|vielleicht", [
      ["Você quer vir à minha festa?", "Willst du zu meiner Party kommen?", "Möchtest du zu meiner Party kommen?"],
      ["Você está livre no sábado?", "Hast du am Samstag Zeit?", "Bist du am Samstag frei?"],
      ["Claro, eu adoraria ir", "Natürlich, ich komme gern", "Natürlich, ich würde gern kommen"],
      ["Talvez no próximo fim de semana", "Vielleicht nächstes Wochenende", "Vielleicht am nächsten Wochenende"]]),
    L("de-9-3", "Die Zukunft", "próximo ano|nächstes Jahr; sonho|der Traum; aprender|lernen; mudar|umziehen; esperar|hoffen; emprego|die Arbeit", [
      ["No próximo ano eu quero aprender a dirigir", "Nächstes Jahr will ich Auto fahren lernen", "Nächstes Jahr möchte ich Auto fahren lernen"],
      ["Meu sonho é morar em outro país", "Mein Traum ist es, in einem anderen Land zu leben"],
      ["Eu espero encontrar um emprego melhor", "Ich hoffe, eine bessere Arbeit zu finden", "Ich hoffe, ich finde eine bessere Arbeit"],
      ["Eles vão se mudar para uma casa maior", "Sie ziehen in ein größeres Haus um", "Sie werden in ein größeres Haus umziehen"]]),
  ]},

  { level: "B1", title: "Einheit 10 — Arbeit", lessons: [
    L("de-10-1", "Vorstellungsgespräch", "experiência|die Erfahrung; vaga|die Stelle; salário|das Gehalt; habilidades|die Fähigkeiten; equipe|das Team; candidatar-se|sich bewerben", [
      ["Eu gostaria de me candidatar a esta vaga", "Ich möchte mich auf diese Stelle bewerben", "Ich würde mich gern auf diese Stelle bewerben"],
      ["Tenho cinco anos de experiência em vendas", "Ich habe fünf Jahre Erfahrung im Verkauf"],
      ["Gosto de trabalhar em equipe", "Ich arbeite gern im Team"],
      ["Quais são suas principais habilidades?", "Was sind Ihre wichtigsten Fähigkeiten?"]]),
    L("de-10-2", "Im Büro", "prazo|die Frist; relatório|der Bericht; chefe|die Chefin; colega|der Kollege; terminar|fertig machen; ocupado|beschäftigt", [
      ["Preciso terminar este relatório até sexta-feira", "Ich muss diesen Bericht bis Freitag fertig machen", "Ich muss diesen Bericht bis Freitag fertigstellen"],
      ["Minha chefe está ocupada agora", "Meine Chefin ist gerade beschäftigt"],
      ["O prazo foi adiado para a próxima semana", "Die Frist wurde auf nächste Woche verschoben"],
      ["Meu colega me ajudou com o projeto", "Mein Kollege hat mir bei dem Projekt geholfen", "Mein Kollege hat mir beim Projekt geholfen"]]),
    L("de-10-3", "E-Mails", "anexo|der Anhang; responder|antworten; assunto|der Betreff; atenciosamente|mit freundlichen Grüßen; enviar|schicken; confirmar|bestätigen", [
      ["Segue em anexo o documento", "Im Anhang finden Sie das Dokument", "Das Dokument ist im Anhang"],
      ["Você poderia confirmar o horário da reunião?", "Könnten Sie die Uhrzeit des Meetings bestätigen?"],
      ["Vou responder ao seu e-mail ainda hoje", "Ich antworte noch heute auf Ihre E-Mail", "Ich werde noch heute auf Ihre E-Mail antworten"],
      ["Obrigado pela resposta rápida", "Danke für die schnelle Antwort", "Vielen Dank für die schnelle Antwort"]]),
  ]},
  { level: "B1", title: "Einheit 11 — Meinungen", lessons: [
    L("de-11-1", "Zustimmen und widersprechen", "eu concordo|ich stimme zu; eu discordo|ich bin anderer Meinung; ponto|der Punkt; verdade|wahr; eu acho|ich finde; depende|es kommt darauf an", [
      ["Eu acho que você tem razão", "Ich finde, du hast recht", "Ich glaube, du hast recht"],
      ["Eu não concordo com essa ideia", "Ich bin mit dieser Idee nicht einverstanden", "Ich stimme dieser Idee nicht zu"],
      ["Depende da situação", "Es kommt auf die Situation an"],
      ["Esse é um bom ponto, mas não é sempre verdade", "Das ist ein guter Punkt, aber es ist nicht immer wahr"]]),
    L("de-11-2", "Vergleiche", "melhor|besser; pior|schlechter; mais barato|billiger; mais caro|teurer; o melhor|am besten; o pior|am schlechtesten", [
      ["Este celular é mais barato do que aquele", "Dieses Handy ist billiger als das da", "Dieses Handy ist billiger als jenes"],
      ["A cidade é mais cara do que o campo", "Die Stadt ist teurer als das Land"],
      ["Hoje está tão quente quanto ontem", "Heute ist es so warm wie gestern", "Heute ist es so heiß wie gestern"],
      ["Este é o melhor restaurante da cidade", "Das ist das beste Restaurant der Stadt", "Das ist das beste Restaurant in der Stadt"]]),
    L("de-11-3", "Vorlieben", "eu prefiro|ich bevorzuge; em vez de|statt; eu odeio|ich hasse; eu adoro|ich liebe; tanto faz|egal; preferido|Lieblings-", [
      ["Eu prefiro chá em vez de café", "Ich trinke lieber Tee statt Kaffee", "Ich trinke lieber Tee als Kaffee"],
      ["Tanto faz para mim, você escolhe", "Das ist mir egal, du entscheidest", "Mir ist das egal, du entscheidest"],
      ["Eu adoro ler antes de dormir", "Ich liebe es, vor dem Schlafen zu lesen", "Ich lese sehr gern vor dem Schlafen"],
      ["Qual é o seu filme preferido?", "Was ist dein Lieblingsfilm?"]]),
  ]},
  { level: "B1", title: "Einheit 12 — Erfahrungen", lessons: [
    L("de-12-1", "Schon und nie", "já|schon; nunca|noch nie; ainda não|noch nicht; acabei de|gerade; vezes|mal; experimentar|probieren", [
      ["Você já esteve no Japão?", "Warst du schon einmal in Japan?", "Bist du schon mal in Japan gewesen?"],
      ["Eu nunca experimentei sushi", "Ich habe noch nie Sushi probiert"],
      ["Ainda não terminei o livro", "Ich habe das Buch noch nicht fertig gelesen", "Ich bin mit dem Buch noch nicht fertig"],
      ["Ela acabou de chegar em casa", "Sie ist gerade nach Hause gekommen"]]),
    L("de-12-2", "Seit", "desde|seit; há|seit; morar|wohnen; conhecer|kennen; muito tempo|lange; estudar|lernen", [
      ["Eu moro aqui há dez anos", "Ich wohne seit zehn Jahren hier"],
      ["Nós nos conhecemos desde a escola", "Wir kennen uns seit der Schule"],
      ["Faz muito tempo que não te vejo", "Ich habe dich lange nicht gesehen", "Lange nicht gesehen"],
      ["Ela estuda alemão desde janeiro", "Sie lernt seit Januar Deutsch"]]),
    L("de-12-3", "Geschichten erzählen", "de repente|plötzlich; enquanto|während; quando|als; aconteceu|ist passiert; perdi|ich habe verloren; carteira|die Brieftasche", [
      ["Enquanto eu caminhava, começou a chover", "Während ich spazieren ging, fing es an zu regnen"],
      ["De repente, as luzes se apagaram", "Plötzlich ging das Licht aus"],
      ["Eu perdi minha carteira no ônibus", "Ich habe meine Brieftasche im Bus verloren", "Ich habe mein Portemonnaie im Bus verloren"],
      ["O que aconteceu quando você chegou?", "Was ist passiert, als du angekommen bist?"]]),
  ]},
  { level: "B1", title: "Einheit 13 — Die Welt", lessons: [
    L("de-13-1", "Nachrichten", "notícias|die Nachrichten; governo|die Regierung; eleição|die Wahl; jornal|die Zeitung; aumentar|steigen; segundo|laut", [
      ["Segundo o jornal, os preços vão aumentar", "Laut der Zeitung werden die Preise steigen", "Laut Zeitung werden die Preise steigen"],
      ["Eu leio as notícias todas as manhãs", "Ich lese jeden Morgen die Nachrichten"],
      ["O governo anunciou novas regras", "Die Regierung hat neue Regeln angekündigt"],
      ["A eleição será no próximo mês", "Die Wahl ist nächsten Monat", "Die Wahl findet nächsten Monat statt"]]),
    L("de-13-2", "Umwelt", "lixo|der Müll; reciclar|recyceln; poluição|die Verschmutzung; energia|die Energie; desperdiçar|verschwenden; clima|das Klima", [
      ["Devemos reciclar mais o nosso lixo", "Wir sollten unseren Müll mehr recyceln"],
      ["A poluição é um grande problema nas cidades", "Die Verschmutzung ist ein großes Problem in den Städten", "Verschmutzung ist ein großes Problem in Städten"],
      ["Não desperdice água nem energia", "Verschwende weder Wasser noch Energie"],
      ["As mudanças climáticas afetam todos nós", "Der Klimawandel betrifft uns alle"]]),
    L("de-13-3", "Technik", "aplicativo|die App; senha|das Passwort; baixar|herunterladen; tela|der Bildschirm; atualizar|aktualisieren; dados|die Daten", [
      ["Esqueci minha senha de novo", "Ich habe mein Passwort schon wieder vergessen", "Ich habe mein Passwort wieder vergessen"],
      ["Você precisa atualizar o aplicativo", "Du musst die App aktualisieren", "Sie müssen die App aktualisieren"],
      ["Eu passo muito tempo na frente da tela", "Ich verbringe viel Zeit vor dem Bildschirm"],
      ["Proteja seus dados pessoais", "Schütze deine persönlichen Daten", "Schützen Sie Ihre persönlichen Daten"]]),
  ]},

  { level: "B2", title: "Einheit 14 — Konjunktiv", lessons: [
    L("de-14-1", "Wenn ich wäre", "se|wenn; eu fosse|ich wäre; poderia|könnte; ganhar|gewinnen; loteria|das Lotto; viajaria|würde reisen", [
      ["Se eu ganhasse na loteria, viajaria pelo mundo", "Wenn ich im Lotto gewinnen würde, würde ich um die Welt reisen", "Wenn ich im Lotto gewänne, würde ich um die Welt reisen"],
      ["Se eu fosse você, aceitaria a oferta", "Wenn ich du wäre, würde ich das Angebot annehmen", "An deiner Stelle würde ich das Angebot annehmen"],
      ["O que você faria se pudesse voar?", "Was würdest du machen, wenn du fliegen könntest?", "Was würdest du tun, wenn du fliegen könntest?"],
      ["Se eu tivesse mais tempo, aprenderia piano", "Wenn ich mehr Zeit hätte, würde ich Klavier lernen"]]),
    L("de-14-2", "Bedauern", "deveria ter|hätte sollen; teria|hätte; arrependimento|die Reue; perder|verpassen; perceber|merken; conselho|der Rat", [
      ["Eu deveria ter estudado mais para a prova", "Ich hätte mehr für die Prüfung lernen sollen"],
      ["Se eu tivesse saído mais cedo, não teria perdido o trem", "Wenn ich früher losgegangen wäre, hätte ich den Zug nicht verpasst"],
      ["Ela queria ter escutado o conselho", "Sie wünschte, sie hätte auf den Rat gehört"],
      ["Eu não percebi que era tão tarde", "Ich habe nicht gemerkt, dass es so spät war"]]),
    L("de-14-3", "Bedingungen", "quem dera|ich wünschte; contanto que|solange; caso|falls; a menos que|es sei denn; guarda-chuva|der Regenschirm; fluentemente|fließend", [
      ["Quem dera eu falasse alemão fluentemente", "Ich wünschte, ich spräche fließend Deutsch", "Ich wünschte, ich könnte fließend Deutsch sprechen"],
      ["Leve um guarda-chuva caso chova", "Nimm einen Regenschirm mit, falls es regnet"],
      ["Pode ir, contanto que volte antes da meia-noite", "Du kannst gehen, solange du vor Mitternacht zurückkommst"],
      ["Não vou sair a menos que você venha comigo", "Ich gehe nicht aus, es sei denn, du kommst mit", "Ich gehe nur aus, wenn du mitkommst"]]),
  ]},
  { level: "B2", title: "Einheit 15 — Argumentieren", lessons: [
    L("de-15-1", "Konnektoren", "embora|obwohl; portanto|deshalb; além disso|außerdem; no entanto|jedoch; apesar de|trotz; por outro lado|andererseits", [
      ["Embora estivesse cansado, ele terminou o trabalho", "Obwohl er müde war, hat er die Arbeit beendet", "Obwohl er müde war, beendete er die Arbeit"],
      ["Apesar da chuva, o jogo continuou", "Trotz des Regens ging das Spiel weiter"],
      ["O plano é caro; no entanto, vale a pena", "Der Plan ist teuer; jedoch lohnt er sich", "Der Plan ist teuer, aber er lohnt sich"],
      ["Por outro lado, há muitas vantagens", "Andererseits gibt es viele Vorteile"]]),
    L("de-15-2", "Diskutieren", "argumento|das Argument; evidência|der Beweis; convencer|überzeugen; apoiar|unterstützen; pesquisa|die Forschung; conclusão|das Fazit", [
      ["A pesquisa mostra evidências claras", "Die Forschung zeigt klare Beweise"],
      ["Não estou convencido pelo seu argumento", "Dein Argument überzeugt mich nicht", "Ihr Argument überzeugt mich nicht"],
      ["Muitas pessoas apoiam essa mudança", "Viele Menschen unterstützen diese Änderung"],
      ["Em conclusão, precisamos agir agora", "Zusammenfassend müssen wir jetzt handeln", "Fazit: Wir müssen jetzt handeln"]]),
    L("de-15-3", "Ursache und Wirkung", "devido a|wegen; como resultado|infolgedessen; causar|verursachen; consequência|die Folge; levar a|führen zu; por causa de|aufgrund", [
      ["O voo foi cancelado devido ao mau tempo", "Der Flug wurde wegen des schlechten Wetters gestrichen", "Der Flug wurde wegen schlechten Wetters annulliert"],
      ["Como resultado, as vendas caíram", "Infolgedessen sind die Verkäufe gesunken"],
      ["A falta de sono pode levar a problemas de saúde", "Schlafmangel kann zu gesundheitlichen Problemen führen", "Schlafmangel kann zu Gesundheitsproblemen führen"],
      ["Por causa do trânsito, chegamos atrasados", "Wegen des Verkehrs sind wir zu spät gekommen"]]),
  ]},
  { level: "B2", title: "Einheit 16 — Register und Redewendungen", lessons: [
    L("de-16-1", "Formelle Sprache", "prezado|sehr geehrte; solicitar|anfragen; agradeceria|ich wäre dankbar; disponível|verfügbar; informar|mitteilen; lamentar|bedauern", [
      ["Prezado senhor, gostaria de solicitar informações", "Sehr geehrter Herr, ich möchte Informationen anfragen", "Sehr geehrter Herr, ich würde gern Informationen anfragen"],
      ["Agradeceria se pudesse me responder em breve", "Ich wäre Ihnen dankbar, wenn Sie mir bald antworten könnten"],
      ["Lamentamos informar que o produto não está disponível", "Wir bedauern, Ihnen mitteilen zu müssen, dass das Produkt nicht verfügbar ist"],
      ["Fico à disposição para qualquer dúvida", "Für Fragen stehe ich Ihnen gern zur Verfügung", "Bei Fragen stehe ich Ihnen gern zur Verfügung"]]),
    L("de-16-2", "Redewendungen", "moleza|ein Kinderspiel; ter sorte|Schwein haben; não é da minha conta|nicht mein Bier; estar com a corda no pescoço|das Wasser bis zum Hals haben; ficar de olho|im Auge behalten; cair a ficha|der Groschen fällt", [
      ["A prova foi moleza", "Die Prüfung war ein Kinderspiel"],
      ["Nós tivemos muita sorte", "Wir haben Schwein gehabt", "Wir hatten großes Glück"],
      ["Isso não é da minha conta", "Das ist nicht mein Bier"],
      ["Finalmente caiu a ficha", "Endlich ist der Groschen gefallen"]]),
    L("de-16-3", "Trennbare Verben", "desistir|aufgeben; descobrir|herausfinden; adiar|verschieben; cuidar de|aufpassen auf; continuar|weitermachen; se dar bem|sich verstehen", [
      ["Nunca desista dos seus sonhos", "Gib deine Träume niemals auf"],
      ["Eu descobri a verdade ontem", "Ich habe gestern die Wahrheit herausgefunden"],
      ["Pare de adiar suas tarefas", "Hör auf, deine Aufgaben zu verschieben"],
      ["Eu me dou bem com meus colegas", "Ich verstehe mich gut mit meinen Kollegen"]]),
  ]},
];
