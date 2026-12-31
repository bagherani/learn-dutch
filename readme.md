# Tulp · Learn Dutch

A static Nuxt course for Persian speakers. Switch between English and Persian with the globe button. Choose A0 (12 introductory lessons), A1 (24 everyday lessons) or A2 (24 longer conversations). These are practice tracks, not proficiency tests.

## A minute in Utrecht

Swipe between the café, market and station or use the place buttons. Tap a marker to hear and save the Dutch name of an object. Each level has its own three conversations. Choose a reply to match your intention, hear how the person responds, then replay the whole exchange. You can save individual lines in the transcript.

The next visit favours due replies, then unfamiliar ones. For a line you’ve learned before, try speaking before showing the choices. If you miss a reply, rebuild it at the end. A visit counts separately from a completed lesson.

Recording is optional. Tap **Record my reply** to grant microphone access, then stop within 12 seconds. Play your take alongside the example or include it in the final conversation. Recordings stay in memory on your device, aren’t uploaded or graded, and disappear when you leave the conversation. Without microphone access all exercises still work. On iPhone, use Safari’s **Share → Add to Home Screen** to open Tulp as a standalone app.

## Lessons and review

Each lesson has three exchanges with normal and slow Dutch audio. Hide replies to practise speaking, record and compare a line, then check your answer. Explore includes 48 illustrated words with examples and eight sound contrasts. Practice includes dictation, listening, picture matching and de/het drills. Missed questions repeat until answered correctly.

The theme follows your device by default. Use the theme icon beside the globe to choose System, Light or Dark.

Practice schedules correct answers for review after 1, 3, 7, 14 and then 30 days. Extra practice before the due date doesn't advance that schedule. Language, theme overrides, bookmarks, completed lessons, visits, review dates and daily streak stay in this browser's local storage. No account or third-party services are needed.

## Development

Use Node 24. Run `npm ci`, then `npm run dev`. Check with `node --test tests/course.test.mjs` and `npm run typecheck`. Reproduce the deployed build with `NUXT_APP_BASE_URL=/learn-dutch/ npx nuxt build --preset github_pages`.

The course is in [app/course.ts](./app/course.ts). Each phrase ID maps to a committed MP3 in [public/audio](./public/audio); if a Dutch line changes, replace its clip too. The synthetic voices were generated locally with Ollama's `lfm3-omni:2b` Dutch voices, then normalized and encoded with FFmpeg. Neither tool is required to build or run the site. Nunito, Vazirmatn and Lucide are bundled locally ([licenses](./public/licenses)).

In a scene, a string references an existing phrase, while a new translated line gets a clip ID from the scene, turn and position. An `after` cue follows the order of the previous turn’s three replies. Keep that pairing and regenerate affected clips when reordering lines. The day/night [street scenes](./public/utrecht), [miniatures](./public/models) and [Home Screen icon](./public/tulp.png) are original Blender renders. The browser loads static images, not a 3D engine. Keep pin positions aligned between both lighting variants.

With the model available locally and Ollama running, `node scripts/audio.mjs` records missing clips. Pass phrase IDs to regenerate specific clips, e.g. `node scripts/audio.mjs map-4`. Use `node scripts/audio.mjs --check` for transcription comparison without overwriting files. Check flagged recordings before publishing; speech recognition can also make mistakes.

## GitHub Pages

1. In the repository settings, open **Pages** and select **GitHub Actions** as the build and deployment source.
2. Push changes to `main`. The deployment workflow can also be started manually from the **Actions** tab.
3. Once deployment succeeds, open <https://bagherani.github.io/learn-dutch/> on your phone.

The site is public and static; GitHub Pages cannot run Nuxt server endpoints.

The `unstorage` override avoids a prerendering incompatibility in Nuxt 4.4.5;
remove it when upgrading to a Nuxt release with the payload cache fix.
