import type { Auth, User } from 'firebase/auth'
import type { Firestore } from 'firebase/firestore'
import { lessons, levels, phrases, scenes, type Scene, type Text } from '~/course'
import { emptyProgress, firestoreProgress, mergeProgress, validProgress, type Progress } from '~/utils/progress'

const key = 'tulp:course:1'
const intervals = [0, 1, 3, 7, 14, 30]

function localDay() {
  const now = new Date()
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000
}

export function useCourse() {
  const progress = useState<Progress>('course', emptyProgress)
  const today = useState('day', localDay)
  const storageError = useState('storageError', () => false)
  const account = useState<User | null>('firebaseAccount', () => null)
  const firebaseReady = useState('firebaseReady', () => false)
  const syncError = useState('firebaseSyncError', () => '')
  const syncBusy = useState('firebaseSyncBusy', () => false)
  const transferError = useState('progressTransferError', () => '')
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

  let activeUserId: string | null = null
  let activeStorageKey = key
  let localReady = false
  let syncReady = false
  let suppressSync = false
  let localUpdatedAt = 0
  let epoch = 0
  let saveTimer: ReturnType<typeof setTimeout> | undefined
  let stopAuth = () => {}
  let stopSnapshot = () => {}
  let auth: Auth | undefined
  let firestore: Firestore | undefined
  let authApi: typeof import('firebase/auth') | undefined
  let firestoreApi: typeof import('firebase/firestore') | undefined

  function readLocal(storageKey: string): { progress: Progress, updatedAt: number } {
    try {
      const json = localStorage.getItem(storageKey)
      if (!json) return { progress: emptyProgress(), updatedAt: 0 }
      const data: unknown = JSON.parse(json)
      if (storageKey === key && validProgress(data)) return { progress: data, updatedAt: 0 }
      if (data && typeof data === 'object' && 'progress' in data && 'updatedAt' in data && validProgress(data.progress)
        && Number.isSafeInteger(data.updatedAt)) {
        return { progress: data.progress, updatedAt: data.updatedAt as number }
      }
      throw new SyntaxError('Invalid Tulp progress')
    } catch (error) {
      if (!(error instanceof DOMException || error instanceof SyntaxError)) throw error
      storageError.value = true
      return { progress: emptyProgress(), updatedAt: 0 }
    }
  }

  function saveLocal(data: Progress) {
    if (!localReady) return
    try {
      const value = activeUserId ? { progress: data, updatedAt: localUpdatedAt } : data
      localStorage.setItem(activeStorageKey, JSON.stringify(value))
    } catch (error) {
      if (!(error instanceof DOMException)) throw error
      storageError.value = true
    }
  }

  function setProgress(data: Progress, updatedAt: number, fromRemote = false) {
    localUpdatedAt = updatedAt
    suppressSync = fromRemote
    progress.value = data
    suppressSync = false
    saveLocal(data)
  }

  function remoteData(data: Record<string, unknown>): { progress: Progress, updatedAt: number } {
    if (!validProgress(data.progress) || !Number.isSafeInteger(data.updatedAt)) {
      throw new SyntaxError('Invalid cloud progress; it was not changed.')
    }
    return { progress: data.progress, updatedAt: data.updatedAt as number }
  }

  function queueCloudSave(data: Progress) {
    if (!activeUserId || !firestore || !syncReady || suppressSync) return
    if (saveTimer) clearTimeout(saveTimer)
    const userId = activeUserId
    const token = epoch
    const localUpdated = localUpdatedAt
    const queuedProgress = JSON.stringify(data)
    saveTimer = setTimeout(async () => {
      syncBusy.value = true
      syncError.value = ''
      try {
        const reference = firestoreApi!.doc(firestore!, 'users', userId, 'progress', 'course')
        const result = await firestoreApi!.runTransaction(firestore!, async (transaction) => {
          const snapshot = await transaction.get(reference)
          const remote = snapshot.exists() ? remoteData(snapshot.data()) : undefined
          const merged = remote
            ? mergeProgress(data, remote.progress, localUpdated >= remote.updatedAt)
            : data
          const updatedAt = Math.max(Date.now(), (remote?.updatedAt ?? 0) + 1)
          transaction.set(reference, { progress: firestoreProgress(merged), updatedAt })
          return { progress: merged, updatedAt }
        })
        if (token !== epoch || activeUserId !== userId) return
        if (JSON.stringify(progress.value) !== queuedProgress) return
        if (queuedProgress !== JSON.stringify(result.progress)) {
          setProgress(result.progress, result.updatedAt, true)
        } else {
          localUpdatedAt = result.updatedAt
          saveLocal(progress.value)
        }
      } catch (error) {
        if (token === epoch) syncError.value = error instanceof Error ? error.message : 'Cloud sync failed.'
      } finally {
        if (token === epoch) syncBusy.value = false
      }
    }, 350)
  }

  function useAccount(user: User | null) {
    epoch++
    if (saveTimer) clearTimeout(saveTimer)
    stopSnapshot()
    syncReady = false
    account.value = user
    activeUserId = user?.uid ?? null
    activeStorageKey = user ? `${key}:${user.uid}` : key
    syncError.value = ''
    if (!user || !firestore) {
      const guest = readLocal(key)
      setProgress(guest.progress, guest.updatedAt, true)
      return
    }
    const token = epoch
    void (async () => {
      try {
        const cached = readLocal(activeStorageKey)
        setProgress(cached.progress, cached.updatedAt, true)
        const reference = firestoreApi!.doc(firestore!, 'users', user.uid, 'progress', 'course')
        const snapshot = await firestoreApi!.getDoc(reference)
        if (token !== epoch) return
        let current = cached.progress
        let updatedAt = cached.updatedAt
        if (snapshot.exists()) {
          const remote = remoteData(snapshot.data())
          current = cached.updatedAt
            ? mergeProgress(cached.progress, remote.progress, cached.updatedAt >= remote.updatedAt)
            : remote.progress
          updatedAt = Math.max(cached.updatedAt, remote.updatedAt)
        }
        setProgress(current, updatedAt, true)
        syncReady = true
        stopSnapshot = firestoreApi!.onSnapshot(reference, (remoteSnapshot) => {
          if (!remoteSnapshot.exists() || token !== epoch) return
          try {
            const remote = remoteData(remoteSnapshot.data())
            const merged = mergeProgress(progress.value, remote.progress, localUpdatedAt >= remote.updatedAt)
            const updated = Math.max(localUpdatedAt, remote.updatedAt)
            if (JSON.stringify(progress.value) !== JSON.stringify(merged)) setProgress(merged, updated, true)
            else if (updated !== localUpdatedAt) {
              localUpdatedAt = updated
              saveLocal(progress.value)
            }
            if (JSON.stringify(merged) !== JSON.stringify(remote.progress)) queueCloudSave(merged)
          } catch (error) {
            syncError.value = error instanceof Error ? error.message : 'Cloud progress is invalid.'
          }
        }, (error) => { syncError.value = error.message })
      } catch (error) {
        if (token === epoch) syncError.value = error instanceof Error ? error.message : 'Cloud sync failed.'
      }
    })()
  }

  function init() {
    const refreshDay = () => { today.value = localDay() }
    watch(progress, (data) => {
      if (!localReady) return
      if (!suppressSync) localUpdatedAt = Date.now()
      saveLocal(data)
      queueCloudSave(data)
    }, { deep: true, flush: 'sync' })
    onMounted(() => {
      refreshDay()
      document.addEventListener('visibilitychange', refreshDay)
      const guest = readLocal(key)
      localUpdatedAt = guest.updatedAt
      progress.value = guest.progress
      localReady = true
      saveLocal(progress.value)
      void startFirebase()
    })
    onUnmounted(() => {
      document.removeEventListener('visibilitychange', refreshDay)
      if (saveTimer) clearTimeout(saveTimer)
      stopSnapshot()
      stopAuth()
    })
  }

  async function startFirebase() {
    try {
      const response = await fetch('/__/firebase/init.json')
      if (!response.ok) throw new Error(`Firebase configuration unavailable (${response.status}).`)
      const config = await response.json()
      const [appApi, loadedAuthApi, loadedFirestoreApi] = await Promise.all([
        import('firebase/app'),
        import('firebase/auth'),
        import('firebase/firestore'),
      ])
      const app = appApi.initializeApp(config)
      authApi = loadedAuthApi
      firestoreApi = loadedFirestoreApi
      auth = authApi.getAuth(app)
      firestore = firestoreApi.getFirestore(app)
      firebaseReady.value = true
      stopAuth = authApi.onAuthStateChanged(auth, useAccount, (error) => { syncError.value = error.message })
      await authApi.getRedirectResult(auth).catch((error) => {
        syncError.value = error instanceof Error ? error.message : 'Google sign-in failed.'
      })
    } catch (error) {
      syncError.value = error instanceof Error ? error.message : 'Firebase is unavailable.'
    }
  }

  async function signIn() {
    if (!auth) return
    syncBusy.value = true
    syncError.value = ''
    try {
      await authApi!.signInWithRedirect(auth, new authApi!.GoogleAuthProvider())
    } catch (error) {
      syncError.value = error instanceof Error ? error.message : 'Google sign-in failed.'
      syncBusy.value = false
    }
  }

  async function signOutAccount() {
    if (!auth) return
    syncBusy.value = true
    syncError.value = ''
    try {
      await authApi!.signOut(auth)
    } catch (error) {
      syncError.value = error instanceof Error ? error.message : 'Sign out failed.'
    } finally {
      syncBusy.value = false
    }
  }

  function importProgress(data: unknown) {
    transferError.value = ''
    if (!validProgress(data)) {
      transferError.value = 'That file is not a valid Tulp progress backup.'
      return
    }
    progress.value = mergeProgress(progress.value, data)
  }

  function exportProgress() {
    const file = new Blob([JSON.stringify(progress.value, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(file)
    const link = document.createElement('a')
    link.href = url
    link.download = 'tulp-progress.json'
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 0)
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

  return {
    progress, level, course, next, stops, visits, nextStop, fa, t, label, today, saved, due, streak,
    storageError, account, firebaseReady, syncError, syncBusy, transferError, init, signIn,
    signOutAccount, importProgress, exportProgress, record,
  }
}
