import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { AIQuizGenerator } from '@/components/quiz/ai-quiz-generator';
import { getDictionary, hasLocale } from '@/lib/i18n/dictionaries';
import { localizeHref } from '@/lib/i18n/navigation';
import { buildMetadata } from '@/lib/seo/metadata';

/** Login-gated tool, not a landing page: anonymous visitors get redirected. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang = hasLocale(locale) ? locale : 'en';
  const es = lang === 'es';
  return buildMetadata({
    title: es
      ? 'Generador de quiz con IA gratis — Crea trivias desde apuntes o temas'
      : 'Free AI Quiz Generator — Create Quizzes from Notes, Topics or Study Guides',
    description: es
      ? 'Generador de quiz con IA gratis para estudiantes, docentes y fans: pega tus apuntes o un tema, crea preguntas de opción múltiple y edítalas antes de publicar.'
      : 'Free AI quiz generator for students, teachers and fandom creators: turn a topic, study notes or PDF text into an editable trivia or personality quiz.',
    path: `/${lang}/create/ai`,
    locale: lang,
    noindex: true,
  });
}

export default async function LocalizedCreateAIPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  const supabase = await createClient();
  const dictionary = await getDictionary(locale);
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(
      localizeHref(
        locale,
        `/login?redirect=${encodeURIComponent(localizeHref(locale, '/create/ai'))}`
      )
    );
  }

  const { data: categories } = await supabase.from('categories').select('*').order('sort_order');
  const es = locale === 'es';

  return (
    <div className="mx-auto max-w-5xl px-4 pt-6 pb-20 md:pt-10">
      <div className="mb-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="surface-panel p-8">
          <p className="eyebrow">{es ? 'Estudio de IA' : 'AI Studio'}</p>
          <h1 className="text-text-primary mt-4 max-w-xl text-4xl font-semibold tracking-tight md:text-6xl">
            {dictionary.create.aiTitle}
          </h1>
          <p className="balanced-copy text-text-secondary mt-4 max-w-xl text-lg">
            {dictionary.create.aiSubtitle}
          </p>
        </div>
        <div className="surface-panel flex flex-col justify-between p-8">
          <div>
            <p className="eyebrow">{es ? 'Flujo editorial' : 'Editorial flow'}</p>
            <h2 className="text-text-primary mt-4 text-2xl font-semibold tracking-tight">
              {es
                ? 'Todo borrador nace privado y editable.'
                : 'Every draft starts private and editable.'}
            </h2>
            <p className="balanced-copy text-text-secondary mt-3 text-sm leading-6">
              {es
                ? 'Puedes revisar preguntas, cambiar opciones y ajustar resultados antes de enviarlo a moderación. Si prefieres empezar desde cero, abre el compositor manual.'
                : 'Review questions, edit options and refine outcomes before sending to moderation. If you prefer starting from scratch, open the manual composer.'}
            </p>
          </div>
          <Link
            href={localizeHref(locale, '/create')}
            className="border-border-subtle bg-bg-tertiary text-text-primary hover:border-accent-primary focus-visible:outline-accent-primary mt-6 inline-flex w-fit items-center rounded-full border px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {es ? 'Ir al compositor manual' : 'Open manual composer'}
          </Link>
        </div>
      </div>
      <AIQuizGenerator locale={locale} categories={categories || []} />
      <section className="surface-panel mt-12 p-8" aria-labelledby="ai-quiz-uses">
        <p className="eyebrow">
          {es ? 'Generador de quiz con IA gratis' : 'Free AI quiz generator'}
        </p>
        <h2 id="ai-quiz-uses" className="text-text-primary mt-3 text-2xl font-semibold">
          {es
            ? 'Pensado para estudiantes, temarios de estudio y noches de trivia'
            : 'Built for students, study topics and pub quiz hosts'}
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div>
            <h3 className="text-text-primary text-base font-semibold">
              {es ? 'Para estudiantes y estudio' : 'For students and study prep'}
            </h3>
            <p className="text-text-secondary mt-2 text-sm leading-6">
              {es
                ? 'Convierte temarios de historia, geografía o ciencia en preguntas de opción múltiple con explicación para repasar más rápido.'
                : 'Turn history, geography or science chapters into multiple-choice practice questions with clear explanations.'}
            </p>
          </div>
          <div>
            <h3 className="text-text-primary text-base font-semibold">
              {es
                ? 'Resume tu tema en hasta 120 caracteres'
                : 'Summarize your topic in up to 120 characters'}
            </h3>
            <p className="text-text-secondary mt-2 text-sm leading-6">
              {es
                ? 'Escribe el título o una frase breve (máximo 120 caracteres) basada en tus apuntes o PDF para generar un borrador editable al instante.'
                : 'Enter a concise topic or one-line summary (up to 120 characters) from your study notes or PDF to draft a clean quiz in seconds.'}
            </p>
          </div>
          <div>
            <h3 className="text-text-primary text-base font-semibold">
              {es ? 'Pub quizzes y tests de fandom' : 'Pub quizzes and fandom tests'}
            </h3>
            <p className="text-text-secondary mt-2 text-sm leading-6">
              {es
                ? 'Crea trivias de cine, música o cultura general y tests de personalidad listos para compartir con tu grupo.'
                : 'Draft trivia rounds for movie nights, UK pub quizzes or fandom personality tests ready to share with friends.'}
            </p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={localizeHref(locale, '/category/trivia')}
            className="border-border-subtle bg-bg-tertiary text-text-primary hover:border-accent-primary inline-flex items-center rounded-full border px-4 py-2 text-xs font-semibold transition-colors"
          >
            {es ? 'Explorar trivias publicadas' : 'Browse published trivia'}
          </Link>
          <Link
            href={localizeHref(locale, '/quiz')}
            className="border-border-subtle bg-bg-tertiary text-text-primary hover:border-accent-primary inline-flex items-center rounded-full border px-4 py-2 text-xs font-semibold transition-colors"
          >
            {es ? 'Ver todo el catálogo' : 'Explore full catalog'}
          </Link>
        </div>
      </section>
    </div>
  );
}
