<script setup lang="ts">
const { data: blogs } = await useAsyncData('blog-index', () => {
  return queryCollection('blog')
    .order('date', 'DESC')
    .select('title', 'path', 'description')
    .all()
})
</script>

<template>
  <div>
    <NuxtLink v-for="blog in blogs" :key="blog.path" :to="blog.path">
      <h2>{{ blog.title }}</h2>
      <p>{{ blog.description }}</p>
    </NuxtLink>
  </div>
</template>
