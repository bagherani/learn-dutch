import assert from 'node:assert/strict'
import { existsSync, readdirSync } from 'node:fs'
import { test } from 'node:test'
import { lessons, levels, phrases, places, scenes, topics, units, words } from '../app/course.ts'
import { matchesDutch, mentionsNoun } from '../app/utils/dutch.ts'
import { planScene } from '../app/utils/scene.ts'

test('each dialogue is reachable from one level with unambiguous choices', () => {
  assert.deepEqual(levels.flatMap(l => lessons.slice(l.start, l.end)), lessons)
  assert.equal(units.length * 6, lessons.length)
  for (const lesson of lessons) {
    assert.equal(lesson.phrases.length, lesson.tips.length * 2)
    for (const lang of ['nl', 'en', 'fa']) {
      const options = lesson.phrases.map(p => p[lang].trim())
      assert.equal(new Set(options).size, 6, `${lesson.id} (${lang})`)
    }
  }
})

test('every picture belongs to one topic and includes an article', () => {
  const entries = topics.flatMap(t => t.words)
  assert.deepEqual(new Set(entries), new Set(words))
  assert.equal(entries.length, words.length)
  for (const { noun } of entries) assert.match(noun.nl, /^(de|het) \S/)
  const models = readdirSync(new URL('../public/models/', import.meta.url))
  for (const id of [...words.map(w => w.art), ...lessons.map(l => l.id)]) assert.ok(models.includes(`${id}.webp`), id)
})

test('each translated phrase has its own local audio file', () => {
  const clips = readdirSync(new URL('../public/audio/', import.meta.url)).filter(f => f.endsWith('.mp3'))
  assert.deepEqual(phrases.map(p => `${p.id}.mp3`).sort(), clips.sort())
  for (const p of phrases) {
    assert.match(p.fa, /[\u0600-\u06ff]/, p.id)
    assert.ok(p.en.trim() && p.nl.trim(), p.id)
  }
})

test('each level has 17 unique conversations across Utrecht and Amsterdam', () => {
  for (const { id } of levels) {
    const levelScenes = scenes.filter(scene => scene.level === id)
    assert.equal(levelScenes.length, 17, id)
    assert.equal(new Set(levelScenes.map(scene => scene.id)).size, 17, id)
    assert.equal(levelScenes.filter(scene => scene.city === 'utrecht').length, 12, `${id} Utrecht`)
    assert.equal(levelScenes.filter(scene => scene.city === 'amsterdam').length, 5, `${id} Amsterdam`)
  }
})

test('every conversation can visit its place, hear its objects and follow every reply branch', () => {
  for (const place of places) {
    if (place.image.endsWith('.svg')) {
      assert.ok(existsSync(new URL(`../public/${place.image}`, import.meta.url)), place.image)
    } else {
      for (const suffix of ['', '-night']) {
        assert.ok(existsSync(new URL(`../public/${place.image}${suffix}.webp`, import.meta.url)), place.image)
      }
    }
    for (const [art] of place.pins) assert.ok(words.some(w => w.art === art), art)
    for (const { id } of levels) {
      const placeScenes = scenes.filter(s => s.level === id && s.place === place.id)
      assert.ok(placeScenes.length, `${place.id} ${id}`)
      for (const scene of placeScenes) {
        for (const { replies } of scene.turns) {
          for (const lang of ['nl', 'en', 'fa']) assert.equal(new Set(replies.map(p => p[lang])).size, replies.length)
        }
        for (let visit = 0; visit < 3; visit++) {
          const { turns, closing } = planScene(scene, {}, 1, visit)
          assert.ok(phrases.includes(closing))
          for (const turn of turns) {
            assert.ok(phrases.includes(turn.prompt))
            assert.ok(turn.replies.includes(turn.target))
          }
        }
      }
    }
  }
})

test('a visit favours due lines, then unseen replies, and branches on the actual goal', () => {
  const cafe = scenes.find(s => s.id === 'cafe-a0')
  const reviews = { 'coffee-2': { level: 2, due: 42 } }
  const { turns, closing } = planScene(cafe, reviews, 41, 0)
  assert.equal(turns[0].target.nl, 'Een thee, graag.')
  assert.match(turns[1].prompt.nl, /thee/)
  assert.equal(turns[2].target.nl, 'Nee, bedankt.')
  assert.match(closing.nl, /Fijne dag/)

  reviews[turns[0].target.id] = { level: 1, due: 45 }
  const next = planScene(cafe, reviews, 42, 1)
  assert.equal(next.turns[0].target.id, 'coffee-2')
  assert.equal(next.turns[0].familiar, true)
  assert.equal(next.turns[1].familiar, false)
  assert.equal(next.turns[1].prompt.id, 'coffee-3')
  assert.match(next.closing.nl, /appeltaart/)
  assert.match(turns[1].prompt.nl, /thee/)
})

test('dictation ignores typography but not missing words or spelling changes', () => {
  assert.ok(matchesDutch('  Fotos  maken ', 'Foto’s maken!'))
  assert.ok(matchesDutch('he, wat fijn?', 'He wat fijn.'))
  assert.ok(!matchesDutch('Ik woon Utrecht', 'Ik woon in Utrecht.'))
  assert.ok(!matchesDutch('De man', 'De maan.'))
  assert.ok(!matchesDutch('bus 2', 'bus'))
})

test('a spoken reply reveals the article of a matching noun, not fragments of Dutch compounds', () => {
  assert.ok(mentionsNoun('Een koffie, graag.', 'de koffie'))
  assert.ok(mentionsNoun('Ik zie de volle maan!', 'de volle maan'))
  assert.ok(!mentionsNoun('Het is een blauwe sporttas.', 'de tas'))
})
