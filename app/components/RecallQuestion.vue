<script setup lang="ts">
import { ArrowRight, CheckCircle2, RotateCcw } from '@lucide/vue'
import { lessons, phrases, type Phrase } from '~/course'

const { phrase, listen, build } = defineProps<{ phrase: Phrase, listen: boolean, build: boolean }>()
defineEmits<{ next: [correct: boolean] }>()
const { t, record } = useCourse()
const words = phrase.nl.replace(/[.,!?]/g, '').split(' ')
const pool = lessons.find(l => l.phrases.some(p => p.id === phrase.id))?.phrases ?? phrases
const choices = shuffle([phrase, ...shuffle(pool.filter(p => p.id !== phrase.id)).slice(0, 2)])
const tiles = shuffle(words)
if (tiles.join(' ') === words.join(' ')) tiles.reverse()
const selected = ref<number[]>([])
const guess = ref('')
const correct = ref<boolean>()
const feedback = ref<HTMLElement>()
const answer = computed(() => selected.value.map(i => tiles[i]).join(' '))

function check(id?: string) {
  if (correct.value !== undefined) return
  guess.value = id ?? ''
  correct.value = build ? answer.value === words.join(' ') : id === phrase.id
  record(phrase.id, correct.value)
  nextTick(() => feedback.value?.scrollIntoView({ block: 'nearest' }))
}
</script>

<template>
  <h2>{{ build ? t('Build the Dutch sentence', 'جملهٔ هلندی را بساز') : listen ? t('What do you hear?', 'چه می‌شنوی؟') : t('Choose the Dutch translation', 'ترجمهٔ هلندی را انتخاب کن') }}</h2>
  <div class="panel prompt">
    <template v-if="listen">
      <div class="actions">
        <Listen :phrase="phrase" hidden-text /><Listen :phrase="phrase" slow hidden-text />
      </div>
      <details v-if="correct === undefined">
        <summary>{{ t('Show transcript', 'نمایش متن') }}</summary>
        <span dir="ltr" lang="nl">{{ phrase.nl }}</span>
      </details>
    </template>
    <template v-else>
      <strong lang="fa" dir="rtl">{{ phrase.fa }}</strong>
      <div lang="en" dir="ltr">{{ phrase.en }}</div>
    </template>
  </div>
  <template v-if="build">
    <div class="tiles answer" dir="ltr" lang="nl">
      <button v-for="(tile, i) in selected" :key="tile" :disabled="correct !== undefined" @click="selected.splice(i, 1)">{{ tiles[tile] }}</button>
      <span v-if="!selected.length">{{ t('Tap words in order', 'به ترتیب روی واژه‌ها بزن') }}</span>
    </div>
    <div dir="ltr" lang="nl" class="tiles">
      <button v-for="(word, i) in tiles" :key="i" :disabled="selected.includes(i) || correct !== undefined" @click="selected.push(i)">{{ word }}</button>
    </div>
    <button v-if="correct === undefined" class="primary" :disabled="selected.length !== tiles.length" @click="check()">{{ t('Check answer', 'بررسی پاسخ') }}</button>
  </template>
  <template v-else>
    <button v-for="p in choices" :key="p.id" class="panel choice" :disabled="correct !== undefined"
      :class="{ right: guess && p.id === phrase.id, wrong: !correct && p.id === guess }" @click="check(p.id)">
      <template v-if="listen">
        <span dir="ltr" lang="en">{{ p.en }}</span>
        <span dir="rtl" lang="fa">{{ p.fa }}</span>
      </template>
      <span v-else dir="ltr" lang="nl">{{ p.nl }}</span>
    </button>
  </template>
  <div v-if="correct !== undefined" ref="feedback" class="feedback" role="status">
    <strong v-if="correct"><CheckCircle2 /> {{ t('Correct!', 'درست است!') }}</strong>
    <strong v-else><RotateCcw /> {{ t('Not quite. You’ll try this one again.', 'درست نبود. این مورد را دوباره تمرین می‌کنی.') }}</strong>
    <PhraseCard :phrase="phrase" />
    <button class="primary" @click="$emit('next', correct)">{{ t('Continue', 'ادامه') }} <ArrowRight class="forward" /></button>
  </div>
</template>
