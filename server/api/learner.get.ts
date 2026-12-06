import { serverSupabaseClient } from '#supabase/server'
import type { Database } from '~/types/database.types'

type Tables = Database['public']['Tables']
type LearnerProfile = Tables['learners']['Row'] & {
  preferences: Pick<
    Tables['learner_languages']['Row'],
    'id' | 'lang_code' | 'lang_level' | 'daily_learning_duration'
  >[]
}

export default defineEventHandler(async (event): Promise<LearnerProfile> => {
  const client = await serverSupabaseClient<Database>(event)
  const { data, error } = await client
    .from('learners')
    .select(
      'id, username, created_at, preferences:learner_languages(id, lang_code, lang_level, daily_learning_duration)',
    )
    .eq('id', useRuntimeConfig(event).testLearnerId)
    .order('id', { referencedTable: 'preferences', ascending: false })
    .maybeSingle()

  if (error) throw createError({ statusCode: 500, message: error.message })
  if (!data) throw createError({ statusCode: 404, message: 'Learner not found' })
  return data
})
