<script setup lang="ts">
import { ArrowRight, CheckCircle2, RotateCcw } from '@lucide/vue'
import { lessons, phrases, sounds, topics, words as vocabulary, type Phrase } from '~/course'

const { phrase, task } = defineProps<{
  phrase: Phrase
  task: 'build' | 'listen' | 'translate' | 'dictation' | 'pictures' | 'articles' | 'sounds'
}>()
defineEmits<{ next: [correct: boolean] }>()
const { t, record, label } = useCourse()
const word = vocabulary.find(w => w.noun.id === phrase.id)
const sound = sounds.find(s => s.pair.some(p => p.id === phrase.id))
const words = phrase.nl.replace(/[.,!?]/g, '').split(' ')
const pool = lessons.find(l => l.phrases.some(p => p.id === phrase.id))?.phrases ?? phrases
const choices = shuffle([phrase, ...shuffle(pool.filter(p => p.nl !== phrase.nl && p.en !== phrase.en && p.fa !== phrase.fa)).slice(0, 2)])
const pictures = word ? shuffle([
  word,
  ...shuffle(topics.find(group => group.words.includes(word))!.words.filter(w => w !== word)).slice(0, 3),
]) : []
const pair = shuffle(sound?.pair ?? [])
const prompts = computed(() => ({
  build: t('Rebuild the sentence as spoken', 'جمله را همان‌طور که می‌شنوی بساز'),
  listen: t('What do you hear?', 'چه می‌شنوی؟'),
  translate: t('Choose the Dutch translation', 'ترجمهٔ هلندی را انتخاب کن'),
  pictures: t('Which picture matches the audio?', 'صدا با کدوم تصویر مطابقت داره؟'),
  articles: t('Which article fits?', 'کدام حرف تعریف درسته؟'),
  sounds: t('Which word follows “Ik zeg”?', 'بعد از «Ik zeg» کدوم کلمه رو می‌شنوی؟'),
  dictation: t('Type what you hear', 'هرچه می‌شنوی بنویس'),
}))
const typed = ref('')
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
  if (task === 'build') correct.value = answer.value === words.join(' ')
  else if (task === 'dictation') correct.value = matchesDutch(typed.value, phrase.nl)
  else if (task === 'articles') correct.value = id === words[0]
  else correct.value = id === phrase.id
  record(phrase.id, correct.value)
  nextTick(() => feedback.value?.scrollIntoView({ block: 'nearest' }))
}
</script>

<template>
  <h2>{{ prompts[task] }}</h2>
  <div class="panel prompt">
    <template v-if="task === 'articles' && word">
      <Artwork class="mini" :art="word.art" />
      <strong lang="nl" dir="ltr">___ {{ words.slice(1).join(' ') }}</strong>
      <div>{{ label(phrase) }}</div>
    </template>
    <template v-else-if="task !== 'build' && task !== 'translate'">
      <div class="actions">
        <Listen :phrase="phrase" hidden-text /><Listen :phrase="phrase" slow hidden-text />
      </div>
      <details v-if="correct === undefined && task === 'listen'">
        <summary>{{ t('Show transcript', 'نمایش متن') }}</summary>
        <span dir="ltr" lang="nl">{{ phrase.nl }}</span>
      </details>
    </template>
    <template v-else>
      <strong lang="fa" dir="rtl">{{ phrase.fa }}</strong>
      <div lang="en" dir="ltr">{{ phrase.en }}</div>
      <div v-if="task === 'build'" class="actions">
        <Listen :phrase="phrase" hidden-text /><Listen :phrase="phrase" slow hidden-text />
      </div>
    </template>
  </div>
  <form v-if="task === 'dictation'" class="dictation" @submit.prevent="check()">
    <label for="typed">{{ t('Ignore capitals and punctuation. Keep the Dutch spelling.', 'حروف بزرگ و نشانه‌گذاری مهم نیستند. به املای هلندی دقت کن.') }}</label>
    <input id="typed" v-model="typed" class="panel" lang="nl" dir="ltr" autocomplete="off" autocorrect="off"
      autocapitalize="none" :spellcheck="false" :disabled="correct !== undefined">
    <template v-if="correct === undefined">
      <button class="primary" :disabled="!typed.trim()">{{ t('Check answer', 'بررسی پاسخ') }}</button>
      <button type="button" class="return" @click="check()">{{ t('Reveal answer', 'نمایش جواب') }}</button>
    </template>
  </form>
  <div v-else-if="task === 'pictures'" class="gallery picture-options">
    <button v-for="w in pictures" :key="w.art" class="panel" :disabled="correct !== undefined" :aria-label="label(w.noun)"
      :class="{ right: guess && phrase.id === w.noun.id, wrong: !correct && guess === w.noun.id }" @click="check(w.noun.id)">
      <Artwork :art="w.art" />
    </button>
  </div>
  <div v-else-if="task === 'articles'" class="pair" dir="ltr">
    <button v-for="article in ['de', 'het']" :key="article" lang="nl" class="choice" :disabled="correct !== undefined"
      :class="{ right: guess && words[0] === article, wrong: !correct && guess === article }" @click="check(article)">{{ article }}</button>
  </div>
  <div v-else-if="task === 'sounds'" class="pair" dir="ltr">
    <button v-for="p in pair" :key="p.id" class="choice" lang="nl" :disabled="correct !== undefined"
      :class="{ right: guess && phrase.id === p.id, wrong: !correct && guess === p.id }" @click="check(p.id)">{{ p.word }}</button>
  </div>
  <template v-else-if="task === 'build'">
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
      <template v-if="task === 'listen'">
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
    <div v-if="task === 'sounds' && sound" class="tip">{{ label(sound) }}</div>
    <div v-if="word" class="tip"><span><bdi lang="nl" dir="ltr">{{ word.example.nl }}</bdi> · {{ label(word.example) }}</span><Listen :phrase="word.example" /></div>
    <button class="primary" @click="$emit('next', correct)">{{ t('Continue', 'ادامه') }} <ArrowRight class="forward" /></button>
  </div>
</template>
