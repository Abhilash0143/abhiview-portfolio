<script setup lang="ts">
useHead({
  title: 'Abhilash S. — Full-Stack Engineer, Designer & Web Architect',
})

const { goToPage, openCaseStudy, handleSelectService, handleChoosePlan, showToast } = usePortfolioApp()
</script>

<template>
  <WorkSection
    @navigate="goToPage"
    @open-project="openCaseStudy"
    @select-service="handleSelectService"
    @choose-plan="handleChoosePlan"
    @toast="showToast"
  />
</template>
