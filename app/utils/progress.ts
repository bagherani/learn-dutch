import { lessons, levels, phrases, scenes } from '../course.ts'

export type Review = { level: number, due: number }
export interface Progress {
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

export function emptyProgress(): Progress {
  return { persian: false, saved: [], completed: [], reviews: {}, lastDay: 0, streak: 0 }
}

export function firestoreProgress(progress: Progress): Progress {
  const { theme, level, visits, ...required } = progress
  return {
    ...required,
    ...(theme === undefined ? {} : { theme }),
    ...(level === undefined ? {} : { level }),
    ...(visits === undefined ? {} : { visits }),
  }
}

export function validProgress(data: unknown): data is Progress {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return false
  const value = data as Record<string, unknown>
  const visits = value.visits
  const reviews = value.reviews
  return Object.keys(value).every(key => [
    'persian', 'theme', 'level', 'saved', 'completed', 'visits', 'reviews', 'lastDay', 'streak',
  ].includes(key))
    && typeof value.persian === 'boolean'
    && (value.theme === undefined || value.theme === 'light' || value.theme === 'dark')
    && (value.level === undefined || levels.some(level => level.id === value.level))
    && Array.isArray(value.saved) && value.saved.length <= phrases.length
    && value.saved.every(id => typeof id === 'string' && phrases.some(phrase => phrase.id === id))
    && Array.isArray(value.completed) && value.completed.length <= lessons.length
    && value.completed.every(id => typeof id === 'string' && lessons.some(lesson => lesson.id === id))
    && (visits === undefined || (visits !== null && typeof visits === 'object' && !Array.isArray(visits)
      && Object.entries(visits).length <= scenes.length
      && Object.entries(visits).every(([id, count]) => scenes.some(scene => scene.id === id)
        && Number.isSafeInteger(count) && (count as number) >= 0)))
    && Number.isSafeInteger(value.lastDay) && (value.lastDay as number) >= 0
    && Number.isSafeInteger(value.streak) && (value.streak as number) >= 0
    && reviews !== null && typeof reviews === 'object' && !Array.isArray(reviews)
    && Object.entries(reviews).length <= phrases.length
    && Object.entries(reviews).every(([id, review]) => phrases.some(phrase => phrase.id === id)
      && review !== null && typeof review === 'object'
      && Number.isSafeInteger((review as Review).due)
      && Number.isInteger((review as Review).level) && (review as Review).level >= 0 && (review as Review).level < 6
      && (review as Review).due >= 0)
}

export function mergeProgress(local: Progress, remote: Progress, preferLocal = true): Progress {
  const reviews = { ...remote.reviews }
  for (const [id, review] of Object.entries(local.reviews)) {
    const saved = reviews[id]
    if (!saved || review.level > saved.level || (review.level === saved.level && review.due > saved.due)) {
      reviews[id] = review
    }
  }
  const last = local.lastDay > remote.lastDay ? local : remote
  return {
    ...remote,
    ...local,
    persian: (preferLocal ? local : remote).persian,
    theme: (preferLocal ? local : remote).theme ?? (preferLocal ? remote : local).theme,
    level: (preferLocal ? local : remote).level ?? (preferLocal ? remote : local).level,
    saved: [...new Set((preferLocal ? local : remote).saved)],
    completed: [...new Set([...remote.completed, ...local.completed])],
    visits: Object.fromEntries([...new Set([...Object.keys(remote.visits ?? {}), ...Object.keys(local.visits ?? {})])]
      .map(id => [id, Math.max(remote.visits?.[id] ?? 0, local.visits?.[id] ?? 0)])),
    reviews,
    lastDay: Math.max(local.lastDay, remote.lastDay),
    streak: local.lastDay === remote.lastDay ? Math.max(local.streak, remote.streak) : last.streak,
  }
}
