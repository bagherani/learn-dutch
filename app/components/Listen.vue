<script setup lang="ts">
import { Volume2, Turtle, Square } from '@lucide/vue'
import type { Phrase } from '~/course'

const props = defineProps<{ phrase: Phrase, slow?: boolean, hiddenText?: boolean }>()
const { t } = useCourse()
const { player, failed, play, stop } = usePlayback()
const key = computed(() => props.phrase.id + (props.slow ? ':slow' : ''))
const playing = computed(() => player.value?.key === key.value)
watch(key, (_, previous) => stop(previous))
onBeforeUnmount(() => stop(key.value))
</script>

<template>
  <button class="icon listen" :class="{ playing, slow }" :aria-label="playing ? t('Stop', 'توقف')
    : (slow ? t('Play slowly', 'پخش آهسته') : t('Listen', 'گوش کن')) + (hiddenText ? '' : `: ${phrase.nl}`)" @click="play(key, [phrase], slow)">
    <Square v-if="playing" :size="16" fill="currentColor" />
    <Turtle v-else-if="slow" />
    <Volume2 v-else />
  </button>
  <small v-if="failed === key" role="alert">{{ t('Audio unavailable', 'صدا در دسترس نیست') }}</small>
</template>
