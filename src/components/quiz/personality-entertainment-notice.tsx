import type { Locale } from '@/lib/i18n/dictionaries';

export function PersonalityEntertainmentNotice({ locale }: { locale: Locale }) {
  return (
    <aside
      role="note"
      className="border-border-subtle bg-bg-secondary text-text-secondary mt-4 rounded border p-4 text-sm leading-6"
    >
      {locale === 'es'
        ? 'Solo con fines de entretenimiento — este test de personalidad es una experiencia lúdica, no una evaluación psicológica, diagnóstica ni psicométrica validada.'
        : 'For entertainment only — this personality quiz is a playful fan experience, not a validated psychological, diagnostic, or psychometric assessment.'}
    </aside>
  );
}
