import { describe, expect, it } from 'vitest';
import {
  LLMS_MAX_CLUSTER_QUIZZES,
  LLMS_MAX_FANDOMS,
  renderLlmsTxt,
  type LlmsLocaleSection,
} from '@/lib/seo/llms';
import { SITE_URL } from '@/lib/seo/site';

const section = (overrides: Partial<LlmsLocaleSection> = {}): LlmsLocaleSection => ({
  locale: 'en',
  heading: 'English',
  hubs: [],
  newest: [],
  ...overrides,
});

describe('renderLlmsTxt · hubs de fandom', () => {
  it('lista los hubs de fandom con URL absoluta y conteo', () => {
    const out = renderLlmsTxt(
      section({ fandoms: [{ name: 'Attack on Titan', slug: 'attack-on-titan', count: 5 }] })
    );
    expect(out).toContain('### Fandom hubs');
    expect(out).toContain(`- [Attack on Titan](${SITE_URL}/en/fandom/attack-on-titan): 5 quizzes`);
  });

  it('omite hubs vacíos y corta la lista', () => {
    const fandoms = Array.from({ length: LLMS_MAX_FANDOMS + 5 }, (_, index) => ({
      name: `Fandom ${index + 1}`,
      slug: `fandom-${index + 1}`,
      count: 3,
    }));
    const out = renderLlmsTxt(section({ fandoms: [{ name: 'Vacío', slug: 'vacio', count: 0 }] }));
    expect(out).not.toContain('### Fandom hubs');

    const capped = renderLlmsTxt(section({ fandoms }));
    const lines = capped.split('\n').filter((line) => line.includes('/en/fandom/fandom-'));
    expect(lines).toHaveLength(LLMS_MAX_FANDOMS);
  });
});

describe('renderLlmsTxt · clústeres temáticos', () => {
  const clusters = [
    {
      label: 'Money quizzes',
      summary: 'Money quiz questions on banknotes,\ncoins and legal tender.',
      quizzes: [
        { title: 'Money Quiz Questions', slug: 'en-money-trivia' },
        { title: 'History of Money Trivia', slug: 'en-history-of-money-trivia' },
      ],
    },
    { label: 'Empty cluster', summary: 'Nothing published yet.', quizzes: [] },
  ];

  it('publica cada clúster con resumen answer-first en una línea y enlaces absolutos', () => {
    const out = renderLlmsTxt(section({ clusters }));
    expect(out).toContain('### Topic clusters');
    expect(out).toContain('#### Money quizzes');
    expect(out).toContain('Money quiz questions on banknotes, coins and legal tender.');
    expect(out).toContain(`- [Money Quiz Questions](${SITE_URL}/en/quiz/en-money-trivia)`);
    expect(out).not.toContain('Empty cluster');
    expect(out).not.toMatch(/\]\(\//);
  });

  it('acota los quizzes por clúster', () => {
    const quizzes = Array.from({ length: LLMS_MAX_CLUSTER_QUIZZES + 4 }, (_, index) => ({
      title: `Quiz ${index + 1}`,
      slug: `cluster-quiz-${index + 1}`,
    }));
    const out = renderLlmsTxt(section({ clusters: [{ label: 'Big', summary: 'Big.', quizzes }] }));
    const lines = out.split('\n').filter((line) => line.includes('/en/quiz/cluster-quiz-'));
    expect(lines).toHaveLength(LLMS_MAX_CLUSTER_QUIZZES);
  });

  it('sin clústeres ni fandoms conserva el documento anterior', () => {
    const out = renderLlmsTxt(section());
    expect(out).not.toContain('### Topic clusters');
    expect(out).not.toContain('### Fandom hubs');
    expect(out).toContain('### Pages');
  });
});
