<script setup lang="ts">
useSeoMeta({
  title: '筆記國度',
  description: 'LINE 數位版名片的作者，LINE 官方認證 API Expert，如果有製作 LINE 聊天機器人的相關疑問，歡迎直接跟我聊聊喔！',
})
</script>

<template lang="pug">
  UContainer.grid.grid-cols-2.gap-4
    .flex-1.flex.flex-col.items-center
      .border-primary.border-3.rounded-full.max-w-2xs.my-3
        NuxtImg.border-transparent.border-3.rounded-full(src="https://www.gravatar.com/avatar/8d9b432d861e4ac0e40954a800ae90a1?s=2048")
      h1.text-4xl.my-3.tracking-widest 戴均民
    .flex-1
</template>
