<script setup lang="ts">
import { Volume2, Turtle, Square } from '@lucide/vue'
import type { Phrase } from '~/course'

const props = defineProps<{ phrase: Phrase, slow?: boolean, hiddenText?: boolean }>()
const { t } = useCourse()
const base = useRuntimeConfig().app.baseURL
const player = useState<HTMLAudioElement | null>('player', () => null)
const failed = ref(false)
let clip: HTMLAudioElement | undefined
const playing = computed(() => player.value !== null && player.value === clip)

async function play() {
  const stop = playing.value
  player.value?.pause()
  player.value = null
  if (stop) return
  failed.value = false
  const audio = new Audio(`${base}audio/${props.phrase.id}.mp3`)
  clip = audio
  player.value = audio
  audio.playbackRate = props.slow ? 0.75 : 1
  audio.onended = () => { if (player.value === audio) player.value = null }
  try {
    await audio.play()
  } catch (error) {
    if (!(error instanceof DOMException)) throw error
    if (player.value === audio) {
      failed.value = true
      player.value = null
    }
  }
}

onBeforeUnmount(() => {
  if (playing.value) {
    player.value?.pause()
    player.value = null
  }
})
</script>

<template>
  <button class="icon listen" :class="{ playing, slow }" :aria-label="playing ? t('Stop', 'توقف')
    : (slow ? t('Play slowly', 'پخش آهسته') : t('Listen', 'گوش کن')) + (hiddenText ? '' : `: ${phrase.nl}`)" @click="play">
    <Square v-if="playing" :size="16" fill="currentColor" />
    <Turtle v-else-if="slow" />
    <Volume2 v-else />
  </button>
  <small v-if="failed" role="alert">{{ t('Audio unavailable', 'صدا در دسترس نیست') }}</small>
</template>
