# Tulp · Learn Dutch

A static Nuxt course for Persian-speaking beginners. Switch between English and Persian with the globe button. Each lesson has three short exchanges with normal and slow Dutch audio, followed by listening, translation and word-order practice. Missed questions repeat until answered correctly.

The theme follows your device by default. Use the theme icon beside the globe to choose System, Light or Dark.

Practice schedules correct answers for review after 1, 3, 7, 14 and then 30 days. Extra practice before the due date doesn't advance that schedule. Language, theme overrides, bookmarks, completed lessons, review dates and daily streak stay in this browser's local storage. No account or third-party services are needed.

## Development

Use Node 24. Run `npm ci`, then `npm run dev`. Check with `npm run typecheck` and reproduce the deployed build with `NUXT_APP_BASE_URL=/learn-dutch/ npx nuxt build --preset github_pages`.

The course is in [app/course.ts](./app/course.ts). Each phrase ID maps to a committed MP3 in [public/audio](./public/audio); if a Dutch line changes, replace its clip too. The synthetic voices were generated locally with Ollama's `lfm3-omni:2b` Dutch voices, then normalized and encoded with FFmpeg. Neither tool is required to build or run the site. Nunito, Vazirmatn and Lucide are bundled locally ([licenses](./public/licenses)).

## GitHub Pages

1. In the repository settings, open **Pages** and select **GitHub Actions** as the build and deployment source.
2. Push changes to `main`. The deployment workflow can also be started manually from the **Actions** tab.
3. Once deployment succeeds, open <https://bagherani.github.io/learn-dutch/> on your phone.

The site is public and static; GitHub Pages cannot run Nuxt server endpoints.

The `unstorage` override avoids a prerendering incompatibility in Nuxt 4.4.5;
remove it when upgrading to a Nuxt release with the payload cache fix.
