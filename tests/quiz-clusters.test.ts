import { describe, expect, it } from 'vitest';
import { getEquivalentQuizSlug } from '@/lib/data/quiz-locale-map';
import {
  QUIZ_TOPIC_CLUSTERS,
  clusterSlugs,
  findQuizCluster,
  selectClusterSlugs,
} from '@/lib/seo/quiz-clusters';
import { QUIZ_SEO_OVERRIDES } from '@/lib/seo/quiz-metadata';
import { STRIKING_DISTANCE_QUIZ_SLUGS } from '@/lib/seo/search-demand';

describe('QUIZ_TOPIC_CLUSTERS', () => {
  it('declara solo slugs en inglés con par español en el mapa de hreflang', () => {
    for (const cluster of QUIZ_TOPIC_CLUSTERS) {
      for (const slug of cluster.en) {
        expect(slug.startsWith('en-'), slug).toBe(true);
        expect(getEquivalentQuizSlug(slug, 'es'), slug).not.toBeNull();
      }
      expect(clusterSlugs(cluster, 'es')).toHaveLength(cluster.en.length);
    }
  });

  it('no repite un quiz en dos clústeres ni dentro del mismo', () => {
    for (const locale of ['en', 'es'] as const) {
      const all = QUIZ_TOPIC_CLUSTERS.flatMap((cluster) => clusterSlugs(cluster, locale));
      expect(new Set(all).size).toBe(all.length);
    }
  });

  it('trae etiqueta y resumen answer-first en ambos idiomas', () => {
    const ids = QUIZ_TOPIC_CLUSTERS.map((cluster) => cluster.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const cluster of QUIZ_TOPIC_CLUSTERS) {
      for (const locale of ['en', 'es'] as const) {
        expect(cluster.label[locale].trim().length, cluster.id).toBeGreaterThan(0);
        expect(cluster.summary[locale].length, cluster.id).toBeGreaterThanOrEqual(80);
        expect(cluster.summary[locale].length, cluster.id).toBeLessThanOrEqual(200);
      }
    }
  });

  it('cubre las consultas emergentes de GSC con clúster y metadata propia', () => {
    for (const slug of [
      'en-2026-pop-culture-timeline-trivia',
      'en-money-trivia',
      'en-are-you-compatible-quiz',
      'en-attachment-style-test',
      'en-attack-on-titan-fan-trivia-challenge',
      'en-which-tokyo-revengers-character-are-you',
    ]) {
      expect(findQuizCluster(slug, 'en'), slug).not.toBeNull();
      expect(QUIZ_SEO_OVERRIDES[slug], slug).toBeDefined();
      expect(STRIKING_DISTANCE_QUIZ_SLUGS as readonly string[], slug).toContain(slug);
    }
    expect(QUIZ_SEO_OVERRIDES['en-money-trivia'].title).toContain('Money Quiz Questions');
    expect(QUIZ_SEO_OVERRIDES['en-are-you-compatible-quiz'].title).toContain(
      'Are We Compatible Quiz'
    );
    expect(QUIZ_SEO_OVERRIDES['en-2026-pop-culture-timeline-trivia'].title).toContain(
      '2026 Pop Culture Quiz'
    );
  });

  it('mantiene cada clúster de páginas en striking distance enlazado en los dos idiomas', () => {
    for (const slug of [
      'es-que-personaje-de-tokyo-revengers-eres',
      'es-que-tan-profundo-llega-tu-conocimiento-de-invincible',
      'es-trivia-fan-de-invincible',
      'es-que-rol-de-among-us-eres',
      'es-trivia-valorant',
    ]) {
      const cluster = findQuizCluster(slug, 'es');
      expect(cluster, slug).not.toBeNull();
      const english = getEquivalentQuizSlug(slug, 'en');
      expect(english, slug).not.toBeNull();
      expect(findQuizCluster(english ?? '', 'en')?.id, slug).toBe(cluster?.id);
    }
  });
});

describe('findQuizCluster', () => {
  it('ubica el mismo clúster para el quiz y su par traducido', () => {
    expect(findQuizCluster('en-which-hunter-x-hunter-character-are-you', 'en')?.id).toBe('anime');
    expect(findQuizCluster('es-que-personaje-de-hunter-x-hunter-eres', 'es')?.id).toBe('anime');
    expect(findQuizCluster('es-trivia-dinero', 'es')?.id).toBe('money');
  });

  it('no mezcla idiomas ni inventa clúster para slugs ajenos', () => {
    expect(findQuizCluster('es-trivia-dinero', 'en')).toBeNull();
    expect(findQuizCluster('en-money-trivia', 'es')).toBeNull();
    expect(findQuizCluster('en-solo-science', 'en')).toBeNull();
  });
});

describe('selectClusterSlugs', () => {
  const money = QUIZ_TOPIC_CLUSTERS.find((cluster) => cluster.id === 'money');

  it('excluye el quiz actual y los slugs no publicados', () => {
    expect(money).toBeDefined();
    const published = new Set(['en-money-trivia', 'en-world-currencies-trivia']);
    expect(selectClusterSlugs(money!, 'en', published, 'en-money-trivia')).toEqual([
      'en-world-currencies-trivia',
    ]);
  });

  it('respeta el orden de prioridad y el límite', () => {
    const published = new Set(clusterSlugs(money!, 'es'));
    expect(selectClusterSlugs(money!, 'es', published, null, 2)).toEqual([
      'es-trivia-dinero',
      'es-trivia-historia-del-dinero',
    ]);
    expect(selectClusterSlugs(money!, 'es', published, null, 0)).toEqual([]);
  });
});
