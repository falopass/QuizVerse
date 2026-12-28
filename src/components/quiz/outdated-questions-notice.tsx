import type { Locale } from '@/lib/i18n/dictionaries';
import type { OutdatedQuestionsKind } from '@/lib/quiz/outdated-questions';

const TEXT: Record<OutdatedQuestionsKind, Record<Locale, string>> = {
  invented: {
    en: 'Heads up: several questions in this quiz are invented and do not describe what really happened. We are replacing them, so do not use the answers as facts.',
    es: 'Aviso: varias preguntas de este quiz son inventadas y no describen lo que pasó de verdad. Las estamos reemplazando, así que no uses las respuestas como datos.',
  },
  outdated: {
    en: 'Heads up: several questions in this quiz were written before the launch and ask about old rumors. We are updating them, so some answers are no longer correct.',
    es: 'Aviso: varias preguntas de este quiz se escribieron antes del lanzamiento y hablan de rumores viejos. Las estamos actualizando, así que algunas respuestas ya no son correctas.',
  },
};

interface OutdatedQuestionsNoticeProps {
  kind: OutdatedQuestionsKind;
  locale: Locale;
  /** Ancla de la tabla de datos comprobados, solo si la ficha la muestra. */
  factsHref?: string;
}

export function OutdatedQuestionsNotice({ kind, locale, factsHref }: OutdatedQuestionsNoticeProps) {
  return (
    <aside
      role="note"
      className="border-border-subtle bg-bg-secondary text-text-secondary mt-4 rounded border p-4 text-sm leading-6"
    >
      {TEXT[kind][locale]}
      {factsHref ? (
        <>
          {' '}
          <a href={factsHref} className="text-accent-primary underline underline-offset-2">
            {locale === 'es' ? 'Ver los datos comprobados de 2026' : 'See the checked 2026 facts'}
          </a>
        </>
      ) : null}
    </aside>
  );
}
