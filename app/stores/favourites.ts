import { defineStore } from 'pinia'

/** Hearted product ids (persisted). Real store: sync to the customer account. */
export const useFavouritesStore = defineStore('favourites', () => {
  const ids = ref<string[]>([])
  const has = (id: string) => ids.value.includes(id)
  const toggle = (id: string) => {
    ids.value = has(id) ? ids.value.filter(i => i !== id) : [...ids.value, id]
  }
  return { ids, has, toggle }
}, { persist: true })
