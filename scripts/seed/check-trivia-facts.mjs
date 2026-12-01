#!/usr/bin/env node
/**
 * Lightweight factual-integrity gate for trivia seed batches.
 *
 * It does not replace human fact-checking: it blocks the regression patterns
 * found in the quizverse.org audit, inconsistent answer keys, duplicate option
 * text and missing provenance metadata before a batch is imported.
 *
 *   node scripts/seed/check-trivia-facts.mjs
 *   node scripts/seed/check-trivia-facts.mjs --input generated/trending-seed.json
 */

import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const DEFAULT_INPUTS = [
  join(ROOT, 'generated', 'trending-seed.json'),
  join(ROOT, 'generated', 'trending-seed.normalized.json'),
];

const META_EXPLANATION_PATTERNS = [
  /\bcorrigiendo\b/i,
  /\bninguna opción lo es\b/i,
  /\bla respuesta correcta es\b/i,
  /\bthe correct answer is\b/i,
];

function normalize(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function correctOption(question) {
  return question.options?.find((option) => option.is_correct === true);
}

function hasHttpUrl(value) {
  return typeof value === 'string' && /^https:\/\/[^\s]+$/.test(value);
}

function validateSources(quiz, where, errors) {
  for (const key of ['source_model', 'source_topic', 'source_id']) {
    if (!quiz[key]) errors.push(`${where}: missing provenance ${key}`);
  }

  const lists = [quiz.sources, quiz.fact_sources].filter(Array.isArray);
  for (const list of lists) {
    for (const source of list) {
      if (typeof source === 'string') {
        if (!hasHttpUrl(source)) errors.push(`${where}: source is not an https URL`);
      } else if (!hasHttpUrl(source?.url)) {
        errors.push(`${where}: source entry is missing an https url`);
      }
    }
  }
}

export function validateTriviaFacts(quizzes, { file = 'input' } = {}) {
  const errors = [];

  quizzes.forEach((quiz, index) => {
    const where = `${file} quiz[${index}] ${quiz.slug ?? '(no slug)'}`;
    validateSources(quiz, where, errors);

    if (!Array.isArray(quiz.questions) || quiz.questions.length === 0) {
      errors.push(`${where}: missing questions`);
      return;
    }

    for (const question of quiz.questions) {
      const qwhere = `${where} ${question.id ?? '(no id)'}`;
      if (!question.question?.trim()) errors.push(`${qwhere}: empty question`);
      if (!Array.isArray(question.options) || question.options.length < 2) {
        errors.push(`${qwhere}: needs at least two options`);
        continue;
      }

      const correct = question.options.filter((option) => option.is_correct === true);
      if (quiz.quiz_type === 'trivia' && correct.length !== 1) {
        errors.push(`${qwhere}: trivia question has ${correct.length} correct options`);
      }

      const optionTexts = new Map();
      for (const option of question.options) {
        if (!option.text?.trim()) errors.push(`${qwhere}/${option.id}: empty option text`);
        const key = normalize(option.text);
        if (optionTexts.has(key)) errors.push(`${qwhere}: duplicate option text "${option.text}"`);
        optionTexts.set(key, option.id);
      }

      const explanation = String(question.explanation ?? '');
      for (const pattern of META_EXPLANATION_PATTERNS) {
        if (pattern.test(explanation)) {
          errors.push(`${qwhere}: explanation contains unresolved fact-check/meta text`);
        }
      }

      const answer = correctOption(question)?.text ?? '';
      const haystack = `${question.question}\n${answer}\n${explanation}`;

      if (/King of Bountiful Harvests/i.test(haystack) && !/Calyrex/i.test(answer)) {
        errors.push(`${qwhere}: King of Bountiful Harvests must be Calyrex`);
      }
      if (/what city/i.test(question.question) && /The Palmetto/i.test(answer)) {
        errors.push(`${qwhere}: The Palmetto is a venue, not a city`);
      }
      if (/podcast/i.test(haystack) && /The Gays of Our Lives/i.test(haystack)) {
        errors.push(`${qwhere}: unsourced Ava podcast claim`);
      }
      if (/signature weapon/i.test(question.question) && /Sister Blades/i.test(answer)) {
        errors.push(`${qwhere}: Sister Blades are not Melinoë's starting/signature weapon`);
      }
      if (
        /Hades II/i.test(`${quiz.title} ${quiz.source_topic}`) &&
        /(arma inicial|arma.*comienza|comienza.*arma|weapon.*start|start.*weapon)/i.test(
          question.question
        ) &&
        !/(witch'?s staff|bastón de bruja)/i.test(answer)
      ) {
        errors.push(`${qwhere}: Melinoë's starting weapon must be the Witch's Staff`);
      }
    }
  });

  return errors;
}

function loadQuizzes(inputPath) {
  const data = JSON.parse(readFileSync(inputPath, 'utf8'));
  return Array.isArray(data) ? data : data.quizzes;
}

function main() {
  const args = process.argv.slice(2);
  const inputIndex = args.indexOf('--input');
  const inputs = inputIndex !== -1 ? [resolve(args[inputIndex + 1])] : DEFAULT_INPUTS;
  const errors = [];

  for (const input of inputs) {
    const quizzes = loadQuizzes(input);
    if (!Array.isArray(quizzes)) {
      errors.push(`${input}: expected an array or { quizzes: [] }`);
      continue;
    }
    errors.push(...validateTriviaFacts(quizzes, { file: input }));
  }

  if (errors.length > 0) {
    console.error(`trivia fact gate failed (${errors.length} problems):`);
    for (const error of errors) console.error(`- ${error}`);
    process.exit(1);
  }

  console.log(`trivia fact gate passed (${inputs.length} file${inputs.length === 1 ? '' : 's'})`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
