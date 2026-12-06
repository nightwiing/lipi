<template>
  <header
    class="grid min-h-14 shrink-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b px-3 py-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:px-4 md:px-6"
  >
    <div>
      <p class="font-medium">
        {{ selectedLanguage }}
      </p>
      <span class="text-sm font-normal text-muted-foreground">{{ selectedLevel }}</span>
    </div>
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
</template>

<script setup lang="ts">
import { TabsList, TabsTrigger } from 'reka-ui'
import type * as icons from 'reicon-vue'
import { useLanguageStore } from '@/stores/language'

defineProps<{
  learningModes: ReadonlyArray<{
    label: string
    value: string
    icon: Exclude<keyof typeof icons, 'createIcon'>
  }>
}>()

const languageStore = useLanguageStore()
const selectedLanguage = computed(
  () => languageStore.languageList.find((option) => option.value === languageStore.language)?.label,
)
const selectedLevel = computed(
  () => languageStore.levelList.find((option) => option.value === languageStore.level)?.label,
)
</script>
