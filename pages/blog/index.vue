<script setup lang="ts">
const { data: blogs } = await useAsyncData('blog-index', () => {
  return queryCollection('blog')
    .order('date', 'DESC')
    .select('title', 'path', 'description')
    .all()
})
</script>

<template lang="pug">
  #pages-blog-index
    NuxtLink(v-for="blog in blogs" :key="blog.path" :to="blog.path")
      h2 {{ blog.title }}
      p {{ blog.description }}
</template>
