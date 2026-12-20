/**
 * True only after client mount. Use it to gate UI that depends on
 * localStorage (cart) so prerendered HTML and the client never mismatch.
 */
export function useHydrated() {
  const hydrated = useState('zt-hydrated', () => false)
  onMounted(() => { hydrated.value = true })
  return hydrated
}
