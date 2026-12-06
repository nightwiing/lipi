import type { InternalApi } from 'nitropack/types'
import { FetchError } from 'ofetch'
import { defineStore } from 'pinia'

export type LearnerProfile = InternalApi['/api/learner']['get']

export const useLearnerStore = defineStore('learner', () => {
  const learner = ref<LearnerProfile | null>(null)

  async function fetchLearner() {
    try {
      const profile = await $fetch('/api/learner')
      learner.value = profile
      return profile
    } catch (error) {
      const response = error instanceof FetchError ? error.response : undefined
      throw createError({
        statusCode: response?.status ?? 500,
        message: response?._data?.message ?? 'Could not load the learner profile.',
        cause: error,
      })
    }
  }

  return { learner, fetchLearner }
})
