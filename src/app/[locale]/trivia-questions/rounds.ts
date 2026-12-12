// Five editorial picks per game, in reading order. Source: editorial-seed.json,
// editorial-seed-2026cj.json and editorial-seed-2026k.json in scripts/seed.
// Keep the rest of the game data out of the page and the client bundle.
export const rounds = {
  en: [
    {
      topic: 'General knowledge',
      slug: 'en-general-knowledge-easy-trivia',
      total: 8,
      cards: [
        ['What is the capital of France?', 'Paris'],
        ['How many days does a leap year have?', '366'],
        ['Who wrote the play Romeo and Juliet?', 'William Shakespeare'],
        ['What is the chemical formula for water?', 'H2O'],
        ['What is the official currency of Japan?', 'Yen'],
      ],
    },
    {
      topic: 'Geography',
      slug: 'en-world-geography-trivia',
      total: 8,
      cards: [
        ['What is the capital of Australia?', 'Canberra'],
        ['Which is the largest ocean on Earth?', 'Pacific Ocean'],
        ['What is the capital of Canada?', 'Ottawa'],
        ['Which is the largest hot desert in the world?', 'Sahara Desert'],
        ['What is the highest mountain above sea level?', 'Mount Everest'],
      ],
    },
    {
      topic: 'Planets',
      slug: 'en-solar-system-planets-trivia',
      total: 8,
      cards: [
        ['Which planet is closest to the Sun?', 'Mercury'],
        ['Which planet is nicknamed the Red Planet?', 'Mars'],
        ['Which is the hottest planet in the Solar System?', 'Venus'],
        ['Which planet rotates on its side, with an axis tilted about 98 degrees?', 'Uranus'],
        ['Which body was reclassified from planet to dwarf planet in 2006?', 'Pluto'],
      ],
    },
    {
      topic: 'History',
      slug: 'en-world-history-trivia',
      total: 8,
      cards: [
        ['In which year did the Second World War end?', '1945'],
        [
          'Which wall fell in 1989, becoming a symbol of the end of the Cold War?',
          'The Berlin Wall',
        ],
        ['Who was the first president of the United States?', 'George Washington'],
        ['In which year did humans first walk on the Moon?', '1969'],
        ['In which year did the French Revolution begin?', '1789'],
      ],
    },
  ],
  es: [
    {
      topic: 'Cultura general',
      slug: 'es-trivia-cultura-general-facil',
      total: 8,
      cards: [
        ['¿Cuál es la capital de Francia?', 'París'],
        ['¿Cuántos días tiene un año bisiesto?', '366'],
        ['¿Quién escribió la obra «Romeo y Julieta»?', 'William Shakespeare'],
        ['¿Cuál es la fórmula química del agua?', 'H2O'],
        ['¿Cuál es la moneda oficial de Japón?', 'El yen'],
      ],
    },
    {
      topic: 'Geografía',
      slug: 'es-trivia-geografia-mundial',
      total: 8,
      cards: [
        ['¿Cuál es la capital de Australia?', 'Canberra'],
        ['¿Cuál es el océano más grande del planeta?', 'Océano Pacífico'],
        ['¿Cuál es la capital de Canadá?', 'Ottawa'],
        ['¿Cuál es el desierto cálido más grande del mundo?', 'Desierto del Sahara'],
        ['¿Cuál es la montaña más alta sobre el nivel del mar?', 'Everest'],
      ],
    },
    {
      topic: 'Planetas',
      slug: 'es-trivia-planetas-del-sistema-solar',
      total: 8,
      cards: [
        ['¿Qué planeta está más cerca del Sol?', 'Mercurio'],
        ['¿Qué planeta es conocido como el planeta rojo?', 'Marte'],
        ['¿Cuál es el planeta más caliente del sistema solar?', 'Venus'],
        ['¿Qué planeta gira de lado, con el eje inclinado unos 98 grados?', 'Urano'],
        ['¿Qué cuerpo pasó de planeta a planeta enano en 2006?', 'Plutón'],
      ],
    },
    {
      topic: 'Historia',
      slug: 'es-trivia-historia-universal',
      total: 8,
      cards: [
        ['¿En qué año terminó la Segunda Guerra Mundial?', '1945'],
        [
          '¿Qué muro cayó en 1989 y se volvió símbolo del fin de la Guerra Fría?',
          'El Muro de Berlín',
        ],
        ['¿Quién fue el primer presidente de Estados Unidos?', 'George Washington'],
        ['¿En qué año llegó el ser humano a la Luna por primera vez?', '1969'],
        ['¿En qué año comenzó la Revolución Francesa?', '1789'],
      ],
    },
  ],
} as const;
