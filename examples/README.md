# Examples for self-hosting the LeetCode proxy

Pick one platform:

## 1. Cloudflare Workers (recommended – global cache, free tier 100k req/day)

Same strategy as `leetcard.jacoblin.cool`.

```bash
cd ../worker
npx wrangler login
npx wrangler deploy
# gives https://leetcode-stats-card.<your>.workers.dev
```

Then use:
```jsx
<LeetcodeCard username="Ryan-Westfall" apiBase="https://leetcode-stats-card.<your>.workers.dev" />
```

## 2. Netlify Functions (if your site is on Netlify)

Copy `netlify/functions/leetcode.js` to your site's `netlify/functions/leetcode.js`
and add to `netlify.toml`:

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

Then use relative URL (default):
```jsx
<LeetcodeCard username="Ryan-Westfall" />
// fetches /api/leetcode?username=Ryan-Westfall
```

## 3. Vercel Serverless Functions

Copy `vercel/api/leetcode.js` to your project's `api/leetcode.js`.

Vercel automatically maps `/api/leetcode` to that function.

Then use:
```jsx
<LeetcodeCard username="Ryan-Westfall" apiBase="/api/leetcode" />
```

## 4. Public shared proxy (easiest, but 429 risk)

```jsx
<LeetcodeCard username="Ryan-Westfall" apiBase="https://alfa-leetcode-api.onrender.com" />
```

- 120 req/hour per IP
- Shared upstream IP to LeetCode → may 429 globally
- Use only for demos, with client cache (5 min) it may be okay for low traffic.
