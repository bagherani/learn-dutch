<script setup lang="ts">
import { ArrowRight, BookOpen, Check, ChevronDown, Coffee, Flower2, Pill, Plus, Store, TrainFront, X } from '@lucide/vue'
import { cities, levels, places, words, type City, type Place } from '~/course'

const { t, label, stops, nextStop, visits, fa, progress } = useCourse()
const { say } = usePlayback()
const icons = {
  cafe: Coffee, bakery: Store, market: Flower2, bookshop: BookOpen, pharmacy: Pill,
  station: TrainFront, canal: Flower2, museum: BookOpen, tram: TrainFront,
}
const cityId = ref<City['id']>('utrecht')
const selected = ref<Place['id']>()
const selectedScene = ref<string>()
const scene = computed(() => stops.value.find(s => s.id === selectedScene.value)
  ?? stops.value.find(s => s.place === selected.value)
  ?? stops.value.find(s => s.city === cityId.value) ?? nextStop())
const activeLevel = computed({
  get: () => scene.value.level,
  set: value => { progress.value.level = value; selectedScene.value = undefined },
})
const place = computed(() => places.find(p => p.id === scene.value.place)!)
const cityPlaces = computed(() => places.filter(p => p.city === cityId.value))
const currentCity = computed(() => cities.find(c => c.id === cityId.value)!)
const sceneChoices = computed(() => stops.value.filter(s => s.city === cityId.value && s.place === place.value.id))
const pins = computed(() => place.value.pins.map(([art, x, y]) => ({
  ...words.find(w => w.art === art)!, x, y,
})))
const open = ref<number>()
const word = computed(() => open.value === undefined ? undefined : pins.value[open.value])
watch(scene, () => { open.value = undefined })
function chooseCity(city: City) {
  cityId.value = city.id
  selected.value = places.find(p => p.city === city.id)!.id
  selectedScene.value = undefined
}
function discover(i: number) {
  open.value = open.value === i ? undefined : i
  if (word.value) say(word.value.noun)
}

let start: Touch | undefined
function swipe(event: TouchEvent) {
  const end = event.changedTouches[0]
  if (!start || !end) return
  const dx = (end.clientX - start.clientX) * (fa.value ? -1 : 1)
  if (Math.abs(dx) < 48 || Math.abs(dx) < 2 * Math.abs(end.clientY - start.clientY)) return
  const index = cityPlaces.value.indexOf(place.value) + (dx < 0 ? 1 : -1)
  selected.value = cityPlaces.value[(index + cityPlaces.value.length) % cityPlaces.value.length]!.id
}
</script>

<template>
  <section class="city" @keydown.esc="open = undefined">
    <div class="view" @touchstart.passive="start = $event.touches.length === 1 ? $event.touches[0] : undefined" @touchend.passive="swipe">
      <ScenePicture :scene="scene" />
      <button v-for="({ noun, x, y }, i) in pins" :key="noun.id" class="pin"
        :style="{ left: `${x}%`, top: `${y}%` }" :aria-pressed="i === open"
        :aria-label="t('Hear in Dutch', 'شنیدن به هلندی') + ': ' + label(noun)" @click="discover(i)">
        <Plus :size="21" />
      </button>
      <div v-if="word" :key="word.art" class="caption panel" :class="{ below: word.y < 50 }" aria-live="polite">
        <Artwork :art="word.art" />
        <div><strong dir="ltr" lang="nl">{{ word.noun.nl }}</strong><small>{{ label(word.noun) }}</small></div>
        <Listen :phrase="word.noun" />
        <SavePhrase :id="word.noun.id" />
        <button class="icon" :aria-label="t('Close', 'بستن')" @click="open = undefined"><X /></button>
      </div>
    </div>
    <div class="guide">
      <div class="cities" role="group" :aria-label="t('Choose a city', 'انتخاب شهر')">
      <button v-for="city in cities" :key="city.id" :aria-pressed="city.id === cityId" @click="chooseCity(city)">
        {{ label(city) }}
        </button>
      </div>
      <div class="places" role="group" :aria-label="t(`Choose a place in ${currentCity.en}`, `انتخاب مکان در ${currentCity.fa}`)">
      <button v-for="p in cityPlaces" :key="p.id" :aria-pressed="p.id === place.id"
        @click="selected = p.id; selectedScene = undefined">
        <Check v-if="stops.some(s => s.city === cityId && s.place === p.id && visits(s))"
          :size="18" class="visited" :aria-label="t('Visited', 'انجام‌شده')" />
        <component :is="icons[p.id]" v-else :size="18" />
        {{ label(p) }}
      </button>
      </div>
      <div v-if="sceneChoices.length > 1" class="scene-options" role="group" :aria-label="t('Choose a conversation', 'انتخاب مکالمه')">
      <button v-for="s in sceneChoices" :key="s.id" :aria-pressed="s.id === scene.id" @click="selectedScene = s.id">
        {{ label(s) }}
      </button>
      </div>
      <div class="location">
      <span class="flag" />{{ label(currentCity) }} <i /> {{ t('1 min', '۱ دقیقه') }}
        <label class="pick">
          {{ scene.level }} <ChevronDown :size="15" />
          <select v-model="activeLevel" :aria-label="t('Conversation level', 'سطح مکالمه')">
            <option v-for="l in levels" :key="l.id" :value="l.id">{{ l.id }} · {{ label(l) }}</option>
          </select>
        </label>
      </div>
      <h1 aria-live="polite">{{ label(scene) }}</h1>
      <p>{{ t('Three replies. Hear yourself in Dutch.', 'با سه پاسخ، صدای خودت رو به هلندی بشنو.') }}</p>
      <NuxtLink class="primary" :to="{ query: { scene: scene.id } }" @click="say(scene.turns[0]!.prompts[0]!)">
        {{ visits(scene) ? t('Talk again', 'مکالمهٔ دوباره') : t('Start conversation', 'شروع مکالمه') }}
        <ArrowRight class="forward" :size="21" />
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.city {
  --sky: light-dark(#e5f2ff,#1b304f);
  overflow: hidden; border-radius: 25px; background: var(--sky);
  box-shadow: 0 3px 0 light-dark(#1831520a,#050c1a33);
}
.view {
  position: relative; isolation: isolate; aspect-ratio: 8/5;
  touch-action: pan-y pinch-zoom; user-select: none; -webkit-user-select: none;
}
.streetscape { position: absolute; inset: 0; z-index: -1 }
.pin {
  position: absolute; width: 44px; height: 44px; translate: -50% calc(-50% - 24px);
  display: grid; place-items: center; border-radius: 50%;
}
.pin::before {
  content: ''; position: absolute; top: 70%; width: 2px; height: 13px;
  border-radius: 2px; background: white; box-shadow: 0 1px 4px #173d7666; z-index: -1;
}
.pin svg {
  width: 24px; height: 24px; padding: 3px; border-radius: 50%; stroke-width: 3;
  color: #173d76; background: white; box-shadow: 0 0 0 5px #ffffff59, 0 2px 8px #1c243b80;
}
.pin[aria-pressed=true] svg { background: var(--action); color: white; transform: rotate(45deg) }
.caption {
  position: absolute; top: 12px; left: 50%; translate: -50% 0; padding: 7px;
  display: flex; align-items: center; gap: 3px; box-shadow: 0 6px 25px #12254429;
  width: max-content; max-width: calc(100% - 16px);
}
.caption.below { top: auto; bottom: 10px }
.caption .artwork { width: 50px }
.caption div { padding-inline: 5px; font-size: 1.04rem }
.caption small { display: block; color: var(--muted) }
.guide { padding: 14px 18px 21px }
.cities { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 5px; margin-bottom: 7px }
.cities button {
  min-height: 40px; border-radius: 12px; color: light-dark(#3b5876,#c5d5ee);
  font-size: .87rem; font-weight: 850; background: light-dark(#cedff46b,#0a1b3480);
}
.cities [aria-pressed=true] { color: var(--blue); background: var(--surface); box-shadow: 0 2px 6px #09163216 }
.places { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); padding: 4px; border-radius: 17px; gap: 2px; background: light-dark(#cedff46b,#0a1b3480) }
.places button {
  display: flex; align-items: center; justify-content: center; gap: 5px;
  min-width: 0; min-height: 44px; padding: 0 2px; border-radius: 13px;
  font-size: .91rem; font-weight: 800; color: light-dark(#3b5876,#c5d5ee);
}
.places [aria-pressed=true] {
  color: var(--blue); background: var(--surface); box-shadow: 0 2px 6px #09163216;
}
.visited { color: var(--green); stroke-width: 3 }
.scene-options { display: flex; gap: 6px; margin-top: 7px; overflow-x: auto }
.scene-options button {
  min-height: 40px; flex: 1 0 auto; padding: 0 11px; border-radius: 12px;
  background: light-dark(#cedff46b,#0a1b3480); color: light-dark(#3b5876,#c5d5ee);
  font-size: .84rem; font-weight: 800;
}
.scene-options [aria-pressed=true] { color: var(--blue); background: var(--surface) }
.location {
  display: flex; align-items: center; gap: 9px; margin: 5px 0 0;
  color: light-dark(#3c6084,#bed6f8); font-size: .82rem; font-weight: 850;
}
.pick {
  display: flex; position: relative; align-items: center; gap: 2px; min-height: 44px;
  margin-inline-start: auto; padding-inline: 7px; color: var(--blue); overflow: hidden;
}
.pick select { position: absolute; inset: 0; opacity: 0; width: 100%; min-width: 0; cursor: pointer; font: inherit; font-size: 1rem }
.pick:focus-within { outline: 3px solid #ec8c15; border-radius: 8px }
h1 { font-size: clamp(1.7rem,7.7vw,2.25rem); line-height: 1.12; font-weight: 950; text-wrap: balance }
p { margin: 6px 0 16px; font-size: .94rem; color: light-dark(#3b5876,#c0d4ed) }
.primary { width: 100%; min-height: 50px }
@media (max-width: 360px) {
  .guide { padding-inline: 12px }
  .places button { gap: 3px; font-size: .82rem }
  .caption .artwork { width: 39px }
  .caption div { padding-inline: 0; font-size: .97rem }
}
@media (min-width: 720px), (min-width: 590px) and (max-height: 500px) {
  .city {
    display: grid; grid-template-columns: minmax(282px, 40%) 1fr;
    background: linear-gradient(var(--sky), light-dark(#cce6ff,#233c63));
    border-radius: 30px;
  }
  .view { grid-column: 2; align-self: end; margin-inline-start: -5% }
  .streetscape {
    mask-image: linear-gradient(to var(--edge, right), transparent, black 22%), linear-gradient(transparent, black 6%);
    mask-composite: intersect;
  }
  [dir=rtl] .streetscape { --edge: left }
  .guide { align-self: center; grid-area: 1 / 1; padding: 25px 0 29px; padding-inline-start: clamp(22px,3.4vw,42px); z-index: 1 }
  .places { max-width: 352px }
  .places button { font-size: clamp(.82rem,1.4vw,1rem) }
  .location { margin: 14px 0 4px; font-size: .95rem }
  .pick { margin-inline-start: 0 }
  .pick::before { content: ''; margin-inline-end: 9px; width: 1px; height: 15px; background: currentColor; opacity: .3 }
  h1 { font-size: clamp(2.05rem,4vw,3.2rem) }
  p { margin: 10px 0 22px; font-size: 1.05rem }
  .primary { width: fit-content }
  .pin svg { width: 29px; height: 29px; padding: 5px }
}
@media (max-height: 610px) {
  .guide { padding-block: 9px 15px }
  .location { margin: 0 }
  h1 { margin-bottom: 14px; font-size: 1.65rem }
  p { display: none }
}
@media (max-height: 500px) and (min-width: 590px) {
  .guide { align-self: start; padding-inline-start: 12px }
  h1 { font-size: 1.48rem; margin-bottom: 9px }
}
@media (prefers-reduced-motion: no-preference) {
  .pin svg { transition: transform .2s }
  .pin[aria-pressed=false] svg { animation: beacon 1.6s 2 }
  .pin:nth-of-type(2) svg { animation-delay: .22s }
  .pin:nth-of-type(3) svg { animation-delay: .44s }
  .caption { animation: rise .22s ease-out }
  @keyframes beacon { 50% { box-shadow: 0 0 0 10px #ffffff1a, 0 2px 8px #1c243b80 } }
  @keyframes rise { from { opacity: 0; transform: translateY(9px) } }
}
@media (hover:hover) {
  .pin:hover svg { scale: 1.15 }
  .places button:hover { color: var(--blue) }
}
</style>
