import {
  getLessonById,
  getLessons,
  spanishCurriculumSources,
  spanishTeachingGuidelines,
  type Lesson,
  type LessonChecklistItem,
} from '../shared/utils/lesson-catalog'
import { createA1Prompt } from './cefr/a1'
import { createA2Prompt } from './cefr/a2'
import { createB1Prompt } from './cefr/b1'
import { createB2Prompt } from './cefr/b2'
import { createC1Prompt } from './cefr/c1'
import { createC2Prompt } from './cefr/c2'
import {
  withPromptContext,
  type CefrLevel,
  type CorePromptOptions,
  type LearningMode,
  type PromptContext,
} from './context'
import { createFrenchPrompt } from './languages/french'
import { createGermanPrompt } from './languages/german'
import { audioEvidenceGuidance, createCorePrompt } from './tutor/core'
import { createFreePrompt } from './tutor/free'
import { createGuidedPrompt } from './tutor/guided'
import { lessonGenerationInstructions } from './tutor/lesson-generation'

export type { CefrLevel, CorePromptOptions, LearningMode, PromptContext } from './context'
export {
  createA1Prompt,
  createA2Prompt,
  createB1Prompt,
  createB2Prompt,
  createC1Prompt,
  createC2Prompt,
  createFrenchPrompt,
  createGermanPrompt,
  createCorePrompt,
  createFreePrompt,
  createGuidedPrompt,
}

export interface GuidelinesPromptOptions extends CorePromptOptions {
  targetLanguage: string
  mode?: LearningMode
}

export interface LessonGenerationPromptOptions
  extends Pick<CorePromptOptions, 'tutorName' | 'explanationLanguage' | 'goals' | 'learnerEvidence'> {
  practiceCapabilities?: readonly NonNullable<LessonChecklistItem['evidence']>[]
}

const cefrPrompts = new Map([
  ['A1', createA1Prompt],
  ['A2', createA2Prompt],
  ['B1', createB1Prompt],
  ['B2', createB2Prompt],
  ['C1', createC1Prompt],
  ['C2', createC2Prompt],
])

const levelTitles: Record<CefrLevel, string> = {
  A1: 'Beginner',
  A2: 'Elementary',
  B1: 'Intermediate',
  B2: 'Upper Intermediate',
  C1: 'Advanced',
  C2: 'Proficient',
}

const evidenceLabels: Record<NonNullable<LessonChecklistItem['evidence']>, string> = {
  listening: 'listening',
  speaking: 'speaking',
  interaction: 'spoken interaction',
}

function formatObjective(lesson: Lesson): string {
  return [
    `### ${lesson.id} — ${lesson.title}`,
    '',
    `- **Objective:** ${lesson.objective}`,
    `- **Vocabulary:** ${lesson.vocabulary}`,
    `- **Grammar:** ${lesson.grammar}`,
    ...(lesson.teachingNotes ? [`- **Teaching notes:** ${lesson.teachingNotes}`] : []),
    '- **Skills checklist:**',
    ...lesson.checklist.map(({ criterion, evidence }) =>
      evidence ? `  - ${criterion} (Evidence: ${evidenceLabels[evidence]})` : `  - ${criterion}`,
    ),
    `- **Prerequisites:** ${lesson.prerequisiteIds.join(', ') || 'None'}.`,
    `- **CEFR alignment:** ${lesson.cefrAlignment}`,
  ].join('\n')
}

const spanishCurriculum = (Object.keys(levelTitles) as CefrLevel[])
  .map((level) =>
    [
      `## ${level} — ${levelTitles[level]}`,
      ...getLessons('es', level).map(formatObjective),
    ].join('\n\n'),
  )
  .join('\n\n')

function formatSpanishPrompt(evidenceGuidance?: string): string {
  return [
    '# Spanish Language Learning Guidelines',
    spanishTeachingGuidelines,
    evidenceGuidance,
    spanishCurriculum,
    spanishCurriculumSources,
  ].filter(Boolean).join('\n\n')
}

export function createSpanishPrompt(context: PromptContext = {}): string {
  return withPromptContext(formatSpanishPrompt(audioEvidenceGuidance), context)
}

const languagePrompts = new Map([
  ['spanish', formatSpanishPrompt],
  ['french', createFrenchPrompt],
  ['german', createGermanPrompt],
])

const modePrompts = { guided: createGuidedPrompt, free: createFreePrompt }

/** Compose core, mode, curriculum, and CEFR guidance with learner context added once. */
export function createGuidelinesPrompt(options: GuidelinesPromptOptions): string {
  const { targetLanguage, tutorName, level, mode = 'free' } = options
  const languagePrompt = languagePrompts.get(targetLanguage.trim().toLowerCase())
  const sections = [
    createCorePrompt({ tutorName }),
    modePrompts[mode](),
    languagePrompt?.(),
    level ? cefrPrompts.get(level)?.() : undefined,
  ]

  return withPromptContext(sections.filter(Boolean).join('\n\n'), options)
}

export function createLessonGenerationPrompt(
  lessonId: string,
  options: LessonGenerationPromptOptions = {},
): string {
  const lesson = getLessonById(lessonId)
  if (!lesson) throw new RangeError(`Unknown lesson ID: ${lessonId}`)

  const cefrPrompt = cefrPrompts.get(lesson.level)
  if (!cefrPrompt) throw new RangeError(`Unknown CEFR level: ${lesson.level}`)

  const { tutorName, explanationLanguage = 'English', goals, learnerEvidence } = options
  const capabilities = ['text', ...(options.practiceCapabilities ?? [])]
  const sections = [
    createCorePrompt({ tutorName }),
    lessonGenerationInstructions,
    lesson.language === 'es' ? spanishTeachingGuidelines : undefined,
    cefrPrompt(),
    `## Selected lesson\n\n${JSON.stringify(lesson, null, 2)}`,
    `## Available practice capabilities\n\n${capabilities.join(', ')}`,
  ]

  return withPromptContext(sections.filter(Boolean).join('\n\n'), {
    explanationLanguage,
    goals,
    learnerEvidence,
  })
}
