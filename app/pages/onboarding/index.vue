<template>
  <main class="h-dvh overflow-y-auto bg-background text-foreground">
    <div class="mx-auto flex min-h-full w-full max-w-2xl flex-col justify-center gap-8 px-6 py-12">
      <header class="space-y-2">
        <h1 class="text-2xl font-semibold">What would you like to learn?</h1>
        <p class="text-sm text-muted-foreground">Choose your preferences.</p>
      </header>

      <OnboardingSelector
        :model-value="languageStore.language"
        :disabled="languageStore.saving"
        label="Choose a language"
        :options="languageStore.languageList"
        @update:model-value="languageStore.language = $event"
      />

      <OnboardingSelector
        :model-value="languageStore.level"
        label="Choose your level"
        :options="languageStore.levelList"
        :disabled="languageStore.saving || !languageStore.language"
        @update:model-value="languageStore.level = $event"
      />

      <OnboardingSelector
        :model-value="languageStore.duration"
        label="Choose your daily learning duration"
        :options="languageStore.durationOptions"
        :disabled="languageStore.saving || !languageStore.level"
        @update:model-value="selectDuration"
      />
      <p v-if="languageStore.saveError" role="alert">{{ languageStore.saveError }}</p>
    </div>
  </main>
</template>

<script setup lang="ts">
import { useLanguageStore } from '@/stores/language'

import { useLoadingStore } from '@/stores/loading'

const loading = useLoadingStore()
const languageStore = useLanguageStore()

async function selectDuration(value: number) {
  if (loading.isLoading) return
  languageStore.duration = value
  loading.message = 'Saving your preferences…'
  loading.isLoading = true

  try {
    if (await languageStore.savePreferences()) {
      loading.message = 'Opening your home screen…'
      await navigateTo('/', { replace: true })
    }
  } finally {
    loading.isLoading = false
    loading.message = ''
  }
}
</script>
