# Kobo

Kobo is a demo fintech app built to teach feature flags. It has a starter signup page and a dark mode toggle, and three branches show how to control features with flags, without redeploying the app.

This project is for learning. It has no backend, no real authentication, and no real money.

## What's inside

- **Next.js** with the App Router and TypeScript
- **shadcn/ui** components for the cards, fields, inputs, and buttons
- **next-themes** for light and dark mode
- **HugeIcons** for the theme toggle icons

```
src/
├── app/
│   ├── layout.tsx        # Root layout, wraps the app in the theme provider
│   └── page.tsx          # Signup page
├── components/
│   ├── provider.tsx      # Theme provider
│   ├── theme-toggle.tsx  # Light and dark mode button
│   └── ui/               # shadcn/ui components
└── lib/
    └── utils.ts
```

## Requirements

- [Node.js](https://nodejs.org) 18 or newer
- [Git](https://git-scm.com)
- A code editor, such as [VS Code](https://code.visualstudio.com)
- A [Vercel account](https://vercel.com) if you want to deploy (the free tier is enough)

## Getting started

Clone the repository and start the development server:

```bash
git clone [GitHub repository link] kobo
cd kobo
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Branches

Each branch adds one idea. Compare them to see what changes.

| Branch | What it adds |
|---|---|
| `main` | The starter app: three screens, no flags |
| `signup-switch` | A flag that turns the signup page off |
| `beta-dark-mode` | A flag that turns dark mode on for beta users only |

Switch branches with:

```bash
git checkout signup-switch
```

Then restart `npm run dev` if the server is already running. Return to the starter app with `git checkout main`.

## Deploying to Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and choose **Import Git Repository**.
2. Select this repository and click **Deploy**.

Vercel builds the app from `main` and publishes it to a production URL. It also creates a preview URL for every other branch you push.

To link your local folder to the Vercel project, run:

```bash
npm i -g vercel
vercel login
vercel link
```

## Feature flags

Flags are declared in `src/flags.ts` on the flag branches. Their values are set in the Vercel dashboard, separately for each environment: development, preview, and production.

The full walkthrough is in the hands-on guide: [link to tutorial].

## Learn more

- [Next.js documentation](https://nextjs.org/docs)
- [shadcn/ui documentation](https://ui.shadcn.com)
- [Vercel feature flags documentation](https://vercel.com/docs)