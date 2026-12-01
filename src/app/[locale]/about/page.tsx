import Link from 'next/link';
import { hasLocale } from '@/lib/i18n/dictionaries';
import { localizeHref } from '@/lib/i18n/navigation';
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo/metadata';
import { CREATOR_GITHUB_URL, aboutOgImage } from '@/lib/seo/site';
import { JsonLd } from '@/components/seo/json-ld';
import {
  breadcrumbNode,
  buildGraph,
  founderPersonNode,
  webPageNode,
} from '@/lib/seo/structured-data';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang = hasLocale(locale) ? locale : 'en';
  const description =
    lang === 'es'
      ? 'QuizVerse.org es un proyecto independiente creado y mantenido por Diego Bravo Opazo: trivia factual y tests de personalidad lúdicos en español e inglés.'
      : 'QuizVerse.org is an independent project built and maintained by Diego Bravo Opazo: factual trivia and playful personality quizzes in English and Spanish.';

  return buildMetadata({
    title: lang === 'es' ? 'Acerca de QuizVerse' : 'About QuizVerse',
    description,
    path: `/${lang}/about`,
    alternatePath: `/${lang === 'es' ? 'en' : 'es'}/about`,
    locale: lang,
    image: aboutOgImage(lang),
  });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lang = hasLocale(locale) ? locale : 'en';
  const title = lang === 'es' ? 'Acerca de QuizVerse' : 'About QuizVerse';

  return (
    <>
      <JsonLd
        data={buildGraph([
          webPageNode(`/${lang}/about`, lang, title),
          founderPersonNode(lang),
          breadcrumbNode([
            { name: lang === 'es' ? 'Inicio' : 'Home', path: `/${lang}` },
            { name: title, path: `/${lang}/about` },
          ]),
        ])}
      />
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>

        <div className="text-text-secondary mt-8 space-y-6 text-lg leading-relaxed">
          {lang === 'es' ? (
            <>
              <p>
                QuizVerse es creado y mantenido por{' '}
                <a
                  href={CREATOR_GITHUB_URL}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-accent-primary underline"
                >
                  Diego Bravo Opazo
                </a>
                , desarrollador y estudiante de Ingeniería Civil en Computación, como un proyecto
                web independiente y bilingüe en QuizVerse.org.
              </p>
              <p>
                El catálogo ofrece formatos de trivia y personalidad sobre cultura pop, ciencia,
                historia y otros temas. Jugar es gratis, no exige registro y los resultados se
                pueden compartir al instante.
              </p>
            </>
          ) : (
            <>
              <p>
                QuizVerse is built and maintained by{' '}
                <a
                  href={CREATOR_GITHUB_URL}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-accent-primary underline"
                >
                  Diego Bravo Opazo
                </a>
                , a developer and Civil Computer Engineering student, as an independent bilingual
                web project at QuizVerse.org.
              </p>
              <p>
                The catalog focuses on trivia and personality formats across pop culture, science,
                history and other topics. Playing is free, requires no signup and results can be
                shared instantly.
              </p>
            </>
          )}
        </div>

        <section className="border-border-subtle mt-12 border-t pt-8">
          <h2 className="font-display text-2xl font-semibold">
            {lang === 'es' ? 'Cómo se hacen los quizzes' : 'How the quizzes are made'}
          </h2>
          <div className="text-text-secondary mt-4 space-y-4 text-base leading-relaxed">
            {lang === 'es' ? (
              <>
                <p>
                  La IA ayuda a redactar parte del catálogo. Antes de publicar, cada lote pasa por
                  validación estructural — una única respuesta correcta en trivia, slugs únicos,
                  opciones completas y metadatos de procedencia — y por revisión manual por
                  muestreo. Ese proceso reduce errores, pero no los elimina.
                </p>
                <p>
                  La clasificación por categorías es determinista: reglas ordenadas asignan cada
                  quiz por franquicia, tema y categoría general, de modo que el mismo contenido
                  produce siempre la misma clasificación y el catálogo se puede auditar.
                </p>
                <p>
                  Cuando se confirma un error factual, la corrección se prepara como contenido
                  editorial y se aplica también a la clave de respuestas del servidor. Si ves un
                  error, puedes reportarlo desde la página del quiz o desde{' '}
                  <Link
                    href={localizeHref(lang, '/contact')}
                    className="text-accent-primary underline"
                  >
                    contacto
                  </Link>
                  .
                </p>
              </>
            ) : (
              <>
                <p>
                  AI helps draft parts of the catalog. Before publication, each batch goes through
                  structural validation — one correct answer in trivia, unique slugs, complete
                  options and provenance metadata — and manual spot review. That process reduces
                  mistakes, but it does not eliminate them.
                </p>
                <p>
                  Category classification is deterministic: ordered rules assign each quiz by
                  franchise, topic and broader category, so the same content always produces the
                  same classification and the catalog can be audited.
                </p>
                <p>
                  When a factual error is confirmed, the correction is prepared as editorial content
                  and applied to the server answer key as well. If you spot one, report it from the
                  quiz page or through the{' '}
                  <Link
                    href={localizeHref(lang, '/contact')}
                    className="text-accent-primary underline"
                  >
                    contact page
                  </Link>
                  .
                </p>
              </>
            )}
          </div>
        </section>

        <section className="border-border-subtle mt-12 border-t pt-8">
          <h2 className="font-display text-2xl font-semibold">
            {lang === 'es'
              ? 'Qué miden — y qué no miden — los tests'
              : 'What the quizzes do — and do not — measure'}
          </h2>
          <div className="text-text-secondary mt-4 space-y-4 text-base leading-relaxed">
            {lang === 'es' ? (
              <>
                <p>
                  La trivia evalúa conocimiento factual dentro del juego. Las preguntas deben poder
                  contrastarse con fuentes oficiales o primarias cuando existen, y las correcciones
                  documentadas forman parte del mantenimiento editorial.
                </p>
                <p>
                  Los tests de personalidad son experiencias fan lúdicas. Sus resultados solo sirven
                  para entretenimiento y no son evaluaciones psicológicas, diagnósticas ni
                  psicométricas validadas.
                </p>
              </>
            ) : (
              <>
                <p>
                  Trivia measures factual knowledge inside the game. Questions should be checkable
                  against official or primary sources when those exist, and documented corrections
                  are part of editorial maintenance.
                </p>
                <p>
                  Personality quizzes are playful fan experiences. Their results are for
                  entertainment only and are not validated psychological, diagnostic or psychometric
                  assessments.
                </p>
              </>
            )}
          </div>
        </section>

        <section className="border-border-subtle mt-12 border-t pt-8">
          <h2 className="font-display text-2xl font-semibold">
            {lang === 'es'
              ? 'Proyecto independiente y contenido fan'
              : 'Independent project and fan content'}
          </h2>
          <div className="text-text-secondary mt-4 space-y-4 text-base leading-relaxed">
            {lang === 'es' ? (
              <>
                <p>
                  QuizVerse.org es un proyecto web independiente. No está conectado con otros
                  productos, empresas u organizaciones que puedan tener nombres parecidos.
                </p>
                <p>
                  Los hubs y quizzes de fandom son contenido fan no oficial. QuizVerse no tiene
                  afiliación ni respaldo de los titulares de las marcas, series, juegos o
                  franquicias mencionadas.
                </p>
              </>
            ) : (
              <>
                <p>
                  QuizVerse.org is an independent web project. It is not connected to other
                  products, companies or organizations that may have similar names.
                </p>
                <p>
                  Fandom hubs and quizzes are unofficial fan-made content. QuizVerse is not
                  affiliated with or endorsed by the rights holders of the brands, shows, games or
                  franchises mentioned.
                </p>
              </>
            )}
          </div>
        </section>

        <section className="border-border-subtle mt-12 border-t pt-8">
          <h2 className="font-display text-2xl font-semibold">
            {lang === 'es' ? 'Empieza a explorar' : 'Start exploring'}
          </h2>
          <p className="text-text-secondary mt-3 text-base leading-relaxed">
            {lang === 'es' ? (
              <>
                Recorre el{' '}
                <Link href={localizeHref(lang, '/quiz')} className="text-accent-primary underline">
                  catálogo de quizzes
                </Link>
                ,{' '}
                <Link
                  href={localizeHref(lang, '/create')}
                  className="text-accent-primary underline"
                >
                  crea tu propio quiz
                </Link>{' '}
                o{' '}
                <Link
                  href={localizeHref(lang, '/contact')}
                  className="text-accent-primary underline"
                >
                  escríbenos
                </Link>{' '}
                si encontraste un error o tienes una idea que debería existir.
              </>
            ) : (
              <>
                Browse the{' '}
                <Link href={localizeHref(lang, '/quiz')} className="text-accent-primary underline">
                  quiz catalog
                </Link>
                ,{' '}
                <Link
                  href={localizeHref(lang, '/create')}
                  className="text-accent-primary underline"
                >
                  create your own quiz
                </Link>{' '}
                or{' '}
                <Link
                  href={localizeHref(lang, '/contact')}
                  className="text-accent-primary underline"
                >
                  get in touch
                </Link>{' '}
                if you found a mistake or have an idea that should exist.
              </>
            )}
          </p>
        </section>
      </div>
    </>
  );
}
