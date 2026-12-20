import { defineStore } from 'pinia'
import type { DemoOrder } from '~/types'

/** Holds the last DEMO order for the success page (session only). */
export const useOrderStore = defineStore('order', () => {
  const lastOrder = ref<DemoOrder | null>(null)
  const set = (o: DemoOrder) => { lastOrder.value = o }
  return { lastOrder, set }
}, {
  persist: { storage: piniaPluginPersistedstate.sessionStorage() },
})
