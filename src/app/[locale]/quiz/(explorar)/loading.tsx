'use client';

import { usePathname } from 'next/navigation';
import { EditorialLoadingStage } from '@/components/home/app-placeholders';

export default function Loading() {
  const es = usePathname()?.split('/')[1] === 'es';
  return (
    <EditorialLoadingStage
      variant="explore"
      eyebrow={es ? 'Catálogo' : 'Catalog'}
      title={es ? 'Explora todos los quizzes' : 'Explore all quizzes'}
      body={
        es
          ? 'Filtra trivia y tests de personalidad por tema, formato y duración.'
          : 'Filter trivia and personality quizzes by topic, format and duration.'
      }
    />
  );
}
