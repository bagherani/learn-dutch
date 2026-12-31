<script setup lang="ts">
import { ArrowRight, Lightbulb, PartyPopper, X } from '@lucide/vue'
import { lessons, type Phrase } from '~/course'

const props = defineProps<{
  lesson?: typeof lessons[number]
  mode?: { id: string, label: string, pool: Phrase[] }
}>()
const { t, label, progress } = useCourse()
const exit = props.lesson ? '/' : '/?tab=practice'
const next = computed(() => lessons.find(l => !progress.value.completed.includes(l.id)))
const totalPairs = props.lesson?.tips.length ?? 0
const pair = ref(0)
const currentPair = computed(() => props.lesson?.phrases.slice(pair.value * 2, pair.value * 2 + 2))
const tip = computed(() => props.lesson?.tips[pair.value])

// Freeze the round: answering and bookmarking change the practice pools.
const round = shuffle(props.lesson?.phrases ?? props.mode?.pool ?? []).slice(0, 6)
const sentences = round.filter(p => p.nl.split(' ').length >= 3).slice(0, 2)
const listening = round.filter(p => !sentences.includes(p)).slice(0, 2)
const queue = ref(round)
const count = queue.value.length
const current = computed(() => queue.value[0])
const step = ref(0)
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
  if (!correct) queue.value.push(previous)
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
      <h2>{{ t('Listen and repeat aloud', 'گوش کن و با صدای بلند تکرار کن') }}</h2>
      <PhraseCard v-for="line in currentPair" :key="line.id" :phrase="line" />
      <div class="tip"><Lightbulb :size="23" /> <span>{{ label(tip) }}</span></div>
      <button class="primary" @click="advance">
        {{ pair + 1 === totalPairs ? t('Start practice', 'شروع تمرین') : t('Continue', 'ادامه') }}
        <ArrowRight class="forward" />
      </button>
    </template>
    <template v-else-if="current">
      <p class="counter">{{ t('Correct', 'درست') }}: <bdi dir="ltr">{{ correctCount }} / {{ count }}</bdi></p>
      <RecallQuestion :key="step" :phrase="current"
        :listen="mode?.id === 'listen' || listening.some(p => p.id === current?.id)"
        :build="mode?.id !== 'listen' && sentences.some(p => p.id === current?.id)" @next="finishQuestion" />
    </template>
    <div v-else class="summary panel">
      <PartyPopper v-if="count" :size="60" color="#f59a28" />
      <h2>{{ count ? t('Goed gedaan!', 'آفرین!') : t('Nothing to practice yet', 'هنوز چیزی برای تمرین نیست') }}</h2>
      <p v-if="count">
        {{ t('Correct', 'درست') }}: <bdi dir="ltr">{{ count }} / {{ count }}</bdi><br>
        {{ t('Your next reviews will appear in Practice.', 'مرورهای بعدی را در بخش تمرین می‌بینی.') }}
      </p>
      <NuxtLink v-if="lesson && next" replace class="primary" :to="{ query: { lesson: next.id } }">
        {{ t('Next', 'بعدی') }}: {{ label(next) }} <ArrowRight class="forward" />
      </NuxtLink>
      <NuxtLink :to="exit" class="return">{{ lesson ? t('Back to lessons', 'بازگشت به درس‌ها') : t('Back to practice', 'بازگشت به تمرین') }}</NuxtLink>
    </div>
  </section>
</template>
