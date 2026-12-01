import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { buildEmbedSnippet } from '@/lib/seo/embed';
import { toClientQuiz } from '@/lib/quiz/answer-key';
import { InviteBar } from '@/components/shared/invite-bar';
import type { Quiz } from '@/types/quiz';

const CANONICAL = 'https://quizverse.org/es/quiz/mi-quiz';

const labels = {
  invite: 'Retar a un amigo',
  inviteBody: 'Manda el enlace y mira si supera tu puntuación.',
  copyInvite: 'Copiar enlace',
  copied: '¡Copiado!',
};

describe('buildEmbedSnippet', () => {
  it('deriva la URL de embed y arma el snippet para un canonical de quiz', () => {
    const result = buildEmbedSnippet(CANONICAL, 'es', 'Mi Quiz');

    expect(result?.embedUrl).toBe('https://quizverse.org/embed/es/mi-quiz');
    expect(result?.snippet).toContain('<iframe src="https://quizverse.org/embed/es/mi-quiz"');
    expect(result?.snippet).toContain('width="600"');
    expect(result?.snippet).toContain('height="720"');
    expect(result?.snippet).toContain('loading="lazy"');
    expect(result?.snippet).toContain('href="https://quizverse.org/es/quiz/mi-quiz"');
  });

  it('escapa el título en el iframe y el enlace', () => {
    const result = buildEmbedSnippet(CANONICAL, 'en', 'A "quoted" <quiz> & more');

    expect(result?.snippet).not.toContain('<quiz>');
    expect(result?.snippet).toContain('&quot;quoted&quot;');
    expect(result?.snippet).toContain('&lt;quiz&gt;');
    expect(result?.snippet).toContain('&amp; more');
  });

  it('usa el locale pedido para la ruta de embed', () => {
    const result = buildEmbedSnippet('https://quizverse.org/en/quiz/my-quiz', 'en');

    expect(result?.embedUrl).toBe('https://quizverse.org/embed/en/my-quiz');
    expect(result?.snippet).toContain('Play');
  });

  it('respeta la altura pedida y la limita a un rango usable', () => {
    expect(buildEmbedSnippet(CANONICAL, 'es', 'Mi Quiz', 900)?.snippet).toContain('height="900"');
    expect(buildEmbedSnippet(CANONICAL, 'es', 'Mi Quiz', 10)?.snippet).toContain('height="320"');
    expect(buildEmbedSnippet(CANONICAL, 'es', 'Mi Quiz', Number.NaN)?.snippet).toContain(
      'height="720"'
    );
  });

  it('el slug de la URL canónica queda codificado en el iframe y el enlace', () => {
    const result = buildEmbedSnippet('https://quizverse.org/es/quiz/quiz%20raro', 'es', 'Quiz');

    expect(result?.embedUrl).toBe('https://quizverse.org/embed/es/quiz%20raro');
    expect(result?.snippet).toContain('src="https://quizverse.org/embed/es/quiz%20raro"');
    expect(result?.snippet).not.toContain('quiz raro');
  });

  it('devuelve null con una URL inválida', () => {
    expect(buildEmbedSnippet('no-es-una-url', 'es')).toBeNull();
  });
});

describe('InviteBar', () => {
  it('copia el snippet de embed al pulsar «Insertar»', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<InviteBar url={CANONICAL} quizTitle="Mi Quiz" locale="es" labels={labels} />);
    fireEvent.click(screen.getByRole('button', { name: 'Insertar' }));

    await waitFor(() => expect(writeText).toHaveBeenCalledTimes(1));
    const copied = writeText.mock.calls[0][0] as string;
    expect(copied).toContain('<iframe src="https://quizverse.org/embed/es/mi-quiz"');
    expect(copied).toContain('href="https://quizverse.org/es/quiz/mi-quiz"');
    expect(screen.getByRole('link', { name: 'Incrustar este quiz' })).toHaveAttribute(
      'href',
      '/es/widget?q=Mi%20Quiz'
    );
  });

  it('la proyección de cliente para embed elimina is_correct y explanation previas', () => {
    const sanitized = toClientQuiz({
      id: '123e4567-e89b-12d3-a456-426614174000',
      slug: 'mi-quiz',
      title: 'Mi Quiz',
      description: null,
      cover_image_url: null,
      quiz_type: 'trivia',
      difficulty: 'easy',
      language: 'es',
      questions: [
        {
          id: 'q1',
          question: '¿Capital?',
          explanation: 'Santiago es la capital de Chile.',
          options: [
            { id: 'a', text: 'Santiago', is_correct: true },
            { id: 'b', text: 'Lima', is_correct: false },
          ],
        },
      ],
      results: null,
      tags: [],
      estimated_minutes: 2,
      plays_count: 0,
      shares_count: 0,
      avg_score: null,
      likes_count: 0,
      status: 'published',
      is_featured: false,
      is_ai_generated: false,
      published_at: null,
      updated_at: null,
      created_at: '2026-01-01',
    } as Quiz);

    expect(JSON.stringify(sanitized)).not.toContain('is_correct');
    expect(JSON.stringify(sanitized)).not.toContain('explanation');
    expect(JSON.stringify(sanitized)).not.toContain('Santiago es la capital de Chile.');
  });
});
