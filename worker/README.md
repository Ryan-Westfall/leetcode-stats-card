# leetcode-stats-card proxy worker

Cloudflare Worker that proxies LeetCode GraphQL server-side and caches globally for 5 minutes.
This is the same strategy as `leetcard.jacoblin.cool`.

## Why

- Browser cannot call `https://leetcode.com/graphql` directly (CORS)
- Shared public proxies (`alfa-leetcode-api.onrender.com`) have 120 req/hour limit and shared IP → 429
- This worker caches globally, so 1000 visitors = 1 request to LeetCode per 5 min

## Deploy

### One-click (from this repo)

```bash
cd worker
npx wrangler login
npx wrangler deploy
```

It will give you a URL like `https://leetcode-stats-card.<your-subdomain>.workers.dev`

### Test

```bash
curl https://leetcode-stats-card.<your>.workers.dev/?username=Ryan-Westfall
curl https://leetcode-stats-card.<your>.workers.dev/Ryan-Westfall
```

### Use with the React card

```jsx
<LeetcodeCard username="Ryan-Westfall" apiBase="https://leetcode-stats-card.<your>.workers.dev" />
```

Or set as default fallback in your fork.

## Custom domain (optional)

Edit `wrangler.toml` and add:

```toml
routes = [
  { pattern = "leetcode-api.yourdomain.com/*", zone_name = "yourdomain.com" }
]
```
