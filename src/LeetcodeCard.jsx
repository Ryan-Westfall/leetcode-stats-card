import { useEffect, useMemo, useState } from 'react';
import { injectStyles } from './styles.js';
import { ratingColor, difficultyColor } from './ranks.js';

const DEFAULT_API_BASE = 'https://alfa-leetcode-api.onrender.com';

async function fetchJSON(url, signal) {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`LeetCode API error ${res.status}`);
  const json = await res.json();
  if (json && json.error) throw new Error(json.error);
  if (json && json.message && res.status !== 200) throw new Error(json.message);
  return json;
}

/**
 * A self-contained card showing a LeetCode user's problem-solving stats
 * (attempted, solved, acceptance), solved-by-difficulty distribution,
 * contest rating, and contest-rating history graph.
 *
 * Mirrors codeforces-stats-card in style and API.
 *
 * @param {object} props
 * @param {string} props.username          LeetCode username (required). Alias: handle.
 * @param {string} [props.handle]          Alias for username.
 * @param {string} [props.title]           Card title. Default 'LeetCode'.
 * @param {boolean} [props.showRank]       Show ranking / top % next to rating. Default true.
 * @param {string} [props.apiBase]         Base URL for LeetCode proxy API. Default alfa-leetcode-api.
 * @param {string} [props.className]       Extra class names for the root element.
 * @param {React.CSSProperties} [props.style] Inline styles for the root element.
 */
export default function LeetcodeCard({
  username,
  handle,
  title = 'LeetCode',
  showRank = true,
  apiBase = DEFAULT_API_BASE,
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
    setState({ status: 'loading' });

    (async () => {
      try {
        const base = apiBase.replace(/\/$/, '');
        const enc = encodeURIComponent(user);

        const [profile, solved, contest] = await Promise.all([
          fetchJSON(`${base}/userProfile/${enc}`, signal),
          fetchJSON(`${base}/${enc}/solved`, signal).catch(() => null),
          fetchJSON(`${base}/${enc}/contest`, signal).catch(() => null),
        ]);

        if (!profile || (profile.totalSolved === undefined && !solved)) {
          throw new Error(`Username "${user}" not found.`);
        }

        setState({
          status: 'ready',
          profile,
          solved,
          contest,
        });
      } catch (err) {
        if (err.name === 'AbortError') return;
        setState({ status: 'error', error: err.message || 'Failed to load LeetCode data.' });
      }
    })();

    return () => controller.abort();
  }, [user, apiBase]);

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
        <div className="lcsc-message lcsc-error">{state.error}</div>
      </div>
    );
  }

  const { profile, solved, contest } = state;

  const totalSolved = profile.totalSolved ?? solved?.solvedProblem ?? 0;
  const easySolved = profile.easySolved ?? solved?.easySolved ?? 0;
  const mediumSolved = profile.mediumSolved ?? solved?.mediumSolved ?? 0;
  const hardSolved = profile.hardSolved ?? solved?.hardSolved ?? 0;

  const totalEasy = profile.totalEasy ?? 0;
  const totalMedium = profile.totalMedium ?? 0;
  const totalHard = profile.totalHard ?? 0;

  const ranking = profile.ranking ?? null;

  // Attempted = distinct problems with at least one submission
  const totalSubmissionNum = solved?.totalSubmissionNum || profile.totalSubmissions || [];
  const acSubmissionNum = solved?.acSubmissionNum || [];
  const attemptedEntry = totalSubmissionNum.find((d) => d.difficulty === 'All');
  const attempted = attemptedEntry?.count ?? totalSolved;
  const totalSubs = attemptedEntry?.submissions ?? 0;
  const acEntry = acSubmissionNum.find((d) => d.difficulty === 'All');
  const acSubs = acEntry?.submissions ?? 0;
  const acceptance = totalSubs ? Math.round((acSubs / totalSubs) * 100) : 0;

  // Contest data
  const contestRatingRaw = contest?.contestRating ?? 0;
  const contestRating = Math.round(contestRatingRaw);
  const contestTopPercentage = contest?.contestTopPercentage ?? null;
  const contestAttend = contest?.contestAttend ?? 0;
  const contestParticipation = (contest?.contestParticipation || []).filter((c) => c.attended);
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
        {/* Section 1 — Problems attempted */}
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

        {/* Section 2 — Solved by difficulty */}
        <section className="lcsc-section">
          <div className="lcsc-section-title">Solved by Difficulty</div>
          <Distribution buckets={buckets} />
        </section>

        {/* Section 3 — Contest rating */}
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

  if (total === 0) {
    return <div className="lcsc-dist-empty">No problems solved yet.</div>;
  }

  return (
    <div className="lcsc-dist">
      {buckets.map((b) => (
        <div className="lcsc-dist-row" key={b.label}>
          <span className="lcsc-dist-label" style={{ color: b.color }}>{b.label}</span>
          <span className="lcsc-dist-track">
            <span
              className="lcsc-dist-fill"
              style={{ width: `${(b.count / max) * 100}%`, background: b.color }}
            />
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
      <span className="lcsc-title">
        <LeetcodeLogo />
        {title}
      </span>
      {handle && <span className="lcsc-handle">{handle}</span>}
    </div>
  );
  if (profileUrl) {
    return (
      <a className="lcsc-header-link" href={profileUrl} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }
  return content;
}

function LeetcodeLogo() {
  // LeetCode mark: code brackets with slash, in LeetCode orange + dark gray.
  return (
    <svg className="lcsc-logo" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none">
      <path d="M8 6 L3 12 L8 18" stroke="#282828" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.5 4 L10.5 20" stroke="#FFA116" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M16 6 L21 12 L16 18" stroke="#282828" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function RatingGraph({ history }) {
  const W = 400;
  const H = 150;
  const PAD = { top: 10, right: 8, bottom: 10, left: 8 };
  const [hover, setHover] = useState(null);

  const model = useMemo(() => {
    if (!history || history.length === 0) return null;
    const ratings = history.map((h) => h.rating);
    const dataMin = Math.min(...ratings);
    const dataMax = Math.max(...ratings);
    const lo = Math.floor((dataMin - 100) / 100) * 100;
    const hi = Math.ceil((dataMax + 100) / 100) * 100;
    const range = hi - lo || 1;

    const innerW = W - PAD.left - PAD.right;
    const innerH = H - PAD.top - PAD.bottom;

    const x = (i) =>
      PAD.left + (history.length === 1 ? innerW / 2 : (i / (history.length - 1)) * innerW);
    const y = (r) => PAD.top + innerH - ((r - lo) / range) * innerH;

    const points = history.map((h, i) => {
      const prev = i === 0 ? 1500 : history[i - 1].rating;
      return {
        x: x(i),
        y: y(h.rating),
        r: h.rating,
        delta: h.rating - prev,
        oldRating: prev,
      };
    });
    const line = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const baseY = PAD.top + innerH;
    const area = `${points[0].x.toFixed(1)},${baseY.toFixed(1)} ${line} ${points[points.length - 1].x.toFixed(1)},${baseY.toFixed(1)}`;

    const step = Math.max(100, Math.ceil((range / 4) / 100) * 100);
    const ticks = [];
    for (let v = lo; v <= hi; v += step) {
      ticks.push({ value: v, top: (y(v) / H) * 100 });
    }

    return { lo, hi, points, line, area, y, baseY, ticks };
  }, [history]);

  if (!model) {
    return <div className="lcsc-graph-empty">No rated contests yet.</div>;
  }

  const bands = [
    { from: 0, to: 1200, color: '#cccccc' },
    { from: 1200, to: 1400, color: '#77ff77' },
    { from: 1400, to: 1600, color: '#77ddbb' },
    { from: 1600, to: 1900, color: '#aaaaff' },
    { from: 1900, to: 2100, color: '#ff88ff' },
    { from: 2100, to: 2400, color: '#ffcc88' },
    { from: 2400, to: 4000, color: '#ff7777' },
  ];

  const first = history[0];
  const last = history[history.length - 1];

  return (
    <div className="lcsc-graph-wrap">
      <div className="lcsc-graph-plot">
        <div className="lcsc-graph-axis" aria-hidden="true">
          {model.ticks.map((t) => (
            <span key={t.value} style={{ top: `${t.top}%` }}>{t.value}</span>
          ))}
        </div>
        <div className="lcsc-graph-svg-wrap">
          <svg
            className="lcsc-graph"
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            role="img"
            aria-label="LeetCode contest rating history"
          >
            <defs>
              <linearGradient id="lcsc-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--lcsc-line)" stopOpacity="0.35" />
                <stop offset="100%" stopColor="var(--lcsc-line)" stopOpacity="0" />
              </linearGradient>
            </defs>

            {bands.map((b, i) => {
              const top = Math.min(model.hi, b.to);
              const bottom = Math.max(model.lo, b.from);
              if (top <= bottom) return null;
              const yTop = model.y(top);
              const yBottom = model.y(bottom);
              return (
                <rect key={i} x={0} y={yTop} width={W} height={Math.max(0, yBottom - yTop)} fill={b.color} opacity="0.28" />
              );
            })}

            <polygon points={model.area} fill="url(#lcsc-area)" />

            {model.points.map((p, i) => (
              <line
                key={`stem-${i}`}
                x1={p.x}
                y1={p.y}
                x2={p.x}
                y2={model.baseY}
                stroke={ratingColor(p.r)}
                strokeWidth="1"
                strokeOpacity="0.28"
                vectorEffect="non-scaling-stroke"
              />
            ))}

            <polyline
              points={model.line}
              fill="none"
              stroke="var(--lcsc-line)"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />

            {model.points.map((p, i) => (
              <circle
                key={`pt-${i}`}
                cx={p.x}
                cy={p.y}
                r={hover === i ? '5' : '3.4'}
                fill={ratingColor(p.r)}
                stroke="#fff"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            ))}

            {model.points.map((p, i) => (
              <circle
                key={`hit-${i}`}
                cx={p.x}
                cy={p.y}
                r="9"
                fill="transparent"
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover((h) => (h === i ? null : h))}
              />
            ))}
          </svg>

          {hover != null && history[hover] && (
            <ContestTooltip
              entry={history[hover]}
              oldRating={model.points[hover].oldRating}
              newRating={model.points[hover].r}
              delta={model.points[hover].delta}
              leftPct={(model.points[hover].x / W) * 100}
              topPct={(model.points[hover].y / H) * 100}
            />
          )}
        </div>
      </div>

      <div className="lcsc-graph-labels">
        <span>{formatDate(first.contest?.startTime || first.startTime)}</span>
        <span className="lcsc-graph-contests">{history.length} contests</span>
        <span>{formatDate(last.contest?.startTime || last.startTime)}</span>
      </div>
    </div>
  );
}

function ContestTooltip({ entry, oldRating, newRating, delta, leftPct, topPct }) {
  const up = delta >= 0;
  const below = topPct < 38;
  const anchorX = leftPct < 22 ? 'left' : leftPct > 78 ? 'right' : 'center';
  const tx = anchorX === 'left' ? '0' : anchorX === 'right' ? '-100%' : '-50%';
  const ty = below ? '12px' : 'calc(-100% - 12px)';
  const contestName = entry.contest?.title || entry.contestTitle || 'Contest';
  const startTime = entry.contest?.startTime || entry.startTime;
  const rank = entry.ranking;
  const problemsSolved = entry.problemsSolved;
  const totalProblems = entry.totalProblems;

  return (
    <div
      className="lcsc-tip"
      style={{ left: `${leftPct}%`, top: `${topPct}%`, transform: `translate(${tx}, ${ty})` }}
    >
      <div className="lcsc-tip-title">{contestName}</div>
      <div className="lcsc-tip-row">
        <span>Rating</span>
        <span>
          {Math.round(oldRating)} → <strong style={{ color: ratingColor(newRating) }}>{Math.round(newRating)}</strong>{' '}
          <span className={up ? 'lcsc-tip-up' : 'lcsc-tip-down'}>({up ? '+' : ''}{Math.round(delta)})</span>
        </span>
      </div>
      {rank != null && (
        <div className="lcsc-tip-row">
          <span>Rank</span>
          <span>#{rank}</span>
        </div>
      )}
      {problemsSolved != null && (
        <div className="lcsc-tip-row">
          <span>Solved</span>
          <span>{problemsSolved}/{totalProblems || 4}</span>
        </div>
      )}
      {startTime && (
        <div className="lcsc-tip-row">
          <span>Date</span>
          <span>{formatFullDate(startTime)}</span>
        </div>
      )}
    </div>
  );
}

function formatDate(seconds) {
  if (!seconds) return '';
  const d = new Date(seconds * 1000);
  return d.toLocaleDateString(undefined, { month: 'short', year: 'numeric' });
}

function formatFullDate(seconds) {
  if (!seconds) return '';
  const d = new Date(seconds * 1000);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}
