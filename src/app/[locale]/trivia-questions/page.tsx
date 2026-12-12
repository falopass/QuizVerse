import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/seo/breadcrumbs';
import { JsonLd } from '@/components/seo/json-ld';
import { hasLocale } from '@/lib/i18n/dictionaries';
import { buildMetadata } from '@/lib/seo/metadata';
import {
  breadcrumbNode,
  buildGraph,
  faqNode,
  itemListNode,
  quizPath,
  webPageNode,
} from '@/lib/seo/structured-data';
import { rounds } from './rounds';

type Props = { params: Promise<{ locale: string }> };

const copy = {
  en: {
    title: '20 general knowledge trivia questions and answers',
    description:
      'Host a free quiz night with 20 trivia questions and answers in four rounds. Reveal each answer, keep score, then play the full quizzes online.',
    social: 'Four rounds, 20 trivia questions. Open each answer when everyone has made a guess.',
    intro:
      'These 20 general knowledge questions cover everyday facts, geography, planets and history. Read each question aloud and give everyone a chance to answer before opening it. Award one point for each correct answer. With five questions per round, a perfect score is 20.',
    source:
      'QuizVerse selected five questions from each of the four quizzes below. The full games include these questions.',
    faq: [
      {
        question: 'What is a trivia question?',
        answer:
          'A trivia question asks for a fact you can check, such as the capital of Canada. The answer is Ottawa. A personality quiz works differently because it asks about your preferences.',
      },
      {
        question: 'What are some good family trivia questions?',
        answer:
          'Start with a familiar clue, like the planet nicknamed the Red Planet. Then try a question about a place, a book or a date. Let a different player read each round so everyone gets a turn.',
      },
    ],
  },
  es: {
    title: '20 preguntas de cultura general con respuestas',
    description:
      'Juega con 20 preguntas de cultura general y sus respuestas. Elige una de cuatro rondas, descubre cada solución y sigue con el quiz completo gratis.',
    social: 'Juega cuatro rondas de cultura general. Abre cada respuesta cuando quieras.',
    intro:
      'Estas 20 preguntas de cultura general se reparten entre conocimientos básicos, geografía, planetas e historia. Lee cada pregunta en voz alta y espera a que todos respondan antes de abrir la solución. Cada acierto vale un punto. Hay cinco preguntas por ronda y puedes sumar hasta 20 puntos.',
    source:
      'QuizVerse seleccionó cinco preguntas de cada uno de los cuatro quizzes de la tabla. Los juegos completos incluyen esas preguntas.',
    faq: [
      {
        question: '¿Qué es una pregunta de trivia?',
        answer:
          'Es una pregunta sobre un dato que puedes comprobar, como la capital de Canadá. La respuesta es Ottawa. En un test de personalidad, en cambio, respondes según tus preferencias.',
      },
      {
        question: '¿Qué preguntas de cultura general sirven para jugar en familia?',
        answer:
          'Empieza por una pista conocida, como el apodo del planeta rojo. Luego alterna preguntas sobre lugares, libros y fechas. Cambien de lector en cada ronda para que todos puedan participar.',
      },
    ],
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const { title, description, social } = copy[locale];
  const meta = buildMetadata({
    locale,
    title,
    description,
    path: `/${locale}/trivia-questions`,
    alternatePath: `/${locale === 'es' ? 'en' : 'es'}/trivia-questions`,
  });
  return { ...meta, openGraph: { ...meta.openGraph, description: social } };
}

export default async function TriviaQuestionsPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  const es = locale === 'es';
  const text = copy[locale];
  const path = `/${locale}/trivia-questions`;
  const crumbs = [
    { name: es ? 'Inicio' : 'Home', path: `/${locale}` },
    { name: 'Trivia', path: `/${locale}/category/trivia` },
    { name: text.title, path },
  ];
  const games = rounds[locale].map((round) => ({
    name: round.topic,
    path: quizPath(locale, round.slug),
  }));

  return (
    <div className="arcade-wrap arcade-page">
      <JsonLd
        data={buildGraph([
          webPageNode(path, locale, text.title),
          breadcrumbNode(crumbs),
          itemListNode(games, locale),
          faqNode(text.faq),
        ])}
      />
      <Breadcrumbs
        locale={locale}
        items={crumbs.map((item) => ({ name: item.name, href: item.path }))}
      />
      <header className="arcade-category-hero">
        <h1>{text.title}</h1>
        <p>{text.intro}</p>
      </header>
      <div className="mx-auto max-w-3xl">
        <table className="w-full text-left">
          <caption className="py-4 text-left">{text.source}</caption>
          <thead>
            <tr>
              <th scope="col">{es ? 'Ronda' : 'Round'}</th>
              <th scope="col">{es ? 'Aquí' : 'Here'}</th>
              <th scope="col">{es ? 'Juego completo' : 'Full game'}</th>
            </tr>
          </thead>
          <tbody>
            {rounds[locale].map((round) => (
              <tr key={round.slug} className="border-border-subtle border-t">
                <th scope="row" className="py-3 pr-2">
                  <a href={`#${round.slug}`} className="underline">
                    {round.topic}
                  </a>
                </th>
                <td className="pr-2">{round.cards.length}</td>
                <td>
                  <Link
                    href={quizPath(locale, round.slug)}
                    aria-label={`${round.topic} · ${round.total} ${es ? 'preguntas' : 'questions'}`}
                    className="text-accent-primary underline"
                  >
                    {round.total} {es ? 'preguntas' : 'questions'} ↗
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rounds[locale].map((round, index) => (
          <section key={round.slug} id={round.slug} className="surface-panel mt-8 p-5">
            <h2 className="font-display mb-3 text-2xl font-bold">
              {index + 1}. {round.topic}
            </h2>
            {round.cards.map(([question, answer]) => (
              <details key={question} className="border-border-subtle border-t py-1">
                <summary className="cursor-pointer py-3">{question}</summary>
                <p className="text-accent-primary pb-3 font-semibold">{answer}</p>
              </details>
            ))}
          </section>
        ))}
        <section className="my-10">
          <h2 className="font-display text-2xl font-bold">
            {es ? 'Cómo jugar en grupo' : 'Hosting a quiz night'}
          </h2>
          {text.faq.map(({ question, answer }) => (
            <div key={question} className="mt-5">
              <h3 className="font-semibold">{question}</h3>
              <p className="text-text-secondary mt-2">{answer}</p>
            </div>
          ))}
          <p className="text-text-muted mt-6 text-sm">
            <Link className="underline" href={`/${locale}/about`}>
              QuizVerse
            </Link>{' '}
            · {es ? 'Revisión del catálogo' : 'Catalog review'} · <time>2026-12-12</time>
          </p>
        </section>
      </div>
    </div>
  );
}
