<script setup lang="ts">
import { ArrowRight, Check, CheckCheck, Lightbulb, Mic, Play, Square, X } from '@lucide/vue'
import { cities, places, words, type Phrase, type Scene } from '~/course'

const { scene } = defineProps<{ scene: Scene }>()
const { t, label, progress, today, visits, nextStop, record } = useCourse()
const { player, failed, stop, say, play } = usePlayback()
progress.value.level = scene.level
const { turns, closing } = planScene(scene, progress.value.reviews, today.value, visits(scene))
const choices = turns.map(turn => shuffle(turn.replies))
const place = places.find(p => p.id === scene.place)!
const city = cities.find(c => c.id === scene.city)!
const onward = computed(() => nextStop(scene))
const index = ref(0)
const turn = computed(() => turns[index.value])
const tried = ref<string[]>([])
const correct = ref(false)
const object = computed(() => {
  if (!correct.value || !turn.value) return
  const { target } = turn.value
  return words.find(w => mentionsNoun(target.nl, w.noun.nl))
})
const hint = ref(false)
const revealed = ref(false)
const fromMemory = computed(() => turn.value?.familiar && !revealed.value)
const missed = ref<Phrase[]>([])
const retry = ref(0)
const recording = ref(false)
const takes = ref<(Blob | undefined)[]>([])
const withVoice = ref(true)
const heading = ref<HTMLElement>()
const feedback = ref<HTMLElement>()
const transcript = [...turns.flatMap(t => [t.prompt, t.target]), closing]
const playing = computed(() => player.value?.key === scene.id)
const position = computed(() => playing.value ? player.value!.index : transcript.length - 1)
const speaker = computed(() => turn.value?.prompt ?? transcript[position.value]!)

function choose(reply: Phrase) {
  const current = turn.value!
  say(reply)
  if (reply.id !== current.target.id) {
    if (!tried.value.length) {
      record(current.target.id, false)
      missed.value.push(current.target)
    }
    tried.value.push(reply.id)
    hint.value = true
    return
  }
  // After a miss, only rebuilding the line from memory counts as a correct review.
  if (!tried.value.length) record(reply.id, true)
  correct.value = true
  nextTick(() => {
    feedback.value?.focus({ preventScroll: true })
    feedback.value?.scrollIntoView({ block: 'nearest' })
  })
}

function advance(recalled?: boolean) {
  if (turn.value) {
    index.value++
    correct.value = hint.value = revealed.value = false
    tried.value = []
  } else {
    const line = missed.value.shift()!
    if (!recalled) missed.value.push(line)
    retry.value++
  }
  if (turn.value) say(turn.value.prompt)
  else if (!missed.value.length) {
    progress.value.visits ??= {}
    progress.value.visits[scene.id] = visits(scene) + 1
    say(closing)
  }
  nextTick(() => {
    heading.value?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  })
}

function replay() {
  play(scene.id, transcript.map((line, i) => {
    const take = i % 2 ? takes.value[(i - 1) / 2] : undefined
    return withVoice.value && take ? take : line
  }))
}

onBeforeUnmount(() => {
  stop(scene.id)
  tried.value.forEach(id => stop(id))
})
</script>

<template>
  <section class="street session" :class="{ narrow: !turn && missed.length }">
    <div class="session-title">
      <h1 ref="heading" tabindex="-1">{{ label(scene) }}</h1>
      <span v-if="turn" class="turn-count" dir="ltr">{{ index + 1 }} / {{ turns.length }}</span>
      <NuxtLink to="/" class="icon" :aria-label="t('Exit', 'خروج')"><X /></NuxtLink>
    </div>
    <progress :value="index + Number(correct)" :max="turns.length" :aria-label="t('Conversation progress', 'پیشرفت مکالمه')" />
    <template v-if="!turn && missed[0]">
      <p class="counter">{{ t('One more try · from memory', 'یک بار دیگر از حافظه') }}</p>
      <RecallQuestion :key="retry" :phrase="missed[0]" task="build" @next="advance" />
    </template>
    <div v-else class="dialogue">
      <article class="partner panel" :inert="recording">
        <ScenePicture :scene="scene" />
        <div v-if="object" class="object" dir="ltr" lang="nl">
          <Artwork :art="object.art" /> {{ object.noun.nl }} <Listen :phrase="object.noun" />
        </div>
        <div v-if="!turn" class="stamp" dir="ltr" lang="nl">
          {{ label(city) }} <CheckCheck :size="26" /> {{ scene.level }}
        </div>
        <div class="speech" :class="{ mine: playing && position % 2 }" aria-live="polite">
          <span v-if="playing" class="eyebrow">{{ position % 2 ? t('You', 'تو') : label(place) }} · <bdi dir="ltr">{{ position + 1 }} / {{ transcript.length }}</bdi></span>
          <div class="actions">
            <Listen v-if="!playing" :phrase="speaker" />
            <strong dir="ltr" lang="nl">{{ speaker.nl }}</strong>
            <Listen v-if="!playing" :phrase="speaker" slow />
          </div>
          <span>{{ label(speaker) }}</span>
        </div>
      </article>

      <div v-if="turn && !correct" :key="turn.target.id" class="request">
        <div class="session-title">
          <span class="eyebrow">{{ fromMemory ? t('From memory', 'از حافظه') : t('Say in Dutch', 'به هلندی بگو') }}</span>
          <button v-if="!fromMemory" class="hint" :aria-expanded="hint" @click="hint = !hint">
            <Lightbulb :size="17" /> {{ hint ? t('Hide hint', 'بستن راهنما') : t('Hint', 'راهنما') }}
          </button>
        </div>
        <h2>{{ label(turn.target) }}</h2>
        <template v-if="fromMemory">
          <p>{{ t('You’ve used this line before. Try saying it in Dutch before looking.', 'قبلاً این جمله رو گفتی. قبل از دیدن گزینه‌ها به هلندی بگو.') }}</p>
          <VoiceReply v-model="takes[index]" v-model:busy="recording" />
          <button class="primary" :disabled="recording" @click="revealed = true">{{ t('Show replies', 'نمایش پاسخ‌ها') }}</button>
        </template>
        <template v-else>
          <div v-if="hint" class="tip">{{ label(turn.tip) }}</div>
          <button v-for="reply in choices[index]" :key="reply.id" class="choice" :disabled="tried.includes(reply.id)"
            :class="{ wrong: tried.includes(reply.id) }" @click="choose(reply)">
            <span dir="ltr" lang="nl">{{ reply.nl }}</span>
            <small v-if="tried.includes(reply.id)" role="status">{{ t('That means:', 'یعنی:') }} {{ label(reply) }}</small>
          </button>
          <small v-if="failed && tried.includes(failed)" role="alert">{{ t('Audio unavailable', 'صدا در دسترس نیست') }}</small>
        </template>
      </div>
      <div v-else-if="turn" ref="feedback" class="response" tabindex="-1">
        <div class="answer-line" :inert="recording">
          <div class="session-title">
            <span class="eyebrow"><Check :size="17" /> {{ t('Your reply', 'پاسخ تو') }}</span>
            <SavePhrase :id="turn.target.id" />
          </div>
          <div class="actions">
            <Listen :phrase="turn.target" />
            <strong dir="ltr" lang="nl">{{ turn.target.nl }}</strong>
            <Listen :phrase="turn.target" slow />
          </div>
          <span>{{ label(turn.target) }}</span>
        </div>
        <VoiceReply v-model="takes[index]" v-model:busy="recording" />
        <div class="tip"><Lightbulb :size="19" /> {{ label(turn.tip) }}</div>
        <button class="primary" :disabled="recording" @click="advance()">
          {{ index + 1 < turns.length ? t('Next reply', 'پاسخ بعدی') : missed.length ? t('Try missed lines again', 'تمرین دوبارهٔ اشتباه‌ها') : t('Finish conversation', 'پایان مکالمه') }}
          <ArrowRight class="forward" :size="20" />
        </button>
      </div>
      <div v-else class="replay">
        <h2 lang="nl" dir="ltr">Goed gedaan!</h2>
        <p>{{ t('Three replies in Dutch. Hear how they fit together.', 'سه پاسخ به هلندی دادی. حالا کل مکالمه رو بشنو.') }}</p>
        <button class="primary" @click="replay">
          <Square v-if="playing" :size="17" fill="currentColor" /><Play v-else :size="18" fill="currentColor" />
          {{ playing ? t('Stop', 'توقف') : t('Play conversation', 'پخش مکالمه') }}
        </button>
        <small v-if="failed === scene.id" role="alert">{{ t('Audio unavailable. Try playing again.', 'صدا در دسترس نیست. دوباره پخش کن.') }}</small>
        <label v-if="takes.some(Boolean)" class="role">
          <input v-model="withVoice" type="checkbox" @change="stop(scene.id)"><Mic :size="17" />
          {{ t('Include my recordings', 'پخش با صدای من') }}
        </label>
        <NuxtLink replace class="return" :to="{ query: { scene: onward.id } }" @click="say(onward.turns[0]!.prompts[0]!)">
          {{ t('Next', 'بعدی') }}: {{ label(onward) }} <ArrowRight class="forward" :size="18" />
        </NuxtLink>
        <NuxtLink to="/" class="home">{{ t('Back to lessons', 'بازگشت به درس‌ها') }}</NuxtLink>
      </div>
    </div>
    <details v-if="!turn && !missed.length" class="recap narrow">
      <summary>{{ t('Read and save the conversation', 'خواندن و ذخیرهٔ مکالمه') }}</summary>
      <PhraseCard v-for="line in transcript" :key="line.id" :phrase="line" />
    </details>
  </section>
</template>

<style scoped>
.street { max-width: 940px; margin: 0 auto }
.street.narrow { max-width: 680px }
.street > .session-title { gap: 10px; margin-inline-end: -8px }
.street > .session-title h1 { margin-inline-end: auto }
.turn-count { color: var(--muted); font-weight: 800; white-space: nowrap }
progress { margin: 6px 0 16px }
.partner { position: relative; overflow: hidden; border-radius: 23px }
.streetscape { height: clamp(92px, 18svh, 184px) }
.object {
  position: absolute; top: 12px; left: 50%; translate: -50% 0; padding: 5px 7px;
  display: flex; align-items: center; gap: 9px; width: max-content;
  background: var(--surface); border-radius: 18px; font-size: 1.12rem; font-weight: 900; box-shadow: 0 3px 14px #09223840;
}
.object .artwork { width: 50px }
.speech, .answer-line {
  text-align: center; padding: 12px 10px 15px; color: var(--muted); font-size: .95rem;
}
.speech .actions, .answer-line .actions {
  gap: 8px; justify-content: space-between; color: var(--ink); font-size: 1.22rem; margin-bottom: 4px;
}
.speech .actions strong, .answer-line strong { flex: 1 }
.mine { background: var(--pale) }
.mine strong, .eyebrow { color: var(--blue) }
.eyebrow { font-size: .77rem }
.request .session-title { min-height: 44px }
.request, .response, .replay { margin-top: 10px }
.hint {
  display: flex; align-items: center; gap: 6px; min-height: 44px; font-weight: 800;
  color: var(--muted); padding: 0 6px;
}
.tip { font-size: .91rem; padding: 12px; margin-top: 12px; gap: 8px }
.request h2 { margin-bottom: 16px }
.choice {
  text-align: start; font-size: 1.15rem; border-radius: 16px; padding: 14px 16px;
  gap: 4px; display: grid; min-height: 55px;
}
.choice small { color: light-dark(#913d29,#ffb4a5); font-size: .94rem }
.answer-line { background: light-dark(#dcf6ee,#163c35); border-radius: 19px; padding-top: 0 }
.answer-line .eyebrow { color: var(--green); display: flex; align-items: center; gap: 7px }
.response { scroll-margin-block: 12px calc(16px + env(safe-area-inset-bottom)) }
.response .primary, .replay .primary { margin-top: 15px }
.replay { text-align: center; padding: 12px 0 0 }
.replay h2 { font-size: 1.85rem }
.replay p { margin: 7px 0 14px }
.role { justify-content: center }
.home { display: block; color: var(--muted); padding: 10px }
.stamp {
  position: absolute; inset-inline-end: 10px; top: 7px; transform: rotate(12deg);
  width: 76px; height: 76px; border-radius: 50%; background: #fff3cf; color: #823d22;
  border: 4px double; display: grid; place-items: center; padding: 8px 2px; text-transform: uppercase;
  font-size: .63rem; line-height: 1.1; letter-spacing: .04em; font-weight: 1000; box-shadow: 0 3px 9px #2224;
}
@media (prefers-reduced-motion: no-preference) {
  .stamp { animation: stamp .38s ease-out }
  .object { animation: lift .32s ease-out }
  .response, .request { animation: appear .21s ease-out }
  @keyframes stamp { from { opacity: 0; transform: scale(2) rotate(-8deg) } 65% { transform: scale(.91) rotate(13deg) } }
  @keyframes appear { from { opacity: .4; transform: translateY(6px) } }
}
@media (min-width: 740px) {
  .dialogue { display: grid; grid-template-columns: 1.05fr 1fr; gap: 30px; align-items: start }
  progress { margin-block: 12px 26px }
  .streetscape { height: auto; aspect-ratio: 8/5 }
  .speech { padding: 20px 14px 24px; font-size: 1.04rem }
  .speech .actions, .answer-line .actions { font-size: 1.45rem }
  .request, .response, .replay { margin-top: 0 }
  .request h2 { margin-block: 8px 25px }
  .choice { padding-block: 19px; margin-block: 14px }
  .replay { align-self: center }
}
@media (max-height: 690px) and (max-width: 739px) {
  .streetscape { height: 89px }
  .request, .response { margin-top: 6px }
  .choice { min-height: 50px; padding-block: 11px }
}
@media (max-height: 610px) and (max-width: 739px) {
  .partner:not(:has(.stamp)) .streetscape { height: 56px }
  .object { top: 2px; padding-block: 4px }
  .object .artwork { width: 43px }
  progress { margin: 4px 0 9px }
  .speech { padding: 7px 8px 10px }
  .speech .actions, .answer-line .actions, .choice { font-size: 1.06rem }
  .choice { min-height: 46px; padding: 9px 12px }
}
</style>
