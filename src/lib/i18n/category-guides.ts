import type { Locale } from '@/lib/i18n/dictionaries';

export interface CategoryFaq {
  question: string;
  answer: string;
}

export interface CategoryGuide {
  intro: [string, string];
  faq: CategoryFaq[];
}

/**
 * Editorial copy for the category hubs. Every claim here must match what the
 * product does (guest play, game modes, power-ups, result links, challenges).
 */
export const CATEGORY_GUIDES: Record<string, Record<Locale, CategoryGuide>> = {
  'movies-tv': {
    en: {
      intro: [
        'Movies & TV is the biggest shelf on QuizVerse, combining movie trivia quiz games with character personality quizzes. Play Disney villains and character tests, Harry Potter wand and hard trivia rounds, Lord of the Rings, Marvel, Hunger Games and Star Wars.',
        'Trivia checks plot points, casts and memorable scenes with an instant verdict. Personality quizzes match you with a character or role, and every quiz page previews the possible outcomes before you start.',
      ],
      faq: [
        {
          question: 'Which franchises have both trivia and character personality quizzes?',
          answer:
            'Disney, Harry Potter, Marvel, Lord of the Rings and Hunger Games all pair movie trivia rounds with "which character are you?" personality tests.',
        },
        {
          question: 'Can a TV or movie trivia quiz spoil the story for me?',
          answer:
            'Trivia rounds can mention key plot events. If you are mid-season, start with the personality quiz for that show instead.',
        },
        {
          question: 'How long does a movie trivia quiz take?',
          answer:
            'Each quiz has around seven or eight questions and takes three or four minutes in Classic mode, where there is no clock.',
        },
        {
          question: 'Can I share which Disney, Marvel or Harry Potter character I got?',
          answer:
            'Yes. The result screen gives you a link whose preview card shows your character, so it reads well in any chat.',
        },
      ],
    },
    es: {
      intro: [
        'Cine y televisión es la sección más grande de QuizVerse, combinando trivias de cine con tests de qué personaje eres. Incluye Disney (villanos, clásicos y personalidad), Harry Potter (varita y preguntas difíciles), Marvel, El Señor de los Anillos y Los Juegos del Hambre.',
        'La trivia pregunta por tramas, repartos y escenas recordadas con veredicto al instante. Los quizzes de personalidad te asignan un personaje o un papel en la historia, adelantando los resultados posibles.',
      ],
      faq: [
        {
          question: '¿Qué sagas tienen trivia y test de qué personaje eres?',
          answer:
            'Disney, Harry Potter, Marvel, El Señor de los Anillos y Los Juegos del Hambre combinan trivias de películas con tests de personalidad.',
        },
        {
          question: '¿Un quiz de trivia puede hacerme spoiler?',
          answer:
            'La trivia puede mencionar giros importantes. Si vas a mitad de temporada, empieza mejor por el quiz de personalidad de esa serie.',
        },
        {
          question: '¿Cuánto dura un quiz de cine o series?',
          answer:
            'Cada quiz tiene siete u ocho preguntas y se juega en tres o cuatro minutos en el modo Clásico, sin reloj.',
        },
        {
          question: '¿Puedo compartir qué personaje de Disney, Marvel o Harry Potter me tocó?',
          answer:
            'Sí. La pantalla de resultado te da un enlace cuya vista previa muestra tu personaje, así se entiende en cualquier chat.',
        },
      ],
    },
  },
  'anime-manga': {
    en: {
      intro: [
        'The anime and manga section is built around series with active fandoms: Bleach, Attack on Titan, Jujutsu Kaisen, Solo Leveling, Frieren and more. Play character and lore trivia, or take the "what anime should I watch?" quiz to pick your next series.',
        'It is the second largest category on the site, and the Spanish catalog at /es has its own anime quizzes written in Spanish. If you know a series well, Survival mode ends the run at the first wrong answer.',
      ],
      faq: [
        {
          question: 'Which anime and manga series have quizzes?',
          answer:
            'Bleach, Attack on Titan, Jujutsu Kaisen, Solo Leveling, Dragon Ball and Studio Ghibli, plus a "what anime should I watch?" recommendation quiz.',
        },
        {
          question: 'Is there a hard mode for anime trivia?',
          answer:
            'Yes. Survival mode is available on every trivia quiz: one wrong answer ends the run, so a full score actually means something.',
        },
        {
          question: 'Are there anime quizzes in Spanish?',
          answer:
            'Yes. The /es catalog has anime quizzes with titles, questions and results written in Spanish.',
        },
        {
          question: 'What do I get at the end of an anime personality quiz?',
          answer:
            'One of several written profiles — either a character match or a tailored anime recommendation — previewed before you start.',
        },
      ],
    },
    es: {
      intro: [
        'La sección de anime y manga gira en torno a series con fandoms activos: Bleach, Attack on Titan, Jujutsu Kaisen, Solo Leveling, Frieren y más. Incluye trivias de historia y personajes, además del quiz «¿qué anime debería ver?» para elegir tu próxima serie.',
        'Es la segunda categoría más grande del sitio, y todos sus quizzes en /es están escritos en español. Si dominas una serie, el modo Supervivencia termina la partida en el primer error.',
      ],
      faq: [
        {
          question: '¿Qué series de anime y manga tienen quiz?',
          answer:
            'Bleach, Attack on Titan, Jujutsu Kaisen, Solo Leveling, Dragon Ball y Studio Ghibli, además del test «¿qué anime debería ver?».',
        },
        {
          question: '¿Hay un modo difícil para la trivia de anime?',
          answer:
            'Sí. El modo Supervivencia está en todas las trivias: un solo error termina la partida, así que un puntaje perfecto vale de verdad.',
        },
        {
          question: '¿Hay quizzes de anime en español?',
          answer:
            'Sí. El catálogo de /es tiene quizzes de anime con títulos, preguntas y resultados escritos en español.',
        },
        {
          question: '¿Qué obtengo al final de un quiz de personalidad de anime?',
          answer:
            'Un perfil escrito con tu personaje o una serie recomendada según tu ritmo, adelantado antes de empezar.',
        },
      ],
    },
  },
  gaming: {
    en: {
      intro: [
        'The gaming section covers the titles people sink hundreds of hours into: Minecraft, Baldur’s Gate 3, Starfield, Grand Theft Auto VI and the Mario universe, among others. Knowledge quizzes test mechanics, lore and characters; personality quizzes ask which role or playstyle fits you.',
        'Trivia here plays like a game. Pick Time Attack for a clock across the whole quiz, Survival to stop at the first mistake, or Classic to play at your own pace. You also get one 50/50 and one skip per game.',
      ],
      faq: [
        {
          question: 'Which video games have quizzes?',
          answer:
            'Minecraft, Baldur’s Gate 3, Starfield, GTA VI and Mario, among others. The grid on this page lists every gaming quiz that is live.',
        },
        {
          question: 'Is there a timed mode for gaming trivia?',
          answer:
            'Yes. Time Attack runs one clock for the whole quiz, and the +10s power-up adds ten seconds once per game.',
        },
        {
          question: 'What does the 50/50 power-up do?',
          answer:
            'On a trivia question it removes two wrong answers. You get one per game, so save it for the question you really do not know.',
        },
        {
          question: 'Do I need to install anything to play?',
          answer:
            'No. Every quiz runs in the browser on phone or desktop, and on a keyboard you can answer with the number keys.',
        },
      ],
    },
    es: {
      intro: [
        'La sección de videojuegos cubre los títulos a los que la gente les dedica cientos de horas: Minecraft, Baldur’s Gate 3, Starfield, Grand Theft Auto VI y el universo de Mario, entre otros. Las trivias ponen a prueba mecánicas, lore y personajes; los quizzes de personalidad te dicen qué rol o estilo de juego va contigo.',
        'Aquí la trivia se juega como un juego. Elige Contrarreloj para tener un reloj en todo el quiz, Supervivencia para parar en el primer error o Clásico para ir a tu ritmo. Además tienes un 50/50 y un salto por partida.',
      ],
      faq: [
        {
          question: '¿Qué videojuegos tienen quiz?',
          answer:
            'Minecraft, Baldur’s Gate 3, Starfield, GTA VI y Mario, entre otros. El listado de esta página muestra todos los quizzes de videojuegos publicados.',
        },
        {
          question: '¿Hay un modo con tiempo para la trivia de videojuegos?',
          answer:
            'Sí. Contrarreloj usa un solo reloj para todo el quiz, y el comodín +10s suma diez segundos una vez por partida.',
        },
        {
          question: '¿Qué hace el comodín 50/50?',
          answer:
            'En una pregunta de trivia elimina dos respuestas incorrectas. Tienes uno por partida: guárdalo para la que de verdad no sabes.',
        },
        {
          question: '¿Tengo que instalar algo para jugar?',
          answer:
            'No. Todos los quizzes funcionan en el navegador del celular o del computador, y con teclado puedes responder con los números.',
        },
      ],
    },
  },
  music: {
    en: {
      intro: [
        'The music section is organized by artist and scene rather than by decade. Taylor Swift (including a Taylor Swift lyrics quiz across eras), Sabrina Carpenter, classic rock and K-pop each have fan trivia and personality rounds.',
        'There are no song clips. Every question is written — from lyrics to album milestones — so you can play on mute anywhere and send a challenge link to settle who is the bigger fan.',
      ],
      faq: [
        {
          question: 'Is there a Taylor Swift lyrics quiz?',
          answer:
            'Yes. Alongside era and fan trivia, you can play the Taylor Swift lyrics quiz to match famous lines to the right song and album.',
        },
        {
          question: 'Do the music quizzes play audio clips?',
          answer:
            'No. Questions are written text, so you can play anywhere without headphones and without guessing songs by ear.',
        },
        {
          question: 'What happens if I miss a question in music trivia?',
          answer:
            'In Classic mode you see the verdict and keep going. In Survival mode a single wrong answer ends the run.',
        },
        {
          question: 'Can I challenge a friend to beat my score?',
          answer:
            'Yes. Share the challenge link from your result: your friend sees your score before playing and the comparison at the end.',
        },
      ],
    },
    es: {
      intro: [
        'La sección de música está organizada por artista y escena, no por década. Taylor Swift (incluido un quiz de letras por era), Sabrina Carpenter, rock clásico, pop latino y K-pop tienen trivias y tests de personalidad.',
        'No hay fragmentos de audio. Todas las preguntas son de texto —letras, discos y giras—, así que puedes jugar en silencio donde sea y retar a quien dice ser más fan.',
      ],
      faq: [
        {
          question: '¿Hay un quiz de letras de Taylor Swift?',
          answer:
            'Sí. Además de las trivias por era, puedes jugar el quiz de letras de Taylor Swift para relacionar versos famosos con su canción y álbum.',
        },
        {
          question: '¿Los quizzes de música tienen audio?',
          answer:
            'No. Las preguntas son de texto, así que puedes jugar sin audífonos y sin tener que adivinar canciones de oído.',
        },
        {
          question: '¿Qué pasa si fallo una pregunta en la trivia de música?',
          answer:
            'En el modo Clásico ves si acertaste y sigues jugando. En Supervivencia, un solo error termina la partida.',
        },
        {
          question: '¿Puedo retar a un amigo a superar mi puntaje?',
          answer:
            'Sí. Comparte el enlace de reto desde tu resultado: tu amigo ve tu puntaje antes de jugar y la comparación al final.',
        },
      ],
    },
  },
  lifestyle: {
    en: {
      intro: [
        'Lifestyle quizzes are about how you actually live: what kind of morning person you are, which weekend plan suits your social battery, how you travel and what your fitness personality looks like. They are personality quizzes, so there are no right answers to learn first.',
        'Each answer leans toward one of several profiles, and the profile you lean toward most becomes your result. They take three or four minutes, work well as a group game, and replaying with different choices can land you somewhere new.',
      ],
      faq: [
        {
          question: 'Are lifestyle quizzes scientific personality tests?',
          answer:
            'No. They are light quizzes made to be fun and shareable. Your result describes a style or a habit, not a psychological diagnosis.',
        },
        {
          question: 'How is my lifestyle result decided?',
          answer:
            'Each option points to a profile. The profile your answers point to most often wins, and it is calculated on the server.',
        },
        {
          question: 'Can I retake a quiz and get a different result?',
          answer:
            'Yes. Use Play again on the result screen. If you answer differently, you can land on a different profile.',
        },
        {
          question: 'Do I need an account to take these quizzes?',
          answer:
            'No. You can play as a guest. An account only adds points and a place to keep your favorite results.',
        },
      ],
    },
    es: {
      intro: [
        'Los quizzes de estilo de vida tratan de cómo vives de verdad: qué tipo de persona mañanera eres, qué plan de fin de semana encaja con tu energía social, cómo viajas y cuál es tu personalidad fitness. Son quizzes de personalidad, así que no hay respuestas correctas que estudiar antes.',
        'Cada respuesta se inclina hacia uno de varios perfiles, y el perfil que más se repite es tu resultado. Duran tres o cuatro minutos, funcionan bien para jugar en grupo y, si repites con otras respuestas, puedes terminar en un perfil distinto.',
      ],
      faq: [
        {
          question: '¿Son tests de personalidad científicos?',
          answer:
            'No. Son quizzes livianos pensados para divertirse y compartir. El resultado describe un estilo o un hábito, no un diagnóstico.',
        },
        {
          question: '¿Cómo se decide mi resultado?',
          answer:
            'Cada opción apunta a un perfil. Gana el perfil al que más apuntan tus respuestas, y el cálculo se hace en el servidor.',
        },
        {
          question: '¿Puedo repetir el quiz y obtener otro resultado?',
          answer:
            'Sí. Usa Jugar de nuevo en la pantalla de resultado. Si respondes distinto, puedes caer en otro perfil.',
        },
        {
          question: '¿Necesito una cuenta para jugar?',
          answer:
            'No. Puedes jugar como invitado. La cuenta solo suma puntos y un lugar para guardar tus resultados favoritos.',
        },
      ],
    },
  },
  culture: {
    en: {
      intro: [
        'Culture collects the quizzes that do not belong to a single fandom: how you lead, how you handle conflict, what kind of traveller you are, plus fan trivia on stories that cross several categories. It is the place for questions about how people think and the stories everyone has an opinion on.',
        'The mix of formats is wider than in other sections. Trivia rounds support Practice mode, which shows an explanation after each answer when the question has one, so you learn something even when you miss.',
      ],
      faq: [
        {
          question: 'What kind of quizzes are in the Culture category?',
          answer:
            'Quizzes that cross topics: leadership and conflict styles, travel habits and fan trivia that does not fit one category.',
        },
        {
          question: 'Is there a mode that explains the answers?',
          answer:
            'Yes. Practice mode shows the explanation after each answer whenever the question includes one, and there is no clock.',
        },
        {
          question: 'Can I see which answers I got wrong?',
          answer:
            'Yes. After a trivia quiz, the result screen lists every question and marks each of your answers as right or wrong.',
        },
        {
          question: 'Is QuizVerse free to play?',
          answer:
            'Yes. Every quiz is free, with no paywall or premium questions, and you can play without creating an account.',
        },
      ],
    },
    es: {
      intro: [
        'Cultura reúne los quizzes que no pertenecen a un solo fandom: cómo lideras, cómo manejas un conflicto, qué tipo de viajero eres, además de trivia sobre referencias compartidas como Avatar, Merlina o El Juego del Calamar. Es el lugar para preguntas sobre cómo piensa la gente y sobre historias de las que todos opinan.',
        'La mezcla de formatos es más amplia que en otras secciones. La trivia admite el modo Práctica, que muestra una explicación después de cada respuesta cuando la pregunta la tiene, así aprendes algo aunque falles.',
      ],
      faq: [
        {
          question: '¿Qué tipo de quizzes hay en Cultura?',
          answer:
            'Quizzes que cruzan temas: estilos de liderazgo y de conflicto, hábitos de viaje y referencias muy compartidas como Avatar o Merlina.',
        },
        {
          question: '¿Hay un modo que explique las respuestas?',
          answer:
            'Sí. El modo Práctica muestra la explicación después de cada respuesta cuando la pregunta la incluye, y no tiene reloj.',
        },
        {
          question: '¿Puedo ver qué respuestas fallé?',
          answer:
            'Sí. Al terminar una trivia, la pantalla de resultado lista cada pregunta y marca tus respuestas como correctas o incorrectas.',
        },
        {
          question: '¿Los quizzes de QuizVerse son gratis?',
          answer:
            'Sí. Todos los quizzes son gratis, sin muro de pago ni preguntas premium, y puedes jugar sin crear una cuenta.',
        },
      ],
    },
  },
  literature: {
    en: {
      intro: [
        'The literature section is small and focused. Most of it revolves around Project Hail Mary, with a trivia round, a deeper knowledge test and personality quizzes that put you in a role aboard the mission. There are also quizzes about reading itself, such as what kind of reader you really are.',
        'Book trivia rewards people who have finished the story, while the personality quizzes only need you to know the premise. Every quiz is free and runs in the browser, so it fits between chapters.',
      ],
      faq: [
        {
          question: 'Which books have literature quizzes?',
          answer:
            'Project Hail Mary has the most, with trivia and personality formats. There are also quizzes about reading habits.',
        },
        {
          question: 'Should I finish the book before the trivia?',
          answer:
            'Ideally, yes. Book trivia can touch on late plot points. The personality quizzes work if you only know the premise.',
        },
        {
          question: 'Is there a quiz about what kind of reader I am?',
          answer:
            'Yes. The reading personality quiz sorts you by your reading habits rather than by any single title.',
        },
        {
          question: 'Can I review my answers after a book trivia quiz?',
          answer:
            'Yes. The result screen lists each question with your answer marked right or wrong, so you can see what you missed.',
        },
      ],
    },
    es: {
      intro: [
        'La sección de literatura es pequeña y enfocada. Casi todo gira en torno a Project Hail Mary: una trivia para fans, una prueba de conocimiento más exigente y quizzes de personalidad que te dan un rol dentro de la misión. Es un buen punto de partida si leíste el libro o te llamó la atención la adaptación.',
        'La trivia de libros premia a quien terminó la historia, mientras que los quizzes de personalidad solo piden conocer la premisa. Todos son gratis y se juegan en el navegador, así que caben entre un capítulo y otro.',
      ],
      faq: [
        {
          question: '¿Qué libros tienen quiz de literatura?',
          answer:
            'Project Hail Mary es el que más tiene, con trivia y quizzes de personalidad. El listado de arriba muestra todos los publicados.',
        },
        {
          question: '¿Conviene terminar el libro antes de la trivia?',
          answer:
            'Idealmente, sí. La trivia puede tocar giros del final. Los quizzes de personalidad funcionan si solo conoces la premisa.',
        },
        {
          question: '¿Qué tipo de rol me puede tocar en Project Hail Mary?',
          answer:
            'Un rol dentro de la misión, según lo que respondas. La página del quiz adelanta los resultados posibles.',
        },
        {
          question: '¿Puedo revisar mis respuestas después de la trivia?',
          answer:
            'Sí. La pantalla de resultado lista cada pregunta con tu respuesta marcada como correcta o incorrecta.',
        },
      ],
    },
  },
  'pop-culture': {
    en: {
      intro: [
        'Pop Culture is about the internet and the eras that shaped it: your social media alter ego, the nostalgia decade that actually defines you and trivia on internet culture. It is the section for people who catch every reference in a group chat and want proof.',
        'The quizzes are short and built to be passed around. When you finish, your result gets its own link with a preview card, and the challenge link shows your score to whoever opens it before they start.',
      ],
      faq: [
        {
          question: 'What counts as pop culture on QuizVerse?',
          answer:
            'Internet culture, social media personas and nostalgia eras. Single films, series or artists live in their own categories.',
        },
        {
          question: 'Can I share my result on social media?',
          answer:
            'Yes. Your result has its own link, and its preview card shows the outcome, so it displays properly when you post it.',
        },
        {
          question: 'How does the challenge link work?',
          answer:
            'Whoever opens it sees your score before playing the same quiz, and the result screen compares both scores at the end.',
        },
        {
          question: 'How many questions does a pop culture quiz have?',
          answer:
            'Around eight. Most take three or four minutes, and you can pause in the middle and come back to the same question.',
        },
      ],
    },
    es: {
      intro: [
        'Cultura pop trata de internet y de las épocas que lo marcaron: tu alter ego en redes sociales, la era de nostalgia que de verdad te define y trivia sobre cultura de internet. Es la sección para quien entiende todas las referencias del grupo de chat y quiere demostrarlo.',
        'Los quizzes son cortos y están pensados para circular. Al terminar, tu resultado tiene su propio enlace con tarjeta de vista previa, y el enlace de reto le muestra tu puntaje a quien lo abre antes de empezar.',
      ],
      faq: [
        {
          question: '¿Qué entra en Cultura pop en QuizVerse?',
          answer:
            'Cultura de internet, personajes de redes sociales y eras de nostalgia. Películas, series o artistas concretos tienen su propia categoría.',
        },
        {
          question: '¿Puedo compartir mi resultado en redes?',
          answer:
            'Sí. Tu resultado tiene su propio enlace y la tarjeta de vista previa muestra lo que te salió, así se ve bien al publicarlo.',
        },
        {
          question: '¿Cómo funciona el enlace de reto?',
          answer:
            'Quien lo abre ve tu puntaje antes de jugar el mismo quiz, y la pantalla de resultado compara ambos puntajes al final.',
        },
        {
          question: '¿Cuántas preguntas tiene un quiz de cultura pop?',
          answer:
            'Unas ocho. La mayoría se juega en tres o cuatro minutos, y puedes pausar a mitad de partida y retomar en la misma pregunta.',
        },
      ],
    },
  },
  technology: {
    en: {
      intro: [
        'The technology section is about your relationship with tech rather than specs or product launches. The quizzes ask how you really use AI day to day and which work style fits the AI era, so the result says more about your habits than about your gear.',
        'They are personality quizzes, so nothing needs studying and there is no wrong answer. Each one lands you on a written profile you can compare with friends or colleagues, and the quiz page previews the possible results.',
      ],
      faq: [
        {
          question: 'Do I need technical knowledge for these quizzes?',
          answer:
            'No. They ask about habits and attitudes toward technology, not about specs, code or how anything works inside.',
        },
        {
          question: 'What does the AI quiz actually measure?',
          answer:
            'How you use AI tools in everyday life and at work. The result describes a usage style, not a skill level.',
        },
        {
          question: 'Can I compare my result with my team?',
          answer:
            'Yes. Send the quiz link to your team; each person gets a result link with its own preview card to post in the chat.',
        },
        {
          question: 'Do these quizzes store my answers?',
          answer:
            'A finished game is saved with your choices so the result link works. Playing as a guest does not ask for an email or name.',
        },
      ],
    },
    es: {
      intro: [
        'La sección de tecnología habla de hábitos, no de especificaciones ni lanzamientos. Los quizzes preguntan cómo usas de verdad la inteligencia artificial en el día a día, qué estilo de trabajo encaja en la era de la IA y cuál es tu relación con la tecnología.',
        'Son quizzes de personalidad: no hay nada que estudiar ni respuestas incorrectas. Cada uno te asigna un perfil escrito que puedes comparar con amigos o colegas, y la página del quiz adelanta los resultados posibles.',
      ],
      faq: [
        {
          question: '¿Necesito saber de tecnología para jugar?',
          answer:
            'No. Las preguntas son sobre hábitos y actitudes frente a la tecnología, no sobre especificaciones, código ni cómo funciona nada por dentro.',
        },
        {
          question: '¿Qué mide el quiz sobre inteligencia artificial?',
          answer:
            'Cómo usas herramientas de IA en tu vida diaria y en el trabajo. El resultado describe un estilo de uso, no un nivel de habilidad.',
        },
        {
          question: '¿Puedo comparar mi resultado con mi equipo?',
          answer:
            'Sí. Comparte el enlace del quiz con tu equipo; cada persona obtiene un enlace de resultado con su propia tarjeta para el chat.',
        },
        {
          question: '¿Estos quizzes guardan mis respuestas?',
          answer:
            'La partida terminada se guarda con tus elecciones para que funcione el enlace del resultado. Como invitado no se pide correo ni nombre.',
        },
      ],
    },
  },
  relationships: {
    en: {
      intro: [
        'Relationships quizzes look at you through the people around you: which friend archetype you are in your group, what energy you bring to dating apps and what your relationship with technology says about you. They are written to start conversations, not to judge anyone.',
        'Because the results are about roles in a group, they work best played together. Everyone takes the same quiz, shares their result link and compares profiles. The quiz page previews the possible results before anyone starts.',
      ],
      faq: [
        {
          question: 'Are relationship quizzes meant as advice?',
          answer:
            'No. They are for fun and conversation. A result describes a tendency, not what you should do about a real relationship.',
        },
        {
          question: 'Can my friends and I take the same quiz?',
          answer:
            'Yes. Send the quiz link to the group; each person gets their own result link to drop back into the chat and compare.',
        },
        {
          question: 'Do I have to give my name or email to play?',
          answer:
            'No. You can play as a guest, with no profile attached. Only creating an account asks for an email.',
        },
        {
          question: 'Can I see the possible results before playing?',
          answer:
            'Yes. The quiz page previews the result profiles, so you know what you could land on before the first question.',
        },
      ],
    },
    es: {
      intro: [
        'Los quizzes de relaciones te miran a través de la gente que te rodea: qué arquetipo de amigo eres en tu grupo y qué energía llevas a las apps de citas, de la amistad al coqueteo. Están escritos para abrir conversación, no para juzgar a nadie.',
        'Como los resultados hablan de roles dentro de un grupo, funcionan mejor jugados en conjunto. Todos hacen el mismo quiz, comparten su enlace de resultado y comparan perfiles. La página del quiz adelanta los resultados posibles antes de empezar.',
      ],
      faq: [
        {
          question: '¿Los quizzes de relaciones son un consejo?',
          answer:
            'No. Son para divertirse y conversar. El resultado describe una tendencia, no lo que deberías hacer en una relación real.',
        },
        {
          question: '¿Podemos hacer el mismo quiz con mis amigos?',
          answer:
            'Sí. Manda el enlace del quiz al grupo; cada persona recibe su propio enlace de resultado para compartirlo en el chat y comparar.',
        },
        {
          question: '¿Tengo que dar mi nombre o correo para jugar?',
          answer:
            'No. Puedes jugar como invitado, sin perfil asociado. Solo crear una cuenta pide un correo.',
        },
        {
          question: '¿Puedo ver los resultados posibles antes de jugar?',
          answer:
            'Sí. La página del quiz adelanta los perfiles posibles, así sabes qué te puede tocar antes de la primera pregunta.',
        },
      ],
    },
  },
  trivia: {
    en: {
      intro: [
        'Free online trivia rounds with instant answers and clear explanations. Browse UK pub quiz questions (general knowledge, Christmas, history and sports), movie trivia quiz games, geography maps, music lyrics and deep fandom challenges.',
        'Every round has one verified correct answer per question and runs in Classic, Time Attack, Practice or Survival mode — no account or payment required.',
      ],
      faq: [
        {
          question: 'Are there UK pub quiz questions and answers?',
          answer:
            'Yes. You can play dedicated UK general knowledge, Christmas, pub history and sports pub quiz rounds with instant answers and explanations.',
        },
        {
          question: 'Can I play movie and history trivia quizzes for free?',
          answer:
            'Yes. Every movie trivia quiz and history trivia round on QuizVerse is completely free to play as a guest with no signup.',
        },
        {
          question: 'How do I see the answers and explanations after playing?',
          answer:
            'Practice mode shows the explanation right after each question, and the result screen lists every question with your verdict at the end.',
        },
        {
          question: 'Can I challenge friends to beat my trivia score?',
          answer:
            'Yes. Share the challenge link from your result screen so friends see your score before playing the exact same round.',
        },
      ],
    },
    es: {
      intro: [
        'Trivias gratis online con respuestas al instante y explicaciones claras. Explora rondas estilo pub quiz (cultura general, Navidad, historia y deportes), trivias de cine, mapa físico de Europa, letras de canciones y retos de fandom.',
        'Cada pregunta tiene una única respuesta correcta verificada y se juega en modo Clásico, Contrarreloj, Práctica o Supervivencia, sin registro.',
      ],
      faq: [
        {
          question: '¿Qué temas incluyen las trivias de QuizVerse?',
          answer:
            'Cine y TV, historia, geografía, música, deportes, anime, ciencia y cultura general, incluidas rondas estilo pub quiz listas para jugar.',
        },
        {
          question: '¿Las trivias muestran las respuestas correctas?',
          answer:
            'Sí. Recibes veredicto tras cada pregunta y, en modo Práctica o al final de la ronda, puedes revisar la corrección y explicación.',
        },
        {
          question: '¿Necesito registrarme para jugar trivias online?',
          answer:
            'No. Todas las trivias son gratis y se juegan como invitado desde el celular o el computador.',
        },
        {
          question: '¿Puedo retar a un amigo con mi puntaje?',
          answer:
            'Sí. Al terminar obtienes un enlace de reto para que otra persona juegue exactamente la misma ronda y compare su puntaje.',
        },
      ],
    },
  },
  personality: {
    en: {
      intro: [
        'Personality quizzes where there are no wrong answers — only patterns. Discover which Harry Potter, Disney, Marvel, Lord of the Rings or Hunger Games character you are, plus Greek god, mythical animal, wand and dog breed personality quizzes.',
        'Each quiz takes three minutes, previews the possible outcomes before you start and gives you a shareable result card built for group chats.',
      ],
      faq: [
        {
          question: 'Which character personality quizzes are most popular?',
          answer:
            'Which Harry Potter character or wand matches you, what Disney or Marvel character you are, Lord of the Rings, Hunger Games and Greek god quizzes.',
        },
        {
          question: 'Are there mythical animal and dog breed personality quizzes?',
          answer:
            'Yes. You can take both the "what mythical animal am I?" quiz and the dog breed personality quiz right from this hub.',
        },
        {
          question: 'How is my personality quiz result calculated?',
          answer:
            'Every option scores toward a specific archetype or character, and the server tallies the dominant pattern across all your answers.',
        },
        {
          question: 'Can I retake a personality quiz and share my result?',
          answer:
            'Yes. You can replay as many times as you want and share your result link with a custom preview card.',
        },
      ],
    },
    es: {
      intro: [
        'Tests de personalidad sin respuestas incorrectas. Descubre qué personaje de Harry Potter, Disney, Marvel, El Señor de los Anillos o Los Juegos del Hambre eres, además de tests de dios griego, animal mitológico, varita y raza de perro.',
        'Cada test dura unos tres minutos, adelanta los perfiles posibles antes de empezar y genera una tarjeta compartible ideal para chats.',
      ],
      faq: [
        {
          question: '¿Qué tests de qué personaje eres puedo jugar?',
          answer:
            'Tenemos tests de Harry Potter (personaje y varita), Disney, Marvel, El Señor de los Anillos, Los Juegos del Hambre y anime.',
        },
        {
          question: '¿Hay tests de animal mitológico, dios griego o raza de perro?',
          answer:
            'Sí. Puedes jugar «¿qué animal mitológico soy?», «¿qué dios griego eres?» y «¿qué raza de perro eres?» gratis y sin registro.',
        },
        {
          question: '¿Cómo se calcula el resultado de un test de personalidad?',
          answer:
            'Cada opción suma hacia un perfil concreto y el servidor calcula qué arquetipo o personaje dominó a lo largo de tus respuestas.',
        },
        {
          question: '¿Puedo compartir mi resultado en redes o WhatsApp?',
          answer:
            'Sí. La pantalla final crea un enlace con vista previa del personaje o perfil que te tocó.',
        },
      ],
    },
  },
  geography: {
    en: {
      intro: [
        'Take a quiz in geography covering world capitals, flags, oceans, countries and the physical geography of Europe — from the Volga and Danube rivers to the Pyrenees, Alps, straits and Mediterranean seas.',
        'Each geography quiz has eight verified questions with instant verdicts and clear explanations in Practice mode, completely free and playable in your browser without an account.',
      ],
      faq: [
        {
          question: 'What topics do the geography quiz questions cover?',
          answer:
            'World capitals, countries, oceans, landmarks and Europe physical geography including major rivers, mountain ranges, straits and islands.',
        },
        {
          question: 'Are these geography quizzes good for students?',
          answer:
            'Yes. Practice mode reveals a concise explanation after every question, making it easy to study maps, rivers and capitals.',
        },
        {
          question: 'Do I need to sign up to take a quiz in geography?',
          answer:
            'No. Every geography quiz runs directly in your browser as a guest with no login or paywall.',
        },
        {
          question: 'Can I play timed geography trivia?',
          answer:
            'Yes. Switch to Time Attack for a countdown across the round, or Survival if you want one mistake to end the run.',
        },
      ],
    },
    es: {
      intro: [
        'Quizzes de geografía sobre capitales, países, océanos y el mapa físico de Europa: ríos como el Volga y el Danubio, cordilleras como los Pirineos y los Alpes, estrechos, islas y mares europeos.',
        'Cada ronda trae ocho preguntas verificadas con veredicto al instante y explicaciones claras en modo Práctica, gratis desde el navegador y sin necesidad de crear cuenta.',
      ],
      faq: [
        {
          question: '¿Hay un quiz del mapa físico de Europa?',
          answer:
            'Sí. El quiz del mapa físico de Europa repasa ríos, cordilleras, estrechos, mares e islas europeas con explicación tras cada pregunta.',
        },
        {
          question: '¿Sirven estos quizzes de geografía para estudiar?',
          answer:
            'Sí. El modo Práctica muestra la explicación después de cada respuesta y no tiene reloj, ideal para repasar antes de un examen.',
        },
        {
          question: '¿Son gratis los quizzes de geografía?',
          answer:
            'Sí. Todos se juegan gratis directamente en el navegador, sin registro ni descarga.',
        },
        {
          question: '¿Puedo competir contra alguien en geografía?',
          answer:
            'Sí. Al terminar recibes un enlace de reto que muestra tu puntaje para ver si otra persona logra superarlo.',
        },
      ],
    },
  },
  history: {
    en: {
      intro: [
        'History trivia questions and answers spanning ancient civilizations, turning-point dates, world wars and dedicated pub history quiz rounds. Test your memory on everything from the Magna Carta to modern milestones.',
        'Play at your own pace in Classic mode, learn from concise explanations in Practice mode or challenge friends to beat your score with a shareable link.',
      ],
      faq: [
        {
          question: 'Are there pub history quiz questions here?',
          answer:
            'Yes. The Pub History Quiz covers classic British and world history questions with instant answers and short explanations.',
        },
        {
          question: 'Do history trivia quizzes show the correct answer?',
          answer:
            'Yes. You get an immediate verdict on every question and a full review of all answers at the end of the round.',
        },
        {
          question: 'How hard are the history quizzes?',
          answer:
            'Most rounds start accessible and ramp up to tougher dates and figures. Difficulty is tagged on every quiz card.',
        },
        {
          question: 'Can I play history trivia without an account?',
          answer: 'Yes. Every quiz on QuizVerse works as a guest with zero signup required.',
        },
      ],
    },
    es: {
      intro: [
        'Preguntas y respuestas de historia universal, civilizaciones antiguas, imperios, guerras mundiales y rondas estilo pub quiz de historia. Pon a prueba tu memoria desde la Carta Magna hasta hitos del siglo XX.',
        'Juega sin reloj en modo Clásico, repasa con explicaciones breves en modo Práctica o comparte tu puntaje como reto con tus amigos y familiares.',
      ],
      faq: [
        {
          question: '¿Incluye preguntas estilo pub quiz de historia?',
          answer:
            'Sí. El Pub Quiz de Historia reúne ocho preguntas clásicas de historia mundial y británica con respuestas y explicaciones breves.',
        },
        {
          question: '¿Se muestran las respuestas correctas al terminar?',
          answer:
            'Sí. Recibes veredicto en cada pregunta y un resumen completo al final de la partida.',
        },
        {
          question: '¿Qué nivel de dificultad tienen las trivias de historia?',
          answer:
            'La mayoría combina preguntas accesibles con fechas más exigentes; cada tarjeta indica su dificultad.',
        },
        {
          question: '¿Hace falta cuenta para jugar?',
          answer: 'No. Puedes jugar como invitado gratis desde cualquier dispositivo.',
        },
      ],
    },
  },
  sports: {
    en: {
      intro: [
        'Sports pub quiz questions and focused rounds on football, tennis, the Olympics, Formula 1, rugby, snooker, golf, boxing and NBA dynasties. Every question tests verifiable records, rules, venues and historic scorelines.',
        'Settle table debates with instant verdicts after every answer, Survival mode for perfectionists and shareable challenge links for friends.',
      ],
      faq: [
        {
          question: 'Is there a sports pub quiz round?',
          answer:
            'Yes. The Sports Pub Quiz mixes football, rugby, Wimbledon, Olympics, snooker, golf and Formula 1 into one brisk eight-question round.',
        },
        {
          question: 'Which sports have dedicated trivia quizzes?',
          answer:
            'Tennis, football (World Cups, Messi, Cristiano), basketball, Formula 1, boxing, UFC and Olympic records all have rounds here.',
        },
        {
          question: 'Can I play sports trivia with a timer?',
          answer:
            'Yes. Pick Time Attack before pressing play to race a single clock across all questions.',
        },
        {
          question: 'Are the sports quizzes free?',
          answer: 'Yes. Every sports quiz is free to play in the browser with no registration.',
        },
      ],
    },
    es: {
      intro: [
        'Preguntas estilo pub quiz de deportes y trivias dedicadas a fútbol, tenis, Juegos Olímpicos, Fórmula 1, rugby, snooker, golf, boxeo y NBA. Cada pregunta mide récords, reglas, sedes y finales históricas verificables.',
        'Cierra debates deportivos con veredicto al instante tras cada respuesta, modo Supervivencia y enlaces de reto compartibles con tu grupo.',
      ],
      faq: [
        {
          question: '¿Hay una ronda de pub quiz de deportes?',
          answer:
            'Sí. El Pub Quiz de Deportes mezcla fútbol, rugby, Wimbledon, Juegos Olímpicos, snooker, golf y Fórmula 1 en ocho preguntas.',
        },
        {
          question: '¿Qué deportes tienen trivia propia?',
          answer:
            'Tenis, fútbol, baloncesto, Fórmula 1, boxeo, UFC y récords olímpicos cuentan con rondas dedicadas.',
        },
        {
          question: '¿Puedo jugar trivia deportiva contrarreloj?',
          answer:
            'Sí. Elige el modo Contrarreloj antes de iniciar para responder toda la ronda contra un solo reloj.',
        },
        {
          question: '¿Los quizzes de deportes son gratis?',
          answer: 'Sí. Se juegan gratis directamente en el navegador sin registro.',
        },
      ],
    },
  },
  animals: {
    en: {
      intro: [
        'Explore the animal kingdom through both trivia and personality tests — from the dog breed personality quiz ("what dog breed are you?") to pet owner profiles, cat breeds, birds and apex predator facts.',
        'Every quiz has seven or eight questions, takes three to four minutes in the browser, plays completely free without signup and ends with a shareable result card.',
      ],
      faq: [
        {
          question: 'Is there a dog breed personality quiz?',
          answer:
            'Yes. Answer seven quick questions in the Dog Breed Personality Quiz to see whether you match a Golden Retriever, Husky, Shiba Inu, Border Collie, Frenchie or German Shepherd.',
        },
        {
          question: 'Are there animal trivia quizzes too?',
          answer:
            'Yes. Alongside personality tests, the Animals shelf includes trivia rounds on dog breeds, cat breeds, birds and apex predators.',
        },
        {
          question: 'Do I need an account to play?',
          answer: 'No. Play as a guest for free on phone or desktop.',
        },
        {
          question: 'Can I share which dog breed or animal I got?',
          answer: 'Yes. Your result screen creates a link with a preview card ready for any chat.',
        },
      ],
    },
    es: {
      intro: [
        'Explora el reino animal con trivias y tests de personalidad: desde el test «¿qué raza de perro eres?» hasta perfiles de dueños de mascotas, razas de gatos, aves y curiosidades de fauna salvaje.',
        'Cada quiz tiene siete u ocho preguntas, dura tres o cuatro minutos en el navegador, es gratis sin registro y termina con una tarjeta lista para compartir en chat.',
      ],
      faq: [
        {
          question: '¿Hay un test de personalidad de qué raza de perro eres?',
          answer:
            'Sí. Responde siete preguntas para descubrir si te pareces más a un Golden Retriever, Husky, Shiba Inu, Border Collie, Bulldog Francés o Pastor Alemán.',
        },
        {
          question: '¿También hay trivias sobre animales?',
          answer:
            'Sí. La sección incluye trivias de razas de perros, gatos, aves y superdepredadores.',
        },
        {
          question: '¿Necesito cuenta para jugar?',
          answer: 'No. Puedes jugar gratis como invitado desde el celular o el computador.',
        },
        {
          question: '¿Puedo compartir qué raza de perro me tocó?',
          answer:
            'Sí. Al terminar recibes un enlace con tarjeta de vista previa para compartirlo donde quieras.',
        },
      ],
    },
  },
};

/** Curated guide for the slug, or a generic one built from name, count and type. */
export function getCategoryGuide(
  slug: string,
  locale: Locale,
  name: string,
  count: number
): CategoryGuide {
  const curated = CATEGORY_GUIDES[slug]?.[locale];
  if (curated) return curated;

  const es = locale === 'es';
  const type =
    slug === 'trivia'
      ? es
        ? 'Son rondas de trivia gratis agrupadas por tema: ves el veredicto después de cada respuesta y puedes revisar todas al final.'
        : 'They are free trivia rounds grouped by topic: you see a verdict after every answer and can review them all at the end.'
      : slug === 'personality'
        ? es
          ? 'Son quizzes de personalidad: cada uno termina en un perfil escrito.'
          : 'They are personality quizzes: each one ends on a written profile.'
        : es
          ? 'Cada uno es una trivia o un quiz de personalidad, y la tarjeta indica cuál.'
          : 'Each card says whether the quiz is a trivia round or a personality quiz.';

  return es
    ? {
        intro: [
          `${name} reúne ${count} ${count === 1 ? 'quiz' : 'quizzes'} en español. ${type} Todos tienen unas ocho preguntas y se juegan en pocos minutos desde el navegador.`,
          'Puedes jugar como invitado, sin registro. Al terminar obtienes un enlace con tu resultado para compartirlo o retar a alguien a superarlo.',
        ],
        faq: [
          {
            question: `¿Los quizzes de ${name} son gratis?`,
            answer: 'Sí. Todos los quizzes de QuizVerse son gratis y no hay preguntas premium.',
          },
          {
            question: '¿Necesito una cuenta para jugar?',
            answer:
              'No. Puedes jugar como invitado. La cuenta solo sirve para sumar puntos y guardar tus resultados.',
          },
          {
            question: '¿Puedo compartir mi resultado?',
            answer:
              'Sí. La pantalla de resultado te da un enlace propio que puedes pegar en cualquier chat o red social.',
          },
        ],
      }
    : {
        intro: [
          `${name} brings together ${count} ${count === 1 ? 'quiz' : 'quizzes'} in English. ${type} Every quiz has around eight questions and takes a few minutes in the browser.`,
          'You can play as a guest, with no signup. When you finish you get a link to your result to share it or challenge someone to beat it.',
        ],
        faq: [
          {
            question: `Are the ${name} quizzes free?`,
            answer: 'Yes. Every quiz on QuizVerse is free to play, with no premium questions.',
          },
          {
            question: 'Do I need an account to play?',
            answer:
              'No. You can play as a guest. An account only adds points and a place to keep your results.',
          },
          {
            question: 'Can I share my result with friends?',
            answer:
              'Yes. The result screen gives you a link of your own to paste into any chat or social network.',
          },
        ],
      };
}
