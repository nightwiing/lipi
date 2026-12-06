import { defineStore } from 'pinia'
import { FetchError } from 'ofetch'
import { useLearnerStore, type LearnerProfile } from '@/stores/learner'
import { durationOptions, languageList, levelList } from '#shared/utils/learner-preferences'

export const useLanguageStore = defineStore('language', () => {
  const learnerStore = useLearnerStore()
  const language = ref('')
  const level = ref('')
  const duration = ref(0)
  const saving = ref(false)
  const saveError = ref('')

  const isComplete = computed(
    () =>
      languageList.some((option) => option.value === language.value) &&
      levelList.some((option) => option.value === level.value) &&
      durationOptions.some((option) => option.value === duration.value),
  )

  function applyPreferences(preferences: LearnerProfile['preferences']) {
    const preferredLanguage = language.value
    const preference = preferredLanguage
      ? preferences.find((row) => row.lang_code === preferredLanguage)
      : preferences.find((row) => languageList.some((option) => option.value === row.lang_code))

    if (preferredLanguage && !preference) {
      throw new Error('Could not load the selected language preference.')
    }
    language.value = preference?.lang_code ?? ''
    level.value = preference?.lang_level ?? ''
    duration.value = Number(preference?.daily_learning_duration ?? 0)
  }

  async function savePreferences() {
    if (saving.value || !isComplete.value) return false

    saving.value = true
    saveError.value = ''
    try {
      await $fetch('/api/learner-preference', {
        method: 'PUT',
        body: { language: language.value, level: level.value, duration: duration.value },
      })
      const profile = await learnerStore.fetchLearner()
      applyPreferences(profile.preferences)
      return true
    } catch (error) {
      if (error instanceof FetchError && typeof error.data?.message === 'string') {
        saveError.value = error.data.message
      } else {
        saveError.value =
          error instanceof Error ? error.message : 'Could not save learner preferences'
      }
      return false
    } finally {
      saving.value = false
    }
  }

  return {
    language,
    languageList,
    level,
    levelList,
    duration,
    durationOptions,
    isComplete,
    saving,
    saveError,
    savePreferences,
    applyPreferences,
  }
})
