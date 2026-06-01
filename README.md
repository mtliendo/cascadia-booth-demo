# GitMon — Your GitHub Profile, Evolved

Transform your GitHub activity into a unique AI-generated battle creature. Your commits, stars, repos, and PRs become battle stats. Your top language determines your creature's type. Share your partner with the world.

**Core loop:** Log in → Connect GitHub → See your generated partner → Share it.

---

## Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript everywhere
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Data fetching:** TanStack Query (React Query)
- **Auth:** Auth0 (`@auth0/nextjs-auth0` v4) with Token Vault for GitHub
- **Database:** Neon (serverless Postgres)
- **ORM:** Drizzle ORM
- **File storage:** Vercel Blob
- **AI image gen:** Nano Banana API
- **OG image gen:** `@vercel/og` (Satori, via `next/og`)
- **Hosting:** Vercel

---

## Prerequisites

- Node.js 20+
- Vercel CLI (`npm i -g vercel`)
- Neon account (neon.tech)
- Auth0 account (auth0.com)
- Nano Banana API key

---

## Setup

### 1. Clone & install

```bash
git clone <repo>
cd cascadia-booth-demo
npm install
```

### 2. Configure environment

```bash
cp .env.local.example .env.local
```

Fill in all values in `.env.local` (see Auth0 Configuration below for the Auth0 values).

### 3. Push database schema

```bash
npm run db:push
```

### 4. Start dev server

```bash
npm run dev
```

Visit http://localhost:3000

---

## Auth0 Configuration

### Application Setup

1. Go to Auth0 Dashboard → Applications → Create Application
2. Choose **Regular Web Application**
3. Name it "GitMon"
4. Under **Settings**:
   - **Allowed Callback URLs:** `http://localhost:3000/auth/callback`
   - **Allowed Logout URLs:** `http://localhost:3000`
   - **Allowed Web Origins:** `http://localhost:3000`
5. Copy Client ID and Client Secret → paste into `.env.local`

### Environment Variables

Auth0 v4 SDK uses different variable names than v3:

| v4 Variable | Description |
|---|---|
| `AUTH0_SECRET` | `openssl rand -hex 32` |
| `APP_BASE_URL` | `http://localhost:3000` (no trailing slash) |
| `AUTH0_DOMAIN` | `your-tenant.auth0.com` (no `https://`) |
| `AUTH0_CLIENT_ID` | From Auth0 Application settings |
| `AUTH0_CLIENT_SECRET` | From Auth0 Application settings |

### GitHub Social Connection + Token Vault

1. Auth0 Dashboard → Authentication → Social → **GitHub**
2. Add your GitHub OAuth App credentials (Client ID & Secret)
3. Enable **Token Vault** on the GitHub connection
   - Token Vault requires a **GitHub App** (not OAuth App) to support refresh tokens
   - Create a GitHub App, grant the required permissions (`read:user`, `repo`, `user:email`)
   - Enable: Store GitHub access token in Token Vault
4. Required GitHub scopes: `read:user`, `repo`, `user:email`

The app uses `auth0.getAccessTokenForConnection({ connection: 'github' })` to retrieve the stored GitHub token when generating stats.

---

## Key Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run db:push` | Apply schema changes to Neon |
| `npm run db:studio` | Open Drizzle Studio (visual DB browser) |
| `npm run db:generate` | Generate migration files |

---

## Deployment

```bash
vercel deploy
```

Set these environment variables in the Vercel dashboard (Project → Settings → Environment Variables):

- `AUTH0_SECRET`
- `APP_BASE_URL` (your production URL, e.g. `https://gitmon.vercel.app`)
- `AUTH0_DOMAIN`
- `AUTH0_CLIENT_ID`
- `AUTH0_CLIENT_SECRET`
- `DATABASE_URL`
- `BLOB_READ_WRITE_TOKEN`
- `NANO_BANANA_API_KEY`
- `NEXT_PUBLIC_BASE_URL` (same as `APP_BASE_URL`)

After deploying, add your production URL to Auth0:
- Allowed Callback URLs: `https://your-domain.com/auth/callback`
- Allowed Logout URLs: `https://your-domain.com`

---

## How Stats Are Computed

| GitHub Data | Battle Stat | Formula |
|---|---|---|
| Commits (90 days) | HP | `50 + commits`, max 999 |
| Public repos | Attack | `repos × 3`, max 150 |
| Merged PRs (90 days) | Defense | `PRs × 4`, max 150 |
| Total stars | Sp. Attack | `10 + stars`, max 200 |
| Followers | Speed | `followers × 2`, max 150 |
| Account age | Level | `years`, max 20 |
| Top language | Type | See `lib/stats.ts` |

Minimum floor of 10 applied to all stats.
