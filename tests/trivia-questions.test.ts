import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { generateMetadata } from '@/app/[locale]/trivia-questions/page';
import { rounds } from '@/app/[locale]/trivia-questions/rounds';
import { SITE_URL } from '@/lib/seo/site';

// Avoid publishing questions from the scored games linked on the practice page.
const files = ['editorial-seed', 'editorial-seed-2026cj', 'editorial-seed-2026k'];
const games = files.flatMap((file) => {
  const data = readFileSync(`scripts/seed/${file}.json`, 'utf8');
  return JSON.parse(data).quizzes as { slug: string; questions: { question: string }[] }[];
});

describe('trivia questions', () => {
  for (const locale of ['en', 'es'] as const) {
    it(`offers 20 distinct questions and four games in ${locale}`, () => {
      const questions = new Set<string>();
      for (const round of rounds[locale]) {
        expect(round.slug.startsWith(`${locale}-`)).toBe(true);
        expect(round.cards).toHaveLength(5);
        const game = games.find(({ slug }) => slug === round.slug);
        expect(game?.questions).toHaveLength(round.total);
        for (const [question, answer] of round.cards) {
          expect(answer.trim()).not.toBe('');
          expect(game?.questions.map((item) => item.question)).not.toContain(question);
          questions.add(question);
        }
      }
      expect(rounds[locale]).toHaveLength(4);
      expect(questions.size).toBe(20);
    });

    it(`links both language versions from ${locale}`, async () => {
      const meta = await generateMetadata({ params: Promise.resolve({ locale }) });
      expect(meta.alternates?.canonical).toBe(`${SITE_URL}/${locale}/trivia-questions`);
      expect(meta.alternates?.languages).toMatchObject({
        en: `${SITE_URL}/en/trivia-questions`,
        es: `${SITE_URL}/es/trivia-questions`,
      });
      expect(String(meta.openGraph?.title).length).toBeLessThanOrEqual(60);
      expect(meta.description?.length).toBeGreaterThanOrEqual(120);
      expect(meta.description?.length).toBeLessThanOrEqual(158);
      expect(meta.openGraph?.description?.length).toBeLessThanOrEqual(120);
    });
  }
});
