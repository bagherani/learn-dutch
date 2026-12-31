import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { phrases } from '../app/course.ts'

const model = 'lfm3-omni:2b'
const directory = new URL('../public/audio/', import.meta.url)
const check = process.argv[2] === '--check'
const targets = process.argv.slice(check ? 3 : 2)
const numbers = { twee: 2, drie: 3, vier: 4, vijf: 5, zes: 6, zeven: 7, acht: 8, negen: 9, tien: 10, twaalf: 12, twintig: 20, dertig: 30, zeshonderd: 600 }
const normalize = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
  .replace(/\b\w+\b/g, word => numbers[word] ?? word)
  .replace(/[^a-z0-9]/g, '')

async function request(endpoint, options) {
  const response = await fetch(`http://127.0.0.1:11434/v1/audio/${endpoint}`, {
    method: 'POST', ...options,
  })
  if (!response.ok) throw new Error(`${endpoint}: ${await response.text()}`)
  return response
}

function convert(input, ...args) {
  // Ollama streams WAV with an unknown length in the header.
  const options = input.toString('ascii', 0, 4) === 'RIFF' ? [] : ['-xerror']
  return execFileSync('ffmpeg', ['-v', 'error', ...options, '-i', 'pipe:0', ...args, 'pipe:1'], { input })
}

async function record(input, voice) {
  const response = await request('speech', {
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, voice, input, response_format: 'wav' }),
  })
  const mp3 = convert(Buffer.from(await response.arrayBuffer()), '-af', 'loudnorm=I=-18:TP=-2:LRA=7',
    '-ar', '24000', '-codec:a', 'libmp3lame', '-b:a', '64k', '-f', 'mp3')
  return { mp3, text: await transcribe(mp3) }
}

async function transcribe(mp3) {
  const form = new FormData()
  form.set('model', model)
  form.set('language', 'nl')
  form.set('prompt', 'Nederlandse woorden en zinnen.')
  form.set('file', new Blob([convert(mp3, '-ar', '16000', '-f', 'wav')], { type: 'audio/wav' }), 'clip.wav')
  const transcript = await request('transcriptions', { body: form })
  return (await transcript.json()).text
}

mkdirSync(directory, { recursive: true })
for (const target of targets) {
  if (!phrases.some(p => p.id === target)) throw new Error(`Unknown phrase: ${target}`)
}
let recorded = 0
for (const { id, nl } of phrases) {
  const path = new URL(`${id}.mp3`, directory)
  if (targets.length && !targets.includes(id)) continue
  if (check) {
    const text = await transcribe(readFileSync(path))
    if (normalize(nl) === normalize(text)) recorded++
    else {
      console.error(id, nl, '→', text)
      process.exitCode = 1
    }
    continue
  }
  if (!targets.length && existsSync(path)) continue
  const voices = ['female-dutch', 'male-dutch']
  if (/-[246]$/.test(id)) voices.reverse()
  const attempts = []
  for (const [index, voice] of [...voices, ...voices].entries()) {
    const input = nl.match(/[.!?]$/) ? nl : `${nl}.`
    const take = await record(index < 2 ? input : `... ${input.replaceAll(' ', '  ')}`, voice)
    attempts.push(take.text)
    if (normalize(take.text) === normalize(nl)) {
      writeFileSync(path, take.mp3)
      recorded++
      break
    }
  }
  if (!attempts.some(text => normalize(text) === normalize(nl))) {
    console.error(id, nl, '→', attempts.join(' / '))
    process.exitCode = 1
  }
}
console.log(`${check ? 'Matched' : 'Recorded'} ${recorded} clips.`)
