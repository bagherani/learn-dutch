import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { after, before, test } from 'node:test'
import { assertFails, assertSucceeds, initializeTestEnvironment } from '@firebase/rules-unit-testing'
import { deleteDoc, doc, getDoc, setDoc } from 'firebase/firestore'

let environment
const progress = {
  persian: false,
  saved: ['coffee-1'],
  completed: [],
  reviews: {},
  lastDay: 0,
  streak: 0,
}

before(async () => {
  environment = await initializeTestEnvironment({
    projectId: 'learn-dutch-rules-test',
    firestore: { rules: await readFile(new URL('../firestore.rules', import.meta.url), 'utf8') },
  })
})

after(async () => { await environment.cleanup() })

test('Firestore progress is private to the matching signed-in user', async () => {
  const owner = environment.authenticatedContext('owner').firestore()
  const other = environment.authenticatedContext('other').firestore()
  const anonymous = environment.unauthenticatedContext().firestore()
  const ownDocument = doc(owner, 'users/owner/progress/course')

  await assertSucceeds(setDoc(ownDocument, { progress, updatedAt: 1 }))
  await assertSucceeds(getDoc(ownDocument))
  await assertFails(getDoc(doc(other, 'users/owner/progress/course')))
  await assertFails(setDoc(doc(other, 'users/owner/progress/course'), { progress, updatedAt: 2 }))
  await assertFails(getDoc(doc(anonymous, 'users/owner/progress/course')))
  await assertFails(setDoc(doc(owner, 'users/another/progress/course'), { progress, updatedAt: 3 }))
})

test('Firestore rejects malformed data, deletes, and extra document paths', async () => {
  const owner = environment.authenticatedContext('owner').firestore()
  await assertFails(setDoc(doc(owner, 'users/owner/progress/course'), {
    progress: { ...progress, saved: 'unknown' },
    updatedAt: 1,
  }))
  await assertFails(setDoc(doc(owner, 'users/owner/progress/course'), { progress, updatedAt: '1' }))
  await assertFails(setDoc(doc(owner, 'users/owner/progress/other'), { progress, updatedAt: 1 }))
  await assertFails(deleteDoc(doc(owner, 'users/owner/progress/course')))
})
