<script setup lang="ts">
import { BookOpen, Bookmark, Compass, Flame, Globe2, Headphones, Image, Keyboard, Layers, Monitor, Moon, RotateCcw, Search, Shuffle, Sun, ChevronRight, SpellCheck, AudioLines, Cloud } from '@lucide/vue'
import { lessons, levels, phrases, scenePhrases, scenes, sounds, topics, words } from '~/course'

const {
  init, progress, fa, t, label, storageError, streak, saved, due, course,
  account, firebaseReady, syncError, syncBusy, transferError, signIn, signOutAccount,
  importProgress, exportProgress,
} = useCourse()
init()
function readProgressFile(event: Event) {
  const input = event.currentTarget as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  input.value = ''
  if (file.size > 1_000_000) {
    transferError.value = t('That backup is too large to import.', 'حجم پشتیبان برای وارد کردن بیش از حد بزرگ است.')
    return
  }
  void file.text().then((text) => {
    try {
      importProgress(JSON.parse(text))
    } catch {
      transferError.value = t('Could not read that progress backup.', 'خواندن پشتیبان پیشرفت ممکن نشد.')
    }
  }).catch(() => {
    transferError.value = t('Could not read that progress backup.', 'خواندن پشتیبان پیشرفت ممکن نشد.')
  })
}
const route = useRoute()
const base = useRuntimeConfig().app.baseURL
useHead(() => ({
  htmlAttrs: { lang: fa.value ? 'fa' : 'en', dir: fa.value ? 'rtl' : 'ltr', 'data-theme': progress.value.theme },
  meta: [
    { key: 'light', name: 'theme-color', content: progress.value.theme === 'dark' ? '#101827' : '#fafaf7', media: '(prefers-color-scheme: light)' },
    { key: 'dark', name: 'theme-color', content: progress.value.theme === 'light' ? '#fafaf7' : '#101827', media: '(prefers-color-scheme: dark)' },
  ],
  link: [
    { rel: 'icon', href: `${base}tulp.svg` },
    { rel: 'apple-touch-icon', href: `${base}tulp.png` },
    { rel: 'manifest', href: `${base}tulp.webmanifest` },
  ],
}))

const nav = computed(() => [
  { id: 'learn', label: t('Learn', 'یادگیری'), icon: BookOpen },
  { id: 'explore', label: t('Explore', 'کشف'), icon: Compass },
  { id: 'practice', label: t('Practice', 'تمرین'), icon: Layers },
  { id: 'book', label: t('Phrasebook', 'عبارت‌ها'), icon: Bookmark },
])
const topic = computed(() => topics.find(group => group.id === route.query.topic))
const nouns = computed(() => (topic.value?.words ?? words).map(w => w.noun))
const lines = computed(() => course.value.flatMap(l => l.phrases))
const modes = computed(() => [
  { id: 'due', label: t('Due for review', 'وقت مرور'), icon: RotateCcw, pool: due.value,
    hint: due.value.length ? t(`${due.value.length} ready to review`, `${due.value.length} مورد برای مرور`) : t('Nothing due. Correct answers return tomorrow or later.', 'فعلاً چیزی نیست. پاسخ‌های درست از فردا برای مرور برمی‌گردند.') },
  { id: 'saved', label: t('Saved phrases', 'عبارت‌های ذخیره‌شده'), icon: Bookmark, pool: saved.value,
    hint: saved.value.length ? t(`${saved.value.length} saved`, `${saved.value.length} مورد ذخیره‌شده`) : t('Bookmark a phrase to practice it here', 'یک عبارت ذخیره کن تا اینجا تمرین کنی') },
  { id: 'mix', label: t('Mixed practice', 'تمرین ترکیبی'), icon: Shuffle, pool: lines.value,
    hint: t('Translate, listen and build sentences', 'ترجمه، شنیدن و جمله‌سازی') },
  { id: 'listen', label: t('Listening', 'تمرین شنیداری'), icon: Headphones, pool: lines.value,
    hint: t('Match Dutch audio to its meaning', 'معنی چیزی را که می‌شنوی پیدا کن') },
  { id: 'dictation', label: t('Dictation', 'دیکته'), icon: Keyboard, pool: lines.value,
    hint: t('Listen and type what you hear in Dutch', 'گوش کن و هرچه می‌شنوی به هلندی بنویس') },
  { id: 'pictures', label: t('Picture quiz', 'آزمون تصویری'), icon: Image, pool: nouns.value,
    hint: t('Listen to a word and pick its picture', 'کلمه را بشنو و تصویرش را پیدا کن') },
  { id: 'articles', label: 'De / Het', icon: SpellCheck, pool: nouns.value,
    hint: t('Choose the article for each noun', 'حرف تعریف درست هر اسم را انتخاب کن') },
  { id: 'sounds', label: t('Sound pairs', 'تشخیص صداها'), icon: AudioLines, pool: sounds.flatMap(s => s.pair),
    hint: t('Train your ear with similar Dutch words', 'تفاوت کلمات شبیه به هم را بشنو') },
])
// Pages serves the same prerendered home page for every query string.
const mounted = ref(false)
onMounted(() => { mounted.value = true })
const mode = computed(() => mounted.value ? modes.value.find(m => m.id === route.query.mode) : undefined)
const lesson = computed(() => mounted.value ? lessons.find(l => l.id === route.query.lesson) : undefined)
const scene = computed(() => mounted.value ? scenes.find(s => s.id === route.query.scene) : undefined)
const tab = computed(() => mode.value ? 'practice' : (mounted.value && route.query.tab) || 'learn')
const search = ref('')
const bookFilter = ref('all')
const onlySaved = ref(false)
function normalize(text: string) {
  return text.toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').normalize('NFD')
    .replace(/[\p{M}\p{P}\s\u200c]/gu, '')
}
const results = computed(() => {
  const query = normalize(search.value)
  const source = onlySaved.value ? saved.value : phrases
  return source.filter(p => (bookFilter.value === 'all' || (bookFilter.value === 'scene' ? scenePhrases.includes(p) : p.id.startsWith(`${bookFilter.value}-`)))
    && [p.nl, p.en, p.fa].some(text => normalize(text).includes(query)))
})
const limit = ref(24)
watch([search, onlySaved, bookFilter], () => { limit.value = 24 })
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
      <nav v-if="!lesson && !mode && !scene" :aria-label="t('Main', 'اصلی')">
        <NuxtLink v-for="item in nav" :key="item.id"
          :to="item.id === 'learn' ? '/' : { query: { tab: item.id } }"
          :class="{ active: tab === item.id }" :aria-current="tab === item.id ? 'page' : undefined">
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
        <details class="sync-menu">
          <summary class="sync-toggle icon" :aria-label="account?.email ?? t('Progress sync', 'همگام‌سازی پیشرفت')">
            <Cloud :size="21" />
            <span v-if="account" class="sync-dot" :aria-label="t('Signed in', 'وارد شده')" />
          </summary>
          <div class="sync-panel" :dir="fa ? 'rtl' : 'ltr'">
            <p v-if="account">{{ t(`Syncing as ${account.email ?? 'Google account'}.`, `همگام‌سازی با ${account.email ?? 'حساب گوگل'}.`) }}</p>
            <p v-else-if="firebaseReady">{{ t('Sign in with Google to sync progress across devices.', 'برای همگام‌سازی پیشرفت بین دستگاه‌ها با گوگل وارد شو.') }}</p>
            <p v-else>{{ t('Cloud sync is connecting…', 'اتصال به همگام‌سازی ابری…') }}</p>
            <p v-if="syncError" class="sync-error" role="alert">{{ syncError }}</p>
            <p v-if="transferError" class="sync-error" role="alert">{{ transferError }}</p>
            <button v-if="!account && firebaseReady" class="sync-action" :disabled="syncBusy" @click="signIn">
              {{ t('Continue with Google', 'ادامه با گوگل') }}
            </button>
            <button v-if="account" class="sync-action" :disabled="syncBusy" @click="signOutAccount">
              {{ t('Sign out', 'خروج') }}
            </button>
            <label class="sync-action">
              {{ t('Import a progress backup', 'وارد کردن پشتیبان پیشرفت') }}
              <input type="file" accept="application/json,.json" @change="readProgressFile">
            </label>
            <button class="sync-action secondary" @click="exportProgress">
              {{ t('Download a backup', 'دریافت پشتیبان') }}
            </button>
            <small>{{ t('Guest progress stays on this device. Import is always your choice.', 'پیشرفت مهمان روی همین دستگاه می‌ماند. وارد کردن همیشه انتخاب خودت است.') }}</small>
          </div>
        </details>
        <button class="language" :lang="fa ? 'en' : 'fa'" @click="progress.persian = !fa">
          <Globe2 :size="19" />{{ fa ? 'English' : 'فارسی' }}
        </button>
      </div>
    </div>
  </header>
  <main ref="main" tabindex="-1" class="wrap">
    <p v-if="storageError" role="alert">{{ t('Storage unavailable. Progress will only last for this visit.', 'ذخیره‌سازی ممکن نیست. پیشرفت فقط تا پایان این بازدید حفظ می‌شود.') }}</p>
    <SceneSession v-if="scene" :key="scene.id" :scene="scene" />
    <StudySession v-else-if="lesson || mode" :key="route.fullPath" :lesson="lesson" :mode="mode" />
    <ExploreCourse v-else-if="tab === 'explore'" />
    <section v-else-if="tab === 'practice'" class="narrow">
      <h1>{{ t('Practice', 'تمرین') }}</h1>
      <p>{{ t('Short rounds of up to six questions. Missed phrases come back for another try.', 'هر دور تا شش سؤال دارد. اگر اشتباه کنی، دوباره تمرین می‌کنی.') }}</p>
      <template v-for="item in modes" :key="item.id">
      <LevelPicker v-if="item.id === 'mix'" />
      <h2 v-if="item.id === 'pictures'" class="section-title">{{ t('Words & sounds', 'واژه‌ها و صداها') }}</h2>
      <button class="row panel" :disabled="!item.pool.length"
        @click="navigateTo({ query: { mode: item.id } })">
        <span class="thumb"><component :is="item.icon" /></span>
        <span class="row-text"><strong>{{ item.label }}</strong><small>{{ item.hint }}</small></span>
        <ChevronRight v-if="item.pool.length" class="forward" />
      </button>
      </template>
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
      <select v-model="bookFilter" class="panel topic" :aria-label="t('Filter by lesson', 'انتخاب درس')">
        <option value="all">{{ t('All lessons and words', 'همهٔ درس‌ها و واژه‌ها') }}</option>
        <option value="scene">{{ t('Utrecht conversations', 'مکالمه‌های اوترخت') }}</option>
        <option value="word">{{ t('Picture dictionary', 'فرهنگ تصویری') }}</option>
        <option value="example">{{ t('Example sentences', 'جمله‌های نمونه') }}</option>
        <option value="sound">{{ t('Sound pairs', 'تشخیص صداها') }}</option>
        <option v-for="(l, i) in lessons" :key="l.id" :value="l.id">{{ levels.find(v => i < v.end)?.id }} · {{ label(l) }}</option>
      </select>
      <PhraseCard v-for="p in results.slice(0, limit)" :key="p.id" :phrase="p" />
      <button v-if="results.length > limit" class="return" @click="limit += 24">{{ t('Show more', 'نمایش بیشتر') }} ({{ results.length - limit }})</button>
      <p v-if="!results.length" role="status">
        {{ onlySaved && !saved.length ? t('Tap a bookmark to save a phrase here.', 'با زدن نشانک یک عبارت را اینجا ذخیره کن.') : t('No phrases found.', 'عبارتی پیدا نشد.') }}
      </p>
    </section>
    <LearningPath v-else />
  </main>
</template>
