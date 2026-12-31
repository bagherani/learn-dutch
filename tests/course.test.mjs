import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'
import { test } from 'node:test'
import { lessons, levels, phrases, topics, units, words } from '../app/course.ts'
import { matchesDutch } from '../app/utils/dutch.ts'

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
})

test('each translated phrase has its own local audio file', () => {
  const clips = readdirSync(new URL('../public/audio/', import.meta.url)).filter(f => f.endsWith('.mp3'))
  assert.deepEqual(phrases.map(p => `${p.id}.mp3`).sort(), clips.sort())
  for (const p of phrases) {
    assert.match(p.fa, /[\u0600-\u06ff]/, p.id)
    assert.ok(p.en.trim() && p.nl.trim(), p.id)
  }
})

test('dictation ignores typography but not missing words or spelling changes', () => {
  assert.ok(matchesDutch('  Fotos  maken ', 'Foto’s maken!'))
  assert.ok(matchesDutch('he, wat fijn?', 'He wat fijn.'))
  assert.ok(!matchesDutch('Ik woon Utrecht', 'Ik woon in Utrecht.'))
  assert.ok(!matchesDutch('De man', 'De maan.'))
  assert.ok(!matchesDutch('bus 2', 'bus'))
})
