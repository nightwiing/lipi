<template>
  <div class="flex h-dvh min-h-svh w-full overflow-hidden bg-background text-foreground">
    <ChatSidebar />

    <TabsRoot
      as="section"
      default-value="guided"
      class="flex min-w-0 flex-1 flex-col overflow-hidden"
    >
      <header
        class="grid min-h-14 shrink-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b px-3 py-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:px-4 md:px-6"
      >
        <p class="min-w-0 text-sm font-medium">
          {{ selectedLanguage }}
          <span class="font-normal text-muted-foreground">{{ selectedLevel }}</span>
        </p>
        <TabsList
          class="col-span-2 row-start-2 flex justify-self-center rounded-none border bg-muted p-1 sm:col-span-1 sm:col-start-2 sm:row-start-1"
          aria-label="Learning mode"
        >
          <TabsTrigger
            v-for="mode in learningModes"
            :key="mode.value"
            :value="mode.value"
            class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-none border border-transparent px-3 py-1.5 text-xs font-medium whitespace-nowrap text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground sm:text-sm"
          >
            <UiIcon :name="mode.icon" :size="16" class="shrink-0" />
            {{ mode.label }}
          </TabsTrigger>
        </TabsList>
        <div
          class="col-start-2 row-start-1 flex size-8 items-center justify-center justify-self-end rounded-full bg-muted text-xs font-semibold sm:col-start-3"
          role="img"
          aria-label="User profile: AU"
        >
          AU
        </div>
      </header>

      <main class="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto px-3 py-6 sm:px-4 md:px-6">
        <h1 class="shrink-0 text-base font-semibold sm:text-2xl">Hola Aman</h1>

        <TabsContent
          v-for="mode in learningModes"
          :key="mode.value"
          :value="mode.value"
          class="flex-1 outline-none"
        />
      </main>
    </TabsRoot>
  </div>
</template>

<script setup lang="ts">
import { TabsContent, TabsList, TabsRoot, TabsTrigger } from 'reka-ui'
import { useLanguageStore } from '@/stores/language'

definePageMeta({
  middleware: async () => {
    const store = useLanguageStore()
    if (!store.learner) await store.fetchLearner()
    if (!store.isComplete) return navigateTo('/onboarding')
  },
})

const languageStore = useLanguageStore()
const learningModes = [
  { label: 'Guided learning', value: 'guided', icon: 'BookOpen' },
  { label: 'Free learning', value: 'free', icon: 'ChatDots' },
] as const

const selectedLanguage = computed(
  () => languageStore.languageList.find((option) => option.value === languageStore.language)?.label,
)
const selectedLevel = computed(() =>
  languageStore.levelList
    .find((option) => option.value === languageStore.level)
    ?.label.replace(' · ', ' '),
)
</script>
