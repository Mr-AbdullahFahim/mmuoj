# majlisGo website

Landing page for majlisGo, the Suhur and Iftar delivery app of the Muslim Majlis, University of Jaffna.
Next.js (App Router), React, Tailwind CSS.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Before you deploy

1. Copy your images and APK into `public/assets/` (see the README.txt there).
2. Check `lib/site.ts`: season dates, app version and size, contact details.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project**, import it and deploy. No settings to change.
3. Under **Settings → Domains**, add `app.mmuoj.org`.
4. At your DNS provider, replace the GitHub Pages record for `app` with the one Vercel shows.
5. Once the new site is live, turn off GitHub Pages on the old repository.

The APK is large (84 MB). Attaching it to a GitHub Release and setting `NEXT_PUBLIC_APK_URL`
to that link in Vercel keeps it out of your repository.
