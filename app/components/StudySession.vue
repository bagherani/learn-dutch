<script setup lang="ts">
import { ArrowRight, Lightbulb, PartyPopper, X } from '@lucide/vue'
import { levels, lessons, type Phrase } from '~/course'

const props = defineProps<{
  lesson?: typeof lessons[number]
  mode?: { id: string, label: string, pool: Phrase[] }
}>()
const { t, label, progress, next } = useCourse()
const route = useRoute()
const explore = route.query.lab || route.query.topic
const exit = props.lesson ? '/' : explore
  ? { query: { tab: 'explore', lab: route.query.lab, topic: route.query.topic } }
  : '/?tab=practice'
if (props.lesson) {
  const index = lessons.findIndex(item => item.id === props.lesson?.id)
  const level = levels.find(l => index >= l.start && index < l.end)
  if (level && level.id !== (progress.value.level ?? 'A0')) progress.value.level = level.id
}
const rolePlay = ref(false)
const recording = ref(false)
const totalPairs = props.lesson?.tips.length ?? 0
const pair = ref(0)
const currentPair = computed(() => props.lesson?.phrases.slice(pair.value * 2, pair.value * 2 + 2))
const tip = computed(() => props.lesson?.tips[pair.value])

// Freeze the round: answering and bookmarking change the practice pools.
const round = shuffle(props.lesson?.phrases ?? props.mode?.pool ?? []).slice(0, route.query.topic ? 8 : 6)
const sentences = round.filter(p => p.nl.split(' ').length >= 3).slice(0, 2)
const listening = round.filter(p => !sentences.includes(p)).slice(0, 2)
const queue = ref(round)
const count = queue.value.length
const current = computed(() => queue.value[0])
const task = computed(() => {
  switch (props.mode?.id) {
    case 'listen':
    case 'pictures':
    case 'articles':
    case 'sounds':
    case 'dictation':
      return props.mode.id
  }
  if (sentences.some(p => p.id === current.value?.id)) return 'build'
  return listening.some(p => p.id === current.value?.id) ? 'listen' : 'translate'
})
const step = ref(0)
const missed = ref<Phrase[]>([])
const correctCount = computed(() => count - queue.value.length)
const heading = ref<HTMLElement>()
function advance() {
  if (pair.value < totalPairs) pair.value++
  step.value++
  nextTick(() => {
    heading.value?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  })
}
function finishQuestion(correct: boolean) {
  const previous = queue.value.shift()!
  if (!correct) {
    if (!missed.value.some(p => p.id === previous.id)) missed.value.push(previous)
    queue.value.push(previous)
  }
  if (!queue.value.length && props.lesson && !progress.value.completed.includes(props.lesson.id)) {
    progress.value.completed.push(props.lesson.id)
  }
  advance()
}
</script>

<template>
  <section class="narrow session">
    <div class="session-title">
      <h1 ref="heading" tabindex="-1">{{ lesson ? label(lesson) : mode?.label }}</h1>
      <NuxtLink class="icon" :to="exit" :aria-label="t('Exit', 'خروج')"><X /></NuxtLink>
    </div>
    <progress v-if="count" :max="totalPairs + count" :value="pair + correctCount" :aria-label="t('Progress', 'پیشرفت')" />
    <template v-if="lesson && tip">
      <p class="counter">{{ t('Conversation', 'گفت‌وگو') }} <bdi dir="ltr">{{ pair + 1 }} / {{ totalPairs }}</bdi></p>
      <h2>{{ rolePlay ? t('Listen and reply in Dutch', 'گوش کن و به هلندی جواب بده') : t('Listen and repeat aloud', 'گوش کن و با صدای بلند تکرار کن') }}</h2>
      <label class="role"><input v-model="rolePlay" type="checkbox"> {{ t('Hide replies for speaking practice', 'مخفی کردن جواب‌ها برای تمرین مکالمه') }}</label>
      <template v-for="(line, i) in currentPair" :key="line.id">
        <template v-if="rolePlay && i === 1">
          <details class="reply">
            <summary>{{ t('Your turn. Say this, then tap to check:', 'نوبت توست. این را بگو و بعد جواب را ببین:') }} <strong>{{ label(line) }}</strong></summary>
            <PhraseCard :phrase="line" :inert="recording" />
          </details>
          <VoiceReply v-model:busy="recording" />
        </template>
        <PhraseCard v-else :phrase="line" :inert="recording" />
      </template>
      <div class="tip"><Lightbulb :size="23" /> <span>{{ label(tip) }}</span></div>
      <button class="primary" :disabled="recording" @click="advance">
        {{ pair + 1 === totalPairs ? t('Start practice', 'شروع تمرین') : t('Continue', 'ادامه') }}
        <ArrowRight class="forward" />
      </button>
    </template>
    <template v-else-if="current">
      <p class="counter">{{ t('Correct', 'درست') }}: <bdi dir="ltr">{{ correctCount }} / {{ count }}</bdi></p>
      <RecallQuestion :key="step" :phrase="current" :task="task" @next="finishQuestion" />
    </template>
    <div v-else class="summary panel">
      <PartyPopper v-if="count" :size="60" color="#f59a28" />
      <h2>{{ count ? t('Goed gedaan!', 'آفرین!') : t('Nothing to practice yet', 'هنوز چیزی برای تمرین نیست') }}</h2>
      <p v-if="count">
        {{ t('Correct on the first try', 'پاسخ درست در تلاش اول') }}: <bdi dir="ltr">{{ count - missed.length }} / {{ count }}</bdi><br>
        {{ t('Your next reviews will appear in Practice.', 'مرورهای بعدی را در بخش تمرین می‌بینی.') }}
      </p>
      <details v-if="missed.length" class="recap">
        <summary>{{ t('Review the ones you tried again', 'مرور مواردی که دوباره تمرین کردی') }} ({{ missed.length }})</summary>
        <PhraseCard v-for="p in missed" :key="p.id" :phrase="p" />
      </details>
      <NuxtLink v-if="lesson && next" replace class="primary" :to="{ query: { lesson: next.id } }">
        {{ t('Next', 'بعدی') }}: {{ label(next) }} <ArrowRight class="forward" />
      </NuxtLink>
      <NuxtLink :to="exit" class="return">{{ lesson ? t('Back to lessons', 'بازگشت به درس‌ها') : explore ? t('Back to Explore', 'بازگشت به کشف') : t('Back to practice', 'بازگشت به تمرین') }}</NuxtLink>
    </div>
  </section>
</template>
