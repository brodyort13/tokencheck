# TokenCheck

Free token classification tool that helps crypto founders understand how their token is classified under the SEC and CFTC's March 17, 2026 joint interpretive release (Release No. 33-11412).

## Tech stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Vercel Analytics
- No database — questionnaire state lives in React

## Run locally

```bash
cd tokencheck
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this repository to GitHub (or connect your local folder in the Vercel dashboard).
2. Import the project at [vercel.com/new](https://vercel.com/new).
3. Vercel detects Next.js automatically. No environment variables are required.
4. Deploy.

### Custom domain

In the Vercel project dashboard, go to **Settings → Domains** and add your domain (for example `tokencheck.io`). Follow the DNS instructions Vercel provides.

### Formspree

The email capture form posts to `https://formspree.io/f/xbdwjzbb`. Replace this endpoint in `src/lib/constants.ts` with your own Formspree form URL before production use.

## Project structure

```
src/
  app/              # Pages (landing, classify, results, about)
  components/       # UI components
  lib/              # Questions, classification logic, results content
```

## License

Educational use. Not legal advice.
