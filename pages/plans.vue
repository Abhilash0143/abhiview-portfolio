<script setup lang="ts">
useHead({
  title: 'Plans — Abhilash S. | Website & App Packages',
})

const { goToPage, handleChoosePlan } = usePortfolioApp()
</script>

<template>
  <PricingSection @navigate="goToPage" @choose-plan="handleChoosePlan" />
</template>
