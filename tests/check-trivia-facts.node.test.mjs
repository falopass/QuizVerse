// Runs under `node --test` as part of test:node.
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateTriviaFacts } from '../scripts/seed/check-trivia-facts.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const seed = JSON.parse(
  readFileSync(join(ROOT, 'generated', 'trending-seed.normalized.json'), 'utf8')
);

function question(slug, id) {
  const quiz = seed.find((item) => item.slug === slug);
  assert.ok(quiz, `missing quiz ${slug}`);
  return quiz.questions.find((item) => item.id === id);
}

describe('check-trivia-facts', () => {
  it('passes the corrected trending seed', () => {
    assert.deepEqual(validateTriviaFacts(seed, { file: 'trending-seed.normalized.json' }), []);
  });

  it('keeps the audited factual corrections in the seed', () => {
    const pokemon = question('en-how-deep-does-your-pokemon-knowledge-go', 'q5');
    assert.equal(pokemon.options.find((option) => option.is_correct).text, 'Calyrex');

    const hacks = question('en-hacks-fan-trivia-challenge', 'q2');
    assert.match(hacks.question, /controversial tweet|incident derails/i);
    assert.equal(
      hacks.options.filter((option) => option.text === 'The Gays of Our Lives').length,
      0
    );

    const hades = question('en-hades-ii-fan-trivia-challenge', 'q3');
    assert.equal(hades.options.find((option) => option.is_correct).text, "Witch's Staff");
  });

  it('blocks the audited Greedent regression', () => {
    const broken = [
      {
        slug: 'en-test',
        title: 'Pokemon test',
        quiz_type: 'trivia',
        source_model: 'test',
        source_topic: 'pokemon',
        source_id: 'test',
        questions: [
          {
            id: 'q1',
            question: "Which Pokemon is known as the 'King of Bountiful Harvests'?",
            explanation: 'Greedent hoards berries.',
            options: [
              { id: 'a', text: 'Calyrex', is_correct: false },
              { id: 'b', text: 'Greedent', is_correct: true },
            ],
          },
        ],
      },
    ];

    assert.ok(
      validateTriviaFacts(broken).some((error) => error.includes('must be Calyrex')),
      'expected a Calyrex regression error'
    );
  });
});
