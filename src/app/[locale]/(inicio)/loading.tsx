'use client';

import { usePathname } from 'next/navigation';
import { EditorialLoadingStage } from '@/components/home/app-placeholders';

export default function Loading() {
  const es = usePathname()?.split('/')[1] === 'es';
  return (
    <EditorialLoadingStage
      variant="home"
      eyebrow={es ? 'QuizVerse' : 'QuizVerse'}
      title={
        es
          ? 'Juega un quiz gratis en menos de cuatro minutos'
          : 'Play a free quiz in under four minutes'
      }
      body={
        es
          ? 'Trivia factual y tests de personalidad lúdicos en español e inglés, sin registro.'
          : 'Factual trivia and playful personality quizzes in English and Spanish, with no signup.'
      }
    />
  );
}
