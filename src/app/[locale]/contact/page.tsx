import Link from 'next/link';
import { hasLocale } from '@/lib/i18n/dictionaries';
import { localizeHref } from '@/lib/i18n/navigation';
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo/metadata';
import { contactOgImage } from '@/lib/seo/site';
import { JsonLd } from '@/components/seo/json-ld';
import { breadcrumbNode, buildGraph, webPageNode } from '@/lib/seo/structured-data';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang = hasLocale(locale) ? locale : 'en';
  return buildMetadata({
    title: lang === 'es' ? 'Contacto' : 'Contact',
    description:
      lang === 'es'
        ? 'Contacta al equipo de QuizVerse para sugerir quizzes, reportar errores factuales, enviar dudas legales o proponer colaboraciones. Respuesta rápida.'
        : 'Contact the QuizVerse team for quiz suggestions, factual corrections, content reports, press inquiries or partnerships. Replies in 1-2 days.',
    path: `/${lang}/contact`,
    alternatePath: `/${lang === 'es' ? 'en' : 'es'}/contact`,
    locale: lang,
    image: contactOgImage(lang),
  });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lang = hasLocale(locale) ? locale : 'en';
  const title = lang === 'es' ? 'Contacto' : 'Contact';

  return (
    <>
      <JsonLd
        data={buildGraph([
          webPageNode(`/${lang}/contact`, lang, title),
          breadcrumbNode([
            { name: lang === 'es' ? 'Inicio' : 'Home', path: `/${lang}` },
            { name: title, path: `/${lang}/contact` },
          ]),
        ])}
      />
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          {lang === 'es' ? 'Contacto' : 'Contact'}
        </h1>

        <div className="text-text-secondary mt-8 space-y-6 text-lg leading-relaxed">
          {lang === 'es' ? (
            <>
              <p>
                ¿Encontraste una respuesta incorrecta, quieres proponer un tema nuevo o necesitas
                hablar con el equipo editorial? Escríbenos.
              </p>
              <p>
                Puedes contactarnos en{' '}
                <a
                  href="mailto:hello@quizverse.org"
                  className="text-accent-primary hover:text-accent-hover underline transition-colors"
                >
                  hello@quizverse.org
                </a>
                . Mientras más contexto incluyas, más rápido podremos revisar, corregir o derivar tu
                mensaje. Normalmente respondemos dentro de 1-2 días hábiles.
              </p>
            </>
          ) : (
            <>
              <p>
                Found a wrong answer, want to suggest a new topic or need to reach the editorial
                team? Write to us.
              </p>
              <p>
                You can contact us at{' '}
                <a
                  href="mailto:hello@quizverse.org"
                  className="text-accent-primary hover:text-accent-hover underline transition-colors"
                >
                  hello@quizverse.org
                </a>
                . The more context you include, the faster we can review, correct or route your
                message. We usually reply within 1-2 business days.
              </p>
            </>
          )}
        </div>

        <section className="border-border-subtle mt-12 border-t pt-8">
          <h2 className="font-display text-2xl font-semibold">
            {lang === 'es' ? 'Qué incluir en tu mensaje' : 'What to include in your message'}
          </h2>
          <div className="text-text-secondary mt-4 space-y-4 text-base leading-relaxed">
            <p>
              {lang === 'es'
                ? 'Un mensaje claro nos ayuda a responder sin otra ronda de correos. Si escribes por uno de estos motivos, incluye estos datos:'
                : 'A clear message helps us answer without another round of email. If you are writing about one of these topics, include these details:'}
            </p>
            {lang === 'es' ? (
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  Errores factuales en trivia: pega la URL del quiz, copia la pregunta tal como
                  aparece, indica la respuesta correcta y agrega una fuente oficial o primaria
                  cuando exista. Una nota breve con evidencia es suficiente.
                </li>
                <li>
                  Sugerencias de quizzes o fandoms: cuéntanos el tema, el tipo de juego que
                  imaginas, el público al que apunta y dos o tres ideas de preguntas. Las propuestas
                  concretas entran antes a revisión editorial.
                </li>
                <li>
                  Solicitudes legales, derechos de autor o privacidad: identifica el contenido con
                  su URL, explica tu relación con el material y adjunta la información necesaria
                  para validar la solicitud. Si pides retirar algo, indica si corresponde una
                  revisión temporal mientras se verifica.
                </li>
                <li>
                  Colaboraciones, prensa e integraciones: describe el medio o proyecto, el tipo de
                  colaboración, las fechas relevantes y cómo piensas usar o mencionar QuizVerse.
                  Para embeds, agrega la URL del sitio donde aparecerá.
                </li>
              </ul>
            ) : (
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  Factual errors in trivia: paste the quiz URL, copy the question exactly as it
                  appears, name the correct answer and add an official or primary source when one
                  exists. A short note with evidence is enough.
                </li>
                <li>
                  New quiz or fandom suggestions: tell us the topic, the game type you imagine, the
                  audience it is for and two or three sample questions. Concrete proposals enter
                  editorial review sooner.
                </li>
                <li>
                  Legal, copyright or privacy requests: identify the content with its URL, explain
                  your relationship to the material and attach the information needed to validate
                  the request. If you ask for removal, say whether a temporary review is needed
                  while it is verified.
                </li>
                <li>
                  Partnerships, press and integrations: describe the outlet or project, the type of
                  collaboration, relevant dates and how you plan to use or mention QuizVerse. For
                  embeds, add the URL of the site where it will appear.
                </li>
              </ul>
            )}
          </div>
        </section>

        <section className="border-border-subtle mt-12 border-t pt-8">
          <h2 className="font-display text-2xl font-semibold">
            {lang === 'es'
              ? 'Respuestas rápidas antes de escribir'
              : 'Quick answers before you write'}
          </h2>
          <div className="text-text-secondary mt-4 space-y-4 text-base leading-relaxed">
            {lang === 'es' ? (
              <>
                <h3 className="text-text-primary text-lg font-semibold">
                  ¿Cómo reporto una respuesta de trivia incorrecta?
                </h3>
                <p>
                  Usa el botón de reporte dentro del quiz cuando esté disponible: llega con el
                  contexto técnico necesario. Si prefieres correo, envía el enlace del quiz y la
                  pregunta exacta. Revisamos la fuente, corregimos la clave en el servidor y
                  actualizamos la explicación cuando corresponde.
                </p>
                <h3 className="text-text-primary text-lg font-semibold">
                  ¿Puedo crear o sugerir mi propio quiz?
                </h3>
                <p>
                  Sí. Puedes{' '}
                  <Link
                    href={localizeHref(lang, '/create')}
                    className="text-accent-primary underline"
                  >
                    crear tu propio quiz
                  </Link>{' '}
                  y revisar el{' '}
                  <Link
                    href={localizeHref(lang, '/quiz')}
                    className="text-accent-primary underline"
                  >
                    catálogo de quizzes
                  </Link>{' '}
                  antes de proponer un tema nuevo, así evitamos duplicar juegos ya publicados.
                </p>
                <h3 className="text-text-primary text-lg font-semibold">
                  ¿Puedo incrustar un quiz de QuizVerse en mi sitio?
                </h3>
                <p>
                  Sí. El{' '}
                  <Link
                    href={localizeHref(lang, '/widget')}
                    className="text-accent-primary underline"
                  >
                    generador de widgets
                  </Link>{' '}
                  crea el código de embed con atribución. Antes de escribir, también puedes revisar
                  las{' '}
                  <Link href={localizeHref(lang, '/faq')} className="text-accent-primary underline">
                    preguntas frecuentes
                  </Link>
                  , la página{' '}
                  <Link
                    href={localizeHref(lang, '/about')}
                    className="text-accent-primary underline"
                  >
                    Acerca de
                  </Link>{' '}
                  y la{' '}
                  <Link
                    href={localizeHref(lang, '/privacy')}
                    className="text-accent-primary underline"
                  >
                    política de privacidad
                  </Link>
                  .
                </p>
              </>
            ) : (
              <>
                <h3 className="text-text-primary text-lg font-semibold">
                  How do I report a wrong trivia answer?
                </h3>
                <p>
                  Use the report button inside the quiz when it is available: it arrives with the
                  technical context we need. If you prefer email, send the quiz link and the exact
                  question. We check the source, correct the server answer key and update the
                  explanation when needed.
                </p>
                <h3 className="text-text-primary text-lg font-semibold">
                  Can I create or suggest my own quiz?
                </h3>
                <p>
                  Yes. You can{' '}
                  <Link
                    href={localizeHref(lang, '/create')}
                    className="text-accent-primary underline"
                  >
                    create your own quiz
                  </Link>{' '}
                  and browse the{' '}
                  <Link
                    href={localizeHref(lang, '/quiz')}
                    className="text-accent-primary underline"
                  >
                    quiz catalog
                  </Link>{' '}
                  before suggesting a new topic, so we do not duplicate games that already exist.
                </p>
                <h3 className="text-text-primary text-lg font-semibold">
                  Can I embed a QuizVerse quiz on my site?
                </h3>
                <p>
                  Yes. The{' '}
                  <Link
                    href={localizeHref(lang, '/widget')}
                    className="text-accent-primary underline"
                  >
                    widget builder
                  </Link>{' '}
                  creates the embed code with attribution. Before writing, you can also review
                  the{' '}
                  <Link href={localizeHref(lang, '/faq')} className="text-accent-primary underline">
                    FAQ
                  </Link>
                  , the{' '}
                  <Link
                    href={localizeHref(lang, '/about')}
                    className="text-accent-primary underline"
                  >
                    about page
                  </Link>{' '}
                  and the{' '}
                  <Link
                    href={localizeHref(lang, '/privacy')}
                    className="text-accent-primary underline"
                  >
                    privacy policy
                  </Link>
                  .
                </p>
              </>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
