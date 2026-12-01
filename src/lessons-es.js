// Espanhol A1–B2 (47 lições), mesmos temas e ids paralelos aos de inglês/alemão.
// Formato: L(id, título, "pt|alvo; …", [[pt, resposta, ...alternativas]]). Acentos não contam na correção (ver text.js).
// Espanhol omite o sujeito com frequência: as alternativas aceitam com e sem "yo/tú/él…".
import { L } from "./levels-util.js";

export const ES = {
  name: "Espanhol",
  flag: "ES",
  units: [
    { level: "A1", title: "Unidad 1 — Primeros pasos", lessons: [
      L("es-1-1", "Saludos", "olá|hola; tchau|adiós; obrigado|gracias; por favor|por favor; sim|sí; não|no", [
        ["Olá, tudo bem?", "Hola, ¿qué tal?", "Hola, ¿cómo estás?", "Hola, ¿todo bien?"],
        ["Obrigado, tchau!", "¡Gracias, adiós!", "Gracias, chao", "Gracias, chau"],
        ["Bom dia", "Buenos días"],
        ["Boa noite", "Buenas noches"]]),
      L("es-1-2", "Presentarse", "eu|yo; nome|nombre; meu|mi; você|tú; sou|soy; de|de", [
        ["Meu nome é Ana", "Mi nombre es Ana", "Me llamo Ana"],
        ["Eu sou do Brasil", "Soy de Brasil", "Yo soy de Brasil"],
        ["Qual é o seu nome?", "¿Cuál es tu nombre?", "¿Cómo te llamas?", "¿Cómo se llama usted?"],
        ["Prazer em conhecer você", "Encantado de conocerte", "Encantada de conocerte", "Mucho gusto", "Un placer conocerte"]]),
      L("es-1-3", "Comida", "água|el agua; pão|el pan; maçã|la manzana; café|el café; leite|la leche; arroz|el arroz", [
        ["Eu bebo água", "Bebo agua", "Yo bebo agua"],
        ["Eu como pão", "Como pan", "Yo como pan"],
        ["Ela come uma maçã", "Ella come una manzana"],
        ["Eu gosto de café", "Me gusta el café", "A mí me gusta el café"]]),
    ]},
    { level: "A1", title: "Unidad 2 — Día a día", lessons: [
      L("es-2-1", "Familia", "mãe|la madre; pai|el padre; irmão|el hermano; irmã|la hermana; filho|el hijo; filha|la hija", [
        ["Esta é minha mãe", "Esta es mi madre", "Esta es mi mamá"],
        ["Eu tenho um irmão", "Tengo un hermano", "Yo tengo un hermano"],
        ["Meu pai é alto", "Mi padre es alto", "Mi papá es alto"],
        ["Ela é minha irmã", "Ella es mi hermana"]]),
      L("es-2-2", "Números", "um|uno; dois|dos; três|tres; quatro|cuatro; cinco|cinco; dez|diez", [
        ["Eu tenho dois gatos", "Tengo dos gatos", "Yo tengo dos gatos"],
        ["Ela tem três livros", "Ella tiene tres libros"],
        ["Nós somos cinco", "Somos cinco", "Nosotros somos cinco"],
        ["Eu tenho dez anos", "Tengo diez años", "Yo tengo diez años"]]),
    ]},
    { level: "A1", title: "Unidad 3 — Cosas a nuestro alrededor", lessons: [
      L("es-3-1", "Colores", "vermelho|rojo; azul|azul; verde|verde; amarelo|amarillo; preto|negro; branco|blanco", [
        ["O carro é vermelho", "El coche es rojo", "El carro es rojo", "El auto es rojo"],
        ["O céu é azul", "El cielo es azul"],
        ["Eu gosto de verde", "Me gusta el verde", "Me gusta el color verde"],
        ["A casa é branca", "La casa es blanca"]]),
      L("es-3-2", "Animales", "cachorro|el perro; gato|el gato; pássaro|el pájaro; peixe|el pez; cavalo|el caballo; vaca|la vaca", [
        ["Eu tenho um cachorro", "Tengo un perro", "Yo tengo un perro"],
        ["O gato é preto", "El gato es negro"],
        ["O pássaro canta", "El pájaro canta"],
        ["O cavalo é grande", "El caballo es grande"]]),
      L("es-3-3", "Ropa", "camisa|la camisa; calça|el pantalón; sapato|el zapato; chapéu|el sombrero; casaco|el abrigo; vestido|el vestido", [
        ["Eu uso um chapéu", "Uso un sombrero", "Llevo un sombrero", "Yo uso un sombrero"],
        ["A camisa é azul", "La camisa es azul"],
        ["Ela tem um vestido vermelho", "Ella tiene un vestido rojo"],
        ["Onde está meu casaco?", "¿Dónde está mi abrigo?", "¿Dónde está mi chaqueta?"]]),
    ]},
    { level: "A1", title: "Unidad 4 — En la ciudad", lessons: [
      L("es-4-1", "Lugares", "escola|la escuela; hospital|el hospital; mercado|el mercado; parque|el parque; banco|el banco; igreja|la iglesia", [
        ["Eu vou para a escola", "Voy a la escuela", "Yo voy a la escuela", "Voy al colegio"],
        ["O parque é bonito", "El parque es bonito"],
        ["Onde fica o banco?", "¿Dónde está el banco?", "¿Dónde queda el banco?"],
        ["O mercado está aberto", "El mercado está abierto"]]),
      L("es-4-2", "Transporte", "carro|el coche; ônibus|el autobús; trem|el tren; bicicleta|la bicicleta; avião|el avión; barco|el barco", [
        ["Eu vou de ônibus", "Voy en autobús", "Yo voy en autobús", "Voy en bus"],
        ["O trem é rápido", "El tren es rápido"],
        ["Ela tem uma bicicleta", "Ella tiene una bicicleta"],
        ["O avião é grande", "El avión es grande"]]),
      L("es-4-3", "Compras", "comprar|comprar; preço|el precio; dinheiro|el dinero; barato|barato; caro|caro; loja|la tienda", [
        ["Quanto custa?", "¿Cuánto cuesta?", "¿Cuánto vale?"],
        ["Isto é muito caro", "Esto es muy caro"],
        ["Eu quero comprar pão", "Quiero comprar pan", "Yo quiero comprar pan"],
        ["A loja é barata", "La tienda es barata"]]),
    ]},
    { level: "A1", title: "Unidad 5 — Rutina", lessons: [
      L("es-5-1", "Días de la semana", "segunda-feira|el lunes; terça-feira|el martes; sexta-feira|el viernes; sábado|el sábado; domingo|el domingo; hoje|hoy", [
        ["Hoje é segunda-feira", "Hoy es lunes"],
        ["Eu trabalho no sábado", "Trabajo el sábado", "Yo trabajo el sábado", "Trabajo los sábados"],
        ["Domingo é meu dia favorito", "El domingo es mi día favorito", "Domingo es mi día favorito"],
        ["Até sexta-feira!", "¡Hasta el viernes!"]]),
      L("es-5-2", "Verbos del día", "acordar|despertarse; trabalhar|trabajar; estudar|estudiar; dormir|dormir; ler|leer; correr|correr", [
        ["Eu acordo cedo", "Me despierto temprano", "Yo me despierto temprano"],
        ["Ela estuda espanhol", "Ella estudia español"],
        ["Nós trabalhamos muito", "Trabajamos mucho", "Nosotros trabajamos mucho"],
        ["Eu leio um livro", "Leo un libro", "Yo leo un libro"]]),
      L("es-5-3", "El tiempo", "sol|el sol; chuva|la lluvia; quente|caluroso; frio|frío; vento|el viento; neve|la nieve", [
        ["Está quente hoje", "Hace calor hoy", "Hoy hace calor"],
        ["Está chovendo", "Está lloviendo", "Llueve"],
        ["Eu gosto de neve", "Me gusta la nieve"],
        ["Está frio e com vento", "Hace frío y viento", "Hace frío y hace viento"]]),
    ]},

    { level: "A2", title: "Unidad 6 — Viajes", lessons: [
      L("es-6-1", "En el aeropuerto", "passaporte|el pasaporte; voo|el vuelo; mala|la maleta; portão|la puerta; atrasado|retrasado; bilhete|el billete", [
        ["Onde fica o portão doze?", "¿Dónde está la puerta doce?", "¿Dónde queda la puerta doce?"],
        ["Meu voo está atrasado", "Mi vuelo está retrasado", "Mi vuelo tiene retraso", "Mi vuelo está atrasado"],
        ["Posso ver seu passaporte?", "¿Puedo ver su pasaporte?", "¿Puedo ver tu pasaporte?"],
        ["Minha mala é muito pesada", "Mi maleta es muy pesada", "Mi maleta pesa mucho"]]),
      L("es-6-2", "En el hotel", "quarto|la habitación; chave|la llave; reserva|la reserva; café da manhã|el desayuno; andar|la planta; toalha|la toalla", [
        ["Eu tenho uma reserva para duas noites", "Tengo una reserva para dos noches", "Tengo una reservación para dos noches"],
        ["O café da manhã está incluído?", "¿El desayuno está incluido?", "¿Está incluido el desayuno?"],
        ["Meu quarto fica no terceiro andar", "Mi habitación está en la tercera planta", "Mi habitación está en el tercer piso"],
        ["Você pode me dar outra toalha?", "¿Puede darme otra toalla?", "¿Me puede dar otra toalla?", "¿Puedes darme otra toalla?", "¿Me das otra toalla?"]]),
      L("es-6-3", "Direcciones", "esquerda|la izquierda; direita|la derecha; reto|recto; esquina|la esquina; perto|cerca; longe|lejos", [
        ["Vire à esquerda na esquina", "Gira a la izquierda en la esquina", "Gire a la izquierda en la esquina", "Dobla a la izquierda en la esquina"],
        ["Siga reto por dois quarteirões", "Sigue recto dos calles", "Siga recto dos calles", "Sigue derecho dos cuadras", "Siga derecho dos cuadras"],
        ["A estação fica longe daqui?", "¿La estación está lejos de aquí?", "¿Está lejos la estación?", "¿Está lejos de aquí la estación?"],
        ["O museu fica perto do parque", "El museo está cerca del parque"]]),
    ]},
    { level: "A2", title: "Unidad 7 — En el pasado", lessons: [
      L("es-7-1", "Ayer", "ontem|ayer; fui|fui; comi|comí; vi|vi; comprei|compré; fiz|hice", [
        ["Ontem eu fui ao cinema", "Ayer fui al cine", "Ayer yo fui al cine", "Fui al cine ayer"],
        ["Eu comprei um livro novo", "Compré un libro nuevo", "Yo compré un libro nuevo"],
        ["Nós vimos um filme engraçado", "Vimos una película divertida", "Vimos una película graciosa", "Nosotros vimos una película divertida"],
        ["O que você fez ontem?", "¿Qué hiciste ayer?", "¿Qué hizo usted ayer?"]]),
      L("es-7-2", "Fin de semana", "visitei|visité; joguei|jugué; dormi|dormí; cozinhei|cociné; até tarde|hasta tarde; avós|los abuelos", [
        ["No sábado passado eu visitei meus avós", "El sábado pasado visité a mis abuelos", "Visité a mis abuelos el sábado pasado"],
        ["Eu dormi até tarde no domingo", "Dormí hasta tarde el domingo", "El domingo dormí hasta tarde"],
        ["Eles jogaram futebol no parque", "Jugaron al fútbol en el parque", "Ellos jugaron al fútbol en el parque", "Ellos jugaron fútbol en el parque"],
        ["Ela cozinhou um jantar delicioso", "Ella cocinó una cena deliciosa", "Cocinó una cena deliciosa"]]),
      L("es-7-3", "Vacaciones", "férias|las vacaciones; praia|la playa; viajei|viajé; mar|el mar; fotos|las fotos; incrível|increíble", [
        ["Nas férias eu viajei para a praia", "En las vacaciones viajé a la playa", "En vacaciones viajé a la playa", "Viajé a la playa en vacaciones"],
        ["O mar estava muito frio", "El mar estaba muy frío"],
        ["Nós tiramos muitas fotos", "Sacamos muchas fotos", "Tomamos muchas fotos", "Hicimos muchas fotos"],
        ["Foi uma viagem incrível", "Fue un viaje increíble"]]),
    ]},
    { level: "A2", title: "Unidad 8 — Salud", lessons: [
      L("es-8-1", "El cuerpo", "cabeça|la cabeza; braço|el brazo; perna|la pierna; mão|la mano; olho|el ojo; costas|la espalda", [
        ["Minha cabeça dói", "Me duele la cabeza", "Tengo dolor de cabeza"],
        ["Ele quebrou o braço", "Él se rompió el brazo", "Se rompió el brazo", "Se quebró el brazo"],
        ["Lave as mãos antes de comer", "Lávate las manos antes de comer", "Lávese las manos antes de comer"],
        ["Estou com dor nas costas", "Me duele la espalda", "Tengo dolor de espalda"]]),
      L("es-8-2", "En el médico", "médico|el médico; febre|la fiebre; tosse|la tos; remédio|la medicina; doente|enfermo; descansar|descansar", [
        ["Eu preciso ver um médico", "Necesito ver a un médico", "Tengo que ir al médico", "Necesito ir al médico"],
        ["Estou com febre e tosse", "Tengo fiebre y tos"],
        ["Tome este remédio duas vezes por dia", "Tome este medicamento dos veces al día", "Toma esta medicina dos veces al día", "Tome esta medicina dos veces al día"],
        ["Você deveria descansar em casa", "Deberías descansar en casa", "Debería descansar en casa"]]),
      L("es-8-3", "Hábitos sanos", "exercício|el ejercicio; dormir|dormir; legumes|las verduras; açúcar|el azúcar; caminhar|caminar; saudável|sano", [
        ["Eu caminho trinta minutos todos os dias", "Camino treinta minutos todos los días", "Camino treinta minutos cada día"],
        ["Coma mais legumes e menos açúcar", "Come más verduras y menos azúcar", "Coma más verduras y menos azúcar"],
        ["Dormir bem é muito importante", "Dormir bien es muy importante"],
        ["Ela faz exercício três vezes por semana", "Ella hace ejercicio tres veces por semana", "Hace ejercicio tres veces a la semana", "Ella hace ejercicio tres veces a la semana"]]),
    ]},
    { level: "A2", title: "Unidad 9 — Planes", lessons: [
      L("es-9-1", "Mañana", "amanhã|mañana; reunião|la reunión; cedo|temprano; ligar|llamar; chover|llover; acordar|despertarse", [
        ["Amanhã eu vou acordar cedo", "Mañana voy a despertarme temprano", "Mañana me voy a despertar temprano", "Mañana me despertaré temprano"],
        ["Vai chover amanhã", "Va a llover mañana", "Mañana va a llover", "Mañana lloverá", "Lloverá mañana"],
        ["Eu vou te ligar à noite", "Te voy a llamar por la noche", "Voy a llamarte por la noche", "Te llamaré por la noche", "Te llamo esta noche"],
        ["Nós temos uma reunião às nove", "Tenemos una reunión a las nueve"]]),
      L("es-9-2", "Invitaciones", "festa|la fiesta; convidar|invitar; livre|libre; aniversário|el cumpleaños; claro|claro; talvez|quizás", [
        ["Você quer vir à minha festa?", "¿Quieres venir a mi fiesta?", "¿Quiere venir a mi fiesta?"],
        ["Você está livre no sábado?", "¿Estás libre el sábado?", "¿Tienes tiempo el sábado?"],
        ["Claro, eu adoraria ir", "Claro, me encantaría ir", "Claro, me encantaría"],
        ["Talvez no próximo fim de semana", "Quizás el próximo fin de semana", "Tal vez el próximo fin de semana", "Quizá el próximo fin de semana"]]),
      L("es-9-3", "El futuro", "próximo ano|el año que viene; sonho|el sueño; aprender|aprender; mudar|mudarse; esperar|esperar; emprego|el trabajo", [
        ["No próximo ano eu quero aprender a dirigir", "El próximo año quiero aprender a conducir", "El año que viene quiero aprender a conducir", "El próximo año quiero aprender a manejar"],
        ["Meu sonho é morar em outro país", "Mi sueño es vivir en otro país"],
        ["Eu espero encontrar um emprego melhor", "Espero encontrar un trabajo mejor", "Espero encontrar un mejor trabajo"],
        ["Eles vão se mudar para uma casa maior", "Se van a mudar a una casa más grande", "Van a mudarse a una casa más grande", "Ellos se van a mudar a una casa más grande"]]),
    ]},

    { level: "B1", title: "Unidad 10 — Trabajo", lessons: [
      L("es-10-1", "Entrevista", "experiência|la experiencia; vaga|el puesto; salário|el sueldo; habilidades|las habilidades; equipe|el equipo; candidatar-se|postularse", [
        ["Eu gostaria de me candidatar a esta vaga", "Me gustaría postularme para este puesto", "Me gustaría solicitar este puesto", "Quisiera postularme para este puesto"],
        ["Tenho cinco anos de experiência em vendas", "Tengo cinco años de experiencia en ventas"],
        ["Gosto de trabalhar em equipe", "Me gusta trabajar en equipo"],
        ["Quais são suas principais habilidades?", "¿Cuáles son sus principales habilidades?", "¿Cuáles son tus principales habilidades?"]]),
      L("es-10-2", "En la oficina", "prazo|el plazo; relatório|el informe; chefe|la jefa; colega|el compañero; terminar|terminar; ocupado|ocupado", [
        ["Preciso terminar este relatório até sexta-feira", "Tengo que terminar este informe antes del viernes", "Necesito terminar este informe para el viernes", "Tengo que terminar este informe para el viernes"],
        ["Minha chefe está ocupada agora", "Mi jefa está ocupada ahora", "Mi jefa está ocupada ahora mismo"],
        ["O prazo foi adiado para a próxima semana", "El plazo se aplazó a la próxima semana", "El plazo fue aplazado hasta la próxima semana", "La fecha límite se pospuso para la próxima semana"],
        ["Meu colega me ajudou com o projeto", "Mi compañero me ayudó con el proyecto", "Mi colega me ayudó con el proyecto"]]),
      L("es-10-3", "Correos", "anexo|el archivo adjunto; responder|responder; assunto|el asunto; atenciosamente|atentamente; enviar|enviar; confirmar|confirmar", [
        ["Segue em anexo o documento", "Adjunto el documento", "Le envío adjunto el documento", "Te envío el documento adjunto"],
        ["Você poderia confirmar o horário da reunião?", "¿Podría confirmar la hora de la reunión?", "¿Podrías confirmar la hora de la reunión?"],
        ["Vou responder ao seu e-mail ainda hoje", "Voy a responder a su correo hoy mismo", "Responderé a su correo hoy mismo", "Contestaré tu correo hoy mismo"],
        ["Obrigado pela resposta rápida", "Gracias por la respuesta rápida", "Gracias por tu rápida respuesta", "Gracias por su rápida respuesta"]]),
    ]},
    { level: "B1", title: "Unidad 11 — Opiniones", lessons: [
      L("es-11-1", "Estar de acuerdo o no", "eu concordo|estoy de acuerdo; eu discordo|no estoy de acuerdo; ponto|el punto; verdade|verdad; eu acho|creo; depende|depende", [
        ["Eu acho que você tem razão", "Creo que tienes razón", "Pienso que tienes razón", "Creo que tiene razón"],
        ["Eu não concordo com essa ideia", "No estoy de acuerdo con esa idea"],
        ["Depende da situação", "Depende de la situación"],
        ["Esse é um bom ponto, mas não é sempre verdade", "Es un buen punto, pero no siempre es verdad", "Es un buen punto, pero no siempre es cierto", "Ese es un buen punto, pero no siempre es verdad"]]),
      L("es-11-2", "Comparaciones", "melhor|mejor; pior|peor; mais barato|más barato; mais caro|más caro; o melhor|el mejor; o pior|el peor", [
        ["Este celular é mais barato do que aquele", "Este móvil es más barato que aquel", "Este celular es más barato que ese", "Este móvil es más barato que ese"],
        ["A cidade é mais cara do que o campo", "La ciudad es más cara que el campo"],
        ["Hoje está tão quente quanto ontem", "Hoy hace tanto calor como ayer"],
        ["Este é o melhor restaurante da cidade", "Este es el mejor restaurante de la ciudad"]]),
      L("es-11-3", "Preferencias", "eu prefiro|prefiero; em vez de|en lugar de; eu odeio|odio; eu adoro|me encanta; tanto faz|me da igual; preferido|favorito", [
        ["Eu prefiro chá em vez de café", "Prefiero té en lugar de café", "Prefiero el té al café", "Prefiero té en vez de café"],
        ["Tanto faz para mim, você escolhe", "Me da igual, tú eliges", "Me da lo mismo, tú eliges", "Me da igual, elige tú"],
        ["Eu adoro ler antes de dormir", "Me encanta leer antes de dormir"],
        ["Qual é o seu filme preferido?", "¿Cuál es tu película favorita?", "¿Cuál es su película favorita?"]]),
    ]},
    { level: "B1", title: "Unidad 12 — Experiencias", lessons: [
      L("es-12-1", "Ya y nunca", "já|alguna vez; nunca|nunca; ainda não|todavía no; acabei de|acabo de; vezes|veces; experimentar|probar", [
        ["Você já esteve no Japão?", "¿Has estado alguna vez en Japón?", "¿Alguna vez has estado en Japón?", "¿Has estado en Japón?"],
        ["Eu nunca experimentei sushi", "Nunca he probado el sushi", "Nunca probé el sushi", "Nunca he probado sushi"],
        ["Ainda não terminei o livro", "Todavía no he terminado el libro", "Aún no he terminado el libro", "Todavía no terminé el libro"],
        ["Ela acabou de chegar em casa", "Ella acaba de llegar a casa", "Acaba de llegar a casa"]]),
      L("es-12-2", "Desde y hace", "desde|desde; há|hace; morar|vivir; conhecer|conocer; muito tempo|mucho tiempo; estudar|estudiar", [
        ["Eu moro aqui há dez anos", "Vivo aquí desde hace diez años", "Hace diez años que vivo aquí", "Llevo diez años viviendo aquí"],
        ["Nós nos conhecemos desde a escola", "Nos conocemos desde la escuela", "Nos conocemos desde el colegio"],
        ["Faz muito tempo que não te vejo", "Hace mucho tiempo que no te veo", "Hace mucho que no te veo", "Cuánto tiempo sin verte"],
        ["Ela estuda espanhol desde janeiro", "Ella estudia español desde enero", "Estudia español desde enero"]]),
      L("es-12-3", "Contar historias", "de repente|de repente; enquanto|mientras; quando|cuando; aconteceu|pasó; perdi|perdí; carteira|la cartera", [
        ["Enquanto eu caminhava, começou a chover", "Mientras caminaba, empezó a llover", "Mientras caminaba, comenzó a llover"],
        ["De repente, as luzes se apagaram", "De repente, se apagaron las luces", "De repente, las luces se apagaron"],
        ["Eu perdi minha carteira no ônibus", "Perdí mi cartera en el autobús", "Perdí la cartera en el autobús", "Perdí mi billetera en el autobús"],
        ["O que aconteceu quando você chegou?", "¿Qué pasó cuando llegaste?", "¿Qué ocurrió cuando llegaste?"]]),
    ]},
    { level: "B1", title: "Unidad 13 — El mundo", lessons: [
      L("es-13-1", "Noticias", "notícias|las noticias; governo|el gobierno; eleição|las elecciones; jornal|el periódico; aumentar|subir; segundo|según", [
        ["Segundo o jornal, os preços vão aumentar", "Según el periódico, los precios van a subir", "Según el periódico, los precios subirán"],
        ["Eu leio as notícias todas as manhãs", "Leo las noticias todas las mañanas", "Leo las noticias cada mañana"],
        ["O governo anunciou novas regras", "El gobierno anunció nuevas normas", "El gobierno anunció nuevas reglas", "El gobierno ha anunciado nuevas normas"],
        ["A eleição será no próximo mês", "Las elecciones serán el próximo mes", "Las elecciones son el mes que viene", "La elección será el próximo mes"]]),
      L("es-13-2", "Medio ambiente", "lixo|la basura; reciclar|reciclar; poluição|la contaminación; energia|la energía; desperdiçar|desperdiciar; clima|el clima", [
        ["Devemos reciclar mais o nosso lixo", "Debemos reciclar más nuestra basura", "Deberíamos reciclar más nuestra basura"],
        ["A poluição é um grande problema nas cidades", "La contaminación es un gran problema en las ciudades"],
        ["Não desperdice água nem energia", "No desperdicies agua ni energía", "No desperdicie agua ni energía"],
        ["As mudanças climáticas afetam todos nós", "El cambio climático nos afecta a todos", "El cambio climático afecta a todos nosotros"]]),
      L("es-13-3", "Tecnología", "aplicativo|la aplicación; senha|la contraseña; baixar|descargar; tela|la pantalla; atualizar|actualizar; dados|los datos", [
        ["Esqueci minha senha de novo", "Olvidé mi contraseña otra vez", "Se me olvidó la contraseña otra vez", "Olvidé mi contraseña de nuevo"],
        ["Você precisa atualizar o aplicativo", "Tienes que actualizar la aplicación", "Necesitas actualizar la aplicación", "Tiene que actualizar la aplicación"],
        ["Eu passo muito tempo na frente da tela", "Paso mucho tiempo frente a la pantalla", "Paso mucho tiempo delante de la pantalla"],
        ["Proteja seus dados pessoais", "Protege tus datos personales", "Proteja sus datos personales"]]),
    ]},

    { level: "B2", title: "Unidad 14 — Hipótesis", lessons: [
      L("es-14-1", "Si yo fuera", "se|si; eu fosse|yo fuera; poderia|podría; ganhar|ganar; loteria|la lotería; viajaria|viajaría", [
        ["Se eu ganhasse na loteria, viajaria pelo mundo", "Si ganara la lotería, viajaría por el mundo", "Si ganase la lotería, viajaría por el mundo", "Si me tocara la lotería, viajaría por el mundo"],
        ["Se eu fosse você, aceitaria a oferta", "Si yo fuera tú, aceptaría la oferta", "Yo que tú, aceptaría la oferta", "Si fuera tú, aceptaría la oferta"],
        ["O que você faria se pudesse voar?", "¿Qué harías si pudieras volar?"],
        ["Se eu tivesse mais tempo, aprenderia piano", "Si tuviera más tiempo, aprendería piano", "Si tuviera más tiempo, aprendería a tocar el piano", "Si tuviese más tiempo, aprendería piano"]]),
      L("es-14-2", "Arrepentimientos", "deveria ter|debería haber; teria|habría; arrependimento|el arrepentimiento; perder|perder; perceber|darse cuenta; conselho|el consejo", [
        ["Eu deveria ter estudado mais para a prova", "Debería haber estudiado más para el examen", "Tendría que haber estudiado más para el examen", "Debí estudiar más para el examen"],
        ["Se eu tivesse saído mais cedo, não teria perdido o trem", "Si hubiera salido antes, no habría perdido el tren", "Si hubiera salido más temprano, no habría perdido el tren", "Si hubiese salido antes, no habría perdido el tren"],
        ["Ela queria ter escutado o conselho", "Ojalá ella hubiera escuchado el consejo", "Ella desearía haber escuchado el consejo", "Le habría gustado escuchar el consejo"],
        ["Eu não percebi que era tão tarde", "No me di cuenta de que era tan tarde", "No me di cuenta de lo tarde que era"]]),
      L("es-14-3", "Condiciones", "quem dera|ojalá; contanto que|siempre que; caso|por si; a menos que|a menos que; guarda-chuva|el paraguas; fluentemente|con fluidez", [
        ["Quem dera eu falasse espanhol fluentemente", "Ojalá hablara español con fluidez", "Ojalá hablara español con soltura", "Ojalá hablase español con fluidez"],
        ["Leve um guarda-chuva caso chova", "Lleva un paraguas por si llueve", "Lleva un paraguas por si acaso llueve", "Lleve un paraguas por si llueve"],
        ["Pode ir, contanto que volte antes da meia-noite", "Puedes ir, siempre que vuelvas antes de medianoche", "Puedes ir siempre y cuando vuelvas antes de la medianoche", "Puedes ir, con tal de que vuelvas antes de medianoche"],
        ["Não vou sair a menos que você venha comigo", "No voy a salir a menos que vengas conmigo", "No saldré a menos que vengas conmigo", "No salgo a menos que vengas conmigo"]]),
    ]},
    { level: "B2", title: "Unidad 15 — Argumentación", lessons: [
      L("es-15-1", "Conectores", "embora|aunque; portanto|por lo tanto; além disso|además; no entanto|sin embargo; apesar de|a pesar de; por outro lado|por otro lado", [
        ["Embora estivesse cansado, ele terminou o trabalho", "Aunque estaba cansado, terminó el trabajo", "Aunque estaba cansado, él terminó el trabajo", "A pesar de estar cansado, terminó el trabajo"],
        ["Apesar da chuva, o jogo continuou", "A pesar de la lluvia, el partido continuó", "A pesar de la lluvia, el partido siguió"],
        ["O plano é caro; no entanto, vale a pena", "El plan es caro; sin embargo, vale la pena", "El plan es caro, sin embargo vale la pena"],
        ["Por outro lado, há muitas vantagens", "Por otro lado, hay muchas ventajas"]]),
      L("es-15-2", "Debatir", "argumento|el argumento; evidência|la evidencia; convencer|convencer; apoiar|apoyar; pesquisa|la investigación; conclusão|la conclusión", [
        ["A pesquisa mostra evidências claras", "La investigación muestra pruebas claras", "La investigación muestra evidencias claras", "El estudio muestra pruebas claras"],
        ["Não estou convencido pelo seu argumento", "Tu argumento no me convence", "No me convence tu argumento", "Su argumento no me convence", "No estoy convencido por tu argumento"],
        ["Muitas pessoas apoiam essa mudança", "Mucha gente apoya este cambio", "Muchas personas apoyan este cambio", "Mucha gente apoya ese cambio"],
        ["Em conclusão, precisamos agir agora", "En conclusión, tenemos que actuar ahora", "En conclusión, necesitamos actuar ahora", "En conclusión, debemos actuar ya"]]),
      L("es-15-3", "Causa y efecto", "devido a|debido a; como resultado|como resultado; causar|causar; consequência|la consecuencia; levar a|llevar a; por causa de|a causa de", [
        ["O voo foi cancelado devido ao mau tempo", "El vuelo fue cancelado debido al mal tiempo", "El vuelo se canceló debido al mal tiempo", "Cancelaron el vuelo por el mal tiempo"],
        ["Como resultado, as vendas caíram", "Como resultado, las ventas bajaron", "Como resultado, las ventas cayeron"],
        ["A falta de sono pode levar a problemas de saúde", "La falta de sueño puede llevar a problemas de salud", "La falta de sueño puede causar problemas de salud"],
        ["Por causa do trânsito, chegamos atrasados", "Por culpa del tráfico, llegamos tarde", "A causa del tráfico, llegamos tarde", "Por el tráfico, llegamos tarde", "Debido al tráfico, llegamos tarde"]]),
    ]},
    { level: "B2", title: "Unidad 16 — Registro y expresiones", lessons: [
      L("es-16-1", "Lenguaje formal", "prezado|estimado; solicitar|solicitar; agradeceria|le agradecería; disponível|disponible; informar|informar; lamentar|lamentar", [
        ["Prezado senhor, gostaria de solicitar informações", "Estimado señor, me gustaría solicitar información", "Estimado señor, quisiera solicitar información"],
        ["Agradeceria se pudesse me responder em breve", "Le agradecería que me respondiera pronto", "Le agradecería si pudiera responderme pronto", "Le agradecería una pronta respuesta"],
        ["Lamentamos informar que o produto não está disponível", "Lamentamos informarle que el producto no está disponible", "Sentimos informarle que el producto no está disponible"],
        ["Fico à disposição para qualquer dúvida", "Quedo a su disposición para cualquier duda", "Quedo a su disposición para cualquier consulta", "Estoy a su disposición para cualquier duda"]]),
      L("es-16-2", "Expresiones", "moleza|pan comido; ter sorte|tener suerte; chover canivete|llover a cántaros; custar os olhos da cara|costar un ojo de la cara; ficar de olho|estar al tanto; cair a ficha|caer en la cuenta", [
        ["A prova foi moleza", "El examen fue pan comido", "La prueba fue pan comido"],
        ["Está chovendo canivete lá fora", "Está lloviendo a cántaros afuera", "Llueve a cántaros afuera", "Está lloviendo a cántaros fuera"],
        ["Esse carro custou os olhos da cara", "Ese coche costó un ojo de la cara", "Ese carro costó un ojo de la cara"],
        ["Finalmente caiu a ficha", "Por fin caí en la cuenta", "Finalmente caí en la cuenta"]]),
      L("es-16-3", "Verbos con preposición", "desistir|rendirse; descobrir|enterarse; adiar|posponer; cuidar de|cuidar de; continuar|seguir; se dar bem|llevarse bien", [
        ["Nunca desista dos seus sonhos", "Nunca renuncies a tus sueños", "Nunca abandones tus sueños", "Nunca te rindas en tus sueños"],
        ["Eu descobri a verdade ontem", "Me enteré de la verdad ayer", "Ayer me enteré de la verdad", "Descubrí la verdad ayer"],
        ["Pare de adiar suas tarefas", "Deja de posponer tus tareas", "Deja de aplazar tus tareas"],
        ["Eu me dou bem com meus colegas", "Me llevo bien con mis compañeros", "Me llevo bien con mis colegas"]]),
    ]},
  ],
};
