<template>
  <div :inert="loading.message !== undefined">
    <NuxtPage />
  </div>
  <div
    v-if="loading.message !== undefined"
    role="status"
    class="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-background text-foreground"
  >
    <span
      aria-hidden="true"
      class="size-8 rounded-full border-2 border-muted border-t-primary motion-safe:animate-spin"
    />
    <p>{{ loading.message }}</p>
  </div>
</template>

<script setup lang="ts">
import { useLoadingStore } from '@/stores/loading'

const loading = useLoadingStore()
</script>
