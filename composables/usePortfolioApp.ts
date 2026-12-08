import type { PageId } from '~/components/SiteHeader.vue'
import type { ProjectKey } from '~/components/WorkSection.vue'

export const ROUTE_BY_PAGE: Record<PageId, string> = {
  work: '/',
  about: '/about',
  services: '/services',
  plans: '/plans',
  compare: '/compare',
  contact: '/contact',
}

export const VALID_PROJECTS: ProjectKey[] = ['maruthi', 'ausum', 'finance', 'ecommerce', 'inventory']

let toastTimer: ReturnType<typeof setTimeout> | null = null

export function usePortfolioApp() {
  const selectedBanner = useState<string>('portfolio-selected-banner', () => '')
  const selectedType = useState<string>('portfolio-selected-type', () => 'Growth Engine')
  const prefillDetails = useState<string>('portfolio-prefill-details', () => '')
  const toastMessage = useState<string>('portfolio-toast-message', () => '')
  const toastVisible = useState<boolean>('portfolio-toast-visible', () => false)

  function showToast(message: string) {
    toastMessage.value = message
    toastVisible.value = true
    if (toastTimer) clearTimeout(toastTimer)
    toastTimer = setTimeout(() => {
      toastVisible.value = false
    }, 2600)
  }

  function goToPage(pageId: PageId) {
    return navigateTo(ROUTE_BY_PAGE[pageId] || '/')
  }

  function openCaseStudy(key: ProjectKey) {
    return navigateTo(`/work/${key}`)
  }

  function handleSelectService(serviceName: string) {
    selectedType.value = serviceName
    selectedBanner.value = serviceName
    showToast(`Selected: ${serviceName}`)
    return goToPage('contact')
  }

  function handleChoosePlan(planName: string, scopeLabel?: string) {
    selectedType.value = planName
    selectedBanner.value = scopeLabel ? `${planName} — ${scopeLabel}` : planName
    prefillDetails.value = `Hi Abhilash, I'd like to request a quote for the ${planName} plan${scopeLabel ? ` (${scopeLabel})` : ''}. Here are a few details about my project: `
    showToast(`Quote selected: ${planName}`)
    return goToPage('contact')
  }

  function handleBuildSimilar(projectTitle: string) {
    selectedBanner.value = `Similar to: ${projectTitle}`
    prefillDetails.value = `Hi Abhilash, I'd like to build a project similar to "${projectTitle}". Here is what I have in mind: `
    return goToPage('contact')
  }

  return {
    selectedBanner,
    selectedType,
    prefillDetails,
    toastMessage,
    toastVisible,
    showToast,
    goToPage,
    openCaseStudy,
    handleSelectService,
    handleChoosePlan,
    handleBuildSimilar,
  }
}
