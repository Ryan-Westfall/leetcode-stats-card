import { useEffect, useMemo, useState } from 'react';
import { injectStyles } from './styles.js';
import { ratingColor, difficultyColor } from './ranks.js';

const DEFAULT_API_BASE = '/api/leetcode';
// Public hosted proxy (Cloudflare Worker) – deploy your own from worker/ and update this URL,
// or override via apiBase prop. Falls back to alfa if unreachable.
const HOSTED_PROXY_BASE = 'https://leetcode-stats-card.ryan-westfall.workers.dev';
const FALLBACK_API_BASES = [
  HOSTED_PROXY_BASE,
  'https://alfa-leetcode-api.onrender.com',
];
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes, matches leetcard Cloudflare cache

// In-memory cache: Map<cacheKey, {data, timestamp, promise}>
const memoryCache = new Map();
const inFlight = new Map();

function getCacheKey(apiBase, user) {
  return `${apiBase}::${user.toLowerCase()}`;
}

function getLocalStorageKey(apiBase, user) {
  return `lcsc-cache-v2:${getCacheKey(apiBase, user)}`;
}

function readLocalCache(apiBase, user) {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(getLocalStorageKey(apiBase, user));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.timestamp || !parsed.data) return null;
    if (Date.now() - parsed.timestamp > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeLocalCache(apiBase, user, data) {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(
      getLocalStorageKey(apiBase, user),
      JSON.stringify({ timestamp: Date.now(), data })
    );
  } catch {
    // ignore quota errors
  }
}

function readMemoryCache(apiBase, user) {
  const key = getCacheKey(apiBase, user);
  const entry = memoryCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > CACHE_TTL_MS) {
    memoryCache.delete(key);
    return null;
  }
  return entry.data;
}

function writeMemoryCache(apiBase, user, data) {
  memoryCache.set(getCacheKey(apiBase, user), { data, timestamp: Date.now() });
}

async function fetchWithRetry(url, signal, retries = 3) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, { signal });
      if (res.status === 429) {
        const retryAfter = res.headers.get('Retry-After') || res.headers.get('retry-after');
        const waitMs = retryAfter
          ? Math.min(parseInt(retryAfter, 10) * 1000, 10000)
          : Math.min(1000 * Math.pow(2, attempt), 8000);
        if (attempt < retries) {
          await new Promise((r) => setTimeout(r, waitMs));
          continue;
        }
        throw new Error(`LeetCode API error 429 (rate limited). Retrying in ${Math.round(waitMs/1000)}s…`);
      }
      if (!res.ok) {
        // Try to get error body
        let msg = `LeetCode API error ${res.status}`;
        try {
          const json = await res.clone().json();
          if (json && json.error) msg += `: ${json.error}`;
          else if (json && json.message) msg += `: ${json.message}`;
        } catch {}
        throw new Error(msg);
      }
      const json = await res.json();
      if (json && json.error) throw new Error(json.error);
      return json;
    } catch (err) {
      if (err.name === 'AbortError') throw err;
      lastError = err;
      // If 429 and we have retries left, the loop already handled wait; for other network errors, backoff
      if (attempt < retries && err.message.includes('429')) {
        continue;
      }
      if (attempt < retries && (err.message.includes('Failed to fetch') || err.message.includes('Network'))) {
        await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)));
        continue;
      }
      if (attempt === retries) break;
    }
  }
  throw lastError;
}

async function fetchJSON(url, signal, retries = 3) {
  return fetchWithRetry(url, signal, retries);
}

// Singleflight wrapper: dedupe concurrent requests for same URL
function fetchSingleflight(key, fn) {
  if (inFlight.has(key)) return inFlight.get(key);
  const p = fn().finally(() => inFlight.delete(key));
  inFlight.set(key, p);
  return p;
}

/**
 * Fetch all LeetCode data for a user, with caching, singleflight, retry, and fallback.
 * Tries primary apiBase first (default /api/leetcode which should be your own Netlify/Vite proxy),
 * then hosted Cloudflare Worker, then alfa-leetcode-api public proxy.
 */
async function fetchUserData(user, apiBase, signal, fallbackApiBases = FALLBACK_API_BASES) {
  const enc = encodeURIComponent(user);

  // Helper to try a list of bases in order
  async function tryFallbacks() {
    let lastErr;
    for (const base of fallbackApiBases) {
      if (!base) continue;
      try {
        // Hosted worker is a custom unified API (same as /api/leetcode), alfa is separate endpoints
        const isAlfa = base.includes('alfa-leetcode-api') || base.includes('leetcode-stats-api');
        if (isAlfa) {
          return await fetchFromAlfa(user, base, signal);
        } else {
          // Try hosted worker as custom API
          const url = base.includes('?') ? `${base}&username=${enc}` : `${base.replace(/\/$/, '')}?username=${enc}`;
          const data = await fetchSingleflight(url, () => fetchJSON(url, signal, 2));
          return normalizeCustomResponse(data, user);
        }
      } catch (err) {
        if (err.name === 'AbortError') throw err;
        lastErr = err;
        continue;
      }
    }
    throw lastErr || new Error('All fallback APIs failed');
  }

  // 1. Try custom combined endpoint (our Netlify function / Vite proxy / Cloudflare Worker)
  const isCustomApi = !apiBase.includes('alfa-leetcode-api') && !apiBase.includes('leetcode-stats-api') && !apiBase.includes('workers.dev');

  if (isCustomApi) {
    const urlWithQuery = apiBase.includes('?')
      ? `${apiBase}&username=${enc}`
      : apiBase.endsWith('/')
        ? `${apiBase}${enc}`
        : apiBase.includes('/api/leetcode')
          ? `${apiBase}?username=${enc}`
          : `${apiBase}/${enc}`;

    // Also try alternative: /api/leetcode?username=
    const urlsToTry = [urlWithQuery];
    if (!urlWithQuery.includes('?username=')) {
      const baseClean = apiBase.replace(/\/$/, '');
      urlsToTry.push(`${baseClean}?username=${enc}`);
    }

    for (const url of urlsToTry) {
      try {
        const data = await fetchSingleflight(url, () => fetchJSON(url, signal, 2));
        // If custom API returns unified shape (profile, history, etc), normalize
        if (data) {
          // Our Netlify function returns: { profile, contest, ... }
          // alfa returns separate endpoints, but custom returns combined
          return normalizeCustomResponse(data, user);
        }
      } catch (err) {
        if (err.name === 'AbortError') throw err;
        // If 404, try fallback; if 429, throw to be handled by caller with cache
        if (err.message.includes('404')) {
          continue;
        }
        // For other errors, try next URL, then fallback
        if (url === urlsToTry[urlsToTry.length - 1]) {
          // Last custom URL failed, try alfa fallback
          break;
        }
      }
    }

    // Fallback chain: hosted worker -> alfa
    try {
      return await tryFallbacks();
    } catch (fallbackErr) {
      if (fallbackErr.name === 'AbortError') throw fallbackErr;
      throw fallbackErr;
    }
  } else if (apiBase.includes('workers.dev')) {
    // Direct hosted worker call
    const url = apiBase.includes('?') ? `${apiBase}&username=${enc}` : `${apiBase.replace(/\/$/, '')}?username=${enc}`;
    const data = await fetchSingleflight(url, () => fetchJSON(url, signal, 2));
    return normalizeCustomResponse(data, user);
  } else {
    return fetchFromAlfa(user, apiBase, signal);
  }
}

async function fetchFromAlfa(user, apiBase, signal) {
  const base = apiBase.replace(/\/$/, '');
  const enc = encodeURIComponent(user);

  // Use singleflight for each endpoint
  const [profile, solved, contest] = await Promise.all([
    fetchSingleflight(`${base}/userProfile/${enc}`, () => fetchJSON(`${base}/userProfile/${enc}`, signal)),
    fetchSingleflight(`${base}/${enc}/solved`, () => fetchJSON(`${base}/${enc}/solved`, signal).catch(() => null)),
    fetchSingleflight(`${base}/${enc}/contest`, () => fetchJSON(`${base}/${enc}/contest`, signal).catch(() => null)),
  ]);

  if (!profile || (profile.totalSolved === undefined && !solved)) {
    throw new Error(`Username "${user}" not found.`);
  }

  return { profile, solved, contest };
}

function normalizeCustomResponse(data, user) {
  // Our custom function returns a unified object:
  // {
  //   username, ranking, totalSolved, easySolved, mediumSolved, hardSolved,
  //   totalEasy, totalMedium, totalHard, totalQuestions,
  //   attempted, acceptance, totalSubmissions, acSubmissions,
  //   contestRating, contestGlobalRanking, contestTopPercentage, contestAttend,
  //   contestParticipation: [...]
  // }
  // Convert to {profile, solved, contest} shape expected by component
  if (data.profile && data.contest) {
    // Already in {profile, solved, contest} shape
    return data;
  }

  if (data.totalSolved !== undefined || data.easySolved !== undefined) {
    // Unified shape from our Netlify function
    const profile = {
      totalSolved: data.totalSolved,
      easySolved: data.easySolved,
      mediumSolved: data.mediumSolved,
      hardSolved: data.hardSolved,
      totalEasy: data.totalEasy,
      totalMedium: data.totalMedium,
      totalHard: data.totalHard,
      totalQuestions: data.totalQuestions,
      ranking: data.ranking,
      totalSubmissions: data.totalSubmissions,
    };
    const solved = data.solved || {
      solvedProblem: data.totalSolved,
      easySolved: data.easySolved,
      mediumSolved: data.mediumSolved,
      hardSolved: data.hardSolved,
      totalSubmissionNum: data.totalSubmissionNum || data.totalSubmissions,
      acSubmissionNum: data.acSubmissionNum,
    };
    const contest = data.contest || {
      contestRating: data.contestRating,
      contestGlobalRanking: data.contestGlobalRanking,
      contestTopPercentage: data.contestTopPercentage,
      contestAttend: data.contestAttend,
      contestParticipation: data.contestParticipation || data.contestHistory || [],
    };
    return { profile, solved, contest };
  }

  // If data is direct alfa-like? fallback
  return { profile: data, solved: null, contest: null };
}

/**
 * A self-contained card showing a LeetCode user's problem-solving stats
 * (attempted, solved, acceptance), solved-by-difficulty distribution,
 * contest rating, and contest-rating history graph.
 *
 * Mirrors codeforces-stats-card in style and API.
 *
 * Data fetching:
 * - By default, tries `/api/leetcode?username=...` (your own serverless proxy, e.g. Netlify/Vercel/Cloudflare)
 *   which should query LeetCode GraphQL server-side and cache for 5 minutes (like leetcard.jacoblin.cool).
 *   This avoids CORS and shared rate limits.
 * - Falls back to hosted Cloudflare Worker (global cache, low 429 risk), then to
 *   `https://alfa-leetcode-api.onrender.com` (public shared proxy, 120 req/hour limit).
 * - Implements client cache (memory + localStorage, 5 min TTL), singleflight dedupe, and retry with exponential backoff on 429.
 *
 * @param {object} props
 * @param {string} props.username          LeetCode username (required). Alias: handle.
 * @param {string} [props.handle]          Alias for username.
 * @param {string} [props.title]           Card title. Default 'LeetCode'.
 * @param {boolean} [props.showRank]       Show ranking / top % next to rating. Default true.
 * @param {string} [props.apiBase]         Base URL for proxy. Default '/api/leetcode', fallback chain includes hosted worker + alfa.
 * @param {string[]} [props.fallbackApiBases] Custom fallback list. Default [HOSTED_WORKER, alfa].
 * @param {number} [props.cacheTTL]        Cache TTL in ms. Default 300000 (5 min).
 * @param {string} [props.className]       Extra class names for the root element.
 * @param {React.CSSProperties} [props.style] Inline styles for the root element.
 */
export default function LeetcodeCard({
  username,
  handle,
  title = 'LeetCode',
  showRank = true,
  apiBase = DEFAULT_API_BASE,
  fallbackApiBases = FALLBACK_API_BASES,
  cacheTTL = CACHE_TTL_MS,
  className = '',
  style,
}) {
  const user = username || handle;
  const [state, setState] = useState({ status: 'loading' });

  useEffect(() => {
    injectStyles();
  }, []);

  useEffect(() => {
    if (!user) {
      setState({ status: 'error', error: 'No LeetCode username provided.' });
      return;
    }

    const controller = new AbortController();
    const { signal } = controller;

    // Try memory + localStorage cache first for instant render
    const mem = readMemoryCache(apiBase, user);
    if (mem) {
      setState({ status: 'ready', ...mem, fromCache: true });
      // Still revalidate in background after 4 min? Skip for simplicity.
      return;
    }
    const local = readLocalCache(apiBase, user);
    if (local) {
      setState({ status: 'ready', ...local, fromCache: true });
      writeMemoryCache(apiBase, user, local);
      return;
    }

    setState({ status: 'loading' });

    (async () => {
      try {
        const data = await fetchUserData(user, apiBase, signal, fallbackApiBases);
        writeMemoryCache(apiBase, user, data);
        writeLocalCache(apiBase, user, data);
        if (!signal.aborted) {
          setState({ status: 'ready', ...data });
        }
      } catch (err) {
        if (err.name === 'AbortError') return;
        // On 429, try stale cache
        const staleMem = memoryCache.get(getCacheKey(apiBase, user));
        if (staleMem) {
          setState({ status: 'ready', ...staleMem.data, fromCache: true, stale: true });
          return;
        }
        try {
          const raw = typeof localStorage !== 'undefined' && localStorage.getItem(getLocalStorageKey(apiBase, user));
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && parsed.data) {
              setState({ status: 'ready', ...parsed.data, fromCache: true, stale: true });
              return;
            }
          }
        } catch {}

        // Try fallback chain if primary failed
        if (err.message.includes('429') || err.message.includes('404')) {
          try {
            const bases = Array.isArray(fallbackApiBases) ? fallbackApiBases : FALLBACK_API_BASES;
            let lastErr2;
            for (const base of bases) {
              try {
                const isAlfa = base.includes('alfa-leetcode-api');
                const fallbackData = isAlfa
                  ? await fetchFromAlfa(user, base, signal)
                  : await (async () => {
                      const url = `${base.replace(/\/$/, '')}?username=${encodeURIComponent(user)}`;
                      const data = await fetchSingleflight(url, () => fetchJSON(url, signal, 2));
                      return normalizeCustomResponse(data, user);
                    })();
                writeMemoryCache(apiBase, user, fallbackData);
                setState({ status: 'ready', ...fallbackData, fromCache: false });
                return;
              } catch (e) {
                lastErr2 = e;
                continue;
              }
            }
            if (lastErr2) throw lastErr2;
          } catch {}
        }

        setState({
          status: 'error',
          error: err.message.includes('429')
            ? 'LeetCode API rate limited (429). Please wait a minute and refresh. This is from the shared proxy (120 req/hour). Self-host the proxy to avoid this – see README.'
            : err.message || 'Failed to load LeetCode data.',
        });
      }
    })();

    return () => controller.abort();
  }, [user, apiBase, fallbackApiBases, cacheTTL]);

  const rootClass = `lcsc-card ${className}`.trim();
  const profileUrl = `https://leetcode.com/u/${encodeURIComponent(user || '')}/`;

  if (state.status === 'loading') {
    return (
      <div className={rootClass} style={style}>
        <Header title={title} handle={user} profileUrl={profileUrl} />
        <div className="lcsc-message">Loading LeetCode stats…</div>
      </div>
    );
  }

  if (state.status === 'error') {
    return (
      <div className={rootClass} style={style}>
        <Header title={title} handle={user} profileUrl={profileUrl} />
        <div className="lcsc-message lcsc-error">
          {state.error}
          <div style={{ marginTop: '0.75rem', fontSize: '0.8rem', color: 'var(--lcsc-muted)' }}>
            Tip: Rate limits are per-IP on the shared proxy. Wait 60s, or self-host <code>/api/leetcode</code> (Netlify Function) – see README.
          </div>
        </div>
      </div>
    );
  }

  const { profile, solved, contest } = state;

  const totalSolved = profile.totalSolved ?? solved?.solvedProblem ?? 0;
  const easySolved = profile.easySolved ?? solved?.easySolved ?? 0;
  const mediumSolved = profile.mediumSolved ?? solved?.mediumSolved ?? 0;
  const hardSolved = profile.hardSolved ?? solved?.hardSolved ?? 0;

  const totalEasy = profile.totalEasy ?? 961;
  const totalMedium = profile.totalMedium ?? 2105;
  const totalHard = profile.totalHard ?? 967;

  const ranking = profile.ranking ?? null;

  const totalSubmissionNum = solved?.totalSubmissionNum || profile.totalSubmissions || profile.totalSubmissionNum || [];
  const acSubmissionNum = solved?.acSubmissionNum || profile.acSubmissionNum || [];
  const attemptedEntry = Array.isArray(totalSubmissionNum) ? totalSubmissionNum.find((d) => d.difficulty === 'All') : null;
  const attempted = attemptedEntry?.count ?? profile.attempted ?? totalSolved;
  const totalSubs = attemptedEntry?.submissions ?? profile.totalSubmissionsCount ?? 0;
  const acEntry = Array.isArray(acSubmissionNum) ? acSubmissionNum.find((d) => d.difficulty === 'All') : null;
  const acSubs = acEntry?.submissions ?? profile.acSubmissionsCount ?? 0;
  const acceptance = totalSubs ? Math.round((acSubs / totalSubs) * 100) : (profile.acceptance ?? 0);

  const contestRatingRaw = contest?.contestRating ?? profile.contestRating ?? 0;
  const contestRating = Math.round(contestRatingRaw);
  const contestTopPercentage = contest?.contestTopPercentage ?? profile.contestTopPercentage ?? null;
  const contestAttend = contest?.contestAttend ?? contest?.attendedContestsCount ?? profile.contestAttend ?? 0;
  const contestParticipation = (contest?.contestParticipation || contest?.contestHistory || profile.contestHistory || []).filter((c) => c.attended !== false);
  const maxRatingRaw = contestParticipation.length
    ? Math.max(contestRatingRaw, ...contestParticipation.map((c) => c.rating))
    : contestRatingRaw;
  const maxRating = Math.round(maxRatingRaw);

  const buckets = [
    { label: 'Easy', count: easySolved, total: totalEasy, color: difficultyColor('Easy') },
    { label: 'Medium', count: mediumSolved, total: totalMedium, color: difficultyColor('Medium') },
    { label: 'Hard', count: hardSolved, total: totalHard, color: difficultyColor('Hard') },
  ];

  return (
    <a className={rootClass} style={style} href={profileUrl} target="_blank" rel="noopener noreferrer">
      <Header title={title} handle={user} />

      <div className="lcsc-body">
        <section className="lcsc-section lcsc-section--attempts">
          <div className="lcsc-stat">
            <span className="lcsc-stat-value">{attempted}</span>
            <span className="lcsc-stat-label">Attempted</span>
          </div>
          <div className="lcsc-stat">
            <span className="lcsc-stat-value">{totalSolved}</span>
            <span className="lcsc-stat-label">Solved</span>
          </div>
          <div className="lcsc-stat">
            <span className="lcsc-stat-value">{acceptance}%</span>
            <span className="lcsc-stat-label">Acceptance</span>
          </div>
        </section>

        <section className="lcsc-section">
          <div className="lcsc-section-title">Solved by Difficulty</div>
          <Distribution buckets={buckets} />
        </section>

        <section className="lcsc-section lcsc-section--graph">
          <div className="lcsc-section-title">Contest Rating</div>
          <div className="lcsc-rating-grid">
            <div className="lcsc-stat">
              <span className="lcsc-stat-value">{contestRating || '—'}</span>
              <span className="lcsc-stat-label">
                Current
                {showRank && contestTopPercentage != null && (
                  <>
                    {' · '}
                    <span style={{ color: ratingColor(contestRating) }}>Top {contestTopPercentage}%</span>
                  </>
                )}
                {showRank && contestTopPercentage == null && ranking && (
                  <>
                    {' · '}
                    <span style={{ color: ratingColor(contestRating) }}>#{ranking}</span>
                  </>
                )}
              </span>
            </div>
            <div className="lcsc-stat">
              <span className="lcsc-stat-value">{maxRating || '—'}</span>
              <span className="lcsc-stat-label">Max</span>
            </div>
          </div>
          <RatingGraph history={contestParticipation} />
        </section>
      </div>
    </a>
  );
}

function Distribution({ buckets }) {
  const max = Math.max(1, ...buckets.map((b) => b.count));
  const total = buckets.reduce((sum, b) => sum + b.count, 0);
  if (total === 0) return <div className="lcsc-dist-empty">No problems solved yet.</div>;
  return (
    <div className="lcsc-dist">
      {buckets.map((b) => (
        <div className="lcsc-dist-row" key={b.label}>
          <span className="lcsc-dist-label" style={{ color: b.color }}>{b.label}</span>
          <span className="lcsc-dist-track">
            <span className="lcsc-dist-fill" style={{ width: `${(b.count / max) * 100}%`, background: b.color }} />
          </span>
          <span className="lcsc-dist-count">{b.count}</span>
          {b.total ? <span className="lcsc-dist-total">/ {b.total}</span> : null}
        </div>
      ))}
    </div>
  );
}

function Header({ title, handle, profileUrl }) {
  const content = (
    <div className="lcsc-header">
      <span className="lcsc-title"><LeetcodeLogo />{title}</span>
      {handle && <span className="lcsc-handle">{handle}</span>}
    </div>
  );
  if (profileUrl) return <a className="lcsc-header-link" href={profileUrl} target="_blank" rel="noopener noreferrer">{content}</a>;
  return content;
}

function LeetcodeLogo() {
  return (
    <svg className="lcsc-logo" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none">
      <path d="M8 6 L3 12 L8 18" stroke="#282828" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.5 4 L10.5 20" stroke="#FFA116" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M16 6 L21 12 L16 18" stroke="#282828" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function RatingGraph({ history }) {
  const W = 400, H = 150, PAD = { top: 10, right: 8, bottom: 10, left: 8 };
  const [hover, setHover] = useState(null);
  const model = useMemo(() => {
    if (!history || history.length === 0) return null;
    const ratings = history.map((h) => h.rating);
    const dataMin = Math.min(...ratings), dataMax = Math.max(...ratings);
    const lo = Math.floor((dataMin - 100) / 100) * 100, hi = Math.ceil((dataMax + 100) / 100) * 100, range = hi - lo || 1;
    const innerW = W - PAD.left - PAD.right, innerH = H - PAD.top - PAD.bottom;
    const x = (i) => PAD.left + (history.length === 1 ? innerW / 2 : (i / (history.length - 1)) * innerW);
    const y = (r) => PAD.top + innerH - ((r - lo) / range) * innerH;
    const points = history.map((h, i) => {
      const prev = i === 0 ? 1500 : history[i - 1].rating;
      return { x: x(i), y: y(h.rating), r: h.rating, delta: h.rating - prev, oldRating: prev };
    });
    const line = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const baseY = PAD.top + innerH;
    const area = `${points[0].x.toFixed(1)},${baseY.toFixed(1)} ${line} ${points[points.length - 1].x.toFixed(1)},${baseY.toFixed(1)}`;
    const step = Math.max(100, Math.ceil((range / 4) / 100) * 100);
    const ticks = [];
    for (let v = lo; v <= hi; v += step) ticks.push({ value: v, top: (y(v) / H) * 100 });
    return { lo, hi, points, line, area, y, baseY, ticks };
  }, [history]);
  if (!model) return <div className="lcsc-graph-empty">No rated contests yet.</div>;
  const bands = [{from:0,to:1200,color:'#cccccc'},{from:1200,to:1400,color:'#77ff77'},{from:1400,to:1600,color:'#77ddbb'},{from:1600,to:1900,color:'#aaaaff'},{from:1900,to:2100,color:'#ff88ff'},{from:2100,to:2400,color:'#ffcc88'},{from:2400,to:4000,color:'#ff7777'}];
  const first = history[0], last = history[history.length - 1];
  return (
    <div className="lcsc-graph-wrap">
      <div className="lcsc-graph-plot">
        <div className="lcsc-graph-axis" aria-hidden="true">{model.ticks.map((t) => <span key={t.value} style={{ top: `${t.top}%` }}>{t.value}</span>)}</div>
        <div className="lcsc-graph-svg-wrap">
          <svg className="lcsc-graph" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label="LeetCode contest rating history">
            <defs><linearGradient id="lcsc-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--lcsc-line)" stopOpacity="0.35"/><stop offset="100%" stopColor="var(--lcsc-line)" stopOpacity="0"/></linearGradient></defs>
            {bands.map((b,i)=>{const top=Math.min(model.hi,b.to),bottom=Math.max(model.lo,b.from);if(top<=bottom)return null;const yTop=model.y(top),yBottom=model.y(bottom);return <rect key={i} x={0} y={yTop} width={W} height={Math.max(0,yBottom-yTop)} fill={b.color} opacity="0.28"/>})}
            <polygon points={model.area} fill="url(#lcsc-area)"/>
            {model.points.map((p,i)=><line key={`stem-${i}`} x1={p.x} y1={p.y} x2={p.x} y2={model.baseY} stroke={ratingColor(p.r)} strokeWidth="1" strokeOpacity="0.28" vectorEffect="non-scaling-stroke"/>)}
            <polyline points={model.line} fill="none" stroke="var(--lcsc-line)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke"/>
            {model.points.map((p,i)=><circle key={`pt-${i}`} cx={p.x} cy={p.y} r={hover===i?'5':'3.4'} fill={ratingColor(p.r)} stroke="#fff" strokeWidth="1.5" vectorEffect="non-scaling-stroke"/>)}
            {model.points.map((p,i)=><circle key={`hit-${i}`} cx={p.x} cy={p.y} r="9" fill="transparent" style={{cursor:'pointer'}} onMouseEnter={()=>setHover(i)} onMouseLeave={()=>setHover((h)=>(h===i?null:h))}/>)}
          </svg>
          {hover!=null && history[hover] && <ContestTooltip entry={history[hover]} oldRating={model.points[hover].oldRating} newRating={model.points[hover].r} delta={model.points[hover].delta} leftPct={(model.points[hover].x/W)*100} topPct={(model.points[hover].y/H)*100}/>}
        </div>
      </div>
      <div className="lcsc-graph-labels"><span>{formatDate(first.contest?.startTime||first.startTime)}</span><span className="lcsc-graph-contests">{history.length} contests</span><span>{formatDate(last.contest?.startTime||last.startTime)}</span></div>
    </div>
  );
}

function ContestTooltip({ entry, oldRating, newRating, delta, leftPct, topPct }) {
  const up = delta >= 0, below = topPct < 38, anchorX = leftPct < 22 ? 'left' : leftPct > 78 ? 'right' : 'center';
  const tx = anchorX === 'left' ? '0' : anchorX === 'right' ? '-100%' : '-50%', ty = below ? '12px' : 'calc(-100% - 12px)';
  const contestName = entry.contest?.title || entry.contestTitle || 'Contest', startTime = entry.contest?.startTime || entry.startTime, rank = entry.ranking, problemsSolved = entry.problemsSolved, totalProblems = entry.totalProblems;
  return (
    <div className="lcsc-tip" style={{ left: `${leftPct}%`, top: `${topPct}%`, transform: `translate(${tx}, ${ty})` }}>
      <div className="lcsc-tip-title">{contestName}</div>
      <div className="lcsc-tip-row"><span>Rating</span><span>{Math.round(oldRating)} → <strong style={{ color: ratingColor(newRating) }}>{Math.round(newRating)}</strong> <span className={up?'lcsc-tip-up':'lcsc-tip-down'}>({up?'+':''}{Math.round(delta)})</span></span></div>
      {rank!=null && <div className="lcsc-tip-row"><span>Rank</span><span>#{rank}</span></div>}
      {problemsSolved!=null && <div className="lcsc-tip-row"><span>Solved</span><span>{problemsSolved}/{totalProblems||4}</span></div>}
      {startTime && <div className="lcsc-tip-row"><span>Date</span><span>{formatFullDate(startTime)}</span></div>}
    </div>
  );
}

function formatDate(seconds){if(!seconds)return'';const d=new Date(seconds*1000);return d.toLocaleDateString(undefined,{month:'short',year:'numeric'});}
function formatFullDate(seconds){if(!seconds)return'';const d=new Date(seconds*1000);return d.toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'});}
