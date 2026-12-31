import { lessons, levels, phrases, scenes, type Scene, type Text } from '~/course'

export type Review = { level: number, due: number }
interface Progress {
  persian: boolean
  theme?: 'light' | 'dark'
  level?: string
  saved: string[]
  completed: string[]
  visits?: Record<string, number>
  reviews: Record<string, Review>
  lastDay: number
  streak: number
}

const key = 'tulp:course:1'
const intervals = [0, 1, 3, 7, 14, 30]

function validProgress(data: Progress) {
  return data && typeof data.persian === 'boolean'
    && (data.theme === undefined || data.theme === 'light' || data.theme === 'dark')
    && (data.level === undefined || levels.some(l => l.id === data.level))
    && Array.isArray(data.saved) && data.saved.every(id => phrases.some(p => p.id === id))
    && Array.isArray(data.completed) && data.completed.every(id => lessons.some(l => l.id === id))
    && (data.visits === undefined || (data.visits && typeof data.visits === 'object' && !Array.isArray(data.visits)
      && Object.entries(data.visits).every(([id, n]) => scenes.some(s => s.id === id) && Number.isSafeInteger(n) && n >= 0)))
    && Number.isSafeInteger(data.lastDay) && Number.isSafeInteger(data.streak)
    && data.reviews && typeof data.reviews === 'object' && !Array.isArray(data.reviews)
    && Object.values(data.reviews).every(r => r && Number.isSafeInteger(r.due)
      && Number.isInteger(r.level) && r.level >= 0 && r.level < intervals.length)
}

function localDay() {
  const now = new Date()
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000
}

export function useCourse() {
  const progress = useState<Progress>('course', () => ({
    persian: false, saved: [], completed: [], reviews: {}, lastDay: 0, streak: 0,
  }))
  const today = useState('day', localDay)
  const storageError = useState('storageError', () => false)
  const fa = computed(() => progress.value.persian)
  const t = (en: string, persian: string) => fa.value ? persian : en
  const label = (text: Text) => t(text.en, text.fa)
  const streak = computed(() => progress.value.lastDay >= today.value - 1 ? progress.value.streak : 0)
  const due = computed(() => phrases.filter(p => (progress.value.reviews[p.id]?.due ?? Infinity) <= today.value))
  const saved = computed(() => phrases.filter(p => progress.value.saved.includes(p.id)))
  const level = computed(() => levels.find(l => l.id === progress.value.level) ?? levels[0]!)
  const course = computed(() => lessons.slice(level.value.start, level.value.end))
  const next = computed(() => course.value.find(l => !progress.value.completed.includes(l.id)))
  const stops = computed(() => scenes.filter(s => s.level === level.value.id))
  const visits = (scene: Scene) => progress.value.visits?.[scene.id] ?? 0
  const nextStop = (except?: Scene) => stops.value.filter(s => s.id !== except?.id)
    .reduce((a, b) => visits(b) < visits(a) ? b : a)

  function init() {
    const refreshDay = () => { today.value = localDay() }
    onMounted(() => {
      refreshDay()
      document.addEventListener('visibilitychange', refreshDay)
      try {
        const json = localStorage.getItem(key)
        if (json) {
          const data: Progress = JSON.parse(json)
          if (!validProgress(data)) throw new SyntaxError('Invalid Tulp progress')
          progress.value = data
        }
      } catch (error) {
        if (!(error instanceof DOMException || error instanceof SyntaxError)) throw error
        storageError.value = true
      }
    })
    onUnmounted(() => document.removeEventListener('visibilitychange', refreshDay))
    watch(progress, (data) => {
      if (storageError.value) return
      try {
        const json = JSON.stringify(data)
        if (localStorage.getItem(key) !== json) localStorage.setItem(key, json)
      } catch (error) {
        if (!(error instanceof DOMException)) throw error
        storageError.value = true
      }
    }, { deep: true })
  }

  function record(id: string, correct: boolean) {
    today.value = localDay()
    const data = progress.value
    const previous = data.reviews[id]
    // Extra practice before the due date should not skip a review interval.
    if (!correct || !previous || previous.due <= today.value) {
      const level = correct ? Math.min((previous?.level ?? 0) + 1, intervals.length - 1) : 0
      data.reviews[id] = { level, due: today.value + intervals[level]! }
    }
    if (correct && data.lastDay !== today.value) {
      data.streak = streak.value + 1
      data.lastDay = today.value
    }
  }

  return { progress, level, course, next, stops, visits, nextStop, fa, t, label, today, saved, due, streak, storageError, init, record }
}
