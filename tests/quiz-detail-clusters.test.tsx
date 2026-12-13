/**
 * Ficha de quiz en un clúster temático GSC (Ronda 5): bloque «Respuestas
 * rápidas» visible + un único FAQPage con el mismo texto, enlaces a hermanos
 * publicados del clúster y WebPage → Quiz como entidad principal.
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import type { ExploreCardQuiz, Quiz } from '@/types/quiz';

const dbMocks = vi.hoisted(() => ({
  getQuizBySlug: vi.fn(),
  getRelatedQuizzes: vi.fn(),
  getExplorePayload: vi.fn(),
}));

vi.mock('@/lib/data/public', () => ({
  getPublishedQuizzes: vi.fn(),
  getQuizBySlug: dbMocks.getQuizBySlug,
  getRelatedQuizzesBySlug: dbMocks.getRelatedQuizzes,
  getExplorePayload: dbMocks.getExplorePayload,
}));

vi.mock('@/lib/data/fandom', () => ({
  getQuizFandom: vi.fn(async () => null),
}));

vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('notFound');
  },
  usePathname: () => '/en/quiz/x',
}));

vi.mock('@/components/quiz/quiz-comments', () => ({
  QuizComments: () => null,
}));

vi.mock('@/components/shared/like-button', () => ({
  LikeButton: () => null,
}));

import { QuizDetailPage } from '@/components/home/quiz-detail-page';
import { SITE_URL } from '@/lib/seo/site';

function card(slug: string, title: string, quizType: 'trivia' | 'personality'): ExploreCardQuiz {
  return {
    id: `id-${slug}`,
    slug,
    title,
    description: null,
    cover_image_url: null,
    quiz_type: quizType,
    estimated_minutes: 4,
    plays_count: 10,
    likes_count: 0,
    is_featured: false,
    tags: [],
    category: { id: 'cat-lifestyle', slug: 'lifestyle', name: 'Lifestyle' },
  };
}

const EXPLORE: Record<string, ExploreCardQuiz[]> = {
  en: [
    card('en-money-trivia', 'Money Trivia: Banknotes, Coins and Everyday Concepts', 'trivia'),
    card('en-history-of-money-trivia', 'History of Money Trivia', 'trivia'),
    card('en-world-currencies-trivia', 'World Currencies Trivia', 'trivia'),
    card('en-solo-lifestyle', 'Solo Lifestyle Quiz', 'trivia'),
  ],
  es: [card('es-trivia-dinero', 'Trivia de dinero: billetes y monedas', 'trivia')],
};

function makeQuiz(overrides: Partial<Quiz> = {}): Quiz {
  return {
    id: '123e4567-e89b-12d3-a456-426614174000',
    slug: 'en-money-trivia',
    title: 'Money Trivia: Banknotes, Coins and Everyday Concepts',
    description: 'Eight questions about the money in your pocket.',
    cover_image_url: null,
    quiz_type: 'trivia',
    difficulty: 'medium',
    language: 'en',
    questions: [
      {
        id: 'q1',
        question: 'What is fiat money?',
        options: [
          { id: 'q1a', text: 'Money backed by government decree', is_correct: true },
          { id: 'q1b', text: 'Money backed by gold' },
        ],
      },
      {
        id: 'q2',
        question: 'What do the letters ATM stand for?',
        options: [
          { id: 'q2a', text: 'Automated teller machine', is_correct: true },
          { id: 'q2b', text: 'Any time money' },
        ],
      },
    ],
    results: null,
    tags: ['money'],
    estimated_minutes: 4,
    plays_count: 0,
    shares_count: 0,
    avg_score: null,
    likes_count: 0,
    status: 'published',
    is_featured: false,
    is_ai_generated: false,
    published_at: '2026-05-21T00:00:00.000Z',
    updated_at: null,
    created_at: '2026-05-21T00:00:00.000Z',
    category: null,
    ...overrides,
  };
}

interface GraphNode {
  '@type'?: string;
  '@id'?: string;
  mainEntity?: unknown;
}

interface FaqEntry {
  name: string;
  acceptedAnswer: { text: string };
}

function jsonLdGraph(container: HTMLElement): GraphNode[] {
  const script = container.querySelector('script[type="application/ld+json"]');
  expect(script).not.toBeNull();
  return (JSON.parse(script!.innerHTML) as { '@graph': GraphNode[] })['@graph'];
}

async function renderDetail(quiz: Quiz) {
  dbMocks.getQuizBySlug.mockResolvedValue(quiz);
  dbMocks.getRelatedQuizzes.mockResolvedValue([]);
  return render(
    await QuizDetailPage({ params: Promise.resolve({ locale: 'en', slug: quiz.slug }) })
  );
}

beforeEach(() => {
  dbMocks.getQuizBySlug.mockReset();
  dbMocks.getRelatedQuizzes.mockReset();
  dbMocks.getExplorePayload.mockReset();
  dbMocks.getExplorePayload.mockImplementation(async (locale: string) => ({
    quizzes: EXPLORE[locale] ?? [],
    categories: [],
  }));
});

describe('QuizDetailPage · clúster temático GSC', () => {
  it('emite un único FAQPage con el mismo texto que las respuestas visibles', async () => {
    const { container } = await renderDetail(makeQuiz());
    const graph = jsonLdGraph(container);
    const types = graph.map((node) => node['@type']);

    expect(types).toEqual(['WebPage', 'Quiz', 'BreadcrumbList', 'FAQPage']);
    expect(types.filter((type) => type === 'FAQPage')).toHaveLength(1);

    const faqNode = graph.find((node) => node['@type'] === 'FAQPage');
    const faqEntries = (faqNode?.mainEntity ?? []) as FaqEntry[];
    const heading = screen.getByRole('heading', { level: 2, name: 'Quick answers' });
    const section = heading.closest('section') as HTMLElement;
    const questions = Array.from(section.querySelectorAll('dt')).map((dt) => dt.textContent);
    const answers = Array.from(section.querySelectorAll('dd')).map((dd) => dd.textContent);

    expect(faqEntries).toHaveLength(3);
    expect(faqEntries.map((item) => item.name)).toEqual(questions);
    expect(faqEntries.map((item) => item.acceptedAnswer.text)).toEqual(answers);
    expect(answers[0]).toContain('2 questions');
    expect(answers[2]).toContain('Trivia de dinero: billetes y monedas');
    expect(container.innerHTML).not.toContain('is_correct');
  });

  it('enlaza los hermanos publicados del clúster y los saca de los vecinos', async () => {
    await renderDetail(makeQuiz());

    const nav = screen.getByRole('navigation', { name: 'Money quizzes' });
    const links = within(nav).getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/en/quiz/en-history-of-money-trivia',
      '/en/quiz/en-world-currencies-trivia',
    ]);
    expect(screen.getByText(/^Money quiz questions on banknotes/)).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'History of Money Trivia' })).toHaveLength(1);
  });

  it('declara el Quiz como entidad principal del WebPage', async () => {
    const { container } = await renderDetail(makeQuiz());
    const page = jsonLdGraph(container).find((node) => node['@type'] === 'WebPage');

    expect(page?.mainEntity).toEqual({ '@id': `${SITE_URL}/en/quiz/en-money-trivia#quiz` });
  });

  it('fuera de un clúster la ficha no añade FAQPage ni bloque de respuestas', async () => {
    const { container } = await renderDetail(
      makeQuiz({ slug: 'en-solo-lifestyle', title: 'Solo Lifestyle Quiz' })
    );

    expect(jsonLdGraph(container).map((node) => node['@type'])).toEqual([
      'WebPage',
      'Quiz',
      'BreadcrumbList',
    ]);
    expect(screen.queryByRole('heading', { name: 'Quick answers' })).toBeNull();
  });
});
