<script setup lang="ts">
useHead({
  title: 'About — Abhilash S. | Graphics, Web Design & Full-Stack Engineering',
})

const { goToPage, openCaseStudy } = usePortfolioApp()
</script>

<template>
  <AboutSection @navigate="goToPage" @open-project="openCaseStudy" />
</template>
