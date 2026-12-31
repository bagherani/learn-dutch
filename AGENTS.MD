don't use 4-gate software factory.
make sure the app is mobile-first and responsive.
Keep the app static-only and deploy it to Firebase Hosting; do not add server endpoints or Cloud Functions.
Ship generated assets with the static Firebase Hosting output so they are available at the deployed app URL.
Keep Firebase credentials and service-account keys out of the repository; CI uses keyless GitHub OIDC.
when you are done with implementing, commit and push to github.
