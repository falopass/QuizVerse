/**
 * Demanda observada en Google Search Console (28 días, 2026-11-13 →
 * 2026-12-10) y Bing Webmaster Tools (consulta en vivo del 2026-12-13).
 *
 * Solo URLs reales ya publicadas y en striking distance o con señal de CTR
 * anómala. La lista alimenta enlazado interno editorial; no cambia contenido
 * ni crea páginas nuevas.
 */

export const STRIKING_DISTANCE_QUIZ_SLUGS = [
  // Bing: "international film festival facts quiz" — 3.122 impresiones, posición 7, 0 clics.
  'en-film-festivals-trivia',
  // Bing: "2026 trivia questions about gaming in 2026" — posición 2, 0 clics.
  'en-2026-gaming-hype-trivia',
  // Bing: "quiz sobre comida callejera" — 38 impresiones, posición 9, 0 clics.
  'es-trivia-comida-callejera',
  // Bing: posiciones 4–9 sin clics en franquicias con página real.
  'es-trivia-matrix',
  'es-trivia-fan-de-beyonce',
  'es-que-tan-profundo-llega-tu-conocimiento-de-minecraft',
  'en-which-hunter-x-hunter-character-are-you',
  'en-which-hollow-knight-character-are-you',
  'en-which-animal-crossing-villager-are-you',
  'es-trivia-dinosaurios',
  'es-que-personaje-de-los-juegos-del-hambre-soy',
  // GSC: "among us trivia" — posición 9, 0 clics; Google mostraba la variante ES.
  'en-among-us-trivia',
  // Bing/GSC: consultas de trivia y personalidad en posiciones 2–13 con CTR 0 o bajo.
  'en-chopin-trivia',
  'en-apex-predators-trivia',
  'en-elvis-presley-trivia',
  'es-trivia-cafe',
  // GSC 28 días al 2026-12-13: "2026 pop culture quiz" — 129 impresiones, posición 10.
  'en-2026-pop-culture-timeline-trivia',
  // GSC: anime, series y videojuegos en posiciones 5–36 con 0–2 clics.
  'en-which-tokyo-revengers-character-are-you',
  'es-que-personaje-de-tokyo-revengers-eres',
  'es-que-tan-profundo-llega-tu-conocimiento-de-invincible',
  'es-trivia-fan-de-invincible',
  'en-what-role-would-you-play-inside-dune',
  'en-which-among-us-role-are-you',
  'es-que-rol-de-among-us-eres',
  'es-trivia-valorant',
  // GSC: demanda emergente con 0 clics o posición 25–63.
  'en-money-trivia',
  'en-are-you-compatible-quiz',
  'en-attachment-style-test',
  'en-attack-on-titan-fan-trivia-challenge',
] as const;

export const DEMAND_FANDOM_METADATA_SLUGS: ReadonlySet<string> = new Set([
  // Bing: hubs con impresiones y 0 clics en consultas de franquicia.
  'resident-evil',
  'beyonce',
  'avatar',
]);

export const STRIKING_DISTANCE_FANDOM_SLUGS = [
  // Bing: "resident evil quiz" — 14 impresiones, posición 9, 0 clics.
  'resident-evil',
  // Bing: "quiz de beyoncé" — 5 impresiones, posición 8, 0 clics.
  'beyonce',
  // Bing: "avatar quiz" — 2 impresiones, posición 8, 0 clics.
  'avatar',
] as const;
