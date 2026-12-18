import { Fragment } from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { EditorialQuizCard } from '@/components/home/editorial-quiz-card';
import { Breadcrumbs } from '@/components/seo/breadcrumbs';
import { JsonLd } from '@/components/seo/json-ld';
import { dominantCategory, shouldIndexFandomHub } from '@/lib/content/franchise';
import { getFandomAlternateSlug, getFandomHub, type FandomQuizHub } from '@/lib/data/fandom';
import { getSiblingFandomHubs } from '@/lib/data/internal-links';
import { localizeCategory } from '@/lib/i18n/catalog';
import { visibleGamesLabel } from '@/lib/i18n/counts';
import { getDictionary, hasLocale, type Dictionary, type Locale } from '@/lib/i18n/dictionaries';
import { formatMessage } from '@/lib/i18n/format';
import { buildMetadata } from '@/lib/seo/metadata';
import { buildFandomSeoDescription, buildFandomSeoTitle } from '@/lib/seo/fandom-metadata';
import { DEMAND_FANDOM_METADATA_SLUGS } from '@/lib/seo/search-demand';
import {
  breadcrumbNode,
  buildGraph,
  categoryPath,
  faqNode,
  itemListNode,
  quizPath,
  webPageNode,
} from '@/lib/seo/structured-data';

// Igual que el resto de páginas públicas (ver #376): ni cookies(), ni
// headers(), ni searchParams — la página queda cacheable al nivel del layout.
export const revalidate = 3600;

// Sin `generateStaticParams` Next trata la ruta dinámica como totalmente dinámica
// (`no-store`) aunque haya `revalidate`. Devolver [] no prerenderiza nada en el
// build y activa el ISR bajo demanda: cada hub se genera en su primera visita y
// se reutiliza 300 s, como las fichas de quiz.
export function generateStaticParams() {
  return [];
}

type FandomProps = {
  params: Promise<{ locale: string; slug: string }>;
};

const FANDOM_SPOTLIGHTS: Record<string, Record<Locale, { heading: string; body: string }>> = {
  'taylor-swift': {
    en: {
      heading: 'Lyrics, eras and fan trivia',
      body: 'Match iconic lines in our Taylor Swift lyrics quiz, test your memory across album eras from Fearless to Midnights, or take a personality quiz to find which era matches your energy.',
    },
    es: {
      heading: 'Letras, eras y trivia para fans',
      body: 'Adivina la canción en el quiz de letras de Taylor Swift, repasa sus discos de Fearless a Midnights o descubre qué era y energía combinan mejor contigo.',
    },
  },
  disney: {
    en: {
      heading: 'Characters, villains and Disney classics',
      body: 'Find out what Disney character you are, test your memory in the Disney villains quiz, and replay rounds on the 90s Renaissance, classic animations and unforgettable songs.',
    },
    es: {
      heading: 'Personajes, villanos y clásicos de Disney',
      body: 'Descubre qué personaje de Disney eres, pon a prueba tu memoria en la trivia de villanos de Disney y repasa los clásicos, el Renacimiento de los 90 y sus canciones.',
    },
  },
  'harry-potter': {
    en: {
      heading: 'Wands, characters and hard Hogwarts trivia',
      body: 'See which Harry Potter wand chooses you at Ollivanders, find out which Harry Potter character matches your instincts, or challenge yourself with hard Harry Potter quiz questions.',
    },
    es: {
      heading: 'Varitas, personajes y preguntas difíciles de Hogwarts',
      body: 'Descubre qué varita de Harry Potter te elige en Ollivanders, qué personaje de la saga se parece más a ti o supera nuestro quiz difícil de Harry Potter.',
    },
  },
  marvel: {
    en: {
      heading: 'Avengers personality and Marvel trivia',
      body: 'Take the "which Marvel character are you?" personality quiz to see which Avenger fits your style, then test your MCU and comic knowledge with fan trivia.',
    },
    es: {
      heading: 'Personalidad de Vengadores y trivia Marvel',
      body: 'Juega el test «¿qué personaje de Marvel eres?» para descubrir qué Vengador va contigo y demuestra cuánto sabes del universo Marvel en nuestras trivias.',
    },
  },
  'lord-of-the-rings': {
    en: {
      heading: 'Middle-earth personality and Tolkien trivia',
      body: 'Take the Lord of the Rings personality quiz to see whether you walk like Aragorn, Gandalf, Frodo, Samwise, Legolas or Galadriel, or test your Middle-earth lore.',
    },
    es: {
      heading: 'Personalidad en la Tierra Media y trivia de Tolkien',
      body: 'Haz el test de personalidad de El Señor de los Anillos para saber si eres Aragorn, Gandalf, Frodo, Sam, Legolas o Galadriel, o pon a prueba tu memoria de la trilogía.',
    },
  },
  'el-senor-de-los-anillos': {
    en: {
      heading: 'Middle-earth personality and Tolkien trivia',
      body: 'Take the Lord of the Rings personality quiz to see whether you walk like Aragorn, Gandalf, Frodo, Samwise, Legolas or Galadriel, or test your Middle-earth lore.',
    },
    es: {
      heading: 'Personalidad en la Tierra Media y trivia de Tolkien',
      body: 'Haz el test de personalidad de El Señor de los Anillos para saber si eres Aragorn, Gandalf, Frodo, Sam, Legolas o Galadriel, o pon a prueba tu memoria de la trilogía.',
    },
  },
  bleach: {
    en: {
      heading: 'Soul Society, Zanpakuto and Espada rounds',
      body: 'Play the Bleach anime quiz covering Ichigo, the Gotei 13 captains, Bankai releases and the Espada, or match your personality to a Soul Reaper.',
    },
    es: {
      heading: 'Sociedad de Almas, Zanpakuto y Espada',
      body: 'Juega el quiz de anime Bleach sobre Ichigo, los capitanes del Gotei 13, los Bankai y los Espada, o descubre qué personaje de Bleach eres.',
    },
  },
};

function fandomPath(locale: Locale, slug: string): string {
  return `/${locale}/fandom/${slug}`;
}

function fandomTitle(dictionary: Dictionary, name: string): string {
  return formatMessage(dictionary.fandom.title, { name });
}

function typesLabel(hub: FandomQuizHub, dictionary: Dictionary): string {
  const types = new Set(hub.quizzes.map((quiz) => quiz.quiz_type));
  if (types.size === 1) {
    if (types.has('trivia')) return dictionary.fandom.typesTrivia;
    if (types.has('personality')) return dictionary.fandom.typesPersonality;
  }
  return dictionary.fandom.typesMixed;
}

function fandomFaqItems(
  hub: FandomQuizHub,
  dictionary: Dictionary,
  typeLabel: string
): Array<{ question: string; answer: string }> {
  const vars = { count: hub.quizzes.length, name: hub.name, types: typeLabel };
  return [
    {
      question: formatMessage(dictionary.fandom.faqTypesQuestion, vars),
      answer: formatMessage(dictionary.fandom.faqTypesAnswer, vars),
    },
    {
      question: formatMessage(dictionary.fandom.faqFreeQuestion, vars),
      answer: formatMessage(dictionary.fandom.faqFreeAnswer, vars),
    },
    {
      question: formatMessage(dictionary.fandom.faqShareQuestion, vars),
      answer: formatMessage(dictionary.fandom.faqShareAnswer, vars),
    },
  ];
}

/**
 * Párrafo honesto por plantilla: número, tipos de quiz y categoría
 * dominante. También sirve de meta description (buildMetadata la recorta).
 */
function fandomIntro(hub: FandomQuizHub, dictionary: Dictionary, locale: Locale): string {
  const types = typesLabel(hub, dictionary);
  const category = dominantCategory(hub.quizzes);
  if (!category) {
    return formatMessage(dictionary.fandom.introNoCategory, {
      count: hub.quizzes.length,
      name: hub.name,
      types,
    });
  }
  return formatMessage(dictionary.fandom.intro, {
    count: hub.quizzes.length,
    name: hub.name,
    types,
    category: localizeCategory({ id: category.slug, ...category }, locale)?.name ?? category.name,
  });
}

function notFoundMetadata(locale: string): Metadata {
  return { title: locale === 'es' ? 'Página no encontrada' : 'Page not found' };
}

export async function generateMetadata({ params }: FandomProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) return {};
  const [hub, alternateSlug, dictionary] = await Promise.all([
    getFandomHub(locale, slug),
    getFandomAlternateSlug(locale, slug),
    getDictionary(locale),
  ]);
  // El notFound() se lanza en la página, no aquí (ver quiz/[slug]/page.tsx).
  if (!hub) return notFoundMetadata(locale);

  const other: Locale = locale === 'es' ? 'en' : 'es';
  const typeLabel = typesLabel(hub, dictionary);
  const useDemandSeo = DEMAND_FANDOM_METADATA_SLUGS.has(slug);
  return buildMetadata({
    title: useDemandSeo
      ? buildFandomSeoTitle({ name: hub.name, quizCount: hub.quizzes.length, locale })
      : fandomTitle(dictionary, hub.name),
    description: useDemandSeo
      ? buildFandomSeoDescription({
          name: hub.name,
          quizCount: hub.quizzes.length,
          typeLabel,
          locale,
        })
      : fandomIntro(hub, dictionary, locale),
    path: fandomPath(locale, slug),
    // Solo hay hreflang cuando la misma franquicia tiene hub en el otro idioma.
    alternatePath: alternateSlug ? fandomPath(other, alternateSlug) : null,
    locale,
    noindex: !shouldIndexFandomHub(hub),
    follow: true,
  });
}

export default async function LocalizedFandomPage({ params }: FandomProps) {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) notFound();
  const hub = await getFandomHub(locale, slug);
  if (!hub) notFound();

  const category = dominantCategory(hub.quizzes);
  const [dictionary, siblingFandoms] = await Promise.all([
    getDictionary(locale),
    getSiblingFandomHubs(locale, slug, category?.slug ?? null, 8),
  ]);
  const quizzes = hub.quizzes.map((quiz) => ({
    ...quiz,
    category: localizeCategory(quiz.category ?? null, locale),
  }));
  const title = fandomTitle(dictionary, hub.name);
  const intro = fandomIntro(hub, dictionary, locale);
  const typeLabel = typesLabel(hub, dictionary);
  const faqItems = DEMAND_FANDOM_METADATA_SLUGS.has(slug)
    ? fandomFaqItems(hub, dictionary, typeLabel)
    : [];
  const path = fandomPath(locale, slug);
  const categoryName = category
    ? (localizeCategory({ id: category.slug, ...category }, locale)?.name ?? category.name)
    : null;
  const spotlight = FANDOM_SPOTLIGHTS[slug]?.[locale] ?? null;

  return (
    <div className="arcade-wrap arcade-page arcade-category">
      <JsonLd
        data={buildGraph([
          webPageNode(path, locale, title),
          breadcrumbNode([
            { name: locale === 'es' ? 'Inicio' : 'Home', path: `/${locale}` },
            { name: dictionary.common.explore, path: `/${locale}/quiz` },
            { name: title, path },
          ]),
          itemListNode(
            quizzes
              .slice(0, 24)
              .map((quiz) => ({ name: quiz.title, path: quizPath(locale, quiz.slug) })),
            locale,
            title
          ),
          faqNode(faqItems),
        ])}
      />
      <Breadcrumbs
        locale={locale}
        items={[
          { name: locale === 'es' ? 'Inicio' : 'Home', href: `/${locale}` },
          { name: dictionary.common.explore, href: `/${locale}/quiz` },
          { name: title },
        ]}
      />
      <section className="arcade-category-hero">
        <span className="arcade-live">{dictionary.fandom.eyebrow}</span>
        <h1>{title}</h1>
        <p>{intro}</p>
        <p className="text-text-secondary mt-3 text-sm leading-6">{dictionary.fandom.fanNotice}</p>
        <strong>{visibleGamesLabel(quizzes.length, locale)}</strong>
      </section>
      <section className="surface-panel mt-8 p-6" aria-labelledby="fandom-formats">
        <h2 id="fandom-formats" className="text-text-primary text-2xl font-semibold">
          {spotlight ? spotlight.heading : dictionary.fandom.formatTitle}
        </h2>
        <p className="text-text-secondary mt-3 max-w-3xl text-sm leading-6">
          {spotlight ? spotlight.body : dictionary.fandom.formatBody}
        </p>
        <p className="text-text-muted mt-3 text-sm font-medium">{dictionary.fandom.trustLine}</p>
      </section>
      <div className="arcade-grid">
        {quizzes.map((quiz, index) => (
          <EditorialQuizCard
            key={quiz.slug}
            quiz={quiz}
            locale={locale}
            index={index}
            extraMeta={
              quiz.quiz_type === 'personality'
                ? dictionary.fandom.recommendationPersonality
                : dictionary.fandom.recommendationTrivia
            }
          />
        ))}
      </div>
      {faqItems.length > 0 ? (
        <section className="arcade-related" aria-labelledby="fandom-faq">
          <div className="arcade-section-head">
            <h2 id="fandom-faq">{dictionary.fandom.faqTitle}</h2>
          </div>
          {faqItems.map((item) => (
            <Fragment key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </Fragment>
          ))}
        </section>
      ) : null}
      {siblingFandoms.length > 0 ? (
        <section className="arcade-related" aria-labelledby="related-fandoms">
          <div className="arcade-section-head">
            <h2 id="related-fandoms">
              {locale === 'es' ? 'Más hubs de fandom' : 'More fandom hubs'}
            </h2>
          </div>
          <nav className="arcade-filters" aria-labelledby="related-fandoms">
            {siblingFandoms.map((item) => (
              <Link key={item.slug} prefetch={false} href={fandomPath(locale, item.slug)}>
                {item.name}
              </Link>
            ))}
          </nav>
        </section>
      ) : null}
      {category ? (
        <section className="arcade-related">
          <Link
            href={categoryPath(locale, category.slug)}
            className="arcade-back mt-6 inline-block"
          >
            {formatMessage(dictionary.fandom.categoryLink, {
              category: categoryName ?? category.name,
            })}{' '}
            ↗
          </Link>
        </section>
      ) : null}
    </div>
  );
}
