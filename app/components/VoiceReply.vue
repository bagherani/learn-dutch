<script setup lang="ts">
import { Mic, Play, RotateCcw, Square, Trash2 } from '@lucide/vue'

const take = defineModel<Blob>()
const busy = defineModel<boolean>('busy', { required: true })
const { t } = useCourse()
const { player, failed, play, stop } = usePlayback()
const key = useId()
const playing = computed(() => player.value?.key === key)
const supported = import.meta.client && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined'
const recorder = shallowRef<MediaRecorder>()
const unavailable = ref(false)
let stream: MediaStream | undefined
let timer: ReturnType<typeof setTimeout>
let attempt = 0

function release() {
  attempt++
  clearTimeout(timer)
  if (recorder.value?.state === 'recording') recorder.value.stop()
  stream?.getTracks().forEach(track => track.stop())
  stream = recorder.value = undefined
  busy.value = false
}

async function record() {
  stop()
  unavailable.value = false
  busy.value = true
  const current = ++attempt
  try {
    const input = await navigator.mediaDevices.getUserMedia({ audio: true })
    // The permission sheet can outlive the lesson.
    if (current !== attempt) {
      input.getTracks().forEach(track => track.stop())
      return
    }
    stream = input
    const mic = new MediaRecorder(input)
    const parts: Blob[] = []
    recorder.value = mic
    mic.ondataavailable = event => { if (event.data.size) parts.push(event.data) }
    mic.onerror = () => {
      if (current !== attempt) return
      unavailable.value = true
      release()
    }
    mic.onstop = () => {
      if (current !== attempt) return
      if (parts.length) take.value = new Blob(parts, { type: mic.mimeType || parts[0]!.type })
      else unavailable.value = true
      release()
    }
    mic.start()
    timer = setTimeout(finish, 12000)
  } catch (error) {
    if (current !== attempt) return
    release()
    if (!(error instanceof DOMException)) throw error
    unavailable.value = true
  }
}

function finish() {
  if (recorder.value?.state === 'recording') recorder.value.stop()
}

function hide() {
  if (document.hidden && busy.value) release()
}
onMounted(() => document.addEventListener('visibilitychange', hide))
onBeforeUnmount(() => {
  document.removeEventListener('visibilitychange', hide)
  stop(key)
  release()
})
</script>

<template>
  <div class="voice" aria-live="polite">
    <div v-if="supported" class="actions">
      <button v-if="recorder" class="capture" @click="finish">
        <Square :size="16" fill="currentColor" /> {{ t('Stop recording', 'توقف ضبط') }}
      </button>
      <button v-else-if="busy" @click="release">{{ t('Cancel', 'انصراف') }}</button>
      <template v-else-if="take">
        <button @click="play(key, [take])">
          <Square v-if="playing" :size="16" fill="currentColor" /><Play v-else :size="17" />
          {{ playing ? t('Stop', 'توقف') : t('Play my voice', 'پخش صدای من') }}
        </button>
        <button :aria-label="t('Record again', 'ضبط دوباره')" @click="record"><RotateCcw :size="18" /></button>
        <button :aria-label="t('Delete recording', 'حذف صدا')" @click="stop(key); take = undefined"><Trash2 :size="18" /></button>
      </template>
      <button v-else @click="record"><Mic :size="19" /> {{ t('Record my reply', 'ضبط پاسخ من') }}</button>
    </div>
    <small v-if="!supported || unavailable" role="alert">{{ t('Microphone unavailable. You can still practise aloud.', 'میکروفون در دسترس نیست. می‌تونی با صدای بلند تمرین کنی.') }}</small>
    <small v-else-if="failed === key" role="alert">{{ t('Recording could not play. Try again.', 'پخش ضبط ممکن نشد. دوباره امتحان کن.') }}</small>
    <small v-else-if="recorder">{{ t('Speak now · up to 12 seconds', 'حالا صحبت کن · تا ۱۲ ثانیه') }}</small>
    <small v-else>{{ t('Optional · stays on this device until you leave', 'اختیاری · فقط تا خروج روی همین دستگاه می‌ماند') }}</small>
  </div>
</template>

<style scoped>
.voice { margin: 12px 0; text-align: center; color: var(--muted) }
.actions { justify-content: center; gap: 8px; margin-bottom: 5px }
button {
  display: flex; align-items: center; justify-content: center; gap: 8px;
  border-radius: 24px; min-width: 44px; min-height: 44px; color: var(--blue);
  background: var(--pale); padding-inline: 12px; font-weight: 800;
}
button:first-child { padding-inline: 18px }
button.capture { color: white; background: #bd342c }
small { display: block; font-size: .8rem }
</style>
