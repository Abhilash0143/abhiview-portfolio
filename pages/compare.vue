<script setup lang="ts">
useHead({
  title: 'Compare Plans — Abhilash S.',
})

const { goToPage } = usePortfolioApp()
</script>

<template>
  <CompareSection @navigate="goToPage" />
</template>
