/**
 * Tipos específicos para Quiz Engine
 */

import type { QuizType, Difficulty, QuizStatus } from './database';

export type { QuizType };

export type CoverMode = 'procedural' | 'stock' | 'generated' | 'curated';

export type VisualFamily =
  | 'space-opera'
  | 'dark-fantasy'
  | 'science-lab'
  | 'retro-mystery'
  | 'neon-drama'
  | 'corporate-chaos'
  | 'comedy-stage'
  | 'academic-strategy'
  | 'bright-platformer'
  | 'editorial-generic'
  | 'lifestyle-soft'
  | 'personality-pulse';

export type ThemeKey =
  | 'stranger-things'
  | 'star-wars'
  | 'the-boys'
  | 'euphoria'
  | 're-zero'
  | 'witch-hat-atelier'
  | 'dr-stone'
  | 'mario'
  | 'hacks'
  | 'beef'
  | 'classroom-of-the-elite'
  | 'generic-trivia'
  | 'generic-personality'
  | 'generic-lifestyle';

export interface VisualProfile {
  theme_key: ThemeKey;
  visual_family: VisualFamily;
  cover_mode: CoverMode;
  cover_prompt: string;
  cover_search_terms: string[];
}

// ============================================
// QUIZ
// ============================================

export interface Quiz {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  cover_image_url: string | null;
  quiz_type: QuizType;
  difficulty: Difficulty;
  language: string;
  questions: Question[];
  results: PersonalityResult[] | null;
  tags: string[];
  estimated_minutes: number;
  plays_count: number;
  shares_count: number;
  avg_score: number | null;
  likes_count: number;
  status: QuizStatus;
  is_featured: boolean;
  is_ai_generated: boolean;
  published_at: string | null;
  updated_at: string | null;
  created_at: string;
  visual_profile?: VisualProfile;
  // Datos relacionados (opcional)
  category?: Category | null;
  creator?: ProfileBadge | null;
}

/**
 * Fila mínima del explorador (`/[locale]/quiz`): solo lo que pintan la tarjeta
 * y los filtros del cliente. Cruza al payload RSC una vez por quiz publicado
 * del idioma, así que cada campo de más se paga cientos de veces.
 */
export interface ExploreCardQuiz {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  cover_image_url: string | null;
  quiz_type: QuizType;
  estimated_minutes: number;
  plays_count: number;
  likes_count: number;
  is_featured: boolean;
  tags: string[];
  category?: Pick<Category, 'id' | 'slug' | 'name'> | null;
}

export interface QuizCardViewModel {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  cover_image_url: string | null;
  quiz_type: QuizType;
  difficulty: Difficulty;
  language: string;
  estimated_minutes: number;
  plays_count: number;
  likes_count: number;
  avg_score: number | null;
  is_featured: boolean;
  tags: string[];
  visual_profile?: VisualProfile;
  category?: Category | null;
}

// ============================================
// QUESTION
// ============================================

export interface Question {
  id: string;
  question: string;
  image_url?: string | null;
  options: Option[];
  explanation?: string | null;
  time_limit_seconds?: number | null;
}

export interface Option {
  id: string;
  text: string;
  is_correct?: boolean; // Para trivia
  personality_tags?: string[]; // Para personality
  image_url?: string | null;
}

// ============================================
// RESULT (Personality Quiz)
// ============================================

export interface PersonalityResult {
  id: string;
  title: string;
  description: string;
  image_url?: string | null;
  min_score?: number;
  max_score?: number;
  personality_tag?: string;
  background_theme?: 'fire' | 'ice' | 'stars' | 'ocean' | 'forest' | 'mystic';
}

// ============================================
// GAME SESSION
// ============================================

/**
 * One row of the "review your answers" list, computed on the server.
 *
 * The review travels as data instead of the quiz answer key, so a result screen
 * can show the right answer without shipping `is_correct` to the browser.
 */
export interface QuizReviewItem {
  questionId: string;
  question: string;
  selectedOptionText: string | null;
  correctOptionText: string | null;
  isCorrect: boolean;
  explanation: string | null;
}

export interface GameSession {
  id: string;
  quiz_id: string;
  player_id: string | null;
  score: number;
  max_score: number;
  percentage: number;
  result_id: string | null;
  result_title: string | null;
  time_taken_seconds: number | null;
  answers: Answer[] | null;
  share_token: string;
  was_shared: boolean;
  completed_at: string;
  // Datos relacionados
  quiz?: Quiz;
}

export interface Answer {
  question_id: string;
  selected_option_id: string;
  is_correct: boolean;
  time_ms: number;
}

// ============================================
// PROFILE
// ============================================

export interface Profile {
  id: string;
  username: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  points: number;
  quizzes_played: number;
  quizzes_created: number;
  is_admin: boolean;
  is_verified: boolean;
  preferred_language: string;
  /** Migración 018; 0 en bases sin aplicar. */
  current_streak: number;
  /** Migración 018; 0 en bases sin aplicar. */
  longest_streak: number;
  /** Migración 018: último día con partida, en America/Santiago. */
  last_played_on: string | null;
  created_at: string;
  updated_at: string;
}

/** Lo único de un perfil que puede cruzar a un componente cliente. */
export type ProfileBadge = Pick<Profile, 'id' | 'username' | 'display_name' | 'avatar_url'>;

// ============================================
// CATEGORY
// ============================================

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
  color: string | null;
  gradient_from: string | null;
  gradient_to: string | null;
  quiz_count: number;
  sort_order: number;
}

// ============================================
// ACHIEVEMENT
// ============================================

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  points_reward: number;
  condition_type: string;
  condition_value: number;
}

export interface UserAchievement {
  user_id: string;
  achievement_id: string;
  unlocked_at: string;
  achievement?: Achievement;
}

// ============================================
// API REQUEST/RESPONSE TYPES
// ============================================

export interface QuizSessionResult {
  id: string;
  quiz_id: string;
  player_id: string | null;
  score: number;
  max_score: number;
  percentage: number;
  result_id: string | null;
  result_title: string | null;
  time_taken_seconds: number | null;
  answers: Answer[] | null;
  share_token: string;
  was_shared: boolean;
  completed_at: string;
}

// ============================================
// QUIZ STATE (para el hook use-quiz-state)
// ============================================

export interface QuizState {
  status: 'idle' | 'playing' | 'completed';
  current_question_index: number;
  answers: Answer[];
  score: number;
  selected_option_id: string | null;
  is_correct: boolean | null;
  time_remaining: number;
}

export type QuizAction =
  | { type: 'START_QUIZ' }
  | { type: 'SELECT_OPTION'; optionId: string }
  | { type: 'SUBMIT_ANSWER'; questionId: string; is_correct: boolean; time_ms: number }
  | { type: 'NEXT_QUESTION' }
  | { type: 'COMPLETE_QUIZ' }
  | { type: 'TICK_TIME'; remaining: number }
  | { type: 'RESET'; quiz: Quiz };
