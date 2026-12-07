<template>
  <section aria-labelledby="lessons-heading" class="mt-6 space-y-4">
    <h2 id="lessons-heading" class="text-lg font-semibold">Lessons</h2>

    <ol v-if="lessons.length" class="grid gap-3 md:grid-cols-2">
      <li
        v-for="(lesson, index) in lessons"
        :key="lesson.id"
        class="flex items-start gap-3 rounded-lg border bg-card p-4 text-card-foreground hover:shadow"
      >
        <span
          aria-hidden="true"
          class="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-sm font-medium tabular-nums"
        >
          {{ index + 1 }}
        </span>
        <h3 class="pt-1 text-sm leading-6 font-medium">{{ lesson.title }}</h3>
      </li>
    </ol>
    <p v-else class="text-sm text-muted-foreground">
      Lessons for this language and level aren’t available yet.
    </p>
  </section>
</template>

<script setup lang="ts">
import type { Lesson } from '#shared/utils/lesson-catalog'

defineProps<{ lessons: readonly Lesson[] }>()
</script>
