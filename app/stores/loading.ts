import { defineStore } from 'pinia'

export const useLoadingStore = defineStore('loading', () => {
  const pending = ref<{ id: number; message: string }[]>([])
  let nextId = 0
  const message = computed(() => pending.value.at(-1)?.message)

  async function during<T>(text: string, task: () => Promise<T>): Promise<T> {
    const id = nextId++
    pending.value.push({ id, message: text })
    try {
      return await task()
    } finally {
      pending.value = pending.value.filter((item) => item.id !== id)
    }
  }

  return { pending, message, during }
})
