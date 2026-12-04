import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDailyChallenge } from '@/lib/data/daily-quiz';
import { hasLocale } from '@/lib/i18n/dictionaries';
import { localizeHref } from '@/lib/i18n/navigation';
import { toClientQuiz } from '@/lib/quiz/answer-key';
import { buildMetadata } from '@/lib/seo/metadata';
import { dailyOgImage } from '@/lib/seo/site';
import { DailyPlayer } from '@/components/daily/daily-player';
import { EditorialEmptyState } from '@/components/home/app-placeholders';
import type { Locale } from '@/lib/i18n/dictionaries';

/**
 * El quiz del día: cinco preguntas de trivia iguales para todos en el idioma,
 * resultado compartible en emojis y racha por dispositivo. La página es
 * indexable y cacheable: el copy es estable (no lista preguntas del día) y lo
 * que depende del jugador — si ya jugó, su racha — se resuelve en el cliente
 * desde localStorage.
 */
const COPY: Record<
  Locale,
  {
    title: string;
    description: string;
    emptyTitle: string;
    emptyBody: string;
    emptyCta: string;
    guideHeading: string;
    guideBody: string;
    moreHeading: string;
    links: Array<{ href: string; label: string }>;
  }
> = {
  es: {
    title: 'El quiz rápido de hoy — Trivia diaria gratis',
    description:
      'Un quiz corto elegido para hoy: cinco preguntas de trivia diaria de cultura general con respuestas al instante. El mismo reto para todo el mundo, sin registro.',
    emptyTitle: 'Hoy no hay reto.',
    emptyBody:
      'Todavía no hay trivia publicada para armar el reto diario. Explora el catálogo mientras tanto.',
    emptyCta: 'Explorar quizzes',
    guideHeading: 'Cómo funciona la trivia diaria de QuizVerse',
    guideBody:
      'Cada día seleccionamos cinco preguntas verificadas de cultura general, cine, historia, deportes o geografía. Respondes gratis sin crear cuenta, ves la corrección al momento, mantienes tu racha diaria y puedes compartir tu resultado sin spoilers.',
    moreHeading: 'Sigue entrenando para tu próximo pub quiz',
    links: [
      { href: '/category/trivia', label: 'Trivias y Pub Quizzes' },
      { href: '/category/geography', label: 'Geografía y Mapa de Europa' },
      { href: '/category/history', label: 'Historia' },
      { href: '/category/sports', label: 'Deportes' },
      { href: '/category/personality', label: 'Tests de Personalidad' },
    ],
  },
  en: {
    title: "Today's Quick Quiz — Free Daily General Knowledge Trivia",
    description:
      'Play today’s free daily trivia game online: five general knowledge quiz questions with instant answers, the same challenge for everyone and no signup required.',
    emptyTitle: 'No challenge today.',
    emptyBody:
      'There is no published trivia to build today’s challenge yet. Browse the catalog meanwhile.',
    emptyCta: 'Browse quizzes',
    guideHeading: 'How QuizVerse daily trivia works',
    guideBody:
      'Every day we serve five verified general knowledge questions — a crisp daily warm-up for UK pub quiz fans and casual trivia players alike. Play free without an account, get instant answers, build your daily streak and share a spoiler-free emoji score.',
    moreHeading: 'Keep playing more trivia and pub quizzes',
    links: [
      { href: '/category/trivia', label: 'Trivia & UK Pub Quizzes' },
      { href: '/category/geography', label: 'Geography Quizzes' },
      { href: '/category/history', label: 'Pub History Quizzes' },
      { href: '/category/sports', label: 'Sports Pub Quizzes' },
      { href: '/category/personality', label: 'Personality Quizzes' },
    ],
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const copy = COPY[locale];
  return buildMetadata({
    title: copy.title,
    description: copy.description,
    path: `/${locale}/daily`,
    alternatePath: `/${locale === 'es' ? 'en' : 'es'}/daily`,
    locale,
    image: dailyOgImage(locale),
  });
}

export default async function LocalizedDailyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const copy = COPY[locale];

  const challenge = await getDailyChallenge(locale);

  return (
    <div className="arcade-wrap arcade-page">
      {challenge ? (
        <DailyPlayer
          // La clave nunca cruza al navegador: toClientQuiz la quita igual
          // que en /play. El veredicto sale de /api/quiz/reveal y el marcador
          // final lo recalcula submitDailyResult en el servidor.
          quiz={toClientQuiz({ ...challenge.quiz, questions: challenge.questions })}
          locale={locale}
          challengeNumber={challenge.challengeNumber}
          dayKey={challenge.dayKey}
        />
      ) : (
        <EditorialEmptyState
          eyebrow={copy.title}
          title={copy.emptyTitle}
          body={copy.emptyBody}
          primaryHref={localizeHref(locale, '/quiz')}
          primaryLabel={copy.emptyCta}
        />
      )}
      <section className="arcade-related mt-12" aria-labelledby="daily-guide">
        <div className="arcade-section-head">
          <h2 id="daily-guide">{copy.guideHeading}</h2>
        </div>
        <p className="text-text-secondary max-w-2xl leading-7">{copy.guideBody}</p>
        <div className="arcade-section-head mt-8">
          <h3>{copy.moreHeading}</h3>
        </div>
        <nav className="arcade-filters" aria-label={copy.moreHeading}>
          {copy.links.map((item) => (
            <Link key={item.href} prefetch={false} href={localizeHref(locale, item.href)}>
              {item.label}
            </Link>
          ))}
        </nav>
      </section>
    </div>
  );
}
