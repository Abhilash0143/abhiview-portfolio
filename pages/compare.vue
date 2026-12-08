<script setup lang="ts">
useHead({
  title: 'Compare Plans — Abhilash S.',
})

const { goToPage, handleChoosePlan } = usePortfolioApp()
</script>

<template>
  <CompareSection @navigate="goToPage" @choose-plan="handleChoosePlan" />
</template>
