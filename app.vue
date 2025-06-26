<script setup lang="ts">
useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} - 筆記國度` : '筆記國度';
  },
})
</script>

<template lang="pug">
  UApp
    NuxtLayout
      NuxtPage
</template>
