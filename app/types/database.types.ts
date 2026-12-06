type Learner = {
  id: string
  created_at: string
  username: string | null
}

type LearnerLanguage = {
  id: number
  created_at: string
  learner_id: string | null
  lang_code: string
  lang_level: string
  daily_learning_duration: string
}

export type Database = {
  public: {
    Tables: {
      learners: {
        Row: Learner
        Insert: Pick<Learner, 'id'> & Partial<Omit<Learner, 'id'>>
        Update: Partial<Learner>
        Relationships: []
      }
      learner_languages: {
        Row: LearnerLanguage
        Insert: Partial<LearnerLanguage>
        Update: Partial<LearnerLanguage>
        Relationships: [
          {
            foreignKeyName: 'learner_languages_learner_id_fkey'
            columns: ['learner_id']
            isOneToOne: false
            referencedRelation: 'learners'
            referencedColumns: ['id']
          },
        ]
      }
    }
    Views: Record<never, never>
    Functions: Record<never, never>
    Enums: Record<never, never>
    CompositeTypes: Record<never, never>
  }
}
