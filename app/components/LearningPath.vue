<script setup lang="ts">
import { ArrowRight, Check, ChevronDown, ChevronRight, Clock3, Play, Sparkles } from '@lucide/vue'
import { units, words } from '~/course'

const { today, progress, fa, t, label, level, course, next } = useCourse()
const daily = computed(() => words[today.value % words.length]!)
const expanded = ref(false)
const completed = computed(() => course.value.filter(l => progress.value.completed.includes(l.id)))
const groups = computed(() => units.slice(level.value.start / 6, level.value.end / 6).map((unit, i) => ({
  ...unit, lessons: course.value.slice(i * 6, i * 6 + 6),
})))
</script>

<template>
  <CityScenes />

  <div class="dashboard">
    <section class="path">
      <div class="path-title">
        <div>
          <h2>{{ t('Your lessons', 'درس‌های تو') }}</h2>
          <span>{{ t(`${completed.length} of ${course.length} complete`, `${completed.length} از ${course.length} درس`) }}</span>
        </div>
        <NuxtLink class="resume" :to="{ query: next ? { lesson: next.id } : { tab: 'practice' } }">
          {{ next ? (completed.length ? t('Continue', 'ادامه') : t('Start lesson', 'شروع درس')) : t('Practice', 'تمرین') }}
          <ArrowRight class="forward" :size="18" />
        </NuxtLink>
      </div>
      <progress :value="completed.length" :max="course.length" :aria-label="t('Lessons completed', 'درس‌های تمام‌شده')" />
      <LevelPicker />
      <details v-for="(group, unit) in groups" :key="group.en" class="unit"
        :open="group.lessons.some(l => l.id === next?.id) || (!next && unit === 0)">
        <summary>
          <ChevronRight class="forward" :size="18" />
          {{ label(group) }}
          <small><bdi dir="ltr">{{ group.lessons.filter(l => progress.completed.includes(l.id)).length }} / {{ group.lessons.length }}</bdi></small>
        </summary>
      <NuxtLink v-for="(l, i) in group.lessons" :key="l.id" :to="{ query: { lesson: l.id } }"
        class="panel row" :class="{ current: next?.id === l.id }">
        <span class="thumb" :class="l.id"><Artwork :art="l.id" /></span>
        <span class="row-text">
          <small class="eyebrow">{{ t('Lesson', 'درس') }} {{ String(unit * 6 + i + 1).padStart(2, '0') }}</small>
          <strong>{{ label(l) }}</strong>
          <span :lang="fa ? 'en' : 'fa'" :dir="fa ? 'ltr' : 'rtl'">{{ fa ? l.en : l.fa }}</span>
        </span>
        <small class="duration"><Clock3 :size="16" />{{ level.id === 'A2' ? t('6 min', '۶ دقیقه') : t('4 min', '۴ دقیقه') }}</small>
        <span v-if="next?.id === l.id" class="circle play"><Play :size="17" fill="currentColor" /></span>
        <span v-else-if="progress.completed.includes(l.id)" class="circle complete" :aria-label="t('Completed', 'تمام‌شده')"><Check /></span>
        <ChevronRight v-else class="forward chevron" />
      </NuxtLink>
      </details>
    </section>

    <aside class="daily panel">
      <div class="daily-header">
        <Sparkles :size="22" fill="#ffbd35" color="#e59315" />
        <h2>{{ t('Word of the day', 'واژهٔ روز') }}</h2>
        <SavePhrase :id="daily.noun.id" />
      </div>
      <div class="daily-content">
        <div class="picture">
          <Artwork :art="daily.art" />
        </div>
        <div>
          <div class="noun" dir="ltr" lang="nl">
            {{ daily.noun.nl }} <Listen :phrase="daily.noun" />
          </div>
          <div class="meanings">
            <span lang="en" dir="ltr">{{ daily.noun.en }}</span><i /><span lang="fa" dir="rtl">{{ daily.noun.fa }}</span>
          </div>
        </div>
      </div>
      <button class="expand" :aria-expanded="expanded" aria-controls="example" @click="expanded = !expanded">
        {{ expanded ? t('Hide example', 'بستن مثال') : t('See example', 'دیدن مثال') }} <ChevronDown :size="16" />
      </button>
      <div id="example" class="example" :class="{ expanded }">
        <div class="noun" lang="nl" dir="ltr">{{ daily.example.nl }} <Listen :phrase="daily.example" /></div>
        <div dir="rtl" lang="fa">{{ daily.example.fa }}</div>
        <div dir="ltr" lang="en">{{ daily.example.en }}</div>
        <NuxtLink class="return" to="/?tab=explore">{{ t('Picture dictionary', 'فرهنگ تصویری') }} <ArrowRight class="forward" :size="16" /></NuxtLink>
      </div>
    </aside>
  </div>
</template>
