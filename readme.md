# Tulp · Learn Dutch

A static Nuxt course for Persian speakers. Switch between English and Persian with the globe button. Choose A0 (12 introductory lessons), A1 (24 everyday lessons) or A2 (24 longer conversations). These are practice tracks, not proficiency tests.

## City conversations

Choose Utrecht or Amsterdam, then swipe between places or use the place buttons. Tap a marker to hear and save the Dutch name of an object. Each level has 20 conversations: 13 around Utrecht and seven in Amsterdam. Choose a reply to match your intention, hear how the person responds, then replay the whole exchange. Some conversations branch on earlier replies. You can save individual lines in the transcript.

The next visit favours due replies, then unfamiliar ones. For a line you’ve learned before, try speaking before showing the choices. If you miss a reply, rebuild it at the end. A visit counts separately from a completed lesson.

Recording is optional. Tap **Record my reply** to grant microphone access, then stop within 12 seconds. Play your take alongside the example or include it in the final conversation. Recordings stay in memory on your device, aren’t uploaded or graded, and disappear when you leave the conversation. Without microphone access all exercises still work. On iPhone, use Safari’s **Share → Add to Home Screen** to open Tulp as a standalone app.

## Lessons and review

Each lesson has three exchanges with normal and slow Dutch audio. Hide replies to practise speaking, record and compare a line, then check your answer. Explore includes 48 illustrated words with examples and eight sound contrasts. Practice includes dictation, listening, picture matching and de/het drills. Missed questions repeat until answered correctly.

The theme follows your device by default. Use the theme icon beside the globe to choose System, Light or Dark.

Practice schedules correct answers for review after 1, 3, 7, 14 and then 30 days. Extra practice before the due date doesn't advance that schedule. Without signing in, progress stays in this browser. Sign in with Google to sync your account's progress through Firestore; each account is isolated by its user ID and the Firestore rules. Guest progress is never silently merged into an account. Use the progress menu to sign in or out. Recordings remain in memory on your device and are never uploaded.

## Development

Use Node 24. Run `npm ci`, then `npm run dev`. Check with `node --test tests/course.test.mjs tests/progress.test.mjs`, `npm run typecheck` and `npm run test:rules` (Firestore emulator). `npm run generate` produces the static site in `.output/public`; `npm run deploy` generates it and deploys Hosting plus Firestore rules to `learn-dutch-518ef` using an authenticated Firebase CLI.

The course is in [app/course.ts](./app/course.ts). Each phrase ID maps to a committed MP3 in [public/audio](./public/audio); if a Dutch line changes, replace its clip too. The synthetic voices were generated locally with Ollama's `lfm3-omni:2b` Dutch voices, then normalized and encoded with FFmpeg. Neither tool is required to build or run the site. Nunito, Vazirmatn and Lucide are bundled locally ([licenses](./public/licenses)).

In a scene, a string references an existing phrase, while a new translated line gets a clip ID from the scene, turn and position. An `after` cue follows the order of the previous turn’s three replies. Keep that pairing and regenerate affected clips when reordering lines. The day/night Utrecht [street scenes](./public/utrecht), static Amsterdam [city illustrations](./public/amsterdam), [miniatures](./public/models) and [Home Screen icon](./public/tulp.png) are original artwork shipped with the static app. The browser loads static images, not a 3D engine. Keep pin positions aligned with their illustrations.

With the model available locally and Ollama running, `node scripts/audio.mjs` records missing clips. Pass phrase IDs to regenerate specific clips, e.g. `node scripts/audio.mjs map-4`. Use `node scripts/audio.mjs --check` for transcription comparison without overwriting files. Check flagged recordings before publishing; speech recognition can also make mistakes.

## Firebase Hosting

The app is static-only and hosted at <https://learn-dutch-518ef.web.app/>. It uses Firebase Authentication (Google sign-in) and the existing Europe-west4 Firestore database on the Spark plan; it does not use Cloud Functions. Firebase Hosting serves its public client configuration from `/__/firebase/init.json`, so no Firebase config or service-account key is stored in this repository.

For redirect sign-in to work in mobile browsers that block third-party storage, the app sets Firebase's `authDomain` to the host serving the app. Add `https://learn-dutch-518ef.web.app/__/auth/handler` to the Google OAuth client's authorized redirect URIs, and ensure `learn-dutch-518ef.web.app` is an authorized domain in Firebase Authentication.

Every push to `main` runs tests, generates the static app and deploys Hosting plus Firestore rules. GitHub Actions authenticates with workload identity federation; configure the project and repository identity binding once, without a long-lived key. `npm run deploy` is the equivalent local deploy command.

The `unstorage` override avoids a prerendering incompatibility in Nuxt 4.4.5;
remove it when upgrading to a Nuxt release with the payload cache fix.
