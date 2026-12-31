# Learn Dutch

A Nuxt app for learning Dutch.

Run `npm ci` to install dependencies, then `npm run dev` to start the development server.

## GitHub Pages

1. In the repository settings, open **Pages** and select **GitHub Actions** as the build and deployment source.
2. Push changes to `main`. The deployment workflow can also be started manually from the **Actions** tab.
3. Once deployment succeeds, open <https://bagherani.github.io/learn-dutch/> on your phone.

The site is public and static; GitHub Pages cannot run Nuxt server endpoints.

The `unstorage` override avoids a prerendering incompatibility in Nuxt 4.4.5;
remove it when upgrading to a Nuxt release with the payload cache fix.
