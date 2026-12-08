<script setup lang="ts">
useHead({
  title: 'Services — Abhilash S. | Design, Development & Care',
})

const { goToPage, handleSelectService } = usePortfolioApp()
</script>

<template>
  <ServicesSection @navigate="goToPage" @select-service="handleSelectService" />
</template>
