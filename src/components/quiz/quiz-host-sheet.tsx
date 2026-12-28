'use client';

import * as React from 'react';
import Link from 'next/link';
import type { Locale } from '@/lib/i18n/dictionaries';
import type { HostSheetRound } from '@/lib/quiz/host-sheet';

interface QuizHostSheetProps {
  title: string;
  locale: Locale;
  typeLabel: string;
  difficultyLabel: string;
  questionCount: number;
  estimatedMinutes: number;
  quizUrl: string;
  practiceHref: string;
  isTrivia: boolean;
  rounds: HostSheetRound[];
}

export function QuizHostSheet({
  title,
  locale,
  typeLabel,
  difficultyLabel,
  questionCount,
  estimatedMinutes,
  quizUrl,
  practiceHref,
  isTrivia,
  rounds,
}: QuizHostSheetProps) {
  const detailsRef = React.useRef<HTMLDetailsElement | null>(null);
  const wasOpenBeforePrintRef = React.useRef(false);
  const es = locale === 'es';

  // Si la hoja estaba plegada al pulsar Imprimir / Ctrl+P, se despliega solo
  // durante la impresión y vuelve a su estado previo al cerrar el diálogo.
  React.useEffect(() => {
    const onBeforePrint = () => {
      const node = detailsRef.current;
      if (!node) return;
      wasOpenBeforePrintRef.current = node.open;
      node.open = true;
    };
    const onAfterPrint = () => {
      const node = detailsRef.current;
      if (!node) return;
      node.open = wasOpenBeforePrintRef.current;
    };
    window.addEventListener('beforeprint', onBeforePrint);
    window.addEventListener('afterprint', onAfterPrint);
    return () => {
      window.removeEventListener('beforeprint', onBeforePrint);
      window.removeEventListener('afterprint', onAfterPrint);
    };
  }, []);

  if (rounds.length === 0) return null;

  const totalNumbers = Array.from({ length: questionCount }, (_, index) => index + 1);

  return (
    <section className="arcade-related qv-host-sheet" aria-labelledby="host-sheet-heading">
      <div className="qv-host-sheet-screen-head">
        <div className="arcade-section-head">
          <h2 id="host-sheet-heading">
            {es ? 'Versión para imprimir o leer en voz alta' : 'Print & read-aloud sheet'}
          </h2>
          <p>
            {es
              ? `Organiza las ${questionCount} preguntas en ${rounds.length} ${rounds.length === 1 ? 'ronda' : 'rondas'} con dificultad sugerida y una hoja en blanco aparte para que los jugadores anoten sus respuestas.`
              : `Organises all ${questionCount} questions into ${rounds.length} ${rounds.length === 1 ? 'round' : 'rounds'} with suggested difficulty and a separate blank answer sheet for players.`}
          </p>
        </div>
        <div className="qv-host-sheet-actions">
          <button
            type="button"
            className="arcade-button arcade-result-secondary qv-host-print-btn"
            onClick={() => window.print()}
          >
            {es ? 'Imprimir / Guardar PDF' : 'Print / Save PDF'}
          </button>
          {isTrivia && (
            <Link href={practiceHref} className="arcade-back qv-host-practice-link">
              {es
                ? 'Ver respuestas y explicaciones en modo Práctica ↗'
                : 'Answers & explanations in Practice mode ↗'}
            </Link>
          )}
        </div>
      </div>

      <details ref={detailsRef} className="qv-host-details">
        <summary className="qv-host-summary">
          {es
            ? `Desplegar guion de lectura (${questionCount} preguntas por ronda)`
            : `Show read-aloud script (${questionCount} questions by round)`}
        </summary>

        <div className="qv-host-sheet-body">
          <header className="qv-host-print-header">
            <p className="qv-host-print-brand">QuizVerse</p>
            <h3>{title}</h3>
            <p className="qv-host-print-meta">
              {typeLabel} · {es ? 'Dificultad base' : 'Base difficulty'}: {difficultyLabel} ·{' '}
              {questionCount} {es ? 'preguntas' : 'questions'} · {estimatedMinutes} min
            </p>
            <p className="qv-host-print-url">{quizUrl}</p>
          </header>

          <p className="qv-host-difficulty-note">
            {es
              ? 'La dificultad por ronda es una progresión sugerida para jugar en grupo a partir del nivel general del quiz.'
              : 'Per-round difficulty is a suggested pacing guide derived from the quiz’s overall difficulty level.'}
          </p>

          {rounds.map((round) => (
            <div key={round.roundNumber} className="qv-host-round">
              <div className="qv-host-round-head">
                <h4>
                  {es ? `Ronda ${round.roundNumber}` : `Round ${round.roundNumber}`} · {round.label}
                </h4>
                <span className="qv-host-round-badge">
                  {es ? 'Dificultad' : 'Difficulty'}: {round.difficultyLabel}
                </span>
              </div>
              <ol className="qv-host-question-list">
                {round.questions.map((item) => (
                  <li key={item.id} className="qv-host-question-item">
                    <p className="qv-host-question-text">
                      <span className="qv-host-q-num">
                        {String(item.number).padStart(2, '0')}.
                      </span>{' '}
                      {item.question}
                    </p>
                    {item.options.length > 0 && (
                      <ul className="qv-host-options">
                        {item.options.map((opt) => (
                          <li key={opt.letter}>
                            <strong>{opt.letter})</strong> {opt.text}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          ))}

          <div className="qv-host-answer-sheet">
            <h3>{es ? 'Hoja de respuestas (apartado)' : 'Blank answer sheet (separate)'}</h3>
            <p className="qv-host-answer-note">
              {es
                ? `Equipo / jugador: __________________________   Puntaje: ____ / ${questionCount}`
                : `Team / player: __________________________   Score: ____ / ${questionCount}`}
            </p>
            <ol className="qv-host-answer-grid">
              {totalNumbers.map((num) => (
                <li key={num}>
                  <span className="qv-host-q-num">{String(num).padStart(2, '0')}.</span>{' '}
                  <span className="qv-host-answer-line" aria-hidden="true" />
                </li>
              ))}
            </ol>
            {isTrivia && (
              <p className="qv-host-key-pointer">
                {es
                  ? `Para comprobar las respuestas correctas y leer la explicación breve de cada una, abre el modo Práctica en ${quizUrl}/play?mode=practice.`
                  : `To check the verified answers and brief explanations without spoiling the sheet, open Practice mode at ${quizUrl}/play?mode=practice.`}
              </p>
            )}
          </div>
        </div>
      </details>
    </section>
  );
}
