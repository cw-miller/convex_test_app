# Notes — Next.js + Convex + Google OAuth

A simple note-taking app with real-time sync, built with [Next.js](https://nextjs.org), [Convex](https://convex.dev), and [Convex Auth](https://labs.convex.dev/auth) (Google sign-in).

## Prerequisites

- Node.js 18+
- A [Convex](https://convex.dev) account
- A [Google Cloud](https://console.cloud.google.com/) OAuth client (Web application)

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Start Convex (first run links your project)

```bash
npx convex dev
```

This creates `.env.local` with `NEXT_PUBLIC_CONVEX_URL`. Keep this running, or use `npm run dev` to run Next.js and Convex together.

### 3. Configure Convex Auth

Generate JWT keys and set `SITE_URL` (see [Convex Auth manual setup](https://labs.convex.dev/auth/setup/manual)):

```bash
npx convex env set SITE_URL http://localhost:3000
```

Run the auth setup helper (generates keys and configures the deployment):

```bash
npx @convex-dev/auth
```

### 4. Google OAuth

1. In [Google Cloud Console](https://console.cloud.google.com/apis/credentials), create an **OAuth 2.0 Client ID** (Web application).
2. **Authorized JavaScript origins:** `http://localhost:3000`
3. **Authorized redirect URI:** `https://<your-deployment>.convex.site/api/auth/callback/google`  
   (find the `.convex.site` URL in the Convex dashboard under **Settings → URL & Deploy Key**)
4. Set secrets on your Convex deployment:

```bash
npx convex env set AUTH_GOOGLE_ID <client-id>
npx convex env set AUTH_GOOGLE_SECRET <client-secret>
```

### 5. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), sign in with Google, and create notes.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Next.js + Convex dev servers |
| `npm run build` | Production build |
| `npm run start` | Start production server |

## Project structure

- `convex/` — schema, auth, and note mutations/queries
- `src/app/` — Next.js App Router pages
- `middleware.ts` — protects `/`, redirects unauthenticated users to `/signin`
