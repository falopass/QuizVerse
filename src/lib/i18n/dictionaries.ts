export const locales = ['en', 'es'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

/**
 * El diccionario viaja entero a <SiteShell> ('use client') desde el layout:
 * solo admite valores serializables (strings, numbers, booleans, null,
 * arrays y objetos planos). Nada de funciones ni clases — el copy con
 * variables va como plantilla "{name} …" y se interpola con formatMessage.
 * tests/dictionary-serializable.test.tsx lo garantiza.
 */
export interface Dictionary {
  common: {
    explore: string;
    create: string;
    leaderboard: string;
    login: string;
    playNow: string;
    minutesShort: string;
    questionsShort: string;
    switchLocale: string;
    randomQuiz: string;
    dailyQuiz: string;
    home: string;
    close: string;
    dismissNotification: string;
  };
  nav: {
    menu: string;
    randomQuiz: string;
    createAccount: string;
    personality: string;
    trivia: string;
  };
  home: {
    sections: {
      categories: string;
      discovery: string;
    };
    deck: {
      previous: string;
      next: string;
      quizzesUnit: string;
      challengeNumber: string;
    };
  };
  explore: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    emptyTitle: string;
    emptyBody: string;
  };
  auth: {
    title: string;
    subtitle: string;
    guest: string;
  };
  create: {
    title: string;
    subtitle: string;
    aiTitle: string;
    aiSubtitle: string;
    aiCta: string;
  };
  footer: {
    tagline: string;
    play: string;
    brand: string;
    categories: string;
    catalogIndex: string;
    whatsNew: string;
    createQuiz: string;
    embedQuiz: string;
    faq: string;
    cookiePreferences: string;
  };
  arcade: {
    pickGame: string;
    heroTitle: string;
    heroBody: string;
    featured: string;
    playFeatured: string;
    stripStart: string;
    stripMiddle: string;
    stripEnd: string;
    chooseGame: string;
    chooseBody: string;
    play: string;
    backGames: string;
    gameType: string;
    time: string;
    language: string;
    category: string;
    allCategories: string;
    pagination: string;
    previousPage: string;
    nextPage: string;
    page: string;
    related: string;
    about: string;
    privacy: string;
    terms: string;
    contact: string;
    mainNavigation: string;
    footerNavigation: string;
    categoryNavigation: string;
    startPlaying: string;
    invite: string;
    inviteBody: string;
    copyInvite: string;
    copied: string;
  };
  error: {
    eyebrow: string;
    title: string;
    body: string;
    retry: string;
    home: string;
    browse: string;
  };
  userMenu: {
    signIn: string;
    account: string;
    label: string;
    activity: string;
    profile: string;
    quizzes: string;
    createWithAi: string;
    achievements: string;
    settings: string;
    signOut: string;
  };
  notifications: {
    eyebrow: string;
    title: string;
    intro: string;
    markAll: string;
    marking: string;
    unread: string;
    unreadTag: string;
    empty: string;
    markError: string;
    bell: string;
    bellUnreadOne: string;
    bellUnreadMany: string;
    someone: string;
    yourQuiz: string;
    typeLabels: Record<string, string>;
    titles: Record<string, string>;
    commentBody: string;
    followBody: string;
    quizApprovedBody: string;
    quizApprovedBodyGeneric: string;
    quizRejectedBody: string;
    quizRejectedBodyGeneric: string;
  };
  fandom: {
    eyebrow: string;
    title: string;
    intro: string;
    introNoCategory: string;
    typesTrivia: string;
    typesPersonality: string;
    typesMixed: string;
    formatTitle: string;
    formatBody: string;
    faqTitle: string;
    faqTypesQuestion: string;
    faqTypesAnswer: string;
    faqFreeQuestion: string;
    faqFreeAnswer: string;
    faqShareQuestion: string;
    faqShareAnswer: string;
    fanNotice: string;
    trustLine: string;
    recommendationTrivia: string;
    recommendationPersonality: string;
    categoryLink: string;
    moreFrom: string;
    hubLink: string;
  };
  leaderboard: {
    title: string;
    description: string;
    headline: string;
    body: string;
    visiblePlayers: string;
    yourSpot: string;
    scopeLabel: string;
    tabGlobal: string;
    tabWeekly: string;
    tabFriends: string;
    emptyTitle: string;
    emptyBody: string;
    emptyCta: string;
    failedTitle: string;
    weeklyFailedTitle: string;
    weeklyEmptyTitle: string;
    weeklyEmptyBody: string;
    exploreCta: string;
    friendsSignInTitle: string;
    friendsFailedTitle: string;
    noFollowsTitle: string;
    noFollowsBody: string;
    yourRank: string;
    signInTitle: string;
    signInCta: string;
    outsideTopTitle: string;
    outsideTopBody: string;
    quizzesPlayed: string;
    points: string;
  };
}

const dictionaries: Record<Locale, Dictionary> = {
  en: {
    common: {
      explore: 'Explore',
      create: 'Create',
      leaderboard: 'Leaderboard',
      login: 'Log in',
      playNow: 'Play now',
      minutesShort: 'min',
      questionsShort: 'questions',
      switchLocale: 'Language',
      randomQuiz: 'Random quiz',
      dailyQuiz: 'Daily quiz',
      home: 'Home',
      close: 'Close',
      dismissNotification: 'Dismiss notification',
    },
    nav: {
      menu: 'Menu',
      randomQuiz: 'Random quiz',
      createAccount: 'Create account',
      personality: 'Personality',
      trivia: 'Trivia',
    },
    home: {
      sections: {
        categories: 'Category spectrum',
        discovery: 'Fresh discovery',
      },
      deck: {
        previous: 'Previous shortcut',
        next: 'Next shortcut',
        quizzesUnit: 'quizzes',
        challengeNumber: 'Challenge',
      },
    },
    explore: {
      title: 'Explore all {count} quizzes',
      subtitle: 'Free trivia and personality quizzes, filtered by topic, format and pace.',
      searchPlaceholder: 'Search for fandoms, topics, vibes or creators',
      allCategories: 'All categories',
      emptyTitle: 'Nothing matched that search',
      emptyBody: 'Try a broader keyword or switch category.',
    },
    auth: {
      title: 'Step into QuizVerse',
      subtitle: 'Keep your history, your results and the quizzes you publish.',
      guest: 'Continue as guest',
    },
    create: {
      title: 'Craft a quiz with intention',
      subtitle: 'Shape the story, pacing and payoff before you publish.',
      aiTitle: 'Generate a first draft with AI',
      aiSubtitle: 'Start from a prompt, then edit the result into something worth sharing.',
      aiCta: 'Create with AI',
    },
    footer: {
      tagline: 'Pick a game. Play your pop culture. Share the result.',
      play: 'Play',
      brand: 'QuizVerse',
      categories: 'Categories',
      catalogIndex: 'Catalog index',
      whatsNew: "What's new",
      createQuiz: 'Create quiz',
      embedQuiz: 'Embed a quiz',
      faq: 'FAQ',
      cookiePreferences: 'Cookie preferences',
    },
    arcade: {
      pickGame: 'Pick a game',
      heroTitle: 'Play a free quiz in under four minutes.',
      heroBody:
        'Factual trivia, playful personality matches and fan-made games in English and Spanish. No signup; results are for entertainment, not psychological tests.',
      featured: 'Featured',
      playFeatured: 'Play featured quiz',
      stripStart: 'Personality ✦ Trivia ✦ Fandom',
      stripMiddle: 'New games every mood',
      stripEnd: 'Scroll to choose ↓',
      chooseGame: 'Choose your game',
      chooseBody: 'Pick one. Press play. Get your result.',
      play: 'Play',
      backGames: '← Back to games',
      gameType: 'Game type',
      time: 'Time',
      language: 'Language',
      category: 'Category',
      allCategories: 'All categories',
      pagination: 'Pagination',
      previousPage: 'Previous',
      nextPage: 'Next',
      page: 'Page',
      related: 'More games',
      about: 'About',
      privacy: 'Privacy',
      terms: 'Terms',
      contact: 'Contact',
      mainNavigation: 'Main navigation',
      footerNavigation: 'Footer links',
      categoryNavigation: 'Category shortcuts',
      startPlaying: 'Start playing',
      invite: 'Share this quiz',
      inviteBody: 'Send the link to a friend and see what they score.',
      copyInvite: 'Copy link',
      copied: 'Copied!',
    },
    error: {
      eyebrow: 'Error',
      title: 'Something interrupted the flow.',
      body: 'The page could not finish loading. Try again, or jump back into the catalog.',
      retry: 'Try again',
      home: 'Go home',
      browse: 'Browse quizzes',
    },
    userMenu: {
      signIn: 'Sign in',
      account: 'Account',
      label: 'User menu',
      activity: 'My activity',
      profile: 'My profile',
      quizzes: 'My quizzes',
      createWithAi: 'Create with AI',
      achievements: 'My achievements',
      settings: 'Settings',
      signOut: 'Sign out',
    },
    notifications: {
      eyebrow: 'Activity',
      title: 'Notifications',
      intro: 'Comments on your quizzes, new followers and account updates.',
      markAll: 'Mark all as read',
      marking: 'Marking…',
      unread: '{count} unread',
      unreadTag: 'unread',
      empty:
        'No notifications yet. When someone comments on your quizzes or follows you, it will show up here.',
      markError: 'We could not mark them as read. Please try again.',
      bell: 'Notifications',
      bellUnreadOne: '1 unread notification',
      bellUnreadMany: '{count} unread notifications',
      someone: 'Someone',
      yourQuiz: 'your quiz',
      typeLabels: {
        comment: 'Comment',
        follow: 'Follower',
        quiz_approved: 'Quiz',
        quiz_rejected: 'Quiz',
        achievement: 'Achievement',
        mention: 'Mention',
        generic: 'Update',
      },
      titles: {
        comment: 'New comment on your quiz',
        follow: 'New follower',
        quiz_approved: 'Quiz approved',
        quiz_rejected: 'Quiz rejected',
        achievement: 'Achievement unlocked',
        mention: 'New mention',
      },
      commentBody: '{name} commented on {quiz}',
      followBody: '{name} started following you',
      quizApprovedBody: '"{quiz}" was approved and is now live.',
      quizApprovedBodyGeneric: 'Your quiz was approved and is now live.',
      quizRejectedBody: '"{quiz}" was rejected. Review it in My quizzes.',
      quizRejectedBodyGeneric: 'Your quiz was rejected. Review it in My quizzes.',
    },
    fandom: {
      eyebrow: 'Fandom',
      title: '{name} quizzes',
      intro:
        'All {count} free {name} fan quizzes in one place: {types}, inside {category}. Test the facts or play for a shareable character result — no signup needed.',
      introNoCategory:
        'All {count} free {name} fan quizzes in one place: {types}. Test the facts or play for a shareable character result — no signup needed.',
      typesTrivia: 'factual trivia rounds',
      typesPersonality: 'playful personality tests',
      typesMixed: 'factual trivia and playful personality tests',
      formatTitle: 'Trivia for facts, personality for fun',
      formatBody:
        'Trivia cards check what you know about the franchise. Personality cards are playful fan scenarios: they match your choices to a character-style result and are not psychological tests.',
      faqTitle: 'Frequently asked questions',
      faqTypesQuestion: 'What kinds of {name} quizzes are here?',
      faqTypesAnswer:
        'This hub has {count} free fan quizzes: {types}. Every card links to a playable quiz with instant results.',
      faqFreeQuestion: 'Are {name} quizzes free to play without an account?',
      faqFreeAnswer:
        'Yes. You can start and finish every quiz in this hub for free without creating an account.',
      faqShareQuestion: 'Can I share my {name} quiz result?',
      faqShareAnswer:
        'Yes. Finished quizzes create a result page you can copy or share. Personality results are entertainment, not psychological tests.',
      fanNotice:
        'Unofficial fan-made quizzes — not affiliated with or endorsed by the rights holders.',
      trustLine: 'Fan-made quizzes; results are entertainment, not psychological tests.',
      recommendationTrivia: 'start here for facts',
      recommendationPersonality: 'pick this for a shareable character result',
      categoryLink: 'See all {category} quizzes',
      moreFrom: 'More from {name}',
      hubLink: 'All {name} quizzes',
    },
    leaderboard: {
      title: 'Player leaderboard',
      description:
        'See who leads the QuizVerse board: points, quizzes played and the most active players in the community.',
      headline: 'The people shaping the board.',
      body: 'Points, plays, and consistency. This is where QuizVerse starts looking like a habit.',
      visiblePlayers: 'Visible players',
      yourSpot: 'Your spot',
      scopeLabel: 'Leaderboard scope',
      tabGlobal: 'Global',
      tabWeekly: 'Weekly',
      tabFriends: 'Friends',
      emptyTitle: 'The board is empty.',
      emptyBody: 'Finish a quiz and your name opens the board.',
      emptyCta: 'Be the first on the board',
      failedTitle: 'We could not load the leaderboard.',
      weeklyFailedTitle: 'We could not load the weekly leaderboard.',
      weeklyEmptyTitle: 'Nobody has played this week yet.',
      weeklyEmptyBody:
        'Finish a quiz and you will show up here: the board only looks at the last 7 days.',
      exploreCta: 'Explore quizzes',
      friendsSignInTitle: 'Sign in to see the friends leaderboard.',
      friendsFailedTitle: 'We could not load your friends leaderboard.',
      noFollowsTitle: 'You are not following anyone yet.',
      noFollowsBody:
        'Follow other players from their profile and this board fills up with their activity and yours.',
      yourRank: 'Your rank',
      signInTitle: 'Sign in to see where you land.',
      signInCta: 'Sign in',
      outsideTopTitle: 'You are outside the board shown here.',
      outsideTopBody: 'Keep playing: the board moves with every finished quiz.',
      quizzesPlayed: 'quizzes played',
      points: 'points',
    },
  },
  es: {
    common: {
      explore: 'Explorar',
      create: 'Crear',
      leaderboard: 'Ranking',
      login: 'Entrar',
      playNow: 'Jugar ahora',
      minutesShort: 'min',
      questionsShort: 'preguntas',
      switchLocale: 'Idioma',
      randomQuiz: 'Quiz al azar',
      dailyQuiz: 'Quiz diario',
      home: 'Inicio',
      close: 'Cerrar',
      dismissNotification: 'Cerrar aviso',
    },
    nav: {
      menu: 'Menú',
      randomQuiz: 'Quiz al azar',
      createAccount: 'Crear cuenta',
      personality: 'Personalidad',
      trivia: 'Trivia',
    },
    home: {
      sections: {
        categories: 'Mapa de categorías',
        discovery: 'Descubrimiento fresco',
      },
      deck: {
        previous: 'Acceso anterior',
        next: 'Acceso siguiente',
        quizzesUnit: 'quizzes',
        challengeNumber: 'Reto',
      },
    },
    explore: {
      title: 'Explora los {count} quizzes',
      subtitle: 'Trivia y tests de personalidad gratis, filtrados por tema, formato y ritmo.',
      searchPlaceholder: 'Busca fandoms, temas, estados de ánimo o creadores',
      allCategories: 'Todas las categorías',
      emptyTitle: 'No encontramos coincidencias',
      emptyBody: 'Prueba una búsqueda más amplia o cambia la categoría.',
    },
    auth: {
      title: 'Entra a QuizVerse',
      subtitle: 'Guarda tu historial, tus resultados y los quizzes que publiques.',
      guest: 'Continuar como invitado',
    },
    create: {
      title: 'Crea un quiz con intención',
      subtitle: 'Define historia, ritmo y payoff antes de publicar.',
      aiTitle: 'Genera un primer borrador con IA',
      aiSubtitle: 'Parte desde un prompt y edita el resultado hasta que valga la pena compartirlo.',
      aiCta: 'Crear con AI',
    },
    footer: {
      tagline: 'Elige un juego. Juega tu cultura pop. Comparte el resultado.',
      play: 'Jugar',
      brand: 'QuizVerse',
      categories: 'Categorías',
      catalogIndex: 'Índice del catálogo',
      whatsNew: 'Novedades',
      createQuiz: 'Crear quiz',
      embedQuiz: 'Incrustar un quiz',
      faq: 'Preguntas frecuentes',
      cookiePreferences: 'Preferencias de cookies',
    },
    arcade: {
      pickGame: 'Elige un juego',
      heroTitle: 'Juega un quiz gratis en menos de cuatro minutos.',
      heroBody:
        'Trivia factual, matches de personalidad lúdicos y juegos fan en español e inglés. Sin registro; los resultados son entretenimiento, no tests psicológicos.',
      featured: 'Destacado',
      playFeatured: 'Jugar el destacado',
      stripStart: 'Personalidad ✦ Trivia ✦ Fandom',
      stripMiddle: 'Juegos para cada ánimo',
      stripEnd: 'Desliza para elegir ↓',
      chooseGame: 'Elige tu juego',
      chooseBody: 'Elige uno. Juega. Descubre tu resultado.',
      play: 'Jugar',
      backGames: '← Volver a juegos',
      gameType: 'Tipo de juego',
      time: 'Tiempo',
      language: 'Idioma',
      category: 'Categoría',
      allCategories: 'Todas las categorías',
      pagination: 'Paginación',
      previousPage: 'Anterior',
      nextPage: 'Siguiente',
      page: 'Página',
      related: 'Más juegos',
      about: 'Acerca de',
      privacy: 'Privacidad',
      terms: 'Términos',
      contact: 'Contacto',
      mainNavigation: 'Navegación principal',
      footerNavigation: 'Enlaces del pie',
      categoryNavigation: 'Atajos de categorías',
      startPlaying: 'Empezar a jugar',
      invite: 'Comparte este quiz',
      inviteBody: 'Manda el enlace a un amigo y mira qué puntaje saca.',
      copyInvite: 'Copiar enlace',
      copied: '¡Copiado!',
    },
    error: {
      eyebrow: 'Error',
      title: 'Algo interrumpió el flujo.',
      body: 'La página no pudo terminar de cargar. Intenta de nuevo o vuelve al catálogo.',
      retry: 'Reintentar',
      home: 'Ir al inicio',
      browse: 'Explorar quizzes',
    },
    userMenu: {
      signIn: 'Iniciar sesión',
      account: 'Cuenta',
      label: 'Menú de usuario',
      activity: 'Mi actividad',
      profile: 'Mi perfil',
      quizzes: 'Mis quizzes',
      createWithAi: 'Crear con AI',
      achievements: 'Mis logros',
      settings: 'Ajustes',
      signOut: 'Cerrar sesión',
    },
    notifications: {
      eyebrow: 'Actividad',
      title: 'Notificaciones',
      intro: 'Comentarios en tus quizzes, nuevos seguidores y avisos de tu cuenta.',
      markAll: 'Marcar todas como leídas',
      marking: 'Marcando…',
      unread: '{count} sin leer',
      unreadTag: 'sin leer',
      empty:
        'Aún no tienes notificaciones. Cuando alguien comente tus quizzes o te siga, aparecerá aquí.',
      markError: 'No pudimos marcarlas como leídas. Inténtalo otra vez.',
      bell: 'Notificaciones',
      bellUnreadOne: '1 notificación sin leer',
      bellUnreadMany: '{count} notificaciones sin leer',
      someone: 'Alguien',
      yourQuiz: 'tu quiz',
      typeLabels: {
        comment: 'Comentario',
        follow: 'Seguidor',
        quiz_approved: 'Quiz',
        quiz_rejected: 'Quiz',
        achievement: 'Logro',
        mention: 'Mención',
        generic: 'Aviso',
      },
      titles: {
        comment: 'Nuevo comentario en tu quiz',
        follow: 'Nuevo seguidor',
        quiz_approved: 'Quiz aprobado',
        quiz_rejected: 'Quiz rechazado',
        achievement: 'Logro desbloqueado',
        mention: 'Te mencionaron',
      },
      commentBody: '{name} comentó en {quiz}',
      followBody: '{name} empezó a seguirte',
      quizApprovedBody: '"{quiz}" fue aprobado y ya está publicado.',
      quizApprovedBodyGeneric: 'Tu quiz fue aprobado y ya está publicado.',
      quizRejectedBody: '"{quiz}" fue rechazado. Revísalo en Mis quizzes.',
      quizRejectedBodyGeneric: 'Tu quiz fue rechazado. Revísalo en Mis quizzes.',
    },
    fandom: {
      eyebrow: 'Fandom',
      title: 'Quizzes de {name}',
      intro:
        'Aquí juntamos los {count} quizzes de {name}: {types}, dentro de {category}. Son quizzes fan gratuitos para jugar sin registro.',
      introNoCategory:
        'Aquí juntamos los {count} quizzes de {name}: {types}. Son quizzes fan gratuitos para jugar sin registro.',
      typesTrivia: 'rondas de trivia factual',
      typesPersonality: 'tests de personalidad lúdicos',
      typesMixed: 'trivia y tests de personalidad',
      formatTitle: 'Trivia para datos, personalidad para jugar',
      formatBody:
        'Las cartas de trivia comprueban lo que sabes de la franquicia. Las de personalidad son escenarios fan lúdicos: cruzan tus elecciones con un resultado de estilo de personaje y no son tests psicológicos.',
      faqTitle: 'Preguntas frecuentes',
      faqTypesQuestion: '¿Qué tipo de quizzes de {name} hay aquí?',
      faqTypesAnswer:
        'Este hub reúne {count} quizzes fan gratuitos: {types}. Cada tarjeta enlaza a un quiz jugable con resultado al instante.',
      faqFreeQuestion: '¿Los quizzes de {name} son gratis y sin registro?',
      faqFreeAnswer:
        'Sí. Puedes empezar y terminar todos los quizzes de este hub gratis, sin crear una cuenta.',
      faqShareQuestion: '¿Puedo compartir mi resultado de {name}?',
      faqShareAnswer:
        'Sí. Al terminar obtienes una página de resultado para copiar o compartir. Los resultados de personalidad son entretenimiento, no tests psicológicos.',
      fanNotice:
        'Quizzes fan no oficiales — sin afiliación ni respaldo de los titulares de la marca.',
      trustLine:
        'Quizzes hechos por fans; los resultados son entretenimiento, no tests psicológicos.',
      recommendationTrivia: 'empieza aquí para datos',
      recommendationPersonality: 'elige este para un resultado de personaje compartible',
      categoryLink: 'Ver todos los quizzes de {category}',
      moreFrom: 'Más de {name}',
      hubLink: 'Todos los quizzes de {name}',
    },
    leaderboard: {
      title: 'Ranking de jugadores',
      description:
        'Mira quién lidera el ranking de QuizVerse: puntos, quizzes jugados y los jugadores más activos de la comunidad.',
      headline: 'Las personas que mueven el tablero.',
      body: 'Puntos, partidas y constancia. Aquí aparece quién está convirtiendo QuizVerse en hábito.',
      visiblePlayers: 'Jugadores visibles',
      yourSpot: 'Tu posición',
      scopeLabel: 'Alcance del ranking',
      tabGlobal: 'Global',
      tabWeekly: 'Semanal',
      tabFriends: 'Amigos',
      emptyTitle: 'El tablero está vacío.',
      emptyBody: 'Termina un quiz y tu nombre abre el ranking.',
      emptyCta: 'Sé el primero del ranking',
      failedTitle: 'No pudimos cargar el ranking.',
      weeklyFailedTitle: 'No pudimos cargar el ranking semanal.',
      weeklyEmptyTitle: 'Todavía nadie ha jugado esta semana.',
      weeklyEmptyBody:
        'Termina un quiz y aparecerás aquí: el tablero solo mira los últimos 7 días.',
      exploreCta: 'Explorar quizzes',
      friendsSignInTitle: 'Inicia sesión para ver el ranking entre amigos.',
      friendsFailedTitle: 'No pudimos cargar tu ranking de amigos.',
      noFollowsTitle: 'Todavía no sigues a nadie.',
      noFollowsBody:
        'Sigue a otros jugadores desde su perfil y este ranking se llena con su actividad y la tuya.',
      yourRank: 'Tu puesto',
      signInTitle: 'Inicia sesión para ver dónde caes.',
      signInCta: 'Entrar',
      outsideTopTitle: 'Estás fuera del tablero que se muestra aquí.',
      outsideTopBody: 'Sigue jugando: el tablero se mueve con cada quiz terminado.',
      quizzesPlayed: 'quizzes jugados',
      points: 'puntos',
    },
  },
};

export function hasLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export async function getDictionary(locale: string): Promise<Dictionary> {
  return dictionaries[hasLocale(locale) ? locale : defaultLocale];
}

// Síncrono, para componentes cliente que solo reciben `locale` y no pueden
// `await getDictionary`.
export function getCopy<K extends keyof Dictionary>(locale: string, section: K): Dictionary[K] {
  return dictionaries[hasLocale(locale) ? locale : defaultLocale][section];
}

export function getArcadeCopy(locale: Locale): Dictionary['arcade'] {
  return getCopy(locale, 'arcade');
}

// Síncrono, para las error pages (componentes cliente que no pueden
// `await getDictionary`).
export function getErrorCopy(locale: string): Dictionary['error'] {
  return getCopy(locale, 'error');
}

export function getCommonCopy(locale: Locale): Dictionary['common'] {
  return dictionaries[locale].common;
}
