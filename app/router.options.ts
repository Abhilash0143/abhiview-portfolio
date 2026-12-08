import type { RouterConfig } from '@nuxt/schema'

export default <RouterConfig>{
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition

    if (to.hash && typeof document !== 'undefined') {
      try {
        const target = document.querySelector(to.hash)
        if (target) {
          return { el: to.hash, behavior: 'smooth' }
        }
      } catch {
        // Ignore invalid selectors like #case-study/maruthi
      }
    }

    return { top: 0 }
  },
}
