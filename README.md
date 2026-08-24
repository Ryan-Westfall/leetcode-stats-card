# leetcode-stats-card

A self-contained **React** card that displays a [LeetCode](https://leetcode.com)
user's problem-solving stats and contest-rating history. Just pass a username — it
ships its own styles, and handles caching, rate-limit retry, and singleflight dedupe
so you don't hit `429 Too Many Requests`. Mirrors the design of
[codeforces-stats-card](https://github.com/Ryan-Westfall/codeforces-stats-card).

<img src="assets/leetcode.png" alt="LeetCode stats card preview" width="440" /> <!-- placeholder -->

## Features

- 🔢 **Attempted / solved / acceptance**
- 📊 **Solved-by-difficulty** (Easy/Medium/Hard with official LeetCode colors)
- 🎖️ **Current & max contest rating** with top % colored by tier
- 📈 **Contest-rating graph** with tier bands, per-contest markers, hover tooltip
- 🎨 Zero CSS imports – self-injecting styles
- 📦 No runtime deps beyond React
- 🧠 Client cache (memory + localStorage, 5 min), request dedupe, retry on 429

## How it avoids 429 (and how leetcard.jacoblin.cool worked)

**leetcard** is a Cloudflare Worker that:
1. Queries LeetCode GraphQL server-side (no CORS, proper UA)
2. Caches globally for 300s (`caches.open("leetcode")`)
3. Sets `Cache-Control: public, max-age=300` on SVG – browsers/CDN cache 5 min
4. So 1000 visitors = 1 request to LeetCode per 5 min

**Our first version** used `alfa-leetcode-api.onrender.com` directly from browser:
- 3 req/load, no cache, shared 120 req/hour, shared IP → 429

**Fix:** Self-host a proxy (like leetcard) + client cache, OR use our hosted worker.

## Quick Start – 3 options for library users

### Option 1: Easiest – Use our hosted Cloudflare Worker (global cache, low 429 risk)

Deploy our worker once, or use the public one we host (if available):

```bash
cd worker
npx wrangler login
npx wrangler deploy
# -> https://leetcode-stats-card.<your>.workers.dev
```

Then:
```jsx
<LeetcodeCard username="Ryan-Westfall" apiBase="https://leetcode-stats-card.<your>.workers.dev" />
```

The card's **default fallback chain** already tries:
1. `/api/leetcode` (your own same-origin proxy)
2. `https://leetcode-stats-card.ryan-westfall.workers.dev` (our hosted worker, global cache)
3. `https://alfa-leetcode-api.onrender.com` (shared public, 120/hr, may 429)

So even without `apiBase`, if you don't have `/api/leetcode`, it will try hosted worker → alfa.

Want to change fallbacks?
```jsx
<LeetcodeCard
  username="Ryan-Westfall"
  apiBase="/api/leetcode"
  fallbackApiBases={[
    "https://your-worker.workers.dev",
    "https://alfa-leetcode-api.onrender.com"
  ]}
/>
```

One-click deploys:

- **Cloudflare Workers**: `cd worker && npx wrangler deploy` (free 100k req/day) – see `worker/README.md`
- **Netlify Functions**: copy `examples/netlify/functions/leetcode.js` to your site, add redirect in `netlify.toml` (see `examples/README.md`)
- **Vercel**: copy `examples/vercel/api/leetcode.js` to `api/leetcode.js` (see `examples/README.md`)

### Option 2: Self-host on your website (recommended if you already have Netlify/Vercel site)

If your site is on Netlify (like the demo website), add:

`netlify/functions/leetcode.js` (copy from `examples/netlify/...`) and in `netlify.toml`:
```toml
[[redirects]]
  from = "/api/leetcode"
  to = "/.netlify/functions/leetcode"
  status = 200
  force = true
[[redirects]]
  from = "/api/leetcode/*"
  to = "/.netlify/functions/leetcode?username=:splat"
  status = 200
  force = true
```

Then default works:
```jsx
<LeetcodeCard username="Ryan-Westfall" /> // uses /api/leetcode
```

Same for Vercel (`api/leetcode.js`) or Vite local dev (middleware in `vite.config.js`).

Viewer IP does **NOT** count against LeetCode – only your serverless function's IP does, and it's cached 5 min globally, so low risk.

### Option 3: Public shared proxy (demos only, 429 risk)

```jsx
<LeetcodeCard username="Ryan-Westfall" apiBase="https://alfa-leetcode-api.onrender.com" />
```

- 120 req/hour per viewer IP
- Shared upstream IP → may 429 globally
- Client cache helps, but not for first load or many visitors

**No auth needed** – public LeetCode data is unauthenticated, just needs proper headers server-side.

## Install

```bash
npm install leetcode-stats-card
# or
bun add leetcode-stats-card
# or from GitHub
bun add github:Ryan-Westfall/leetcode-stats-card
```

React 17+ peer dep.

## Usage

```jsx
import { LeetcodeCard } from 'leetcode-stats-card';

export default function App() {
  return <LeetcodeCard username="Ryan-Westfall" />;
}
```

Designed to fill container – give it a sized wrapper (grid/flex cell).

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `username` | `string` | **required** | LeetCode username. Alias `handle`. |
| `handle` | `string` | — | Alias for username. |
| `title` | `string` | `'LeetCode'` | Heading |
| `showRank` | `boolean` | `true` | Show top % / ranking |
| `apiBase` | `string` | `'/api/leetcode'` | Primary proxy URL. Fallback chain tries hosted worker + alfa if 404/429 |
| `fallbackApiBases` | `string[]` | `[HOSTED_WORKER, alfa]` | Fallback list |
| `cacheTTL` | `number` | `300000` | Client cache TTL ms |
| `className` | `string` | `''` | Extra classes |
| `style` | `CSSProperties` | — | Inline styles |

## Styling

Injections to `<head>` under `#lcsc-styles`, scoped `.lcsc-*`. Override via CSS variables:

```css
.lcsc-card {
  --lcsc-line: #ff375f;
  --lcsc-bg: #fbfbfb;
}
```

Default line is LeetCode orange `#FFA116` to distinguish from Codeforces blue.

## Data source

Self-hosted proxy queries LeetCode GraphQL:

```graphql
query getUserData($username:String!){
  allQuestionsCount{difficulty count}
  matchedUser(username:$username){
    submitStatsGlobal{acSubmissionNum{difficulty count submissions} totalSubmissionNum{difficulty count submissions}}
    profile{ranking}
  }
  userContestRanking(username:$username){attendedContestsCount rating globalRanking totalParticipants topPercentage}
  userContestRankingHistory(username:$username){attended trendDirection problemsSolved totalProblems rating ranking contest{title startTime}}
}
```

No key, no auth.

## License

MIT © Ryan Westfall
