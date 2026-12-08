<script setup lang="ts">
useHead({
  title: 'Contact — Abhilash S. | Request a Quote or Collaborate',
})

const { selectedBanner, selectedType, prefillDetails, showToast } = usePortfolioApp()
</script>

<template>
  <ContactSection
    :selected-banner="selectedBanner"
    :selected-type="selectedType"
    :prefill-details="prefillDetails"
    @clear-plan="selectedBanner = ''"
    @toast="showToast"
  />
</template>
