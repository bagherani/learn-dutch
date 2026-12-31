import type { Phrase, Scene } from '~/course'
import type { Review } from '~/composables/useCourse'

export function planScene(scene: Scene, reviews: Record<string, Review>, today: number, visits: number) {
  function priority(reply: Phrase) {
    const review = reviews[reply.id]
    if (!review) return 1
    return review.due <= today ? 0 : 2 + review.level
  }

  // Freeze the goals for this visit: recording a result must not change the conversation mid-turn.
  let branch = 0
  const turns = scene.turns.map(({ prompts, replies, tip }) => {
    const prompt = prompts.length === 1 ? prompts[0]! : prompts[branch]!
    const start = visits % replies.length
    const rotated = [...replies.slice(start), ...replies.slice(0, start)]
    const target = rotated.sort((a, b) => priority(a) - priority(b))[0]!
    branch = replies.indexOf(target)
    return { prompt, replies, target, tip, familiar: (reviews[target.id]?.level ?? 0) > 0 }
  })
  const closing = scene.closing.length === 1 ? scene.closing[0]! : scene.closing[branch]!
  return { turns, closing }
}
