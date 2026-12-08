// Node.js 25+ defines globalThis.localStorage/sessionStorage stubs whose methods
// are missing unless --localstorage-file is configured, which causes SSR libraries
// (such as @vue/devtools-kit) that check `typeof localStorage !== 'undefined'` to crash.
function clearBrokenNodeStorage(key: 'localStorage' | 'sessionStorage') {
  const desc = Object.getOwnPropertyDescriptor(globalThis, key)
  if (!desc) return
  try {
    const val = (globalThis as Record<string, unknown>)[key] as { getItem?: unknown } | undefined
    if (val && typeof val.getItem !== 'function') {
      Object.defineProperty(globalThis, key, {
        value: undefined,
        configurable: true,
        writable: true,
      })
    }
  } catch {
    // Ignore if global property cannot be read or redefined
  }
}

clearBrokenNodeStorage('localStorage')
clearBrokenNodeStorage('sessionStorage')

export default defineNitroPlugin(() => {})
