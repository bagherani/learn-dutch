<script setup lang="ts">
import { ArrowLeft, ArrowRight, AudioLines, BookImage, Image, SpellCheck, X } from '@lucide/vue'
import { sounds, topics } from '~/course'

const { t, label } = useCourse()
const { say } = usePlayback()
const route = useRoute()
const soundLab = computed(() => route.query.lab === 'sounds')
const topic = computed(() => topics.find(item => item.id === route.query.topic) ?? topics[0]!)
const dialog = ref<HTMLDialogElement>()
const hideWords = ref(false)
const index = ref<number>()
const word = computed(() => index.value === undefined ? undefined : topic.value.words[index.value])
function openWord(i: number) {
  index.value = i
  if (!dialog.value?.open) dialog.value?.showModal()
  say(topic.value.words[i]!.noun)
}
</script>

<template>
  <section class="explore narrow">
    <h1>{{ t('Explore', 'کشف') }}</h1>
    <div class="levels">
      <NuxtLink to="/?tab=explore" :class="{ active: !soundLab }">
        <BookImage :size="19" /> {{ t('Pictures', 'تصویرها') }}
      </NuxtLink>
      <NuxtLink to="/?tab=explore&lab=sounds" :class="{ active: soundLab }">
        <AudioLines :size="19" /> {{ t('Sound lab', 'آزمایشگاه صدا') }}
      </NuxtLink>
    </div>
    <template v-if="soundLab">
      <p>{{ t('Each clip starts with “Ik zeg” (I say). Listen for the last word, then say both words aloud.', 'هر صدا با «Ik zeg» یعنی «می‌گویم» شروع می‌شود. به کلمهٔ آخر گوش کن و هر دو کلمه را بلند بگو.') }}</p>
      <NuxtLink class="primary" to="/?mode=sounds&lab=sounds">{{ t('Test my ear', 'آزمون شنیداری') }} <ArrowRight class="forward" /></NuxtLink>
      <article v-for="sound in sounds" :key="sound.spelling" class="panel sound">
        <h2 dir="ltr" lang="nl">{{ sound.spelling }}</h2>
        <p>{{ label(sound) }}</p>
        <div class="pair">
          <div v-for="line in sound.pair" :key="line.id">
            <strong dir="ltr" lang="nl">{{ line.word }}</strong>
            <div class="actions"><Listen :phrase="line" /><Listen :phrase="line" slow /></div>
            <small lang="fa" dir="rtl">{{ line.fa }}</small>
            <small lang="en" dir="ltr">{{ line.en }}</small>
          </div>
        </div>
      </article>
    </template>
    <template v-else>
      <p>{{ t('Name each picture aloud. Open a card to hear the word and an example.', 'نام هر تصویر را بلند بگو. کارت را باز کن تا به کلمه و جملهٔ نمونه گوش بدهی.') }}</p>
      <div class="topics">
        <NuxtLink v-for="item in topics" :key="item.id" replace :to="{ query: { tab: 'explore', topic: item.id } }"
          :class="{ active: item.id === topic.id }">{{ label(item) }}</NuxtLink>
      </div>
      <label class="role"><input v-model="hideWords" type="checkbox"> {{ t('Hide names and test yourself', 'نام‌ها را پنهان کن و خودت را بیازما') }}</label>
      <div class="gallery">
        <button v-for="(entry, i) in topic.words" :key="entry.art" class="panel"
          :aria-label="hideWords ? label(entry.noun) : undefined" @click="openWord(i)">
          <Artwork :art="entry.art" />
          <template v-if="!hideWords">
            <strong lang="nl" dir="ltr">{{ entry.noun.nl }}</strong>
            <small>{{ label(entry.noun) }}</small>
          </template>
        </button>
      </div>
      <div class="practice-links">
        <NuxtLink :to="{ query: { mode: 'pictures', topic: topic.id } }" class="primary"><Image :size="19" /> {{ t('Picture quiz', 'آزمون تصویری') }}</NuxtLink>
        <NuxtLink :to="{ query: { mode: 'articles', topic: topic.id } }" class="primary"><SpellCheck :size="19" /> De / Het</NuxtLink>
      </div>
      <dialog ref="dialog" class="word-dialog" :aria-label="word?.noun.nl" @close="index = undefined">
        <div class="session-title">
          <strong>{{ label(topic) }}</strong>
          <button class="icon" :aria-label="t('Close', 'بستن')" @click="dialog?.close()"><X /></button>
        </div>
        <template v-if="word && index !== undefined">
          <Artwork :key="word.art" :art="word.art" />
          <PhraseCard :key="word.noun.id" :phrase="word.noun" />
          <PhraseCard :key="word.example.id" :phrase="word.example" />
          <div class="session-title">
            <button class="icon" :aria-label="t('Previous', 'قبلی')" @click="openWord((index + topic.words.length - 1) % topic.words.length)"><ArrowLeft class="forward" /></button>
            <bdi dir="ltr">{{ index + 1 }} / {{ topic.words.length }}</bdi>
            <button class="icon" :aria-label="t('Next', 'بعدی')" @click="openWord((index + 1) % topic.words.length)"><ArrowRight class="forward" /></button>
          </div>
        </template>
      </dialog>
    </template>
  </section>
</template>
