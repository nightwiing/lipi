<template>
  <div :inert="loading.isLoading">
    <NuxtPage />
  </div>

  <AppLoading v-if="loading.isLoading" :loading-message="loading.message" />
</template>

<script setup lang="ts">
import { useLoadingStore } from '@/stores/loading'

const loading = useLoadingStore()
</script>
