import type { Phrase } from '~/course'

type Clip = Phrase | Blob

export function usePlayback() {
  const base = useRuntimeConfig().app.baseURL
  const player = useState<{ audio: HTMLAudioElement, key: string, index: number } | null>('player', () => null)
  const failed = useState<string | null>('audioError', () => null)

  function stop(key?: string) {
    if (!key || failed.value === key) failed.value = null
    if (!player.value || (key && player.value.key !== key)) return
    const { audio } = player.value
    audio.onended = audio.onerror = null
    audio.pause()
    if (audio.src.startsWith('blob:')) URL.revokeObjectURL(audio.src)
    player.value = null
  }

  function play(key: string, clips: Clip[], slow = false) {
    const toggle = player.value?.key === key
    stop()
    if (toggle) return
    // Keep one element for the whole conversation so iOS can continue the tap-initiated playback.
    const audio = new Audio()
    player.value = { audio, key, index: 0 }
    function reportError() {
      if (player.value?.audio !== audio) return
      stop()
      failed.value = key
    }
    async function next(index: number) {
      if (player.value?.audio !== audio) return
      const clip = clips[index]
      if (!clip) return stop()
      player.value.index = index
      if (audio.src.startsWith('blob:')) URL.revokeObjectURL(audio.src)
      audio.src = clip instanceof Blob ? URL.createObjectURL(clip) : `${base}audio/${clip.id}.mp3`
      audio.playbackRate = slow ? 0.75 : 1
      audio.onended = () => next(index + 1)
      audio.onerror = reportError
      try {
        await audio.play()
      } catch (error) {
        if (!(error instanceof DOMException)) throw error
        reportError()
      }
    }
    next(0)
  }

  const say = (phrase: Phrase) => play(phrase.id, [phrase])
  return { player, failed, play, say, stop }
}
