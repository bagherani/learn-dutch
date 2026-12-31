<script setup lang="ts">
defineProps<{ art: string }>()
const base = useRuntimeConfig().app.baseURL
</script>

<template>
  <img class="artwork" :src="`${base}models/${art}.webp`" width="384" height="384"
    alt="" loading="lazy" decoding="async" draggable="false">
</template>
