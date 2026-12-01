// Teste de nível (offline). Por nível, 6 questões de múltipla escolha; a 1ª opção é a certa (embaralhada na tela).
// O teste sobe nível por nível e para no primeiro em que a pessoa acerta menos que PASS.
export const PASS = 4;

const Q = (q, ...o) => ({ q, o });

export const PLACEMENT = {
  en: {
    A1: [
      Q("Complete: I ___ a student.", "am", "is", "are", "be"),
      Q("Como se diz \"obrigado\"?", "Thank you", "Please", "Sorry", "Goodbye"),
      Q("Complete: She ___ two brothers.", "has", "have", "is", "haves"),
      Q("\"Where do you live?\" significa:", "Onde você mora?", "Quando você vive?", "Como você está?", "De onde você vem?"),
      Q("Complete: There are three ___ on the table.", "apples", "apple", "an apple", "apples's"),
      Q("Complete: ___ is your name?", "What", "Who", "Where", "How much"),
    ],
    A2: [
      Q("Complete: Yesterday I ___ to the beach.", "went", "go", "goes", "have gone"),
      Q("Complete: This book is ___ than that one.", "cheaper", "more cheap", "cheapest", "cheap"),
      Q("Complete: Tomorrow it is ___ to rain.", "going", "go", "goes", "gone"),
      Q("\"My flight is delayed\" significa:", "Meu voo está atrasado", "Meu voo foi cancelado", "Meu voo chegou cedo", "Perdi meu voo"),
      Q("Complete: ___ you ever been to London?", "Have", "Did", "Are", "Do"),
      Q("Complete: You ___ see a doctor.", "should", "should to", "shoulds", "must to"),
    ],
    B1: [
      Q("Complete: I have lived here ___ ten years.", "for", "since", "during", "ago"),
      Q("Complete: While I ___ dinner, the phone rang.", "was cooking", "cooked", "am cooking", "have cooked"),
      Q("Complete: The report must be finished ___ Friday.", "by", "until", "in", "at"),
      Q("\"I haven't finished it yet\" significa:", "Ainda não terminei", "Já terminei", "Nunca vou terminar", "Terminei ontem"),
      Q("Complete: If it rains, we ___ at home.", "will stay", "would stay", "stayed", "would have stayed"),
      Q("Complete: The museum ___ in 1890.", "was built", "built", "has build", "is building"),
    ],
    B2: [
      Q("Complete: If I ___ you, I would accept the offer.", "were", "am", "will be", "had"),
      Q("Complete: If I had left earlier, I ___ the train.", "wouldn't have missed", "won't miss", "didn't miss", "wouldn't miss"),
      Q("Complete: ___ the rain, the game continued.", "Despite", "Although", "However", "Even"),
      Q("\"Never give up\" significa:", "Nunca desista", "Nunca se levante", "Nunca entregue", "Nunca suba"),
      Q("Complete: I wish I ___ more time.", "had", "have", "will have", "having"),
      Q("\"It was a piece of cake\" significa:", "Foi muito fácil", "Foi um pedaço de bolo de verdade", "Foi delicioso", "Foi uma festa"),
    ],
  },
  es: {
    A1: [
      Q("Complete: Yo ___ estudiante.", "soy", "es", "estoy", "eres"),
      Q("Como se diz \"obrigado\"?", "Gracias", "Por favor", "Perdón", "Adiós"),
      Q("Complete: Ella ___ dos hermanos.", "tiene", "tengo", "es", "hay"),
      Q("\"¿Dónde vives?\" significa:", "Onde você mora?", "Quando você vem?", "Como você está?", "De onde você é?"),
      Q("Complete: ___ gusta el café.", "Me", "Yo", "Mi", "Mí"),
      Q("Complete: ¿Cómo te ___?", "llamas", "llamo", "llama", "llaman"),
    ],
    A2: [
      Q("Complete: Ayer ___ al cine.", "fui", "voy", "iré", "vaya"),
      Q("Complete: Este libro es más barato ___ ese.", "que", "de", "como", "a"),
      Q("Complete: Mañana ___ a llover.", "va", "vas", "voy", "van"),
      Q("\"Mi vuelo está retrasado\" significa:", "Meu voo está atrasado", "Meu voo foi cancelado", "Meu voo chegou cedo", "Perdi meu voo"),
      Q("Complete: Me ___ la cabeza.", "duele", "duelo", "duelen", "dolor"),
      Q("Complete: Hoy ___ calor.", "hace", "está", "es", "tiene"),
    ],
    B1: [
      Q("Complete: Vivo aquí ___ hace diez años.", "desde", "por", "durante", "hasta"),
      Q("Complete: Mientras ___, empezó a llover.", "caminaba", "caminé", "camino", "he caminado"),
      Q("Complete: Nunca ___ probado el sushi.", "he", "ha", "hube", "había sido"),
      Q("\"Todavía no he terminado\" significa:", "Ainda não terminei", "Já terminei", "Nunca vou terminar", "Terminei ontem"),
      Q("Complete: Si llueve, ___ en casa.", "me quedaré", "me quedaría", "me quedara", "me hubiera quedado"),
      Q("Complete: Espero que ___ bien.", "estés", "estás", "estar", "estarás"),
    ],
    B2: [
      Q("Complete: Si yo ___ tú, aceptaría la oferta.", "fuera", "soy", "seré", "sea"),
      Q("Complete: Si hubiera salido antes, no ___ el tren.", "habría perdido", "perderé", "perdí", "pierdo"),
      Q("Complete: ___ la lluvia, el partido continuó.", "A pesar de", "Aunque", "Sin embargo", "Por lo tanto"),
      Q("Complete: Ojalá ___ más tiempo.", "tuviera", "tengo", "tendré", "tener"),
      Q("\"Me di cuenta de que era tarde\" significa:", "Percebi que era tarde", "Contei que era tarde", "Me disseram que era tarde", "Fiquei até tarde"),
      Q("\"El examen fue pan comido\" significa:", "A prova foi muito fácil", "A prova foi sobre comida", "Comi pão na prova", "A prova foi cancelada"),
    ],
  },
  ru: {
    A1: [
      Q("Como se diz \"obrigado\"?", "Спасибо", "Пожалуйста", "Привет", "Пока"),
      Q("\"Как тебя зовут?\" significa:", "Qual é o seu nome?", "Como você está?", "De onde você é?", "Quantos anos você tem?"),
      Q("Complete: ___ из Бразилии. (eu)", "Я", "Ты", "Мой", "Меня"),
      Q("Complete: У меня ___ брат.", "есть", "быть", "был бы", "является"),
      Q("\"Это моя мама\" significa:", "Esta é minha mãe", "Esta é minha irmã", "Minha mãe não está", "Onde está minha mãe?"),
      Q("Complete: Сегодня ___. (segunda-feira)", "понедельник", "пятница", "суббота", "вторник"),
    ],
    A2: [
      Q("Complete: Вчера я ___ в кино.", "ходил", "хожу", "пойду", "ходить"),
      Q("Complete: У меня болит ___.", "голова", "голову", "головой", "голове"),
      Q("Complete: Я иду в ___. (escola)", "школу", "школа", "школой", "школе"),
      Q("\"Мой рейс задерживается\" significa:", "Meu voo está atrasado", "Meu voo foi cancelado", "Meu voo chegou cedo", "Perdi meu voo"),
      Q("Complete: Завтра я ___ тебе.", "позвоню", "звонил", "звонить", "позвонил"),
      Q("Complete: Мой номер на третьем ___.", "этаже", "этаж", "этажа", "этажом"),
    ],
    B1: [
      Q("Complete: Я живу здесь ___ десять лет.", "уже", "ещё", "только", "через"),
      Q("Complete: Я никогда не ___ суши.", "пробовал", "пробую", "попробую", "пробовать"),
      Q("Complete: Мы знаем друг друга ___ школы.", "со", "с", "из", "от"),
      Q("\"Я ещё не закончил\" significa:", "Ainda não terminei", "Já terminei", "Nunca vou terminar", "Terminei ontem"),
      Q("Complete: Этот телефон ___, чем тот.", "дешевле", "дешёвый", "самый дешёвый", "дешево"),
      Q("Complete: Пока я ___, начался дождь.", "гулял", "погулял", "гуляю", "погуляю"),
    ],
    B2: [
      Q("Complete: Если ___ я выиграл в лотерею, я бы путешествовал.", "бы", "был", "будет", "ли"),
      Q("Complete: На твоём месте я ___ принял предложение.", "бы", "буду", "был", "ли"),
      Q("Complete: ___ дождь, игра продолжалась.", "Несмотря на", "Хотя", "Однако", "Поэтому"),
      Q("Complete: Рейс отменили ___ плохой погоды.", "из-за", "благодаря", "для", "через"),
      Q("\"Никогда не сдавайся\" significa:", "Nunca desista", "Nunca se entregue a ninguém", "Nunca dê nada", "Nunca suba"),
      Q("\"Льёт как из ведра\" significa:", "Está chovendo muito", "Estão jogando água de um balde", "O balde está cheio", "Está muito quente"),
    ],
  },
  de: {
    A1: [
      Q("Complete: Ich ___ Student.", "bin", "ist", "bist", "sind"),
      Q("Como se diz \"obrigado\"?", "Danke", "Bitte", "Entschuldigung", "Tschüss"),
      Q("Complete: Das ist ___ Hund. (der Hund)", "der", "die", "das", "den"),
      Q("\"Wo wohnst du?\" significa:", "Onde você mora?", "Quem é você?", "Como você está?", "De onde você vem?"),
      Q("Complete: Wir ___ aus Brasilien.", "kommen", "kommt", "komme", "kommst"),
      Q("Complete: Wie ___ du?", "heißt", "heiße", "heißen", "heiß"),
    ],
    A2: [
      Q("Complete: Gestern ___ ich ins Kino gegangen.", "bin", "habe", "war", "hat"),
      Q("Complete: Ich habe ein Buch ___.", "gekauft", "kaufen", "gekaufen", "kaufte"),
      Q("Complete: Dieses Handy ist ___ als das da.", "billiger", "mehr billig", "am billigsten", "billig"),
      Q("\"Mein Flug ist verspätet\" significa:", "Meu voo está atrasado", "Meu voo foi cancelado", "Meu voo chegou cedo", "Perdi meu voo"),
      Q("Complete: Ich rufe dich heute Abend ___.", "an", "auf", "ab", "zu"),
      Q("Complete: Du ___ zum Arzt gehen.", "solltest", "sollen", "sollst zu", "solltet"),
    ],
    B1: [
      Q("Complete: Ich wohne ___ zehn Jahren hier.", "seit", "vor", "für", "ab"),
      Q("Complete: Ich weiß, dass er morgen ___.", "kommt", "kommen", "kommt er", "er kommt"),
      Q("Complete: Wir kennen uns seit ___ Schule.", "der", "die", "dem", "den"),
      Q("\"Ich habe noch nie Sushi probiert\" significa:", "Eu nunca experimentei sushi", "Eu já experimentei sushi", "Eu sempre como sushi", "Eu não gosto de sushi"),
      Q("Complete: ___ ich jung war, wohnte ich in Berlin.", "Als", "Wenn", "Wann", "Ob"),
      Q("Complete: Das Haus ___ 1890 gebaut.", "wurde", "wird", "hat", "ist geworden"),
    ],
    B2: [
      Q("Complete: Wenn ich mehr Zeit ___, würde ich Klavier lernen.", "hätte", "habe", "hatte", "haben"),
      Q("Complete: Ich ___ mehr lernen sollen.", "hätte", "habe", "wäre", "würde"),
      Q("Complete: ___ des Regens ging das Spiel weiter.", "Trotz", "Obwohl", "Jedoch", "Weil"),
      Q("Complete: Obwohl er müde ___, arbeitete er weiter.", "war", "ist gewesen", "wäre", "sein"),
      Q("\"Gib niemals auf\" significa:", "Nunca desista", "Nunca dê nada", "Nunca suba", "Nunca abra"),
      Q("\"Das ist ein Kinderspiel\" significa:", "Isso é muito fácil", "Isso é coisa de criança mal-educada", "Isso é um brinquedo", "Isso é proibido"),
    ],
  },
};
