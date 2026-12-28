import Link from 'next/link';
import { notFound } from 'next/navigation';
import { z } from 'zod';
import { EditorialQuizCard } from '@/components/home/editorial-quiz-card';
import { Breadcrumbs } from '@/components/seo/breadcrumbs';
import { JsonLd } from '@/components/seo/json-ld';
import { ReportButton } from '@/components/shared/report-button';
import { LikeButton } from '@/components/shared/like-button';
import { AdSlot } from '@/components/shared/ad-slot';
import { QuizComments } from '@/components/quiz/quiz-comments';
import { OutdatedQuestionsNotice } from '@/components/quiz/outdated-questions-notice';
import { QuizHostSheet } from '@/components/quiz/quiz-host-sheet';
import { PersonalityEntertainmentNotice } from '@/components/quiz/personality-entertainment-notice';
import { InviteBar } from '@/components/shared/invite-bar';
import { QuizCoverArt } from '@/components/shared/quiz-cover-art';
import { getPublishedQuizzes, getQuizBySlug, getRelatedQuizzesBySlug } from '@/lib/data/public';
import { getQuizFandom } from '@/lib/data/fandom';
import {
  getPublishedQuizCounterpart,
  getQuizCategoryNeighbors,
  getQuizClusterBlock,
} from '@/lib/data/internal-links';
import { getStockCoverEntry } from '@/lib/data/stock-cover-manifest';
import { formatReviewDate, getYearReview2026 } from '@/lib/data/year-review-2026';
import { LAUNCH_QUIZZES } from '@/lib/data/launch-catalog';
import { buildHostRounds } from '@/lib/quiz/host-sheet';
import { getOutdatedQuestionsKind } from '@/lib/quiz/outdated-questions';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { getLocaleFromParam } from '@/lib/i18n/server';
import { localizeHref } from '@/lib/i18n/navigation';
import { formatMessage } from '@/lib/i18n/format';
import {
  getLocalizedDifficultyLabel,
  getLocalizedLanguageLabel,
  getLocalizedTypeLabel,
  localizeCategory,
  localizeQuizCategory,
} from '@/lib/i18n/catalog';
import { clampDescription } from '@/lib/seo/metadata';
import { findQuizCluster } from '@/lib/seo/quiz-clusters';
import { buildQuizQuickAnswers } from '@/lib/seo/quiz-quick-answers';
import { SITE_URL, absoluteUrl, quizOgImage } from '@/lib/seo/site';
import {
  breadcrumbNode,
  buildGraph,
  categoryPath,
  faqNode,
  quizNode,
  quizPath,
  webPageNode,
} from '@/lib/seo/structured-data';

interface QuizDetailPageProps {
  params: Promise<{ locale?: string; slug: string }>;
}

/** How much of the quiz we preview. Enough to be useful, short enough to keep the page fast. */
const PREVIEW_QUESTIONS = 3;
const PREVIEW_RESULTS = 6;

export async function generateQuizDetailStaticParams() {
  try {
    const quizzes = await getPublishedQuizzes(80);
    return quizzes.map((quiz) => ({ slug: quiz.slug }));
  } catch {
    return LAUNCH_QUIZZES.map((quiz) => ({ slug: quiz.slug }));
  }
}

export async function QuizDetailPage({ params }: QuizDetailPageProps) {
  const { slug, locale: localeParam } = await params;
  const locale = getLocaleFromParam(localeParam);
  const dictionary = await getDictionary(locale);
  // PERF-10: los relacionados se resuelven en paralelo con la ficha, con una
  // sonda de una columna que solo necesita el slug (la ficha espera a
  // normalizar el quiz completo). Así la segunda consulta no suma al TTFB.
  const [stored, related, fandom] = await Promise.all([
    getQuizBySlug(slug, locale),
    getRelatedQuizzesBySlug(slug, locale),
    getQuizFandom(locale, slug),
  ]);
  if (!stored) notFound();

  // Category names are localized for display, breadcrumbs and JSON-LD.
  const quiz = localizeQuizCategory(stored, locale);
  const stockCover = getStockCoverEntry(quiz.slug);
  const fandomSiblingSlugs = fandom
    ? fandom.quizzes
        .filter((item) => item.slug !== quiz.slug)
        .slice(0, 4)
        .map((item) => item.slug)
    : [];
  // Clúster temático GSC (anime, cultura pop 2026, pareja, dinero…): solo las
  // fichas que pertenecen a uno piden el bloque y el par traducido publicado.
  const [clusterBlock, counterpart] = findQuizCluster(quiz.slug, locale)
    ? await Promise.all([
        getQuizClusterBlock(locale, quiz.slug),
        getPublishedQuizCounterpart(locale, quiz.slug),
      ])
    : [null, null];
  const neighbors = await getQuizCategoryNeighbors(locale, quiz.slug, quiz.category?.slug ?? null, [
    quiz.slug,
    ...fandomSiblingSlugs,
    ...related.slice(0, 3).map((item) => item.slug),
    ...(clusterBlock?.links.map((item) => item.slug) ?? []),
  ]);
  // Respuestas *answer-first* derivadas de datos reales; el mismo texto viaja
  // visible y en un único FAQPage, solo en fichas de clúster.
  const quickAnswers = clusterBlock
    ? buildQuizQuickAnswers(
        {
          title: quiz.title,
          quizType: quiz.quiz_type,
          questionCount: quiz.questions.length,
          estimatedMinutes: quiz.estimated_minutes,
          resultTitles: quiz.results?.map((result) => result.title) ?? [],
          translatedTitle: counterpart?.title ?? null,
        },
        locale
      )
    : [];

  const es = locale === 'es';
  const typeSlug =
    quiz.quiz_type === 'trivia' || quiz.quiz_type === 'personality' ? quiz.quiz_type : null;
  const parent = typeSlug
    ? {
        name: getLocalizedTypeLabel(quiz.quiz_type, locale),
        href: `/${locale}/category/${typeSlug}`,
      }
    : quiz.category
      ? { name: quiz.category.name, href: categoryPath(locale, quiz.category.slug) }
      : null;

  const trail: Array<{ name: string; href?: string }> = [
    { name: es ? 'Inicio' : 'Home', href: `/${locale}` },
    { name: dictionary.common.explore, href: `/${locale}/quiz` },
    ...(parent ? [parent] : []),
    { name: quiz.title },
  ];

  const canonicalPath = quizPath(locale, quiz.slug);
  const questions = quiz.questions.slice(0, PREVIEW_QUESTIONS);
  const results = quiz.results?.slice(0, PREVIEW_RESULTS) ?? [];
  const difficultyLabel = getLocalizedDifficultyLabel(quiz.difficulty, locale);
  const isTrivia = quiz.quiz_type === 'trivia';
  const outdatedKind = getOutdatedQuestionsKind(quiz.slug, quiz.questions);
  // Solo trivias, y nunca para imprimir preguntas que sabemos incorrectas.
  const hostRounds = isTrivia && !outdatedKind ? buildHostRounds(quiz.questions, locale) : [];
  const yearReview = getYearReview2026(quiz.slug);

  return (
    <div className="arcade-wrap arcade-page arcade-detail-page">
      <JsonLd
        data={buildGraph([
          {
            ...webPageNode(canonicalPath, locale, quiz.title),
            mainEntity: { '@id': `${absoluteUrl(canonicalPath)}#quiz` },
          },
          quizNode({
            quiz,
            locale,
            category: quiz.category ?? null,
            description: clampDescription(quiz.description),
            imageUrl: quizOgImage(locale, quiz.slug),
          }),
          breadcrumbNode(
            trail.map((item) => ({ name: item.name, path: item.href ?? canonicalPath }))
          ),
          faqNode(quickAnswers),
        ])}
      />
      <Breadcrumbs items={trail} locale={locale} className="arcade-detail-trail mb-6" />
      <section className="arcade-detail">
        <div>
          <QuizCoverArt
            quiz={quiz}
            locale={locale}
            decorative
            showTitle={false}
            className="arcade-detail-art"
            priorityLabel=""
          />
          {stockCover && quiz.cover_image_url?.startsWith('/stock-covers/') && (
            // Crédito verificable: autor y página de origen enlazados desde
            // el manifest (Pexels/Pixabay piden atribución visible).
            <p className="arcade-attribution qv8-credit">
              {es ? 'Foto' : 'Photo'}
              {stockCover.photographer ? (
                <>
                  {es ? ' de ' : ' by '}
                  {stockCover.photographer_url ? (
                    <a href={stockCover.photographer_url} rel="noopener noreferrer" target="_blank">
                      {stockCover.photographer}
                    </a>
                  ) : (
                    stockCover.photographer
                  )}
                </>
              ) : null}
              {es ? ' en ' : ' on '}
              <a href={stockCover.source_url} rel="noopener noreferrer" target="_blank">
                {stockCover.provider === 'pixabay' ? 'Pixabay' : 'Pexels'}
              </a>
            </p>
          )}
        </div>
        <div className="arcade-detail-copy">
          <Link href={localizeHref(locale, '/quiz')} className="arcade-back">
            {dictionary.arcade.backGames}
          </Link>
          <h1>{quiz.title}</h1>
          <p>{quiz.description}</p>
          {quiz.quiz_type === 'personality' ? (
            <PersonalityEntertainmentNotice locale={locale} />
          ) : null}
          {outdatedKind ? (
            <OutdatedQuestionsNotice
              kind={outdatedKind}
              locale={locale}
              factsHref={yearReview ? '#year-review-2026' : undefined}
            />
          ) : null}
          {quiz.creator ? (
            <p className="arcade-attribution">
              {es ? 'por' : 'by'}{' '}
              <Link
                href={localizeHref(locale, `/profile/${encodeURIComponent(quiz.creator.username)}`)}
                className="text-accent-primary underline-offset-2 hover:underline"
              >
                @{quiz.creator.username}
              </Link>
            </p>
          ) : null}
          <div className="arcade-detail-actions flex flex-wrap items-center gap-4">
            <Link
              href={localizeHref(locale, `/quiz/${quiz.slug}/play?mode=classic`)}
              className="arcade-button arcade-button-lime arcade-start"
            >
              {dictionary.arcade.startPlaying} <span>↗</span>
            </Link>
            {/* Los quizzes del catálogo de respaldo (`launch-*`) no existen en
                la DB: sin fila no hay like que guardar. */}
            {z.string().uuid().safeParse(quiz.id).success && (
              <LikeButton
                quizId={quiz.id}
                locale={locale}
                detailPath={canonicalPath}
                initialCount={quiz.likes_count}
              />
            )}
          </div>
          <dl className="arcade-facts">
            <div>
              <dt>{dictionary.arcade.gameType}</dt>
              <dd>{getLocalizedTypeLabel(quiz.quiz_type, locale)}</dd>
            </div>
            <div>
              <dt className="capitalize">{dictionary.common.questionsShort}</dt>
              <dd>{quiz.questions.length}</dd>
            </div>
            <div>
              <dt>{dictionary.arcade.time}</dt>
              <dd>{quiz.estimated_minutes} min</dd>
            </div>
            <div>
              <dt>{dictionary.arcade.language}</dt>
              <dd>{getLocalizedLanguageLabel(quiz.language, locale)}</dd>
            </div>
            {isTrivia && (
              <div>
                <dt>{es ? 'Dificultad' : 'Difficulty'}</dt>
                <dd>{difficultyLabel}</dd>
              </div>
            )}
            {quiz.category && (
              <div>
                <dt>{es ? 'Categoría' : 'Category'}</dt>
                <dd>
                  <Link
                    href={categoryPath(locale, quiz.category.slug)}
                    className="text-accent-primary underline-offset-2 hover:underline"
                  >
                    {quiz.category.name}
                  </Link>
                </dd>
              </div>
            )}
            {quiz.plays_count > 0 && (
              <div>
                <dt>{es ? 'Partidas' : 'Plays'}</dt>
                <dd>{quiz.plays_count.toLocaleString(es ? 'es-ES' : 'en-US')}</dd>
              </div>
            )}
          </dl>
          <div className="arcade-report">
            <ReportButton quizId={quiz.id} quizSlug={quiz.slug} locale={locale} />
          </div>
          <InviteBar
            url={`${SITE_URL}${canonicalPath}`}
            quizTitle={quiz.title}
            locale={locale}
            labels={{
              invite: dictionary.arcade.invite,
              inviteBody: dictionary.arcade.inviteBody,
              copyInvite: dictionary.arcade.copyInvite,
              copied: dictionary.arcade.copied,
            }}
          />
        </div>
      </section>

      <AdSlot placement="detail" locale={locale} />

      {questions.length > 0 && (
        <section className="arcade-related" aria-labelledby="inside-quiz">
          <div className="arcade-section-head">
            <h2 id="inside-quiz">{es ? 'Dentro del quiz' : 'Inside the quiz'}</h2>
            <p>
              {es
                ? `Las primeras ${questions.length} preguntas reales de ${quiz.title}${/[.?!]$/.test(quiz.title) ? '' : '.'}`
                : `The first ${questions.length} real questions in ${quiz.title}${/[.?!]$/.test(quiz.title) ? '' : '.'}`}
            </p>
          </div>
          <ol className="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
            {questions.map((question, index) => (
              <li
                key={question.id ?? index}
                className="border-border-subtle bg-bg-secondary rounded-[4px] border p-5"
              >
                <span className="text-accent-primary text-[10px] font-semibold">
                  {String(index + 1).padStart(2, '0')} / {quiz.questions.length}
                </span>
                <p className="text-text-primary mt-2 text-base leading-snug font-semibold">
                  {question.question}
                </p>
                {question.options.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {question.options.slice(0, 4).map((option, optionIndex) => (
                      <li
                        key={option.id ?? optionIndex}
                        className="border-border-subtle text-text-secondary rounded-full border px-3 py-1 text-xs"
                      >
                        {option.text}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </section>
      )}

      <QuizHostSheet
        title={quiz.title}
        locale={locale}
        typeLabel={getLocalizedTypeLabel(quiz.quiz_type, locale)}
        difficultyLabel={difficultyLabel}
        questionCount={quiz.questions.length}
        estimatedMinutes={quiz.estimated_minutes}
        quizUrl={`${SITE_URL}${canonicalPath}`}
        practiceHref={localizeHref(locale, `/quiz/${quiz.slug}/play?mode=practice`)}
        rounds={hostRounds}
      />

      {yearReview && (
        <section className="arcade-related qv-year-review" aria-labelledby="year-review-2026">
          <div className="arcade-section-head">
            <h2 id="year-review-2026">{yearReview.heading[locale]}</h2>
            <p>{yearReview.intro[locale]}</p>
          </div>
          <div className="qv-year-review-table-wrap">
            <table className="qv-year-review-table">
              <thead>
                <tr>
                  <th scope="col">{es ? 'Fecha' : 'Date'}</th>
                  <th scope="col">{es ? 'Área' : 'Category'}</th>
                  <th scope="col">{es ? 'Hecho verificado' : 'Verified fact'}</th>
                  <th scope="col">{es ? 'Fuente' : 'Source'}</th>
                </tr>
              </thead>
              <tbody>
                {yearReview.entries.map((entry) => (
                  <tr key={`${entry.date}-${entry.sourceLabel}`}>
                    <td className="whitespace-nowrap">{formatReviewDate(entry.date, locale)}</td>
                    <td className="whitespace-nowrap">{entry.category[locale]}</td>
                    <td>{entry.fact[locale]}</td>
                    <td>
                      <a href={entry.sourceUrl} rel="noopener noreferrer" target="_blank">
                        {entry.sourceLabel}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="qv-year-review-outlook">
            <h3>{yearReview.outlookHeading[locale]}</h3>
            <ul>
              {yearReview.outlookItems.map((item) => (
                <li key={item.sourceUrl}>
                  <strong>{formatReviewDate(item.date, locale)}</strong> · {item.fact[locale]}{' '}
                  <a href={item.sourceUrl} rel="noopener noreferrer" target="_blank">
                    ({item.sourceLabel})
                  </a>
                </li>
              ))}
            </ul>
            <p className="qv-year-review-verified">
              {es
                ? `Datos comprobados el ${formatReviewDate(yearReview.verifiedOn, locale, 'long')}.`
                : `Facts checked on ${formatReviewDate(yearReview.verifiedOn, locale, 'long')}.`}
            </p>
          </div>
        </section>
      )}

      {results.length > 0 && (
        <section className="arcade-related" aria-labelledby="possible-results">
          <div className="arcade-section-head">
            <h2 id="possible-results">{es ? 'Resultados posibles' : 'Possible results'}</h2>
            <p>
              {es
                ? `Te puede tocar cualquiera de estos ${quiz.results?.length ?? results.length}. Depende de cómo respondas.`
                : `You can land on any of these ${quiz.results?.length ?? results.length}. It depends on how you answer.`}
            </p>
          </div>
          <ul className="flex flex-wrap gap-3">
            {results.map((result) => (
              <li
                key={result.id}
                className="border-border-subtle bg-bg-secondary text-accent-primary rounded-full border px-4 py-2 text-sm font-semibold"
              >
                {result.title}
              </li>
            ))}
          </ul>
        </section>
      )}

      {quickAnswers.length > 0 && (
        <section className="arcade-related" aria-labelledby="quick-answers">
          <div className="arcade-section-head">
            <h2 id="quick-answers">{es ? 'Respuestas rápidas' : 'Quick answers'}</h2>
          </div>
          <dl className="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
            {quickAnswers.map((item) => (
              <div
                key={item.question}
                className="border-border-subtle bg-bg-secondary rounded-[4px] border p-5"
              >
                <dt className="text-text-primary text-base leading-snug font-semibold">
                  {item.question}
                </dt>
                <dd className="text-text-secondary mt-2 text-sm leading-relaxed">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {clusterBlock && (
        <section className="arcade-related" aria-labelledby="topic-cluster">
          <div className="arcade-section-head">
            <h2 id="topic-cluster">{clusterBlock.label}</h2>
            <p>{clusterBlock.summary}</p>
          </div>
          <nav className="arcade-filters" aria-labelledby="topic-cluster">
            {clusterBlock.links.map((link) => (
              <Link key={link.slug} prefetch={false} href={quizPath(locale, link.slug)}>
                {link.title}
              </Link>
            ))}
          </nav>
        </section>
      )}

      {/* «Más de {franquicia}»: el hub de fandom solo existe con ≥3 quizzes
          del idioma; sin hub no hay bloque y la ficha queda igual que antes. */}
      {fandom && (
        <section className="arcade-related" aria-labelledby="fandom-more">
          <div className="arcade-section-head">
            <h2 id="fandom-more">
              {formatMessage(dictionary.fandom.moreFrom, { name: fandom.name })}
            </h2>
          </div>
          <div className="arcade-grid">
            {fandom.quizzes
              .filter((item) => item.slug !== quiz.slug)
              .slice(0, 4)
              .map((item) => (
                <EditorialQuizCard
                  key={item.slug}
                  quiz={{ ...item, category: localizeCategory(item.category ?? null, locale) }}
                  locale={locale}
                  prefetch={false}
                />
              ))}
          </div>
          <Link href={`/${locale}/fandom/${fandom.slug}`} className="arcade-back mt-6 inline-block">
            {formatMessage(dictionary.fandom.hubLink, { name: fandom.name })} ↗
          </Link>
        </section>
      )}

      {quiz.category && (
        <section className="arcade-related">
          {related.length > 0 && (
            <>
              <div className="arcade-section-head">
                <h2>{dictionary.arcade.related}</h2>
              </div>
              <div className="arcade-grid">
                {related.slice(0, 3).map((item, index) => (
                  <EditorialQuizCard
                    key={item.id}
                    quiz={item}
                    locale={locale}
                    prefetch={index === 0}
                  />
                ))}
              </div>
            </>
          )}
          <Link
            href={categoryPath(locale, quiz.category.slug)}
            className="arcade-back mt-6 inline-block"
          >
            {es
              ? `Ver todos los quizzes de ${quiz.category.name} ↗`
              : `See all ${quiz.category.name} quizzes ↗`}
          </Link>
        </section>
      )}

      {neighbors.length > 0 && (
        <section className="arcade-related" aria-labelledby="category-neighbors">
          <div className="arcade-section-head">
            <h2 id="category-neighbors">
              {quiz.category
                ? es
                  ? `Sigue explorando en ${quiz.category.name}`
                  : `Keep exploring ${quiz.category.name}`
                : es
                  ? 'Más quizzes para descubrir'
                  : 'More quizzes to discover'}
            </h2>
          </div>
          <nav className="arcade-filters" aria-labelledby="category-neighbors">
            {neighbors.map((neighbor) => (
              <Link key={neighbor.slug} prefetch={false} href={quizPath(locale, neighbor.slug)}>
                {neighbor.title}
              </Link>
            ))}
          </nav>
        </section>
      )}

      {/* Los quizzes del catálogo de respaldo (`launch-*`) no existen en la DB:
          sin fila en `quizzes` no hay comentarios que leer ni escribir. */}
      {z.string().uuid().safeParse(quiz.id).success && (
        <QuizComments quizId={quiz.id} locale={locale} />
      )}
    </div>
  );
}
