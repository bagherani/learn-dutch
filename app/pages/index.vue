<script setup lang="ts">
import { BookOpen, Bookmark, Flame, Globe2, Headphones, Layers, Monitor, Moon, RotateCcw, Search, Shuffle, Sun, ChevronRight } from '@lucide/vue'
import { lessons, phrases } from '~/course'

const { init, progress, fa, t, storageError, streak, saved, due } = useCourse()
init()
const route = useRoute()
const base = useRuntimeConfig().app.baseURL
useHead(() => ({
  htmlAttrs: { lang: fa.value ? 'fa' : 'en', dir: fa.value ? 'rtl' : 'ltr', 'data-theme': progress.value.theme },
  meta: [
    { key: 'light', name: 'theme-color', content: progress.value.theme === 'dark' ? '#101827' : '#fafaf7', media: '(prefers-color-scheme: light)' },
    { key: 'dark', name: 'theme-color', content: progress.value.theme === 'light' ? '#fafaf7' : '#101827', media: '(prefers-color-scheme: dark)' },
  ],
  link: [{ rel: 'icon', href: `${base}tulp.svg` }],
}))

const nav = computed(() => [
  { id: 'learn', label: t('Learn', 'یادگیری'), icon: BookOpen },
  { id: 'practice', label: t('Practice', 'تمرین'), icon: Layers },
  { id: 'book', label: t('Phrasebook', 'عبارت‌ها'), icon: Bookmark },
])
const modes = computed(() => [
  { id: 'due', label: t('Due for review', 'وقت مرور'), icon: RotateCcw, pool: due.value,
    hint: due.value.length ? t(`${due.value.length} ready to review`, `${due.value.length} مورد برای مرور`) : t('Nothing due. Correct answers return tomorrow or later.', 'فعلاً چیزی نیست. پاسخ‌های درست از فردا برای مرور برمی‌گردند.') },
  { id: 'mix', label: t('Mixed practice', 'تمرین ترکیبی'), icon: Shuffle, pool: phrases,
    hint: t('Translate, listen and build sentences', 'ترجمه، شنیدن و جمله‌سازی') },
  { id: 'listen', label: t('Listening', 'تمرین شنیداری'), icon: Headphones, pool: phrases,
    hint: t('Match Dutch audio to its meaning', 'معنی چیزی را که می‌شنوی پیدا کن') },
  { id: 'saved', label: t('Saved phrases', 'عبارت‌های ذخیره‌شده'), icon: Bookmark, pool: saved.value,
    hint: saved.value.length ? t(`${saved.value.length} saved`, `${saved.value.length} مورد ذخیره‌شده`) : t('Bookmark a phrase to practice it here', 'یک عبارت ذخیره کن تا اینجا تمرین کنی') },
])
// Pages serves the same prerendered home page for every query string.
const mounted = ref(false)
onMounted(() => { mounted.value = true })
const mode = computed(() => mounted.value ? modes.value.find(m => m.id === route.query.mode) : undefined)
const lesson = computed(() => mounted.value ? lessons.find(l => l.id === route.query.lesson) : undefined)
const tab = computed(() => mode.value ? 'practice' : (mounted.value && route.query.tab) || 'learn')
const search = ref('')
const onlySaved = ref(false)
function normalize(text: string) {
  return text.toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').normalize('NFD')
    .replace(/[\p{M}\p{P}\s\u200c]/gu, '')
}
const results = computed(() => {
  const query = normalize(search.value)
  return (onlySaved.value ? saved.value : phrases).filter(p =>
    [p.nl, p.en, p.fa].some(text => normalize(text).includes(query)))
})
const main = ref<HTMLElement>()
watch(() => route.fullPath, () => {
  main.value?.focus({ preventScroll: true })
  window.scrollTo(0, 0)
}, { flush: 'post' })
</script>

<template>
  <header class="top">
    <div class="wrap bar">
      <NuxtLink to="/" class="brand" dir="ltr" lang="en">
        <img :src="`${base}tulp.svg`" width="37" height="40" alt="">Tulp
      </NuxtLink>
      <nav v-if="!lesson && !mode" :aria-label="t('Main', 'اصلی')">
        <NuxtLink v-for="item in nav" :key="item.id"
          :to="item.id === 'learn' ? '/' : { query: { tab: item.id } }"
          :class="{ active: tab === item.id }">
          <component :is="item.icon" :size="21" />{{ item.label }}
          <span v-if="item.id === 'practice' && due.length" class="badge">{{ due.length }}</span>
        </NuxtLink>
      </nav>
      <div class="tools">
        <div class="streak" :title="t('Answer correctly each day to grow your streak', 'هر روز پاسخ درست بده تا زنجیره ادامه پیدا کند')">
          <Flame color="#f57623" fill="#ffac33" :size="24" />{{ streak }}
          <span>{{ t(streak === 1 ? 'day' : 'days', 'روز') }}</span>
        </div>
        <label class="theme icon" :title="t('Theme', 'پوسته')">
          <Sun v-if="progress.theme === 'light'" />
          <Moon v-else-if="progress.theme === 'dark'" />
          <Monitor v-else />
          <select v-model="progress.theme" :aria-label="t('Theme', 'پوسته')">
            <option :value="undefined">{{ t('System', 'تنظیم دستگاه') }}</option>
            <option value="light">{{ t('Light', 'روشن') }}</option>
            <option value="dark">{{ t('Dark', 'تیره') }}</option>
          </select>
        </label>
        <button class="language" :lang="fa ? 'en' : 'fa'" @click="progress.persian = !fa">
          <Globe2 :size="19" />{{ fa ? 'English' : 'فارسی' }}
        </button>
      </div>
    </div>
  </header>
  <main ref="main" tabindex="-1" class="wrap">
    <p v-if="storageError" role="alert">{{ t('Storage unavailable. Progress will only last for this visit.', 'ذخیره‌سازی ممکن نیست. پیشرفت فقط تا پایان این بازدید حفظ می‌شود.') }}</p>
    <StudySession v-if="lesson || mode" :key="route.fullPath" :lesson="lesson" :mode="mode" />
    <section v-else-if="tab === 'practice'" class="narrow">
      <h1>{{ t('Practice', 'تمرین') }}</h1>
      <p>{{ t('Short rounds of up to six questions. Missed phrases come back for another try.', 'هر دور تا شش سؤال دارد. اگر اشتباه کنی، دوباره تمرین می‌کنی.') }}</p>
      <button v-for="item in modes" :key="item.id" class="row panel" :disabled="!item.pool.length"
        @click="navigateTo({ query: { mode: item.id } })">
        <span class="thumb"><component :is="item.icon" /></span>
        <span class="row-text"><strong>{{ item.label }}</strong><small>{{ item.hint }}</small></span>
        <ChevronRight v-if="item.pool.length" class="forward" />
      </button>
    </section>
    <section v-else-if="tab === 'book'" class="narrow">
      <h1>{{ t('Phrasebook', 'عبارت‌ها') }}</h1>
      <label class="search panel">
        <Search />
        <input v-model="search" type="search" dir="auto" :placeholder="t('Search in Dutch, Persian or English', 'جستجو به هلندی، فارسی یا انگلیسی')">
      </label>
      <div class="filters">
        <button :aria-pressed="!onlySaved" @click="onlySaved = false">{{ t('All', 'همه') }} ({{ phrases.length }})</button>
        <button :aria-pressed="onlySaved" @click="onlySaved = true">{{ t('Saved', 'ذخیره‌شده') }} ({{ saved.length }})</button>
      </div>
      <PhraseCard v-for="p in results" :key="p.id" :phrase="p" />
      <p v-if="!results.length" role="status">
        {{ onlySaved && !saved.length ? t('Tap a bookmark to save a phrase here.', 'با زدن نشانک یک عبارت را اینجا ذخیره کن.') : t('No phrases found.', 'عبارتی پیدا نشد.') }}
      </p>
    </section>
    <LearningPath v-else />
  </main>
</template>
