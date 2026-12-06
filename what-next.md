# Guided lessons and learner progress

**Resume here when the database decision is made.** Start with one Spanish A1 objective, `es-a1-001` (greetings and personal introductions), and take it through lesson generation, interruption, resume, assessment, and selection of the next activity. The database choice is open. The session and assessment flow below is the proposed first implementation.

## Starting point

[Spanish guidelines](guidelines/languages/spanish.ts) already give objectives stable IDs, prerequisites, and skills. The alphabet, letter sounds, and word-stress orientation is now part of `es-a1-001` and comes before greetings. The [guided tutor guidelines](guidelines/tutor/guided.ts) describe adaptive practice. The [live chat endpoint](server/api/chat.post.ts) currently uses its own conversational prompt. For lessons, reuse the structured-output and server-side Zod validation pattern from the [tutor response schema](shared/schemas/tutor-response.ts).

## The session loop

1. When the learner opens Guided mode, look for an unfinished session for that learner and language. Resume it at the first unanswered step, with the same questions and saved answers.
2. When they start a new session, choose a skill from the objective checklist using prior attempts. Generate JSON for this session only. The learner's 5-, 10-, or 15-minute choice sets the activity budget. Learners can take longer or move ahead early.
3. Validate and save the generated lesson before showing it. Save each submitted answer and the resume position together. Reopening the app should never regenerate a partially completed quiz.
4. At the end, save a short summary grounded in the attempts, including help used and the next skill to practise. Finishing a session and completing an objective are separate events.

## First lesson contract

Write one reference lesson by hand before tuning generation. Give it a schema version, lesson ID, objective ID, and ordered steps with stable IDs and types that select Vue components. Start with an explanation, a practice prompt, and a check. Tag each assessed item with the skill or skills it can demonstrate. Validate activity rules as well as JSON shape, and review generated examples for natural language and answerability.

## Deciding when es-a1-001 is complete

Define a small skill checklist in app-readable data, tied to the existing registry ID. Count the alphabet and stress orientation as covered once the learner has seen it and tried a brief activity. For communication, track choosing an appropriate greeting, introducing oneself, and asking and answering questions about name, origin, and occupation. Distinguish asking from answering so evidence for one does not automatically credit the other.

Offer **Check my skills** early for confident learners, or suggest the quiz after practice. A fresh classmate introduction can check several skills in one exchange. Credit each skill the response demonstrates. If the learner introduces themselves but never asks a question, arrange another opportunity to ask. Leave anything the task did not elicit unchecked.

Save each assessed response with its skill ID, result, and hint use. Suggested states are `unchecked`, `needs_practice`, `with_help`, and `demonstrated`. For open responses, have the model apply a short skill-specific rubric that accepts understandable regional variants. Lipi computes the progress indicator from saved evidence and can show the number of skills demonstrated alongside the remaining skills.

Move on once the orientation is covered and the required skills have been demonstrated in fresh exchanges without supplying the answer. Recheck remaining gaps with new examples. Session count and duration do not determine advancement. In the text-only experience, show **Text practice complete** and allow progression through text activities. Keep pronunciation and spoken interaction pending until learner audio and spoken exchange can provide evidence.

## Next implementation step

After choosing persistence, define the pilot checklist and reference lesson together. A candidate starting model is one session record holding learner, language, objective, lesson JSON, status, current step, attempts, and summary. Verify the first slice by refreshing after a submitted answer, resuming the same lesson, and checking that a missed skill is selected for further practice. Expand to additional objectives after that loop works.
