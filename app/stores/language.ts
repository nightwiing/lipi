import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { durationOptions, languageList, levelList } from '#shared/utils/learner-preferences'

export const useLanguageStore = defineStore('language', () => {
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

  const requestFetch = useRequestFetch()
  const fetchProfile = () => requestFetch('/api/learner')
  const learner = ref<Awaited<ReturnType<typeof fetchProfile>> | null>(null)

  async function fetchLearner(preferredLanguage = language.value) {
    const profile = await fetchProfile()
    const preference = preferredLanguage
      ? profile.preferences.find((row) => row.lang_code === preferredLanguage)
      : profile.preferences.find((row) =>
          languageList.some((option) => option.value === row.lang_code),
        )

    if (preferredLanguage && !preference) {
      throw new Error('Could not load the selected language preference.')
    }
    learner.value = profile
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
      await fetchLearner(language.value)
      return true
    } catch (error) {
      const response = error instanceof Error && 'data' in error ? error.data : undefined
      saveError.value =
        response &&
        typeof response === 'object' &&
        'message' in response &&
        typeof response.message === 'string'
          ? response.message
          : error instanceof Error
            ? error.message
            : 'Could not save learner preferences'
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
    learner,
    fetchLearner,
  }
})
