import { serverSupabaseClient } from '#supabase/server'
import { isError } from 'h3'
import type { Database } from '~/types/database.types'

type Tables = Database['public']['Tables']
type LearnerProfile = Tables['learners']['Row'] & {
  preferences: Pick<
    Tables['learner_languages']['Row'],
    'id' | 'lang_code' | 'lang_level' | 'daily_learning_duration'
  >[]
}

export default defineEventHandler(async (event): Promise<LearnerProfile> => {
  try {
    const client = await serverSupabaseClient<Database>(event)
    const { data, error } = await client
      .from('learners')
      .select(
        'id, username, created_at, preferences:learner_languages(id, lang_code, lang_level, daily_learning_duration)',
      )
      .eq('id', useRuntimeConfig(event).testLearnerId)
      .order('id', { referencedTable: 'preferences', ascending: false })
      .single()

    if (error) {
      // Filtering by primary key guarantees at most one learner.
      if (error.code === 'PGRST116') {
        throw createError({ statusCode: 404, message: 'Learner not found' })
      }
      throw error
    }
    return data
  } catch (error) {
    if (isError(error)) throw error
    throw createError({ statusCode: 500, message: 'Failed to fetch learner', cause: error })
  }
})
