// Russo: Unidade 0 (alfabeto cirílico, level "pre") + A1–B2 (47 lições), temas e ids paralelos a en/de/es.
// Respostas podem ser digitadas em cirílico ou em letras latinas (ver ruTranslitMatch em text.js).
// O russo tem ordem de palavras livre e omite "ser" no presente: as alternativas cobrem as ordens mais comuns.
import { L } from "./levels-util.js";

export const RU = {
  name: "Russo",
  flag: "RU",
  units: [
    { level: "pre", title: "Раздел 0 — Alfabeto cirílico", lessons: [
      L("ru-0-1", "Letras iguais", "som de a|а; som de k|к; som de m|м; som de o|о; som de t|т; som de ié|е", [
        ["mamãe", "мама"],
        ["gato", "кот"],
        ["tomate", "томат"],
        ["mapa", "карта"]]),
      L("ru-0-2", "Falsos amigos", "som de v|в; som de n|н; som de r|р; som de s|с; som de u|у; som de rr (kh)|х", [
        ["nariz", "нос"],
        ["rosa", "роза"],
        ["sopa", "суп"],
        ["restaurante", "ресторан"]]),
      L("ru-0-3", "Letras novas", "som de b|б; som de d|д; som de j (zh)|ж; som de l|л; som de i|и; som de iá|я", [
        ["casa", "дом"],
        ["sim", "да"],
        ["lâmpada", "лампа"],
        ["banana", "банан"]]),
    ]},

    { level: "A1", title: "Раздел 1 — Первые шаги", lessons: [
      L("ru-1-1", "Приветствия", "olá|привет; tchau|пока; obrigado|спасибо; por favor|пожалуйста; sim|да; não|нет", [
        ["Olá, tudo bem?", "Привет, как дела?", "Привет, как ты?"],
        ["Obrigado, tchau!", "Спасибо, пока!"],
        ["Bom dia", "Доброе утро", "Добрый день"],
        ["Boa noite", "Спокойной ночи", "Добрый вечер"]]),
      L("ru-1-2", "Знакомство", "eu|я; nome|имя; meu|мой; você|ты; sou|я; de|из", [
        ["Meu nome é Ana", "Меня зовут Анна", "Моё имя Анна", "Меня зовут Ана"],
        ["Eu sou do Brasil", "Я из Бразилии"],
        ["Qual é o seu nome?", "Как тебя зовут?", "Как вас зовут?"],
        ["Prazer em conhecer você", "Приятно познакомиться", "Очень приятно"]]),
      L("ru-1-3", "Еда", "água|вода; pão|хлеб; maçã|яблоко; café|кофе; leite|молоко; arroz|рис", [
        ["Eu bebo água", "Я пью воду"],
        ["Eu como pão", "Я ем хлеб"],
        ["Ela come uma maçã", "Она ест яблоко"],
        ["Eu gosto de café", "Я люблю кофе", "Мне нравится кофе"]]),
    ]},
    { level: "A1", title: "Раздел 2 — Каждый день", lessons: [
      L("ru-2-1", "Семья", "mãe|мама; pai|папа; irmão|брат; irmã|сестра; filho|сын; filha|дочь", [
        ["Esta é minha mãe", "Это моя мама", "Это моя мать"],
        ["Eu tenho um irmão", "У меня есть брат", "У меня брат"],
        ["Meu pai é alto", "Мой папа высокий", "Мой отец высокий"],
        ["Ela é minha irmã", "Она моя сестра"]]),
      L("ru-2-2", "Числа", "um|один; dois|два; três|три; quatro|четыре; cinco|пять; dez|десять", [
        ["Eu tenho dois gatos", "У меня два кота", "У меня есть два кота"],
        ["Ela tem três livros", "У неё три книги", "У неё есть три книги"],
        ["Nós somos cinco", "Нас пятеро", "Нас пять"],
        ["Eu tenho dez anos", "Мне десять лет"]]),
    ]},
    { level: "A1", title: "Раздел 3 — Вокруг нас", lessons: [
      L("ru-3-1", "Цвета", "vermelho|красный; azul|синий; verde|зелёный; amarelo|жёлтый; preto|чёрный; branco|белый", [
        ["O carro é vermelho", "Машина красная", "Машина красного цвета"],
        ["O céu é azul", "Небо голубое", "Небо синее"],
        ["Eu gosto de verde", "Я люблю зелёный цвет", "Мне нравится зелёный", "Мне нравится зелёный цвет", "Я люблю зелёный"],
        ["A casa é branca", "Дом белый"]]),
      L("ru-3-2", "Животные", "cachorro|собака; gato|кот; pássaro|птица; peixe|рыба; cavalo|лошадь; vaca|корова", [
        ["Eu tenho um cachorro", "У меня есть собака", "У меня собака"],
        ["O gato é preto", "Кот чёрный"],
        ["O pássaro canta", "Птица поёт"],
        ["O cavalo é grande", "Лошадь большая"]]),
      L("ru-3-3", "Одежда", "camisa|рубашка; calça|брюки; sapato|ботинок; chapéu|шляпа; casaco|пальто; vestido|платье", [
        ["Eu uso um chapéu", "Я ношу шляпу"],
        ["A camisa é azul", "Рубашка синяя", "Рубашка голубая"],
        ["Ela tem um vestido vermelho", "У неё есть красное платье", "У неё красное платье"],
        ["Onde está meu casaco?", "Где моё пальто?", "Где моя куртка?"]]),
    ]},
    { level: "A1", title: "Раздел 4 — В городе", lessons: [
      L("ru-4-1", "Места", "escola|школа; hospital|больница; mercado|рынок; parque|парк; banco|банк; igreja|церковь", [
        ["Eu vou para a escola", "Я иду в школу"],
        ["O parque é bonito", "Парк красивый"],
        ["Onde fica o banco?", "Где банк?", "Где находится банк?"],
        ["O mercado está aberto", "Рынок открыт"]]),
      L("ru-4-2", "Транспорт", "carro|машина; ônibus|автобус; trem|поезд; bicicleta|велосипед; avião|самолёт; barco|лодка", [
        ["Eu vou de ônibus", "Я еду на автобусе"],
        ["O trem é rápido", "Поезд быстрый"],
        ["Ela tem uma bicicleta", "У неё есть велосипед", "У неё велосипед"],
        ["O avião é grande", "Самолёт большой"]]),
      L("ru-4-3", "Покупки", "comprar|купить; preço|цена; dinheiro|деньги; barato|дешёвый; caro|дорогой; loja|магазин", [
        ["Quanto custa?", "Сколько стоит?", "Сколько это стоит?"],
        ["Isto é muito caro", "Это очень дорого"],
        ["Eu quero comprar pão", "Я хочу купить хлеб"],
        ["A loja é barata", "Магазин дешёвый", "Это дешёвый магазин"]]),
    ]},
    { level: "A1", title: "Раздел 5 — Распорядок дня", lessons: [
      L("ru-5-1", "Дни недели", "segunda-feira|понедельник; terça-feira|вторник; sexta-feira|пятница; sábado|суббота; domingo|воскресенье; hoje|сегодня", [
        ["Hoje é segunda-feira", "Сегодня понедельник"],
        ["Eu trabalho no sábado", "Я работаю в субботу", "В субботу я работаю"],
        ["Domingo é meu dia favorito", "Воскресенье мой любимый день", "Воскресенье — мой любимый день"],
        ["Até sexta-feira!", "До пятницы!"]]),
      L("ru-5-2", "Глаголы дня", "acordar|просыпаться; trabalhar|работать; estudar|учиться; dormir|спать; ler|читать; correr|бегать", [
        ["Eu acordo cedo", "Я просыпаюсь рано", "Я рано просыпаюсь"],
        ["Ela estuda russo", "Она изучает русский", "Она учит русский", "Она изучает русский язык"],
        ["Nós trabalhamos muito", "Мы много работаем"],
        ["Eu leio um livro", "Я читаю книгу"]]),
      L("ru-5-3", "Погода", "sol|солнце; chuva|дождь; quente|жарко; frio|холодно; vento|ветер; neve|снег", [
        ["Está quente hoje", "Сегодня жарко", "Сегодня тепло"],
        ["Está chovendo", "Идёт дождь"],
        ["Eu gosto de neve", "Я люблю снег", "Мне нравится снег"],
        ["Está frio e com vento", "Холодно и ветрено", "Холодно и дует ветер"]]),
    ]},

    { level: "A2", title: "Раздел 6 — Путешествия", lessons: [
      L("ru-6-1", "В аэропорту", "passaporte|паспорт; voo|рейс; mala|чемодан; portão|выход; atrasado|задерживается; bilhete|билет", [
        ["Onde fica o portão doze?", "Где выход двенадцать?", "Где выход номер двенадцать?"],
        ["Meu voo está atrasado", "Мой рейс задерживается", "Мой рейс задержали"],
        ["Posso ver seu passaporte?", "Можно ваш паспорт?", "Можно посмотреть ваш паспорт?", "Можно посмотреть твой паспорт?"],
        ["Minha mala é muito pesada", "Мой чемодан очень тяжёлый"]]),
      L("ru-6-2", "В гостинице", "quarto|номер; chave|ключ; reserva|бронь; café da manhã|завтрак; andar|этаж; toalha|полотенце", [
        ["Eu tenho uma reserva para duas noites", "У меня бронь на две ночи", "У меня забронирован номер на две ночи"],
        ["O café da manhã está incluído?", "Завтрак включён?", "Завтрак входит в стоимость?"],
        ["Meu quarto fica no terceiro andar", "Мой номер на третьем этаже"],
        ["Você pode me dar outra toalha?", "Можно ещё одно полотенце?", "Вы можете дать мне ещё одно полотенце?", "Дайте, пожалуйста, ещё одно полотенце"]]),
      L("ru-6-3", "Как пройти", "esquerda|налево; direita|направо; reto|прямо; esquina|угол; perto|близко; longe|далеко", [
        ["Vire à esquerda na esquina", "Поверните налево на углу", "На углу поверните налево", "Поверни налево на углу"],
        ["Siga reto por dois quarteirões", "Идите прямо два квартала", "Иди прямо два квартала"],
        ["A estação fica longe daqui?", "Вокзал далеко отсюда?", "Станция далеко отсюда?"],
        ["O museu fica perto do parque", "Музей рядом с парком", "Музей недалеко от парка"]]),
    ]},
    { level: "A2", title: "Раздел 7 — В прошлом", lessons: [
      L("ru-7-1", "Вчера", "ontem|вчера; fui|ходил; comi|ел; vi|видел; comprei|купил; fiz|делал", [
        ["Ontem eu fui ao cinema", "Вчера я ходил в кино", "Вчера я ходила в кино", "Я вчера ходил в кино"],
        ["Eu comprei um livro novo", "Я купил новую книгу", "Я купила новую книгу"],
        ["Nós vimos um filme engraçado", "Мы посмотрели смешной фильм", "Мы смотрели смешной фильм"],
        ["O que você fez ontem?", "Что ты делал вчера?", "Что ты делала вчера?", "Что ты вчера делал?"]]),
      L("ru-7-2", "Выходные", "visitei|навестил; joguei|играл; dormi|спал; cozinhei|приготовил; até tarde|допоздна; avós|бабушка и дедушка", [
        ["No sábado passado eu visitei meus avós", "В прошлую субботу я навестил бабушку и дедушку", "В прошлую субботу я навестила бабушку и дедушку"],
        ["Eu dormi até tarde no domingo", "В воскресенье я спал допоздна", "В воскресенье я долго спал", "В воскресенье я спала допоздна"],
        ["Eles jogaram futebol no parque", "Они играли в футбол в парке"],
        ["Ela cozinhou um jantar delicioso", "Она приготовила вкусный ужин"]]),
      L("ru-7-3", "Отпуск", "férias|отпуск; praia|пляж; viajei|ездил; mar|море; fotos|фотографии; incrível|потрясающий", [
        ["Nas férias eu viajei para a praia", "В отпуске я ездил на пляж", "В отпуске я ездил на море", "В отпуске я ездила на море"],
        ["O mar estava muito frio", "Море было очень холодным", "Море было очень холодное"],
        ["Nós tiramos muitas fotos", "Мы сделали много фотографий", "Мы сделали много фото"],
        ["Foi uma viagem incrível", "Это была потрясающая поездка", "Это было потрясающее путешествие"]]),
    ]},
    { level: "A2", title: "Раздел 8 — Здоровье", lessons: [
      L("ru-8-1", "Тело", "cabeça|голова; braço|рука; perna|нога; mão|кисть; olho|глаз; costas|спина", [
        ["Minha cabeça dói", "У меня болит голова"],
        ["Ele quebrou o braço", "Он сломал руку"],
        ["Lave as mãos antes de comer", "Мой руки перед едой", "Мойте руки перед едой"],
        ["Estou com dor nas costas", "У меня болит спина"]]),
      L("ru-8-2", "У врача", "médico|врач; febre|температура; tosse|кашель; remédio|лекарство; doente|больной; descansar|отдыхать", [
        ["Eu preciso ver um médico", "Мне нужно к врачу", "Мне нужно сходить к врачу"],
        ["Estou com febre e tosse", "У меня температура и кашель"],
        ["Tome este remédio duas vezes por dia", "Принимайте это лекарство два раза в день", "Принимай это лекарство два раза в день"],
        ["Você deveria descansar em casa", "Тебе нужно отдохнуть дома", "Вам стоит отдохнуть дома", "Тебе стоит отдохнуть дома"]]),
      L("ru-8-3", "Здоровые привычки", "exercício|спорт; dormir|спать; legumes|овощи; açúcar|сахар; caminhar|гулять; saudável|здоровый", [
        ["Eu caminho trinta minutos todos os dias", "Я гуляю тридцать минут каждый день", "Каждый день я гуляю тридцать минут"],
        ["Coma mais legumes e menos açúcar", "Ешь больше овощей и меньше сахара", "Ешьте больше овощей и меньше сахара"],
        ["Dormir bem é muito importante", "Хорошо спать очень важно", "Хороший сон очень важен"],
        ["Ela faz exercício três vezes por semana", "Она занимается спортом три раза в неделю"]]),
    ]},
    { level: "A2", title: "Раздел 9 — Планы", lessons: [
      L("ru-9-1", "Завтра", "amanhã|завтра; reunião|встреча; cedo|рано; ligar|позвонить; chover|идти дождь; acordar|проснуться", [
        ["Amanhã eu vou acordar cedo", "Завтра я проснусь рано", "Завтра я рано проснусь", "Завтра я встану рано"],
        ["Vai chover amanhã", "Завтра будет дождь", "Завтра пойдёт дождь"],
        ["Eu vou te ligar à noite", "Я позвоню тебе вечером", "Я тебе позвоню вечером"],
        ["Nós temos uma reunião às nove", "У нас встреча в девять", "У нас совещание в девять"]]),
      L("ru-9-2", "Приглашения", "festa|вечеринка; convidar|приглашать; livre|свободен; aniversário|день рождения; claro|конечно; talvez|может быть", [
        ["Você quer vir à minha festa?", "Хочешь прийти на мою вечеринку?", "Ты хочешь прийти на мою вечеринку?"],
        ["Você está livre no sábado?", "Ты свободен в субботу?", "Ты свободна в субботу?"],
        ["Claro, eu adoraria ir", "Конечно, с удовольствием приду", "Конечно, с удовольствием"],
        ["Talvez no próximo fim de semana", "Может быть, в следующие выходные", "Может, в следующие выходные"]]),
      L("ru-9-3", "Будущее", "próximo ano|в следующем году; sonho|мечта; aprender|научиться; mudar|переехать; esperar|надеяться; emprego|работа", [
        ["No próximo ano eu quero aprender a dirigir", "В следующем году я хочу научиться водить машину", "В следующем году я хочу научиться водить"],
        ["Meu sonho é morar em outro país", "Моя мечта — жить в другой стране", "Моя мечта жить в другой стране"],
        ["Eu espero encontrar um emprego melhor", "Я надеюсь найти работу получше", "Я надеюсь найти лучшую работу"],
        ["Eles vão se mudar para uma casa maior", "Они переедут в дом побольше", "Они переедут в больший дом"]]),
    ]},

    { level: "B1", title: "Раздел 10 — Работа", lessons: [
      L("ru-10-1", "Собеседование", "experiência|опыт; vaga|вакансия; salário|зарплата; habilidades|навыки; equipe|команда; candidatar-se|откликнуться", [
        ["Eu gostaria de me candidatar a esta vaga", "Я хотел бы откликнуться на эту вакансию", "Я хотела бы откликнуться на эту вакансию"],
        ["Tenho cinco anos de experiência em vendas", "У меня пять лет опыта в продажах", "У меня пятилетний опыт в продажах"],
        ["Gosto de trabalhar em equipe", "Мне нравится работать в команде", "Я люблю работать в команде"],
        ["Quais são suas principais habilidades?", "Какие у вас основные навыки?", "Каковы ваши основные навыки?"]]),
      L("ru-10-2", "В офисе", "prazo|срок; relatório|отчёт; chefe|начальница; colega|коллега; terminar|закончить; ocupado|занят", [
        ["Preciso terminar este relatório até sexta-feira", "Мне нужно закончить этот отчёт до пятницы", "Мне надо закончить этот отчёт к пятнице"],
        ["Minha chefe está ocupada agora", "Моя начальница сейчас занята"],
        ["O prazo foi adiado para a próxima semana", "Срок перенесли на следующую неделю", "Срок перенесён на следующую неделю"],
        ["Meu colega me ajudou com o projeto", "Мой коллега помог мне с проектом", "Коллега помог мне с проектом"]]),
      L("ru-10-3", "Письма", "anexo|вложение; responder|ответить; assunto|тема; atenciosamente|с уважением; enviar|отправить; confirmar|подтвердить", [
        ["Segue em anexo o documento", "Документ во вложении", "Документ прилагаю", "Направляю документ во вложении"],
        ["Você poderia confirmar o horário da reunião?", "Не могли бы вы подтвердить время встречи?", "Вы могли бы подтвердить время встречи?"],
        ["Vou responder ao seu e-mail ainda hoje", "Я отвечу на ваше письмо сегодня", "Я отвечу на ваше письмо ещё сегодня"],
        ["Obrigado pela resposta rápida", "Спасибо за быстрый ответ"]]),
    ]},
    { level: "B1", title: "Раздел 11 — Мнения", lessons: [
      L("ru-11-1", "Согласие и несогласие", "eu concordo|я согласен; eu discordo|я не согласен; ponto|мысль; verdade|правда; eu acho|я думаю; depende|зависит", [
        ["Eu acho que você tem razão", "Я думаю, что ты прав", "Я думаю, ты прав", "Думаю, ты прав", "Я думаю, что ты права"],
        ["Eu não concordo com essa ideia", "Я не согласен с этой идеей", "Я не согласна с этой идеей"],
        ["Depende da situação", "Это зависит от ситуации", "Зависит от ситуации"],
        ["Esse é um bom ponto, mas não é sempre verdade", "Это хорошая мысль, но это не всегда правда", "Хорошая мысль, но это не всегда так"]]),
      L("ru-11-2", "Сравнения", "melhor|лучше; pior|хуже; mais barato|дешевле; mais caro|дороже; o melhor|самый лучший; o pior|самый худший", [
        ["Este celular é mais barato do que aquele", "Этот телефон дешевле, чем тот", "Этот телефон дешевле того"],
        ["A cidade é mais cara do que o campo", "В городе дороже, чем в деревне", "Город дороже, чем деревня"],
        ["Hoje está tão quente quanto ontem", "Сегодня так же жарко, как вчера", "Сегодня так же тепло, как вчера"],
        ["Este é o melhor restaurante da cidade", "Это лучший ресторан в городе", "Это самый лучший ресторан в городе"]]),
      L("ru-11-3", "Предпочтения", "eu prefiro|я предпочитаю; em vez de|вместо; eu odeio|я ненавижу; eu adoro|я обожаю; tanto faz|мне всё равно; preferido|любимый", [
        ["Eu prefiro chá em vez de café", "Я предпочитаю чай вместо кофе", "Я предпочитаю чай кофе", "Я пью чай вместо кофе"],
        ["Tanto faz para mim, você escolhe", "Мне всё равно, выбирай ты", "Мне всё равно, выбирай сам"],
        ["Eu adoro ler antes de dormir", "Я обожаю читать перед сном"],
        ["Qual é o seu filme preferido?", "Какой твой любимый фильм?", "Какой у тебя любимый фильм?", "Какой ваш любимый фильм?"]]),
    ]},
    { level: "B1", title: "Раздел 12 — Опыт", lessons: [
      L("ru-12-1", "Уже и никогда", "já|когда-нибудь; nunca|никогда; ainda não|ещё не; acabei de|только что; vezes|раз; experimentar|пробовать", [
        ["Você já esteve no Japão?", "Ты когда-нибудь был в Японии?", "Ты был в Японии?", "Вы когда-нибудь были в Японии?"],
        ["Eu nunca experimentei sushi", "Я никогда не пробовал суши", "Я никогда не пробовала суши"],
        ["Ainda não terminei o livro", "Я ещё не дочитал книгу", "Я ещё не закончил книгу", "Я ещё не дочитала книгу"],
        ["Ela acabou de chegar em casa", "Она только что пришла домой", "Она только что вернулась домой"]]),
      L("ru-12-2", "Уже давно", "desde|с; há|уже; morar|жить; conhecer|знать; muito tempo|давно; estudar|изучать", [
        ["Eu moro aqui há dez anos", "Я живу здесь уже десять лет", "Я живу здесь десять лет"],
        ["Nós nos conhecemos desde a escola", "Мы знаем друг друга со школы", "Мы знакомы со школы"],
        ["Faz muito tempo que não te vejo", "Давно тебя не видел", "Сто лет тебя не видел", "Давно не виделись"],
        ["Ela estuda russo desde janeiro", "Она изучает русский с января", "Она учит русский с января"]]),
      L("ru-12-3", "Рассказы", "de repente|вдруг; enquanto|пока; quando|когда; aconteceu|случилось; perdi|потерял; carteira|кошелёк", [
        ["Enquanto eu caminhava, começou a chover", "Пока я гулял, начался дождь", "Когда я гулял, начался дождь", "Пока я гуляла, начался дождь"],
        ["De repente, as luzes se apagaram", "Вдруг погас свет", "Внезапно погас свет"],
        ["Eu perdi minha carteira no ônibus", "Я потерял кошелёк в автобусе", "Я потеряла кошелёк в автобусе"],
        ["O que aconteceu quando você chegou?", "Что случилось, когда ты пришёл?", "Что произошло, когда ты пришёл?", "Что случилось, когда ты приехал?"]]),
    ]},
    { level: "B1", title: "Раздел 13 — Мир", lessons: [
      L("ru-13-1", "Новости", "notícias|новости; governo|правительство; eleição|выборы; jornal|газета; aumentar|вырасти; segundo|по словам", [
        ["Segundo o jornal, os preços vão aumentar", "Согласно газете, цены вырастут", "По данным газеты, цены вырастут", "Как пишет газета, цены вырастут"],
        ["Eu leio as notícias todas as manhãs", "Я читаю новости каждое утро", "Каждое утро я читаю новости"],
        ["O governo anunciou novas regras", "Правительство объявило новые правила", "Правительство объявило о новых правилах"],
        ["A eleição será no próximo mês", "Выборы будут в следующем месяце", "Выборы пройдут в следующем месяце"]]),
      L("ru-13-2", "Окружающая среда", "lixo|мусор; reciclar|перерабатывать; poluição|загрязнение; energia|энергия; desperdiçar|тратить впустую; clima|климат", [
        ["Devemos reciclar mais o nosso lixo", "Нам нужно больше перерабатывать мусор", "Мы должны больше перерабатывать мусор"],
        ["A poluição é um grande problema nas cidades", "Загрязнение — большая проблема в городах", "Загрязнение большая проблема в городах"],
        ["Não desperdice água nem energia", "Не трать впустую воду и энергию", "Не тратьте впустую воду и энергию", "Экономь воду и энергию"],
        ["As mudanças climáticas afetam todos nós", "Изменение климата касается всех нас", "Изменение климата влияет на всех нас"]]),
      L("ru-13-3", "Технологии", "aplicativo|приложение; senha|пароль; baixar|скачать; tela|экран; atualizar|обновить; dados|данные", [
        ["Esqueci minha senha de novo", "Я опять забыл пароль", "Я снова забыл пароль", "Я опять забыла пароль"],
        ["Você precisa atualizar o aplicativo", "Тебе нужно обновить приложение", "Вам нужно обновить приложение", "Нужно обновить приложение"],
        ["Eu passo muito tempo na frente da tela", "Я провожу много времени перед экраном", "Я провожу много времени у экрана"],
        ["Proteja seus dados pessoais", "Защищай свои личные данные", "Защищайте свои личные данные"]]),
    ]},

    { level: "B2", title: "Раздел 14 — Гипотезы", lessons: [
      L("ru-14-1", "Если бы", "se|если бы; eu fosse|был бы; poderia|мог бы; ganhar|выиграть; loteria|лотерея; viajaria|путешествовал бы", [
        ["Se eu ganhasse na loteria, viajaria pelo mundo", "Если бы я выиграл в лотерею, я бы путешествовал по миру", "Если бы я выиграл в лотерею, путешествовал бы по миру"],
        ["Se eu fosse você, aceitaria a oferta", "На твоём месте я бы принял предложение", "Будь я на твоём месте, я бы принял предложение"],
        ["O que você faria se pudesse voar?", "Что бы ты делал, если бы мог летать?", "Что бы ты сделал, если бы мог летать?"],
        ["Se eu tivesse mais tempo, aprenderia piano", "Если бы у меня было больше времени, я бы научился играть на пианино", "Если бы у меня было больше времени, я бы учился играть на пианино"]]),
      L("ru-14-2", "Сожаления", "deveria ter|надо было; teria|бы; arrependimento|сожаление; perder|опоздать на; perceber|заметить; conselho|совет", [
        ["Eu deveria ter estudado mais para a prova", "Мне надо было больше готовиться к экзамену", "Мне следовало больше заниматься перед экзаменом"],
        ["Se eu tivesse saído mais cedo, não teria perdido o trem", "Если бы я вышел раньше, я бы не опоздал на поезд", "Если бы я вышел пораньше, я бы не опоздал на поезд"],
        ["Ela queria ter escutado o conselho", "Жаль, что она не послушала совета", "Она жалеет, что не послушала совета"],
        ["Eu não percebi que era tão tarde", "Я не заметил, что уже так поздно", "Я не заметил, что было так поздно", "Я не заметила, что уже так поздно"]]),
      L("ru-14-3", "Условия", "quem dera|если бы только; contanto que|при условии что; caso|на случай если; a menos que|если не; guarda-chuva|зонт; fluentemente|свободно", [
        ["Quem dera eu falasse russo fluentemente", "Если бы только я свободно говорил по-русски", "Хотел бы я свободно говорить по-русски"],
        ["Leve um guarda-chuva caso chova", "Возьми зонт на случай дождя", "Возьми зонт, вдруг пойдёт дождь", "Возьмите зонт на случай дождя"],
        ["Pode ir, contanto que volte antes da meia-noite", "Можешь идти, если вернёшься до полуночи", "Можешь пойти, при условии что вернёшься до полуночи"],
        ["Não vou sair a menos que você venha comigo", "Я не пойду, если ты не пойдёшь со мной", "Я никуда не пойду без тебя"]]),
    ]},
    { level: "B2", title: "Раздел 15 — Аргументы", lessons: [
      L("ru-15-1", "Связки", "embora|хотя; portanto|поэтому; além disso|кроме того; no entanto|однако; apesar de|несмотря на; por outro lado|с другой стороны", [
        ["Embora estivesse cansado, ele terminou o trabalho", "Хотя он устал, он закончил работу", "Хотя он был уставшим, он закончил работу"],
        ["Apesar da chuva, o jogo continuou", "Несмотря на дождь, игра продолжалась", "Несмотря на дождь, матч продолжился"],
        ["O plano é caro; no entanto, vale a pena", "План дорогой, однако он того стоит", "План дорогой, но он того стоит"],
        ["Por outro lado, há muitas vantagens", "С другой стороны, есть много преимуществ"]]),
      L("ru-15-2", "Дискуссия", "argumento|аргумент; evidência|доказательство; convencer|убедить; apoiar|поддерживать; pesquisa|исследование; conclusão|вывод", [
        ["A pesquisa mostra evidências claras", "Исследование показывает явные доказательства", "Исследование даёт чёткие доказательства"],
        ["Não estou convencido pelo seu argumento", "Твой аргумент меня не убеждает", "Ваш аргумент меня не убеждает", "Меня не убеждает твой аргумент"],
        ["Muitas pessoas apoiam essa mudança", "Многие поддерживают это изменение", "Многие люди поддерживают это изменение"],
        ["Em conclusão, precisamos agir agora", "В заключение, нам нужно действовать сейчас", "Итак, нам нужно действовать сейчас"]]),
      L("ru-15-3", "Причина и следствие", "devido a|из-за; como resultado|в результате; causar|вызывать; consequência|последствие; levar a|приводить к; por causa de|из-за", [
        ["O voo foi cancelado devido ao mau tempo", "Рейс отменили из-за плохой погоды", "Рейс был отменён из-за плохой погоды"],
        ["Como resultado, as vendas caíram", "В результате продажи упали", "В результате продажи снизились"],
        ["A falta de sono pode levar a problemas de saúde", "Недостаток сна может привести к проблемам со здоровьем"],
        ["Por causa do trânsito, chegamos atrasados", "Из-за пробок мы опоздали", "Мы опоздали из-за пробок"]]),
    ]},
    { level: "B2", title: "Раздел 16 — Стиль и выражения", lessons: [
      L("ru-16-1", "Официальный стиль", "prezado|уважаемый; solicitar|запросить; agradeceria|был бы благодарен; disponível|в наличии; informar|сообщить; lamentar|сожалеть", [
        ["Prezado senhor, gostaria de solicitar informações", "Уважаемый господин, я хотел бы запросить информацию", "Уважаемый господин, хотел бы запросить информацию"],
        ["Agradeceria se pudesse me responder em breve", "Буду благодарен за скорый ответ", "Я был бы благодарен, если бы вы ответили в ближайшее время"],
        ["Lamentamos informar que o produto não está disponível", "К сожалению, товара нет в наличии", "Сожалеем, но товара нет в наличии"],
        ["Fico à disposição para qualquer dúvida", "Буду рад ответить на ваши вопросы", "Готов ответить на любые вопросы"]]),
      L("ru-16-2", "Выражения", "moleza|проще простого; chover canivete|льёт как из ведра; custar os olhos da cara|стоить целое состояние; sem noção|ни в зуб ногой; enrolar|водить за нос; cair a ficha|дошло", [
        ["A prova foi moleza", "Экзамен был проще простого", "Экзамен был очень лёгким"],
        ["Está chovendo canivete lá fora", "На улице льёт как из ведра", "Льёт как из ведра"],
        ["Esse carro custou os olhos da cara", "Эта машина стоила целое состояние", "Эта машина стоила кучу денег"],
        ["Finalmente caiu a ficha", "Наконец до меня дошло", "До меня наконец дошло"]]),
      L("ru-16-3", "Виды глагола", "desistir|сдаваться; descobrir|узнать; adiar|откладывать; cuidar de|заботиться о; continuar|продолжать; se dar bem|ладить", [
        ["Nunca desista dos seus sonhos", "Никогда не отказывайся от своей мечты", "Никогда не сдавайся"],
        ["Eu descobri a verdade ontem", "Я узнал правду вчера", "Вчера я узнал правду", "Я узнала правду вчера"],
        ["Pare de adiar suas tarefas", "Перестань откладывать дела", "Перестань откладывать свои задачи"],
        ["Eu me dou bem com meus colegas", "Я хорошо лажу с коллегами", "Я лажу со своими коллегами"]]),
    ]},
  ],
};
