/**
 * Metadata de los hubs de fandom con demanda observada en buscadores.
 *
 * Los títulos llevan la entidad y la palabra quiz al frente, con conteo y
 * acceso gratis: son las señales que diferencian al hub en una SERP llena de
 * resultados oficiales, wikis y vídeos de la franquicia.
 */

import type { Locale } from '@/lib/i18n/dictionaries';

const SERP_TITLE_MAX = 60;
const BRANDED_TITLE_BASE_MAX = 48;

export interface FandomSeoInput {
  name: string;
  quizCount: number;
  locale: Locale;
}

export interface FandomSeoDescriptionInput extends FandomSeoInput {
  typeLabel: string;
}

function firstFitting(candidates: readonly string[], fallback: string): string {
  for (const candidate of candidates) {
    if (candidate.length <= BRANDED_TITLE_BASE_MAX) return candidate;
  }
  for (const candidate of candidates) {
    if (candidate.length <= SERP_TITLE_MAX) return candidate;
  }
  return fallback;
}

/** Título SERP dinámico del hub: entidad + quiz + conteo + gratis. */
export function buildFandomSeoTitle({ name, quizCount, locale }: FandomSeoInput): string {
  const count = Math.max(0, quizCount);
  if (locale === 'es') {
    return firstFitting(
      [
        `Quiz de ${name}: ${count} juegos gratis sin registro`,
        `Quiz de ${name}: ${count} juegos gratis`,
        `${name}: ${count} quizzes gratis`,
      ],
      `Quizzes de ${name}`
    );
  }
  return firstFitting(
    [
      `${name} Quiz Hub: ${count} Free Trivia & Tests`,
      `${name} Quiz Hub: ${count} Free Games`,
      `${name}: ${count} Free Quizzes`,
    ],
    `${name} quizzes`
  );
}

/** Meta description CTR del hub, con formatos reales y CTA honesto. */
export function buildFandomSeoDescription({
  name,
  quizCount,
  typeLabel,
  locale,
}: FandomSeoDescriptionInput): string {
  const count = Math.max(0, quizCount);
  const base =
    locale === 'es'
      ? `Juega ${count} quizzes de ${name} gratis: ${typeLabel}. Sin registro, resultados al instante y enlaces para compartir.`
      : `Play ${count} free ${name} quiz games: ${typeLabel}. No signup, instant results and shareable score links.`;
  if (base.length >= 135) return base;
  return locale === 'es' ? `${base} Juega ahora.` : `${base} Start playing free now.`;
}
