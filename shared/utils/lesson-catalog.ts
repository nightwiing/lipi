export interface Lesson {
  readonly id: string
  readonly title: string
}

const lessonCatalog: readonly {
  language: string
  level: string
  lessons: readonly Lesson[]
}[] = [
  {
    language: 'es',
    level: 'A1',
    lessons: [
      { id: 'es-a1-001', title: 'Greetings and personal introductions' },
      { id: 'es-a1-002', title: 'Exchanging and checking contact details' },
      { id: 'es-a1-003', title: 'People, family, and possessions' },
      { id: 'es-a1-004', title: 'Home and immediate surroundings' },
      { id: 'es-a1-005', title: 'Daily routines and time' },
      { id: 'es-a1-006', title: 'Likes and simple choices' },
      { id: 'es-a1-007', title: 'Basic purchases and food orders' },
      { id: 'es-a1-008', title: 'Immediate needs and physical states' },
      { id: 'es-a1-009', title: 'Notices and predictable information' },
      { id: 'es-a1-010', title: 'Supported exchange and communication repair' },
      { id: 'es-a1-011', title: 'Familiar words in slow speech' },
      { id: 'es-a1-012', title: 'Sound–spelling foundations' },
    ],
  },
  {
    language: 'es',
    level: 'A2',
    lessons: [
      { id: 'es-a2-001', title: 'Background and everyday circumstances' },
      { id: 'es-a2-002', title: 'Completed events and experiences' },
      { id: 'es-a2-003', title: 'Past habits and simple anecdotes' },
      { id: 'es-a2-004', title: 'Current activities and practical plans' },
      { id: 'es-a2-005', title: 'Shopping comparisons and service requests' },
      { id: 'es-a2-006', title: 'Directions and practical instructions' },
      { id: 'es-a2-007', title: 'Health and everyday difficulties' },
      { id: 'es-a2-008', title: 'Everyday reading and relaying main points' },
      { id: 'es-a2-010', title: 'Cooperative exchanges and social conventions' },
      { id: 'es-a2-011', title: 'Clear messages and short oral descriptions' },
      { id: 'es-a2-012', title: 'Stress and intelligibility in familiar phrases' },
    ],
  },
  {
    language: 'es',
    level: 'B1',
    lessons: [
      { id: 'es-b1-001', title: 'Connected narratives and personal change' },
      { id: 'es-b1-002', title: 'Travel problems and practical solutions' },
      { id: 'es-b1-003', title: 'Opinions with reasons' },
      { id: 'es-b1-004', title: 'Hopes, recommendations, and reactions' },
      { id: 'es-b1-005', title: 'Plans, predictions, and future conditions' },
      { id: 'es-b1-006', title: 'Instructions and everyday advice' },
      { id: 'es-b1-007', title: 'Informational reading and paraphrase' },
      { id: 'es-b1-009', title: 'Collaborative discussion and clarification' },
      { id: 'es-b1-010', title: 'Sustaining conversation through paraphrase' },
      { id: 'es-b1-011', title: 'Main points and unprepared oral exchange' },
      { id: 'es-b1-012', title: 'Intelligible connected speech' },
    ],
  },
  {
    language: 'es',
    level: 'B2',
    lessons: [
      { id: 'es-b2-001', title: 'Sustained arguments and alternatives' },
      { id: 'es-b2-002', title: 'Hypotheses, regrets, and unreal outcomes' },
      { id: 'es-b2-003', title: 'Certainty, evaluation, and reference' },
      { id: 'es-b2-004', title: 'Reporting statements and requests' },
      { id: 'es-b2-005', title: 'Detailed spoken explanations' },
      { id: 'es-b2-006', title: 'Stance and literary interpretation' },
      { id: 'es-b2-008', title: 'Negotiation and disagreement' },
      { id: 'es-b2-009', title: 'Detailed mediation of texts and ideas' },
      { id: 'es-b2-010', title: 'Register and regional appropriateness' },
      { id: 'es-b2-011', title: 'Extended oral argument and discussion' },
      { id: 'es-b2-012', title: 'Prosody for clear emphasis' },
    ],
  },
  {
    language: 'es',
    level: 'C1',
    lessons: [
      { id: 'es-c1-001', title: 'Implicit meaning in demanding texts' },
      { id: 'es-c1-002', title: 'Nuanced stance and evidential distance' },
      { id: 'es-c1-003', title: 'Information structure and fine grammatical control' },
      { id: 'es-c1-005', title: 'Diplomatic social and professional interaction' },
      { id: 'es-c1-006', title: 'Idioms, connotation, and cultural references' },
      { id: 'es-c1-007', title: 'Mediation of long complex material' },
      { id: 'es-c1-008', title: 'Guiding collaborative reasoning' },
      { id: 'es-c1-009', title: 'Implicit oral discourse and flexible delivery' },
      { id: 'es-c1-010', title: 'Prosody and pragmatic intent' },
    ],
  },
  {
    language: 'es',
    level: 'C2',
    lessons: [
      { id: 'es-c2-001', title: 'Complex texts and interpretive nuance' },
      { id: 'es-c2-002', title: 'Synthesis across conflicting sources' },
      { id: 'es-c2-003', title: 'Precise reformulation and ambiguity control' },
      { id: 'es-c2-005', title: 'Sensitive interaction and unobtrusive repair' },
      { id: 'es-c2-006', title: 'Sociolinguistic nuance and rhetorical play' },
      { id: 'es-c2-007', title: 'Mediation across perspectives and communities' },
      { id: 'es-c2-008', title: 'Fast varied speech and oral-source synthesis' },
      { id: 'es-c2-009', title: 'Effortless oral interaction and effective presentation' },
      { id: 'es-c2-010', title: 'Prosody for fine shades of meaning' },
    ],
  },
]

export function getLessons(language: string, level: string): readonly Lesson[] {
  return (
    lessonCatalog.find((entry) => entry.language === language && entry.level === level)?.lessons ??
    []
  )
}
