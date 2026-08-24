# leetcode-stats-card

A self-contained **React** card that displays a [LeetCode](https://leetcode.com)
user's problem-solving stats and contest-rating history. Just pass a username — it
ships its own styles, and handles caching, rate-limit retry, and singleflight dedupe
so you don't hit `429 Too Many Requests`. Mirrors the design of
[codeforces-stats-card](https://github.com/Ryan-Westfall/codeforces-stats-card).

## Features

- 🔢 **Attempted / solved / acceptance** counts from the user's submissions
- 📊 **Solved-by-difficulty distribution** — Easy / Medium / Hard with LeetCode's
  official colors and solved/total counts
- 🎖️ **Current & max contest rating** with top-percentage colored by rating tier
- 📈 **Contest-rating graph** with rating-tier color bands, a per-contest marker
  for every competition, and a hover tooltip showing the contest name, rank,
  rating change, problems solved, and date
- 🎨 Zero CSS imports — styles self-inject once into `<head>`
- 📦 No runtime dependencies beyond React (peer dependency)
- 🧠 Built-in client cache (memory + `localStorage`, 5 min TTL), request dedupe,
  and exponential backoff retry on `429`

## Why 429? How the old `leetcard.jacoblin.cool` worked

The old card you removed:

```jsx
<img src="https://leetcard.jacoblin.cool/Ryan-Westfall?theme=light&ext=contest" />
```

is a **Cloudflare Worker** that:

1. Queries LeetCode's GraphQL API **server-side** (no CORS issue, proper `User-Agent`/`Referer`)
2. Uses Cloudflare's `caches.open("leetcode")` to cache the fetched data for **300 seconds** globally
3. Sets `Cache-Control: public, max-age=300` on the SVG response, so browsers/CDN cache the image for 5 min
4. Makes **only 1 GraphQL request per user per 5 minutes**, shared across *all* visitors

That means even if 1000 people view your site, LeetCode only sees 1 request every 5 minutes from Cloudflare's IP.

Our first version used `https://alfa-leetcode-api.onrender.com` directly from the browser:

- 3 requests per page load (`/userProfile`, `/solved`, `/contest`)
- No caching
- Shared free Render instance with a **120 req/hour** rate limit (`ratelimit: limit=120` header)
- Shared upstream IP to LeetCode, so other users of alfa also count toward LeetCode's rate limit

That's why you saw `429`. You **do not need LeetCode auth** – public profile data is unauthenticated, just needs proper headers and caching.

The fix (implemented) is the same strategy as leetcard:

- **Self-host your own proxy** (Netlify Function / Vite middleware / Cloudflare Worker) that queries LeetCode GraphQL server-side and caches for 5 min
- The React card defaults to `/api/leetcode?username=...` (your proxy), with fallback to alfa, plus client-side cache + retry

## Install

From npm:

```bash
npm install leetcode-stats-card
# or
bun add leetcode-stats-card
```

Or straight from GitHub:

```bash
bun add github:Ryan-Westfall/leetcode-stats-card
```

React 17+ is a peer dependency.

## Usage

### With self-hosted proxy (recommended, avoids 429)

1. Add the Netlify Function (or Cloudflare Worker) from the website repo:
   - `netlify/functions/leetcode.js` – queries `https://leetcode.com/graphql` with proper headers, caches 5 min, returns JSON
   - Add redirect in `netlify.toml`:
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

2. Use the card – it will automatically call `/api/leetcode`:

```jsx
import { LeetcodeCard } from 'leetcode-stats-card';

export default function App() {
  return <LeetcodeCard username="Ryan-Westfall" />;
}
```

For local dev, add the Vite middleware in `vite.config.js` (see website repo's `vite.config.js` for example using `curl` fallback to respect corporate proxy).

### Without proxy (quick start, may hit 429)

```jsx
<LeetcodeCard username="Ryan-Westfall" apiBase="https://alfa-leetcode-api.onrender.com" />
```

The card still has client cache + retry, but the shared alfa proxy has 120 req/hour.

## Props

| Prop         | Type                  | Default           | Description                                                              |
| ------------ | --------------------- | ----------------- | ------------------------------------------------------------------------ |
| `username`   | `string`              | **(required)**    | The LeetCode username to display. Alias: `handle`.                     |
| `handle`     | `string`              | —                 | Alias for `username`.                                                   |
| `title`      | `string`              | `'LeetCode'`      | Card heading text.                                                       |
| `showRank`   | `boolean`             | `true`            | Show top % / ranking next to the current rating.                       |
| `apiBase`    | `string`              | `'/api/leetcode'` | Base URL for LeetCode proxy. Default tries your own proxy, falls back to alfa. |
| `cacheTTL`   | `number`              | `300000` (5 min)  | Client cache TTL in ms.                                                  |
| `className`  | `string`              | `''`              | Extra class names for the root element.                                  |
| `style`      | `React.CSSProperties` | —                 | Inline styles for the root element.                                      |

## Styling

Styles are injected once into `<head>` under `#lcsc-styles`. Everything is scoped
to the `.lcsc-*` class namespace. You can override via CSS variables:

```css
.lcsc-card {
  --lcsc-line: #ff375f;
  --lcsc-bg: #fbfbfb;
}
```

Default line color is LeetCode orange (`#FFA116`) to distinguish from Codeforces blue.

## Data source

Self-hosted proxy queries LeetCode's official GraphQL endpoint:

```graphql
query getUserData($username: String!) {
  allQuestionsCount { difficulty count }
  matchedUser(username: $username) {
    submitStatsGlobal { acSubmissionNum { difficulty count submissions } totalSubmissionNum { difficulty count submissions } }
    profile { ranking }
  }
  userContestRanking(username: $username) { attendedContestsCount rating globalRanking totalParticipants topPercentage }
  userContestRankingHistory(username: $username) { attended trendDirection problemsSolved totalProblems rating ranking contest { title startTime } }
}
```

No API key, no auth, no LeetCode login required. Just proper `User-Agent` and `Referer` headers server-side, plus 5-minute cache.

Fallback public proxy: [alfa-leetcode-api](https://alfa-leetcode-api.onrender.com) (120 req/hour, may 429).

## License

MIT © Ryan Westfall
