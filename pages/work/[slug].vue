<script setup lang="ts">
import { computed } from 'vue'
import type { ProjectKey } from '~/components/WorkSection.vue'
import { VALID_PROJECTS } from '~/composables/usePortfolioApp'

const route = useRoute()
const { goToPage, openCaseStudy, handleBuildSimilar } = usePortfolioApp()

const slug = computed(() => String(route.params.slug || '') as ProjectKey)
const isValid = computed(() => VALID_PROJECTS.includes(slug.value))

if (!isValid.value) {
  await navigateTo('/')
}

useHead(() => ({
  title: isValid.value ? `${slug.value.toUpperCase()} Case Study — Abhilash S.` : 'Case Study — Abhilash S.',
}))
</script>

<template>
  <CaseStudyView
    v-if="isValid"
    :project-key="slug"
    @back="goToPage('work')"
    @select-project="openCaseStudy"
    @build-similar="handleBuildSimilar"
  />
</template>
