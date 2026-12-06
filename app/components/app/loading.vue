<template>
  <div
    role="status"
    class="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-background text-foreground"
  >
    <span
      aria-hidden="true"
      class="size-8 rounded-full border-2 border-muted border-t-primary motion-safe:animate-spin"
    />
    <p>{{ loadingMessage }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps({
  loadingMessage: String,
})
</script>
