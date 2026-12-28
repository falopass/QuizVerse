/**
 * Cronología verificada de cultura pop 2026 (hasta el 28 de diciembre de 2026)
 * y hitos confirmados para 2027, con fuentes comprobadas el 2026-12-28.
 *
 * Puro, sin I/O: solo se muestra en las fichas de cultura pop 2026 en inglés
 * y español para ofrecer datos reales verificados mientras el lote de preguntas
 * en la base de datos se actualiza por separado.
 */

import type { Locale } from '@/lib/i18n/dictionaries';

export interface YearReviewEntry {
  date: string;
  category: Record<Locale, string>;
  fact: Record<Locale, string>;
  sourceLabel: string;
  sourceUrl: string;
}

export interface YearReview2026 {
  slug: string;
  verifiedOn: string;
  heading: Record<Locale, string>;
  intro: Record<Locale, string>;
  entries: readonly YearReviewEntry[];
  outlookHeading: Record<Locale, string>;
  outlookItems: readonly YearReviewEntry[];
}

const TARGET_SLUGS = new Set([
  'en-2026-pop-culture-timeline-trivia',
  'es-trivia-de-la-linea-de-tiempo-de-la-cultura-pop-2026',
]);

const VERIFIED_ENTRIES_2026: readonly YearReviewEntry[] = [
  {
    date: '2026-01-11',
    category: { en: 'Film & TV', es: 'Cine y TV' },
    fact: {
      en: '83rd Golden Globe Awards: One Battle After Another won Best Musical or Comedy Film, Hamnet won Best Drama Film, and Adolescence won Best Limited Series.',
      es: '83.ª edición de los Globos de Oro: One Battle After Another ganó Mejor Película de Comedia o Musical, Hamnet ganó Mejor Drama y Adolescence ganó Mejor Miniserie.',
    },
    sourceLabel: 'Wikipedia — 83rd Golden Globe Awards',
    sourceUrl: 'https://en.wikipedia.org/wiki/83rd_Golden_Globe_Awards',
  },
  {
    date: '2026-02-01',
    category: { en: 'Music', es: 'Música' },
    fact: {
      en: '68th Grammy Awards: Bad Bunny won Album of the Year for DeBÍ TiRAR MáS FOToS, the first Spanish-language album to win the award. Kendrick Lamar won five awards, including Record of the Year for "Luther".',
      es: '68.ª edición de los Grammy: Bad Bunny ganó Álbum del Año por DeBÍ TiRAR MáS FOToS, el primer álbum en español en lograrlo. Kendrick Lamar ganó cinco premios, incluido Grabación del Año por «Luther».',
    },
    sourceLabel: 'Wikipedia — 68th Annual Grammy Awards',
    sourceUrl: 'https://en.wikipedia.org/wiki/68th_Annual_Grammy_Awards',
  },
  {
    date: '2026-02-08',
    category: { en: 'Sports & Music', es: 'Deportes y música' },
    fact: {
      en: "Super Bowl LX at Levi's Stadium: the Seattle Seahawks beat the New England Patriots 29–13. Bad Bunny headlined the halftime show, drawing 128.2 million domestic viewers.",
      es: "Super Bowl LX en el Levi's Stadium: los Seattle Seahawks vencieron a los New England Patriots 29–13. Bad Bunny encabezó el espectáculo de medio tiempo, con 128,2 millones de espectadores en EE. UU.",
    },
    sourceLabel: 'Wikipedia — Super Bowl LX',
    sourceUrl: 'https://en.wikipedia.org/wiki/Super_Bowl_LX',
  },
  {
    date: '2026-03-15',
    category: { en: 'Film', es: 'Cine' },
    fact: {
      en: '98th Academy Awards: One Battle After Another won six Oscars, including Best Picture and the inaugural Best Casting award. Sinners received a record 16 nominations and won four.',
      es: '98.ª edición de los premios Óscar: One Battle After Another ganó seis estatuillas, incluidas Mejor Película y el primer premio a Mejor Casting. Sinners sumó un récord de 16 nominaciones y ganó cuatro.',
    },
    sourceLabel: 'Wikipedia — 98th Academy Awards',
    sourceUrl: 'https://en.wikipedia.org/wiki/98th_Academy_Awards',
  },
  {
    date: '2026-05-16',
    category: { en: 'Music', es: 'Música' },
    fact: {
      en: '70th Eurovision Song Contest in Vienna: Bulgaria won for the first time with "Bangaranga" by Dara, topping both the jury vote and the televote with 516 points.',
      es: '70.ª edición de Eurovisión en Viena: Bulgaria ganó por primera vez con «Bangaranga», de Dara, líder tanto del jurado como del televoto con 516 puntos.',
    },
    sourceLabel: 'Wikipedia — Eurovision Song Contest 2026',
    sourceUrl: 'https://en.wikipedia.org/wiki/Eurovision_Song_Contest_2026',
  },
  {
    date: '2026-07-19',
    category: { en: 'Sports', es: 'Deportes' },
    fact: {
      en: '2026 FIFA World Cup final at MetLife Stadium: Spain beat defending champion Argentina 1–0 after extra time to win its second title. Rodri won the Golden Ball.',
      es: 'Final del Mundial FIFA 2026 en el MetLife Stadium: España venció 1–0 a Argentina en prórroga y sumó su segundo título. Rodri ganó el Balón de Oro del torneo.',
    },
    sourceLabel: 'Wikipedia — 2026 FIFA World Cup',
    sourceUrl: 'https://en.wikipedia.org/wiki/2026_FIFA_World_Cup',
  },
  {
    date: '2026-09-14',
    category: { en: 'TV', es: 'Televisión' },
    fact: {
      en: "78th Primetime Emmy Awards: Widow's Bay won six awards including Outstanding Comedy Series, and The Pitt won Outstanding Drama Series.",
      es: "78.ª edición de los premios Emmy: Widow's Bay ganó seis premios, incluida Mejor Serie de Comedia, y The Pitt ganó Mejor Serie Dramática.",
    },
    sourceLabel: 'Wikipedia — 78th Primetime Emmy Awards',
    sourceUrl: 'https://en.wikipedia.org/wiki/78th_Primetime_Emmy_Awards',
  },
  {
    date: '2026-11-19',
    category: { en: 'Gaming', es: 'Videojuegos' },
    fact: {
      en: 'Grand Theft Auto VI launched on PlayStation 5 and Xbox Series X/S, reaching 32.5 million pre-orders and $3.79 billion in day-one retail sales.',
      es: 'Grand Theft Auto VI se lanzó en PlayStation 5 y Xbox Series X/S con 32,5 millones de reservas y 3.790 millones de dólares en ventas minoristas el primer día.',
    },
    sourceLabel: 'Wikipedia — Grand Theft Auto VI',
    sourceUrl: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto_VI',
  },
  {
    date: '2026-12-10',
    category: { en: 'Gaming', es: 'Videojuegos' },
    fact: {
      en: 'The Game Awards 2026: Grand Theft Auto VI won eight of its nine nominations, including Game of the Year and Best Game Direction.',
      es: 'The Game Awards 2026: Grand Theft Auto VI ganó ocho de sus nueve nominaciones, incluidos Juego del Año y Mejor Dirección.',
    },
    sourceLabel: 'Wikipedia — The Game Awards 2026',
    sourceUrl: 'https://en.wikipedia.org/wiki/The_Game_Awards_2026',
  },
  {
    date: '2026-12-28',
    category: { en: 'Film', es: 'Cine' },
    fact: {
      en: 'Top worldwide box office of 2026, as listed on 28 December: Spider-Man: Brand New Day ($2.54B), followed by The Odyssey ($1.81B) and Avengers: Doomsday ($1.55B, released on 18 December and still in theaters).',
      es: 'Taquilla mundial de 2026, según los totales publicados al 28 de diciembre: Spider-Man: Brand New Day (2.540 M$), seguida de The Odyssey (1.810 M$) y Avengers: Doomsday (1.550 M$, estrenada el 18 de diciembre en Estados Unidos y todavía en cines).',
    },
    sourceLabel: 'Wikipedia — 2026 in film',
    sourceUrl: 'https://en.wikipedia.org/wiki/2026_in_film',
  },
];

const CONFIRMED_OUTLOOK_2027: readonly YearReviewEntry[] = [
  {
    date: '2027',
    category: { en: 'Music & TV', es: 'Música y TV' },
    fact: {
      en: 'The Grammy Awards move to ABC, Hulu and Disney+ starting in 2027 under a ten-year deal, ending CBS’s run since 1973.',
      es: 'Los premios Grammy pasan a emitirse por ABC, Hulu y Disney+ desde 2027 bajo un acuerdo de diez años, cerrando el ciclo de CBS iniciado en 1973.',
    },
    sourceLabel: 'Wikipedia — 68th Annual Grammy Awards',
    sourceUrl: 'https://en.wikipedia.org/wiki/68th_Annual_Grammy_Awards',
  },
  {
    date: '2027-02-23',
    category: { en: 'Gaming', es: 'Videojuegos' },
    fact: {
      en: 'The Fable reboot by Playground Games is scheduled to release on PlayStation 5, Windows and Xbox Series X/S.',
      es: 'El reinicio de Fable desarrollado por Playground Games tiene lanzamiento previsto en PlayStation 5, Windows y Xbox Series X/S.',
    },
    sourceLabel: 'Wikipedia — Fable (2027 video game)',
    sourceUrl: 'https://en.wikipedia.org/wiki/Fable_(2027_video_game)',
  },
];

/** Fecha legible para la tabla; los valores que no son un día (p. ej. «2027») pasan igual. */
export function formatReviewDate(
  value: string,
  locale: Locale,
  month: 'short' | 'long' = 'short'
): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  return new Intl.DateTimeFormat(locale === 'es' ? 'es-ES' : 'en-US', {
    day: 'numeric',
    month,
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${value}T00:00:00Z`));
}

export function getYearReview2026(slug: string): YearReview2026 | null {
  if (!TARGET_SLUGS.has(slug)) return null;
  return {
    slug,
    verifiedOn: '2026-12-28',
    heading: {
      en: 'Verified 2026 pop culture timeline',
      es: 'Cronología verificada de la cultura pop 2026',
    },
    intro: {
      en: 'Key 2026 winners, box office milestones and launches checked through 28 December 2026, with direct sources below.',
      es: 'Principales ganadores, taquilla y lanzamientos de 2026 comprobados hasta el 28 de diciembre de 2026, con sus fuentes directas.',
    },
    entries: VERIFIED_ENTRIES_2026,
    outlookHeading: {
      en: 'Confirmed ahead for 2027',
      es: 'Hitos confirmados para 2027',
    },
    outlookItems: CONFIRMED_OUTLOOK_2027,
  };
}
