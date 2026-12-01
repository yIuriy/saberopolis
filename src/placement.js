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
