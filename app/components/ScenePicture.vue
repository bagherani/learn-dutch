<script setup lang="ts">
import { places, type Scene } from '~/course'

const props = defineProps<{ scene: Scene }>()
const { progress } = useCourse()
const base = useRuntimeConfig().app.baseURL
const image = computed(() => places.find(p => p.id === props.scene.place)!.image)
const vector = computed(() => image.value.endsWith('.svg'))
const night = computed(() => {
  if (!progress.value.theme) return '(prefers-color-scheme: dark)'
  return progress.value.theme === 'dark' ? 'all' : 'not all'
})
</script>

<template>
  <picture class="streetscape">
    <source v-if="!vector" :media="night" :srcset="`${base}${image}-night.webp`">
    <img :src="`${base}${image}${vector ? '' : '.webp'}`" width="1440" height="900" fetchpriority="high" draggable="false" alt="">
  </picture>
</template>

<style scoped>
.streetscape {
  display: block; overflow: hidden;
  background: linear-gradient(light-dark(#9bd5ff,#142d5b), light-dark(#ffe9bd,#8a6692) 65%);
}
img { width: 100%; height: 100%; object-fit: cover; object-position: center 58%; display: block }
</style>
