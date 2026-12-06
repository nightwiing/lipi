import { serverSupabaseClient } from '#supabase/server'
import { durationOptions, languageList, levelList } from '#shared/utils/learner-preferences'
import { z } from 'zod'

const preferences = z.object({
  language: z.string().refine((value) => languageList.some((option) => option.value === value)),
  level: z.string().refine((value) => levelList.some((option) => option.value === value)),
  duration: z.number().refine((value) => durationOptions.some((option) => option.value === value)),
})

export default defineEventHandler(async (event): Promise<z.infer<typeof preferences>> => {
  const { language, level, duration } = await readValidatedBody(event, preferences.parse)
  const client = await serverSupabaseClient(event)
  const { data, error } = await client
    .from('learner_languages')
    .upsert(
      {
        learner_id: useRuntimeConfig(event).testLearnerId,
        lang_code: language,
        lang_level: level,
        daily_learning_duration: String(duration),
      },
      { onConflict: 'learner_id,lang_code' },
    )
    .select('lang_code, lang_level, daily_learning_duration')
    .single()

  if (error) {
    console.error('Failed to save learner preferences', error.code, error.message)
    throw createError({ statusCode: 500, message: error.message })
  }

  return {
    language: data.lang_code,
    level: data.lang_level,
    duration: Number(data.daily_learning_duration),
  }
})
