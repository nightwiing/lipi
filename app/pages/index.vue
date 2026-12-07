<template>
  <div class="flex h-dvh min-h-svh w-full overflow-hidden bg-background text-foreground">
    <AppSidebar />

    <TabsRoot
      as="section"
      default-value="guided"
      class="flex min-w-0 flex-1 flex-col overflow-hidden"
    >
      <AppHeader :learning-modes="learningModes" />

      <main class="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto px-3 py-6 sm:px-4 md:px-6">
        <h1 class="shrink-0 text-base font-semibold sm:text-2xl">Hola Aman</h1>

        <TabsContent value="guided" class="flex-1 outline-none">
          <LessonsCatalog :lessons="lessons" />
        </TabsContent>
        <TabsContent value="free" class="flex-1 outline-none" />
      </main>
    </TabsRoot>
  </div>
</template>

<script setup lang="ts">
import { TabsContent, TabsRoot } from 'reka-ui'
import { useLanguageStore } from '@/stores/language'
import { useLearnerStore } from '@/stores/learner'
import { getLessons } from '#shared/utils/lesson-catalog'

definePageMeta({
  middleware: async () => {
    const learnerStore = useLearnerStore()
    const languageStore = useLanguageStore()
    if (!learnerStore.learner) {
      const profile = await learnerStore.fetchLearner()
      languageStore.applyPreferences(profile.preferences)
    }
    if (!languageStore.isComplete) return navigateTo('/onboarding')
  },
})

const languageStore = useLanguageStore()
const lessons = computed(() => getLessons(languageStore.language, languageStore.level))

const learningModes = [
  { label: 'Guided learning', value: 'guided', icon: 'BookOpen' },
  { label: 'Free learning', value: 'free', icon: 'ChatDots' },
] as const
</script>
