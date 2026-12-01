-- Correcciones factuales verificadas por la auditoría SEO/GEO/AEO de quizverse.org.
--
-- Idempotente: localiza cada pregunta por slug + id y reemplaza solo ese objeto.
-- La escritura se hace con material completo de clave (is_correct/explanation):
-- el trigger trg_split_quiz_answer_key sincroniza quiz_answer_keys y vuelve a
-- proyectar quizzes.questions sin exponer la clave. Después se sincroniza
-- quiz_answer_keys explícitamente por robustez ante entornos con el trigger
-- deshabilitado o instalado parcialmente.
--
-- Aplicar manualmente en producción con un rol de servicio/owner desde el SQL
-- editor de Supabase o psql. Puede ejecutarse más de una vez sin cambiar el
-- resultado final.
begin;

-- en-how-deep-does-your-pokemon-knowledge-go / q5
WITH patch(corrected) AS (
  SELECT $${
  "id": "q5",
  "question": "Which Pokemon is known as the 'King of Bountiful Harvests'?",
  "options": [
    {
      "id": "a",
      "text": "Exeggutor",
      "is_correct": false
    },
    {
      "id": "b",
      "text": "Trevenant",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Gogoat",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "Calyrex",
      "is_correct": true
    }
  ],
  "explanation": "Calyrex is known as the King of Bountiful Harvests. Greedent is a Normal-type Pokemon known for hoarding berries, not the harvest king.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN LATERAL jsonb_array_elements(q.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q5'
  WHERE q.slug = 'en-how-deep-does-your-pokemon-knowledge-go'
)
UPDATE public.quizzes q
SET questions = jsonb_set(q.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE q.id = target.quiz_id;

WITH patch(corrected) AS (
  SELECT $${
  "id": "q5",
  "question": "Which Pokemon is known as the 'King of Bountiful Harvests'?",
  "options": [
    {
      "id": "a",
      "text": "Exeggutor",
      "is_correct": false
    },
    {
      "id": "b",
      "text": "Trevenant",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Gogoat",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "Calyrex",
      "is_correct": true
    }
  ],
  "explanation": "Calyrex is known as the King of Bountiful Harvests. Greedent is a Normal-type Pokemon known for hoarding berries, not the harvest king.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN public.quiz_answer_keys k ON k.quiz_id = q.id
  JOIN LATERAL jsonb_array_elements(k.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q5'
  WHERE q.slug = 'en-how-deep-does-your-pokemon-knowledge-go'
)
UPDATE public.quiz_answer_keys k
SET questions = jsonb_set(k.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE k.quiz_id = target.quiz_id
  AND k.questions -> target.question_index IS DISTINCT FROM target.corrected;

-- en-how-deep-does-your-pokemon-knowledge-go / q7
WITH patch(corrected) AS (
  SELECT $${
  "id": "q7",
  "question": "Besides Ghost itself, what type is Ghost super effective against?",
  "options": [
    {
      "id": "a",
      "text": "Psychic",
      "is_correct": true
    },
    {
      "id": "b",
      "text": "Normal",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Fighting",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "Dark",
      "is_correct": false
    }
  ],
  "explanation": "Ghost-type moves are super effective against Psychic-type Pokemon and other Ghost-type Pokemon. Among these options, Psychic is the correct answer.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN LATERAL jsonb_array_elements(q.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q7'
  WHERE q.slug = 'en-how-deep-does-your-pokemon-knowledge-go'
)
UPDATE public.quizzes q
SET questions = jsonb_set(q.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE q.id = target.quiz_id;

WITH patch(corrected) AS (
  SELECT $${
  "id": "q7",
  "question": "Besides Ghost itself, what type is Ghost super effective against?",
  "options": [
    {
      "id": "a",
      "text": "Psychic",
      "is_correct": true
    },
    {
      "id": "b",
      "text": "Normal",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Fighting",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "Dark",
      "is_correct": false
    }
  ],
  "explanation": "Ghost-type moves are super effective against Psychic-type Pokemon and other Ghost-type Pokemon. Among these options, Psychic is the correct answer.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN public.quiz_answer_keys k ON k.quiz_id = q.id
  JOIN LATERAL jsonb_array_elements(k.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q7'
  WHERE q.slug = 'en-how-deep-does-your-pokemon-knowledge-go'
)
UPDATE public.quiz_answer_keys k
SET questions = jsonb_set(k.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE k.quiz_id = target.quiz_id
  AND k.questions -> target.question_index IS DISTINCT FROM target.corrected;

-- en-hacks-fan-trivia-challenge / q1
WITH patch(corrected) AS (
  SELECT $${
  "id": "q1",
  "question": "What is the fictional casino venue where Deborah Vance performs her Las Vegas residency?",
  "options": [
    {
      "id": "a",
      "text": "The Palmetto",
      "is_correct": true
    },
    {
      "id": "b",
      "text": "The Mirage",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Caesars Palace",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "The Venetian",
      "is_correct": false
    }
  ],
  "explanation": "Deborah headlines at the Palmetto, a fictional casino venue in Las Vegas; it is not the city itself.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN LATERAL jsonb_array_elements(q.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q1'
  WHERE q.slug = 'en-hacks-fan-trivia-challenge'
)
UPDATE public.quizzes q
SET questions = jsonb_set(q.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE q.id = target.quiz_id;

WITH patch(corrected) AS (
  SELECT $${
  "id": "q1",
  "question": "What is the fictional casino venue where Deborah Vance performs her Las Vegas residency?",
  "options": [
    {
      "id": "a",
      "text": "The Palmetto",
      "is_correct": true
    },
    {
      "id": "b",
      "text": "The Mirage",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Caesars Palace",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "The Venetian",
      "is_correct": false
    }
  ],
  "explanation": "Deborah headlines at the Palmetto, a fictional casino venue in Las Vegas; it is not the city itself.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN public.quiz_answer_keys k ON k.quiz_id = q.id
  JOIN LATERAL jsonb_array_elements(k.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q1'
  WHERE q.slug = 'en-hacks-fan-trivia-challenge'
)
UPDATE public.quiz_answer_keys k
SET questions = jsonb_set(k.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE k.quiz_id = target.quiz_id
  AND k.questions -> target.question_index IS DISTINCT FROM target.corrected;

-- en-hacks-fan-trivia-challenge / q2
WITH patch(corrected) AS (
  SELECT $${
  "id": "q2",
  "question": "What incident derails Ava's writing career before she starts working with Deborah?",
  "options": [
    {
      "id": "a",
      "text": "A controversial tweet ruins her job prospects",
      "is_correct": true
    },
    {
      "id": "b",
      "text": "Her podcast is cancelled by HBO",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "She loses a script in a studio leak",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "She is arrested at a comedy club",
      "is_correct": false
    }
  ],
  "explanation": "In season 1, Ava is a young comedy writer whose career collapses after a controversial tweet; Jimmy then sends her to Las Vegas to work with Deborah Vance.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN LATERAL jsonb_array_elements(q.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q2'
  WHERE q.slug = 'en-hacks-fan-trivia-challenge'
)
UPDATE public.quizzes q
SET questions = jsonb_set(q.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE q.id = target.quiz_id;

WITH patch(corrected) AS (
  SELECT $${
  "id": "q2",
  "question": "What incident derails Ava's writing career before she starts working with Deborah?",
  "options": [
    {
      "id": "a",
      "text": "A controversial tweet ruins her job prospects",
      "is_correct": true
    },
    {
      "id": "b",
      "text": "Her podcast is cancelled by HBO",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "She loses a script in a studio leak",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "She is arrested at a comedy club",
      "is_correct": false
    }
  ],
  "explanation": "In season 1, Ava is a young comedy writer whose career collapses after a controversial tweet; Jimmy then sends her to Las Vegas to work with Deborah Vance.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN public.quiz_answer_keys k ON k.quiz_id = q.id
  JOIN LATERAL jsonb_array_elements(k.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q2'
  WHERE q.slug = 'en-hacks-fan-trivia-challenge'
)
UPDATE public.quiz_answer_keys k
SET questions = jsonb_set(k.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE k.quiz_id = target.quiz_id
  AND k.questions -> target.question_index IS DISTINCT FROM target.corrected;

-- en-hacks-fan-trivia-challenge / q4
WITH patch(corrected) AS (
  SELECT $${
  "id": "q4",
  "question": "What is the name of Deborah's daughter?",
  "options": [
    {
      "id": "a",
      "text": "Dani",
      "is_correct": false
    },
    {
      "id": "b",
      "text": "Diana",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Deborah Jr.",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "DJ",
      "is_correct": true
    }
  ],
  "explanation": "Deborah's daughter is named DJ, short for Deborah Jr., and she appears in season 2.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN LATERAL jsonb_array_elements(q.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q4'
  WHERE q.slug = 'en-hacks-fan-trivia-challenge'
)
UPDATE public.quizzes q
SET questions = jsonb_set(q.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE q.id = target.quiz_id;

WITH patch(corrected) AS (
  SELECT $${
  "id": "q4",
  "question": "What is the name of Deborah's daughter?",
  "options": [
    {
      "id": "a",
      "text": "Dani",
      "is_correct": false
    },
    {
      "id": "b",
      "text": "Diana",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Deborah Jr.",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "DJ",
      "is_correct": true
    }
  ],
  "explanation": "Deborah's daughter is named DJ, short for Deborah Jr., and she appears in season 2.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN public.quiz_answer_keys k ON k.quiz_id = q.id
  JOIN LATERAL jsonb_array_elements(k.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q4'
  WHERE q.slug = 'en-hacks-fan-trivia-challenge'
)
UPDATE public.quiz_answer_keys k
SET questions = jsonb_set(k.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE k.quiz_id = target.quiz_id
  AND k.questions -> target.question_index IS DISTINCT FROM target.corrected;

-- en-hacks-fan-trivia-challenge / q5
WITH patch(corrected) AS (
  SELECT $${
  "id": "q5",
  "question": "Who is Damien in Deborah Vance's world?",
  "options": [
    {
      "id": "a",
      "text": "Deborah Vance's personal assistant",
      "is_correct": true
    },
    {
      "id": "b",
      "text": "Ava's boyfriend and a waiter",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Deborah's manager",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "The Palmetto's owner",
      "is_correct": false
    }
  ],
  "explanation": "Mark Indelicato plays Damien, Deborah Vance's personal assistant — not Ava's boyfriend.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN LATERAL jsonb_array_elements(q.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q5'
  WHERE q.slug = 'en-hacks-fan-trivia-challenge'
)
UPDATE public.quizzes q
SET questions = jsonb_set(q.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE q.id = target.quiz_id;

WITH patch(corrected) AS (
  SELECT $${
  "id": "q5",
  "question": "Who is Damien in Deborah Vance's world?",
  "options": [
    {
      "id": "a",
      "text": "Deborah Vance's personal assistant",
      "is_correct": true
    },
    {
      "id": "b",
      "text": "Ava's boyfriend and a waiter",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Deborah's manager",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "The Palmetto's owner",
      "is_correct": false
    }
  ],
  "explanation": "Mark Indelicato plays Damien, Deborah Vance's personal assistant — not Ava's boyfriend.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN public.quiz_answer_keys k ON k.quiz_id = q.id
  JOIN LATERAL jsonb_array_elements(k.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q5'
  WHERE q.slug = 'en-hacks-fan-trivia-challenge'
)
UPDATE public.quiz_answer_keys k
SET questions = jsonb_set(k.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE k.quiz_id = target.quiz_id
  AND k.questions -> target.question_index IS DISTINCT FROM target.corrected;

-- en-hades-ii-fan-trivia-challenge / q3
WITH patch(corrected) AS (
  SELECT $${
  "id": "q3",
  "question": "Which weapon does Melinoë start with in Hades II?",
  "options": [
    {
      "id": "a",
      "text": "Witch's Staff",
      "is_correct": true
    },
    {
      "id": "b",
      "text": "Sister Blades",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Stygian Blade",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "Heart-Seeking Bow",
      "is_correct": false
    }
  ],
  "explanation": "The Witch's Staff is Melinoë's starting weapon in Hades II. The Sister Blades are one of the other Nocturnal Arms she can unlock.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN LATERAL jsonb_array_elements(q.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q3'
  WHERE q.slug = 'en-hades-ii-fan-trivia-challenge'
)
UPDATE public.quizzes q
SET questions = jsonb_set(q.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE q.id = target.quiz_id;

WITH patch(corrected) AS (
  SELECT $${
  "id": "q3",
  "question": "Which weapon does Melinoë start with in Hades II?",
  "options": [
    {
      "id": "a",
      "text": "Witch's Staff",
      "is_correct": true
    },
    {
      "id": "b",
      "text": "Sister Blades",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Stygian Blade",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "Heart-Seeking Bow",
      "is_correct": false
    }
  ],
  "explanation": "The Witch's Staff is Melinoë's starting weapon in Hades II. The Sister Blades are one of the other Nocturnal Arms she can unlock.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN public.quiz_answer_keys k ON k.quiz_id = q.id
  JOIN LATERAL jsonb_array_elements(k.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q3'
  WHERE q.slug = 'en-hades-ii-fan-trivia-challenge'
)
UPDATE public.quiz_answer_keys k
SET questions = jsonb_set(k.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE k.quiz_id = target.quiz_id
  AND k.questions -> target.question_index IS DISTINCT FROM target.corrected;

-- en-hades-ii-fan-trivia-challenge / q7
WITH patch(corrected) AS (
  SELECT $${
  "id": "q7",
  "question": "Who is the first major boss of Erebus on the Underworld route in Hades II?",
  "options": [
    {
      "id": "a",
      "text": "Hecate",
      "is_correct": true
    },
    {
      "id": "b",
      "text": "Cerberus",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Scylla",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "Polyphemus",
      "is_correct": false
    }
  ],
  "explanation": "Hecate is the first major boss of Erebus on the Underworld route, where she tests Melinoë near the end of that region.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN LATERAL jsonb_array_elements(q.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q7'
  WHERE q.slug = 'en-hades-ii-fan-trivia-challenge'
)
UPDATE public.quizzes q
SET questions = jsonb_set(q.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE q.id = target.quiz_id;

WITH patch(corrected) AS (
  SELECT $${
  "id": "q7",
  "question": "Who is the first major boss of Erebus on the Underworld route in Hades II?",
  "options": [
    {
      "id": "a",
      "text": "Hecate",
      "is_correct": true
    },
    {
      "id": "b",
      "text": "Cerberus",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Scylla",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "Polyphemus",
      "is_correct": false
    }
  ],
  "explanation": "Hecate is the first major boss of Erebus on the Underworld route, where she tests Melinoë near the end of that region.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN public.quiz_answer_keys k ON k.quiz_id = q.id
  JOIN LATERAL jsonb_array_elements(k.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q7'
  WHERE q.slug = 'en-hades-ii-fan-trivia-challenge'
)
UPDATE public.quiz_answer_keys k
SET questions = jsonb_set(k.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE k.quiz_id = target.quiz_id
  AND k.questions -> target.question_index IS DISTINCT FROM target.corrected;

-- es-trivia-fan-de-hacks / q4
WITH patch(corrected) AS (
  SELECT $${
  "id": "q4",
  "question": "¿En qué ciudad vive Deborah y tiene su residencia?",
  "options": [
    {
      "id": "a",
      "text": "Las Vegas",
      "is_correct": true
    },
    {
      "id": "b",
      "text": "Los Ángeles",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Nueva York",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "Miami",
      "is_correct": false
    }
  ],
  "explanation": "Deborah tiene su residencia en Las Vegas y se presenta en el Palmetto, un casino ficticio de la serie; no en Caesars Palace.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN LATERAL jsonb_array_elements(q.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q4'
  WHERE q.slug = 'es-trivia-fan-de-hacks'
)
UPDATE public.quizzes q
SET questions = jsonb_set(q.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE q.id = target.quiz_id;

WITH patch(corrected) AS (
  SELECT $${
  "id": "q4",
  "question": "¿En qué ciudad vive Deborah y tiene su residencia?",
  "options": [
    {
      "id": "a",
      "text": "Las Vegas",
      "is_correct": true
    },
    {
      "id": "b",
      "text": "Los Ángeles",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Nueva York",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "Miami",
      "is_correct": false
    }
  ],
  "explanation": "Deborah tiene su residencia en Las Vegas y se presenta en el Palmetto, un casino ficticio de la serie; no en Caesars Palace.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN public.quiz_answer_keys k ON k.quiz_id = q.id
  JOIN LATERAL jsonb_array_elements(k.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q4'
  WHERE q.slug = 'es-trivia-fan-de-hacks'
)
UPDATE public.quiz_answer_keys k
SET questions = jsonb_set(k.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE k.quiz_id = target.quiz_id
  AND k.questions -> target.question_index IS DISTINCT FROM target.corrected;

-- es-que-tan-profundo-llega-tu-conocimiento-de-hades-ii / q2
WITH patch(corrected) AS (
  SELECT $${
  "id": "q2",
  "question": "¿Con qué arma comienza Melinoë en Hades II?",
  "options": [
    {
      "id": "a",
      "text": "El bastón de bruja (Witch's Staff)",
      "is_correct": true
    },
    {
      "id": "b",
      "text": "Las Sister Blades",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "La Hoz de la Muerte",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "El Escudo del Caos",
      "is_correct": false
    }
  ],
  "explanation": "Melinoë comienza Hades II con el bastón de bruja (Witch's Staff). Las Sister Blades son otra de las armas nocturnas que puede desbloquear.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN LATERAL jsonb_array_elements(q.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q2'
  WHERE q.slug = 'es-que-tan-profundo-llega-tu-conocimiento-de-hades-ii'
)
UPDATE public.quizzes q
SET questions = jsonb_set(q.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE q.id = target.quiz_id;

WITH patch(corrected) AS (
  SELECT $${
  "id": "q2",
  "question": "¿Con qué arma comienza Melinoë en Hades II?",
  "options": [
    {
      "id": "a",
      "text": "El bastón de bruja (Witch's Staff)",
      "is_correct": true
    },
    {
      "id": "b",
      "text": "Las Sister Blades",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "La Hoz de la Muerte",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "El Escudo del Caos",
      "is_correct": false
    }
  ],
  "explanation": "Melinoë comienza Hades II con el bastón de bruja (Witch's Staff). Las Sister Blades son otra de las armas nocturnas que puede desbloquear.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN public.quiz_answer_keys k ON k.quiz_id = q.id
  JOIN LATERAL jsonb_array_elements(k.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q2'
  WHERE q.slug = 'es-que-tan-profundo-llega-tu-conocimiento-de-hades-ii'
)
UPDATE public.quiz_answer_keys k
SET questions = jsonb_set(k.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE k.quiz_id = target.quiz_id
  AND k.questions -> target.question_index IS DISTINCT FROM target.corrected;

-- es-trivia-fan-de-hades-ii / q4
WITH patch(corrected) AS (
  SELECT $${
  "id": "q4",
  "question": "¿Cuál es el arma inicial que empuña Melinoë?",
  "options": [
    {
      "id": "a",
      "text": "El bastón de bruja (Witch's Staff)",
      "is_correct": true
    },
    {
      "id": "b",
      "text": "Las Sister Blades",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "El arco de Artemisa",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "El escudo de Zeus",
      "is_correct": false
    }
  ],
  "explanation": "El bastón de bruja (Witch's Staff) es el arma inicial de Melinoë. Las Sister Blades son una de las armas nocturnas desbloqueables.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN LATERAL jsonb_array_elements(q.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q4'
  WHERE q.slug = 'es-trivia-fan-de-hades-ii'
)
UPDATE public.quizzes q
SET questions = jsonb_set(q.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE q.id = target.quiz_id;

WITH patch(corrected) AS (
  SELECT $${
  "id": "q4",
  "question": "¿Cuál es el arma inicial que empuña Melinoë?",
  "options": [
    {
      "id": "a",
      "text": "El bastón de bruja (Witch's Staff)",
      "is_correct": true
    },
    {
      "id": "b",
      "text": "Las Sister Blades",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "El arco de Artemisa",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "El escudo de Zeus",
      "is_correct": false
    }
  ],
  "explanation": "El bastón de bruja (Witch's Staff) es el arma inicial de Melinoë. Las Sister Blades son una de las armas nocturnas desbloqueables.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN public.quiz_answer_keys k ON k.quiz_id = q.id
  JOIN LATERAL jsonb_array_elements(k.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q4'
  WHERE q.slug = 'es-trivia-fan-de-hades-ii'
)
UPDATE public.quiz_answer_keys k
SET questions = jsonb_set(k.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE k.quiz_id = target.quiz_id
  AND k.questions -> target.question_index IS DISTINCT FROM target.corrected;

-- es-que-tan-profundo-llega-tu-conocimiento-de-pokemon / q5
WITH patch(corrected) AS (
  SELECT $${
  "id": "q5",
  "question": "¿Qué movimiento es de tipo Bicho y tiene una potencia base de 120?",
  "options": [
    {
      "id": "a",
      "text": "Tijera X",
      "is_correct": false
    },
    {
      "id": "b",
      "text": "Picadura",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Mega Cuerno",
      "is_correct": true
    },
    {
      "id": "d",
      "text": "Enjambre",
      "is_correct": false
    }
  ],
  "explanation": "Mega Cuerno (Megahorn) es un movimiento de tipo Bicho con potencia base 120. Tijera X tiene potencia 80.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN LATERAL jsonb_array_elements(q.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q5'
  WHERE q.slug = 'es-que-tan-profundo-llega-tu-conocimiento-de-pokemon'
)
UPDATE public.quizzes q
SET questions = jsonb_set(q.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE q.id = target.quiz_id;

WITH patch(corrected) AS (
  SELECT $${
  "id": "q5",
  "question": "¿Qué movimiento es de tipo Bicho y tiene una potencia base de 120?",
  "options": [
    {
      "id": "a",
      "text": "Tijera X",
      "is_correct": false
    },
    {
      "id": "b",
      "text": "Picadura",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Mega Cuerno",
      "is_correct": true
    },
    {
      "id": "d",
      "text": "Enjambre",
      "is_correct": false
    }
  ],
  "explanation": "Mega Cuerno (Megahorn) es un movimiento de tipo Bicho con potencia base 120. Tijera X tiene potencia 80.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN public.quiz_answer_keys k ON k.quiz_id = q.id
  JOIN LATERAL jsonb_array_elements(k.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q5'
  WHERE q.slug = 'es-que-tan-profundo-llega-tu-conocimiento-de-pokemon'
)
UPDATE public.quiz_answer_keys k
SET questions = jsonb_set(k.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE k.quiz_id = target.quiz_id
  AND k.questions -> target.question_index IS DISTINCT FROM target.corrected;

-- es-que-tan-profundo-llega-tu-conocimiento-de-the-last-of-us / q6
WITH patch(corrected) AS (
  SELECT $${
  "id": "q6",
  "question": "¿Cuál es el nombre del grupo religioso antagonista en The Last of Us Part II?",
  "options": [
    {
      "id": "a",
      "text": "Los Serpientes",
      "is_correct": false
    },
    {
      "id": "b",
      "text": "Los Cicatrices",
      "is_correct": true
    },
    {
      "id": "c",
      "text": "Los Lobos",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "Los Salvajes",
      "is_correct": false
    }
  ],
  "explanation": "Los Serafitas, conocidos como Cicatrices (Scars), son el culto religioso antagonista. Los Lobos son el Frente de Liberación de Washington (WLF), un grupo militar distinto.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN LATERAL jsonb_array_elements(q.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q6'
  WHERE q.slug = 'es-que-tan-profundo-llega-tu-conocimiento-de-the-last-of-us'
)
UPDATE public.quizzes q
SET questions = jsonb_set(q.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE q.id = target.quiz_id;

WITH patch(corrected) AS (
  SELECT $${
  "id": "q6",
  "question": "¿Cuál es el nombre del grupo religioso antagonista en The Last of Us Part II?",
  "options": [
    {
      "id": "a",
      "text": "Los Serpientes",
      "is_correct": false
    },
    {
      "id": "b",
      "text": "Los Cicatrices",
      "is_correct": true
    },
    {
      "id": "c",
      "text": "Los Lobos",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "Los Salvajes",
      "is_correct": false
    }
  ],
  "explanation": "Los Serafitas, conocidos como Cicatrices (Scars), son el culto religioso antagonista. Los Lobos son el Frente de Liberación de Washington (WLF), un grupo militar distinto.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN public.quiz_answer_keys k ON k.quiz_id = q.id
  JOIN LATERAL jsonb_array_elements(k.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q6'
  WHERE q.slug = 'es-que-tan-profundo-llega-tu-conocimiento-de-the-last-of-us'
)
UPDATE public.quiz_answer_keys k
SET questions = jsonb_set(k.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE k.quiz_id = target.quiz_id
  AND k.questions -> target.question_index IS DISTINCT FROM target.corrected;

-- es-que-tan-profundo-llega-tu-conocimiento-de-re-zero / q3
WITH patch(corrected) AS (
  SELECT $${
  "id": "q3",
  "question": "¿Qué pecado capital representa el arzobispo Petelgeuse?",
  "options": [
    {
      "id": "a",
      "text": "Orgullo",
      "is_correct": false
    },
    {
      "id": "b",
      "text": "Gula",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Ira",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "Pereza",
      "is_correct": true
    }
  ],
  "explanation": "Petelgeuse Romanée-Conti es el Arzobispo de la Pereza, representando el pecado capital de la Pereza. Su autoridad le permite usar 'Manos Invisibles' y poseer cuerpos.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN LATERAL jsonb_array_elements(q.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q3'
  WHERE q.slug = 'es-que-tan-profundo-llega-tu-conocimiento-de-re-zero'
)
UPDATE public.quizzes q
SET questions = jsonb_set(q.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE q.id = target.quiz_id;

WITH patch(corrected) AS (
  SELECT $${
  "id": "q3",
  "question": "¿Qué pecado capital representa el arzobispo Petelgeuse?",
  "options": [
    {
      "id": "a",
      "text": "Orgullo",
      "is_correct": false
    },
    {
      "id": "b",
      "text": "Gula",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Ira",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "Pereza",
      "is_correct": true
    }
  ],
  "explanation": "Petelgeuse Romanée-Conti es el Arzobispo de la Pereza, representando el pecado capital de la Pereza. Su autoridad le permite usar 'Manos Invisibles' y poseer cuerpos.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN public.quiz_answer_keys k ON k.quiz_id = q.id
  JOIN LATERAL jsonb_array_elements(k.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q3'
  WHERE q.slug = 'es-que-tan-profundo-llega-tu-conocimiento-de-re-zero'
)
UPDATE public.quiz_answer_keys k
SET questions = jsonb_set(k.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE k.quiz_id = target.quiz_id
  AND k.questions -> target.question_index IS DISTINCT FROM target.corrected;

-- en-starfield-fan-trivia-challenge / q2
WITH patch(corrected) AS (
  SELECT $${
  "id": "q2",
  "question": "What is the name of the player's ship at the start of the game?",
  "options": [
    {
      "id": "a",
      "text": "The Discovery",
      "is_correct": false
    },
    {
      "id": "b",
      "text": "The Razorleaf",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "The Star Eagle",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "The Frontier",
      "is_correct": true
    }
  ],
  "explanation": "The player's first ship is called the Frontier, given by Barrett at the start of the game.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN LATERAL jsonb_array_elements(q.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q2'
  WHERE q.slug = 'en-starfield-fan-trivia-challenge'
)
UPDATE public.quizzes q
SET questions = jsonb_set(q.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE q.id = target.quiz_id;

WITH patch(corrected) AS (
  SELECT $${
  "id": "q2",
  "question": "What is the name of the player's ship at the start of the game?",
  "options": [
    {
      "id": "a",
      "text": "The Discovery",
      "is_correct": false
    },
    {
      "id": "b",
      "text": "The Razorleaf",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "The Star Eagle",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "The Frontier",
      "is_correct": true
    }
  ],
  "explanation": "The player's first ship is called the Frontier, given by Barrett at the start of the game.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN public.quiz_answer_keys k ON k.quiz_id = q.id
  JOIN LATERAL jsonb_array_elements(k.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q2'
  WHERE q.slug = 'en-starfield-fan-trivia-challenge'
)
UPDATE public.quiz_answer_keys k
SET questions = jsonb_set(k.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE k.quiz_id = target.quiz_id
  AND k.questions -> target.question_index IS DISTINCT FROM target.corrected;

-- es-que-tan-profundo-llega-tu-conocimiento-de-merlina / q2
WITH patch(corrected) AS (
  SELECT $${
  "id": "q2",
  "question": "¿Cuál es el nombre de la directora de Nevermore?",
  "options": [
    {
      "id": "a",
      "text": "Marilyn Thornhill",
      "is_correct": false
    },
    {
      "id": "b",
      "text": "Morticia Addams",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Gómez Addams",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "Larissa Weems",
      "is_correct": true
    }
  ],
  "explanation": "La directora de Nevermore es Larissa Weems, una mujer elegante y estricta que fue compañera de habitación de Morticia en su juventud.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN LATERAL jsonb_array_elements(q.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q2'
  WHERE q.slug = 'es-que-tan-profundo-llega-tu-conocimiento-de-merlina'
)
UPDATE public.quizzes q
SET questions = jsonb_set(q.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE q.id = target.quiz_id;

WITH patch(corrected) AS (
  SELECT $${
  "id": "q2",
  "question": "¿Cuál es el nombre de la directora de Nevermore?",
  "options": [
    {
      "id": "a",
      "text": "Marilyn Thornhill",
      "is_correct": false
    },
    {
      "id": "b",
      "text": "Morticia Addams",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Gómez Addams",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "Larissa Weems",
      "is_correct": true
    }
  ],
  "explanation": "La directora de Nevermore es Larissa Weems, una mujer elegante y estricta que fue compañera de habitación de Morticia en su juventud.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN public.quiz_answer_keys k ON k.quiz_id = q.id
  JOIN LATERAL jsonb_array_elements(k.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q2'
  WHERE q.slug = 'es-que-tan-profundo-llega-tu-conocimiento-de-merlina'
)
UPDATE public.quiz_answer_keys k
SET questions = jsonb_set(k.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE k.quiz_id = target.quiz_id
  AND k.questions -> target.question_index IS DISTINCT FROM target.corrected;

-- es-que-tan-profundo-llega-tu-conocimiento-de-solo-leveling / q6
WITH patch(corrected) AS (
  SELECT $${
  "id": "q6",
  "question": "¿Quién es el primer monarca que aparece en la serie?",
  "options": [
    {
      "id": "a",
      "text": "Monarca del Hielo",
      "is_correct": false
    },
    {
      "id": "b",
      "text": "Monarca de la Bestia",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Monarca del Fuego",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "Monarca de la Niebla",
      "is_correct": true
    }
  ],
  "explanation": "El Monarca de la Niebla es el primer monarca en hacer su aparición, manifestándose en la mazmorra de doble piso.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN LATERAL jsonb_array_elements(q.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q6'
  WHERE q.slug = 'es-que-tan-profundo-llega-tu-conocimiento-de-solo-leveling'
)
UPDATE public.quizzes q
SET questions = jsonb_set(q.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE q.id = target.quiz_id;

WITH patch(corrected) AS (
  SELECT $${
  "id": "q6",
  "question": "¿Quién es el primer monarca que aparece en la serie?",
  "options": [
    {
      "id": "a",
      "text": "Monarca del Hielo",
      "is_correct": false
    },
    {
      "id": "b",
      "text": "Monarca de la Bestia",
      "is_correct": false
    },
    {
      "id": "c",
      "text": "Monarca del Fuego",
      "is_correct": false
    },
    {
      "id": "d",
      "text": "Monarca de la Niebla",
      "is_correct": true
    }
  ],
  "explanation": "El Monarca de la Niebla es el primer monarca en hacer su aparición, manifestándose en la mazmorra de doble piso.",
  "time_limit_seconds": 30
}$$::jsonb
), target AS (
  SELECT q.id AS quiz_id,
         (item.ord - 1)::int AS question_index,
         patch.corrected
  FROM public.quizzes q
  CROSS JOIN patch
  JOIN public.quiz_answer_keys k ON k.quiz_id = q.id
  JOIN LATERAL jsonb_array_elements(k.questions) WITH ORDINALITY AS item(value, ord)
    ON item.value ->> 'id' = 'q6'
  WHERE q.slug = 'es-que-tan-profundo-llega-tu-conocimiento-de-solo-leveling'
)
UPDATE public.quiz_answer_keys k
SET questions = jsonb_set(k.questions, ARRAY[target.question_index]::text[], target.corrected, false),
    updated_at = now()
FROM target
WHERE k.quiz_id = target.quiz_id
  AND k.questions -> target.question_index IS DISTINCT FROM target.corrected;

-- Verificación manual esperada: las preguntas corregidas no exponen is_correct
-- ni explanation en quizzes.questions; quiz_answer_keys conserva el material
-- completo para el servidor.
commit;
