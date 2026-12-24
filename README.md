# Jaden Jirasevijinda

A mobile-first digital business card built with Next.js and React. Point the NFC card at the permanent HTTPS homepage.

## Local development

Use Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Open [127.0.0.1:3000](http://127.0.0.1:3000). Run `npm run lint`, `npm run typecheck`, and `npm run build` to check changes.

## Updating the card

Edit [content/identity.ts](content/identity.ts) and rebuild or redeploy.

- Change the name, email, or social URLs there. The displayed name and downloadable vCard share the same contact fields.
- Edit the city, region, and country under `vCard`. Set `vCard.phoneNumber` to the number you want to share publicly, including its country code, and `vCard.lineUrl` to your LINE add-friend link. Empty phone and LINE fields are omitted from the download.
- Set `portfolioUrl` to the public Notion URL. The Portfolio action is unavailable until configured.
- To change the handwritten signature, copy a transparent image to `public/media/` and set `signature` to its public path and dimensions. The footer preserves the image’s color and proportions.
- Use a square, compressed local JPEG for `photo.src` and update `photo.alt`. Update `vCard.photoSrc` for the higher-resolution contact photo, or remove that setting to use the website photo. Set `vCard.includePhoto` to `false` to omit the photo from the download.
- Edit the `wordWall` rows to update the floating words. Each row drifts horizontally after the entrance, with spacing that keeps the same word from appearing at both edges.
- Set `websiteUrl` or `SITE_URL` to the permanent public HTTPS homepage. The Vercel production project domain is the fallback. The canonical URL, sitemap, and vCard share this value. The vCard omits the website field when an origin is unavailable.

The CSS animation honors reduced-motion settings. The vCard and social image are generated at build time, and the page revalidates daily to refresh the copyright year. Icon credits are in [public/icons/CREDITS.txt](public/icons/CREDITS.txt).

## Previous portfolio

The legacy HTML remains in Git history. The local Next.js portfolio snapshot is saved as the ignored `.portfolio-backup/pre-redesign.bundle`. Clone that bundle into a separate directory to recover the previous Next.js workspace and its content.
