# leetcode-stats-card

A self-contained **React** card that displays a [LeetCode](https://leetcode.com)
user's problem-solving stats and contest-rating history. Just pass a username — it
fetches everything from a public LeetCode proxy API and ships its own styles, so
there's nothing else to wire up. Mirrors the design of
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

## Install

From npm:

```bash
npm install leetcode-stats-card
# or
bun add leetcode-stats-card
```

Or straight from GitHub (no npm account needed):

```bash
bun add github:Ryan-Westfall/leetcode-stats-card
# or
npm install github:Ryan-Westfall/leetcode-stats-card
```

React 17+ is a peer dependency.

## Usage

```jsx
import { LeetcodeCard } from 'leetcode-stats-card';

export default function App() {
  return <LeetcodeCard username="Ryan-Westfall" />;
}
```

That's it. The card fetches the user's info, rating history, and submissions,
then renders the stats and rating graph. It's designed to fill its container, so
give it a sized wrapper (e.g. a grid/flex cell) to control its footprint.

## Props

| Prop         | Type                  | Default                                      | Description                                                              |
| ------------ | --------------------- | -------------------------------------------- | ------------------------------------------------------------------------ |
| `username`   | `string`              | **(required)**                               | The LeetCode username to display. Alias: `handle`.                     |
| `handle`     | `string`              | —                                            | Alias for `username` (for parity with codeforces-stats-card).          |
| `title`      | `string`              | `'LeetCode'`                                 | Card heading text.                                                       |
| `showRank`   | `boolean`             | `true`                                       | Show top % / ranking next to the current rating.                       |
| `apiBase`    | `string`              | `'https://alfa-leetcode-api.onrender.com'`   | Base URL for the LeetCode proxy API. Override to self-host the proxy.    |
| `className`  | `string`              | `''`                                         | Extra class names for the root element.                                  |
| `style`      | `React.CSSProperties` | —                                            | Inline styles for the root element.                                      |

## Styling

Styles are injected once into `<head>` under `#lcsc-styles`. Everything is scoped
to the `.lcsc-*` class namespace. You can override the look via CSS variables on
`.lcsc-card`, e.g.:

```css
.lcsc-card {
  --lcsc-line: #ff375f;   /* rating line + area color */
  --lcsc-bg: #fbfbfb;
}
```

The default line color is LeetCode orange (`#FFA116`) to distinguish it from the
blue Codeforces card when both are shown side by side.

## Data source

All data comes from the public
[alfa-leetcode-api](https://github.com/alfa-arghya/alfa-leetcode-api) proxy
(`userProfile`, `solved`, `contest` endpoints), which itself queries LeetCode's
GraphQL API. No API key required. The proxy sends permissive CORS headers, so this
works from the browser. You can self-host the proxy and pass `apiBase` to use your
own instance.

## License

MIT © Ryan Westfall
