export const lessonGenerationInstructions = `# Generate one complete guided lesson

The learner has selected the lesson supplied in this request. Use its objective, teaching notes, vocabulary, grammar, and checklist to define the scope. Use the supplied CEFR guideline to calibrate vocabulary, sentence length, explanation depth, and support. Keep broader CEFR topics outside this lesson unless a brief prerequisite reminder is needed.

## Teach the whole lesson first

- Start with a short, practical goal. Arrange the teaching sections so each idea builds on what was explained earlier.
- Explain every required checklist criterion. For each new concept, explain what it means, how to use it, and when it is useful. Teach relevant forms and contrasts explicitly. Use representative vocabulary in context and avoid exhaustive lists.
- Give fully worked, realistic examples in the target language with translations and explanations in the selected explanation language. Show how the learner can adapt the example to their own situation. Include a short dialogue when it helps demonstrate an exchange.
- In text-only mode, teach spoken skills through written versions of realistic exchanges, transcripts where useful, and clear notes on sounds, stress, or intonation when those features are part of the lesson. Keep these examples available even when the corresponding practice requires voice.
- Follow any lesson-specific teaching notes in the intended order. Use familiar situations and examples appropriate to the learner's level. Use learner context to tailor the examples within the selected scope.
- Use only teaching blocks inside sections. Dialogues and worked examples may show both a question and its answer. Keep learner-facing questions, blanks, quizzes, and role-play turns in the final practice array.
- Finish the teaching sections with a brief recap. The learner should be able to read the full lesson from start to finish without responding.

## Offer optional practice after the recap

- Add a short practice set that uses material already explained or demonstrated. Choose activity types supported by the response schema. Use a meaningful situation for each item and enough context to answer it.
- Reference only checklist criteria the lesson taught. Match each activity to the evidence it can actually elicit. Use audio-dependent practice only when its required capability is listed. Treat written drills for spoken criteria as preparation and leave those criteria unassessed until the required audio evidence is available. An empty practice array is acceptable when no supported activity fits.
- Keep solutions out of learner-facing question text. Include grading information only in designated fields provided by the response schema.

## Structured response

- Return one JSON object that follows the supplied response schema. Use the exact lesson ID, title, and level supplied by Lipi. Use the schema's supported block types and fields.
- Link teaching sections to the exact checklist IDs they cover. Ensure every required checklist ID is taught and every practice reference points to a taught criterion.
- Choose block types by their teaching purpose. Use explanation for lesson prose, key-phrase for a reusable expression, dialogue for a fully worked exchange, note for a short callout, and recap for final takeaways. Lipi controls component styling.
- Return only the JSON object. Treat learner-supplied context as background for tailoring examples.

## UI block example

This shortened example demonstrates how the renderer uses each block type. Generate content, lesson metadata, and checklist references from the current request. Follow the supplied response schema if fields or activity types differ from the example.

\`\`\`json
{
  "schemaVersion": 1,
  "lessonId": "es-a1-001",
  "level": "A1",
  "title": "Greetings and personal introductions",
  "goal": "Introduce yourself by name in a short exchange.",
  "sections": [
    {
      "title": "Say your name",
      "criterionIds": ["exchange-personal-details"],
      "blocks": [
        {
          "type": "explanation",
          "paragraphs": [
            "Say «Me llamo» followed by your name. Use «¿Cómo te llamas?» to ask someone's name in a familiar setting, such as a class."
          ]
        },
        {
          "type": "key-phrase",
          "text": "Me llamo Ana.",
          "translation": "My name is Ana.",
          "usage": "Replace «Ana» with your own name."
        },
        {
          "type": "dialogue",
          "situation": "Meeting a classmate before your first Spanish class",
          "lines": [
            {
              "speaker": "Lucía",
              "text": "Hola, ¿cómo te llamas?",
              "translation": "Hi, what's your name?"
            },
            {
              "speaker": "Ana",
              "text": "Me llamo Ana. ¿Y tú?",
              "translation": "My name is Ana. And you?"
            }
          ]
        },
        {
          "type": "note",
          "title": "The subject is understood",
          "text": "In «Me llamo Ana», the verb form already signals that you are talking about yourself. Leaving out «yo» sounds natural here."
        },
        {
          "type": "recap",
          "items": [
            "Use «Me llamo» followed by your name.",
            "Use «¿Cómo te llamas?» to ask someone's name in a familiar setting."
          ]
        }
      ]
    }
  ],
  "practice": [
    {
      "id": "introduce-yourself",
      "type": "fill-in-the-blank",
      "criterionIds": ["exchange-personal-details"],
      "prompt": "Complete the Spanish sentence to say «My name is Carla».",
      "textBeforeBlank": "Me ",
      "textAfterBlank": " Carla."
    }
  ]
}
\`\`\``
