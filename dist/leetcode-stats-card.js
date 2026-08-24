import { jsxs as c, jsx as t, Fragment as X } from "react/jsx-runtime";
import { useState as Q, useEffect as J, useMemo as ot } from "react";
const q = "lcsc-styles", nt = `
.lcsc-card {
  --lcsc-bg: #ffffff;
  --lcsc-fg: #1a1a1a;
  --lcsc-muted: #6c757d;
  --lcsc-border: #e9ecef;
  --lcsc-surface: #f5f6f8;
  --lcsc-track: #e9ecef;
  --lcsc-line: #FFA116;
  --lcsc-shadow: rgba(0, 0, 0, 0.06);
  --lcsc-shadow-hover: rgba(0, 0, 0, 0.12);

  display: flex;
  flex-direction: column;
  height: 100%;
  box-sizing: border-box;
  background: var(--lcsc-bg);
  color: var(--lcsc-fg);
  border: 1px solid var(--lcsc-border);
  border-radius: 12px;
  padding: 1.75rem;
  text-decoration: none;
  box-shadow: 0 2px 8px var(--lcsc-shadow);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
}
.lcsc-card * { box-sizing: border-box; }

a.lcsc-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px var(--lcsc-shadow-hover);
  border-color: #dee2e6;
}

/* Header */
.lcsc-header-link { text-decoration: none; color: inherit; display: block; }
.lcsc-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.6rem;
}
.lcsc-title {
  display: inline-flex;
  align-items: baseline;
  gap: 0.55rem;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--lcsc-fg);
}
.lcsc-title .lcsc-logo { align-self: center; }
.lcsc-handle { font-size: 0.95rem; font-weight: 500; color: var(--lcsc-muted); }
.lcsc-logo { display: block; flex: 0 0 auto; }
.lcsc-arrow { font-size: 1.35rem; color: var(--lcsc-muted); transition: transform 0.25s ease, color 0.25s ease; }
a.lcsc-card:hover .lcsc-arrow { transform: translateX(4px); color: var(--lcsc-fg); }

/* Body: sections spread to fill the card height */
.lcsc-body {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  gap: 1.25rem;
}
.lcsc-section { display: flex; flex-direction: column; gap: 0.95rem; }
.lcsc-section + .lcsc-section { padding-top: 1.25rem; border-top: 1px solid var(--lcsc-border); }
.lcsc-section-title {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--lcsc-muted);
}

/* Section 1 — attempt stats */
.lcsc-section--attempts { flex-direction: row; justify-content: space-between; text-align: center; }
.lcsc-stat { display: flex; flex-direction: column; gap: 0.15rem; flex: 1; }
.lcsc-stat-value { font-size: 2rem; font-weight: 800; line-height: 1; color: var(--lcsc-fg); }
.lcsc-stat-label {
  font-size: 0.72rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--lcsc-muted);
}

/* Section 2 — solved-by-difficulty distribution */
.lcsc-dist { display: flex; flex-direction: column; gap: 0.5rem; }
.lcsc-dist-row { display: flex; align-items: center; gap: 0.6rem; }
.lcsc-dist-label {
  flex: 0 0 5.5rem;
  font-size: 0.78rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  color: var(--lcsc-fg);
}
.lcsc-dist-track {
  flex: 1 1 auto;
  height: 10px;
  background: var(--lcsc-track);
  border-radius: 999px;
  overflow: hidden;
}
.lcsc-dist-fill {
  display: block;
  height: 100%;
  min-width: 2px;
  border-radius: 999px;
  transition: width 0.4s ease;
}
.lcsc-dist-count {
  flex: 0 0 2rem;
  text-align: right;
  font-size: 0.85rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--lcsc-fg);
}
.lcsc-dist-total {
  flex: 0 0 auto;
  text-align: right;
  font-size: 0.72rem;
  font-weight: 500;
  color: var(--lcsc-muted);
  font-variant-numeric: tabular-nums;
  margin-left: 0.25rem;
}
.lcsc-dist-empty { font-size: 0.85rem; color: var(--lcsc-muted); }

/* Section 3 — contest rating (current + max, no surface box) */
.lcsc-rating-grid { display: flex; justify-content: space-between; text-align: center; gap: 1rem; }
.lcsc-rating-grid .lcsc-stat-label { text-transform: capitalize; }

/* Section 4 — rating history graph (grows to fill remaining height) */
.lcsc-section--graph { flex: 1 1 auto; min-height: 150px; }
.lcsc-graph-wrap { display: flex; flex-direction: column; flex: 1 1 auto; min-width: 0; }
.lcsc-graph-plot { display: flex; flex: 1 1 auto; min-height: 130px; min-width: 0; }
.lcsc-graph-axis { position: relative; flex: 0 0 2.3rem; }
.lcsc-graph-axis span {
  position: absolute;
  right: 0.4rem;
  transform: translateY(-50%);
  font-size: 0.62rem;
  color: var(--lcsc-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.lcsc-graph-svg-wrap { position: relative; flex: 1 1 auto; min-height: 130px; min-width: 0; display: flex; }
.lcsc-graph {
  display: block;
  flex: 1 1 auto;
  width: 100%;
  min-width: 0;
  min-height: 130px;
  background: var(--lcsc-surface);
  border-radius: 8px;
}

/* Per-contest hover tooltip */
.lcsc-tip {
  position: absolute;
  z-index: 5;
  min-width: 11rem;
  max-width: 15rem;
  padding: 0.55rem 0.7rem;
  background: var(--lcsc-bg);
  color: var(--lcsc-fg);
  border: 1px solid var(--lcsc-border);
  border-radius: 8px;
  box-shadow: 0 6px 18px var(--lcsc-shadow-hover);
  pointer-events: none;
  font-size: 0.75rem;
  line-height: 1.35;
}
.lcsc-tip-title {
  font-weight: 700;
  font-size: 0.78rem;
  margin-bottom: 0.35rem;
  white-space: normal;
}
.lcsc-tip-row { display: flex; justify-content: space-between; gap: 0.75rem; }
.lcsc-tip-row > span:first-child { color: var(--lcsc-muted); }
.lcsc-tip-row > span:last-child { font-variant-numeric: tabular-nums; text-align: right; }
.lcsc-tip-up { color: #2fa14e; font-weight: 700; }
.lcsc-tip-down { color: #d64545; font-weight: 700; }
.lcsc-graph-empty, .lcsc-graph-labels {
  display: flex;
  justify-content: space-between;
  font-size: 0.72rem;
  color: var(--lcsc-muted);
  margin-top: 0.5rem;
}
.lcsc-graph-labels { padding-left: 2.3rem; }
.lcsc-graph-empty { justify-content: center; padding: 2rem 0; }
.lcsc-graph-contests { opacity: 0.85; }

.lcsc-message { text-align: center; padding: 2.5rem 1rem; color: var(--lcsc-muted); }
.lcsc-error { color: #d64545; }
`;
function at() {
  if (typeof document > "u" || document.getElementById(q)) return;
  const e = document.createElement("style");
  e.id = q, e.textContent = nt, document.head.appendChild(e);
}
const V = [
  { min: 3e3, name: "Legendary", color: "#FF0000" },
  { min: 2600, name: "International Grandmaster", color: "#FF0000" },
  { min: 2400, name: "Grandmaster", color: "#FF0000" },
  { min: 2300, name: "International Master", color: "#FF8C00" },
  { min: 2100, name: "Master", color: "#FF8C00" },
  { min: 1900, name: "Candidate Master", color: "#AA00AA" },
  { min: 1600, name: "Expert", color: "#0000FF" },
  { min: 1400, name: "Specialist", color: "#03A89E" },
  { min: 1200, name: "Pupil", color: "#008000" },
  { min: -1 / 0, name: "Newbie", color: "#808080" }
];
function F(e) {
  const d = Number(e) || 0;
  for (const a of V)
    if (d >= a.min) return a.color;
  return "#808080";
}
const gt = F;
function rt(e) {
  const d = Number(e) || 0;
  for (const a of V)
    if (d >= a.min) return a.name;
  return "Unrated";
}
const xt = rt, Z = [
  { key: "Easy", color: "#00B8A3" },
  { key: "Medium", color: "#FFC01E" },
  { key: "Hard", color: "#FF375F" }
];
function O(e) {
  const d = String(e || "").toLowerCase(), a = Z.find((s) => s.key.toLowerCase() === d);
  return a ? a.color : "#808080";
}
function vt() {
  return [...Z];
}
const lt = "https://alfa-leetcode-api.onrender.com";
async function Y(e, d) {
  const a = await fetch(e, { signal: d });
  if (!a.ok) throw new Error(`LeetCode API error ${a.status}`);
  const s = await a.json();
  if (s && s.error) throw new Error(s.error);
  if (s && s.message && a.status !== 200) throw new Error(s.message);
  return s;
}
function bt({
  username: e,
  handle: d,
  title: a = "LeetCode",
  showRank: s = !0,
  apiBase: m = lt,
  className: k = "",
  style: r
}) {
  const p = e || d, [u, x] = Q({ status: "loading" });
  J(() => {
    at();
  }, []), J(() => {
    if (!p) {
      x({ status: "error", error: "No LeetCode username provided." });
      return;
    }
    const g = new AbortController(), { signal: W } = g;
    return x({ status: "loading" }), (async () => {
      try {
        const S = m.replace(/\/$/, ""), U = encodeURIComponent(p), [B, G, st] = await Promise.all([
          Y(`${S}/userProfile/${U}`, W),
          Y(`${S}/${U}/solved`, W).catch(() => null),
          Y(`${S}/${U}/contest`, W).catch(() => null)
        ]);
        if (!B || B.totalSolved === void 0 && !G)
          throw new Error(`Username "${p}" not found.`);
        x({
          status: "ready",
          profile: B,
          solved: G,
          contest: st
        });
      } catch (S) {
        if (S.name === "AbortError") return;
        x({ status: "error", error: S.message || "Failed to load LeetCode data." });
      }
    })(), () => g.abort();
  }, [p, m]);
  const b = `lcsc-card ${k}`.trim(), y = `https://leetcode.com/u/${encodeURIComponent(p || "")}/`;
  if (u.status === "loading")
    return /* @__PURE__ */ c("div", { className: b, style: r, children: [
      /* @__PURE__ */ t(_, { title: a, handle: p, profileUrl: y }),
      /* @__PURE__ */ t("div", { className: "lcsc-message", children: "Loading LeetCode stats…" })
    ] });
  if (u.status === "error")
    return /* @__PURE__ */ c("div", { className: b, style: r, children: [
      /* @__PURE__ */ t(_, { title: a, handle: p, profileUrl: y }),
      /* @__PURE__ */ t("div", { className: "lcsc-message lcsc-error", children: u.error })
    ] });
  const { profile: o, solved: n, contest: l } = u, f = o.totalSolved ?? (n == null ? void 0 : n.solvedProblem) ?? 0, h = o.easySolved ?? (n == null ? void 0 : n.easySolved) ?? 0, v = o.mediumSolved ?? (n == null ? void 0 : n.mediumSolved) ?? 0, E = o.hardSolved ?? (n == null ? void 0 : n.hardSolved) ?? 0, M = o.totalEasy ?? 0, T = o.totalMedium ?? 0, L = o.totalHard ?? 0, w = o.ranking ?? null, R = (n == null ? void 0 : n.totalSubmissionNum) || o.totalSubmissions || [], C = (n == null ? void 0 : n.acSubmissionNum) || [], N = R.find((g) => g.difficulty === "All"), j = (N == null ? void 0 : N.count) ?? f, $ = (N == null ? void 0 : N.submissions) ?? 0, i = C.find((g) => g.difficulty === "All"), A = (i == null ? void 0 : i.submissions) ?? 0, z = $ ? Math.round(A / $ * 100) : 0, H = (l == null ? void 0 : l.contestRating) ?? 0, I = Math.round(H), D = (l == null ? void 0 : l.contestTopPercentage) ?? null;
  l == null || l.contestAttend;
  const P = ((l == null ? void 0 : l.contestParticipation) || []).filter((g) => g.attended), tt = P.length ? Math.max(H, ...P.map((g) => g.rating)) : H, et = Math.round(tt), ct = [
    { label: "Easy", count: h, total: M, color: O("Easy") },
    { label: "Medium", count: v, total: T, color: O("Medium") },
    { label: "Hard", count: E, total: L, color: O("Hard") }
  ];
  return /* @__PURE__ */ c("a", { className: b, style: r, href: y, target: "_blank", rel: "noopener noreferrer", children: [
    /* @__PURE__ */ t(_, { title: a, handle: p }),
    /* @__PURE__ */ c("div", { className: "lcsc-body", children: [
      /* @__PURE__ */ c("section", { className: "lcsc-section lcsc-section--attempts", children: [
        /* @__PURE__ */ c("div", { className: "lcsc-stat", children: [
          /* @__PURE__ */ t("span", { className: "lcsc-stat-value", children: j }),
          /* @__PURE__ */ t("span", { className: "lcsc-stat-label", children: "Attempted" })
        ] }),
        /* @__PURE__ */ c("div", { className: "lcsc-stat", children: [
          /* @__PURE__ */ t("span", { className: "lcsc-stat-value", children: f }),
          /* @__PURE__ */ t("span", { className: "lcsc-stat-label", children: "Solved" })
        ] }),
        /* @__PURE__ */ c("div", { className: "lcsc-stat", children: [
          /* @__PURE__ */ c("span", { className: "lcsc-stat-value", children: [
            z,
            "%"
          ] }),
          /* @__PURE__ */ t("span", { className: "lcsc-stat-label", children: "Acceptance" })
        ] })
      ] }),
      /* @__PURE__ */ c("section", { className: "lcsc-section", children: [
        /* @__PURE__ */ t("div", { className: "lcsc-section-title", children: "Solved by Difficulty" }),
        /* @__PURE__ */ t(it, { buckets: ct })
      ] }),
      /* @__PURE__ */ c("section", { className: "lcsc-section lcsc-section--graph", children: [
        /* @__PURE__ */ t("div", { className: "lcsc-section-title", children: "Contest Rating" }),
        /* @__PURE__ */ c("div", { className: "lcsc-rating-grid", children: [
          /* @__PURE__ */ c("div", { className: "lcsc-stat", children: [
            /* @__PURE__ */ t("span", { className: "lcsc-stat-value", children: I || "—" }),
            /* @__PURE__ */ c("span", { className: "lcsc-stat-label", children: [
              "Current",
              s && D != null && /* @__PURE__ */ c(X, { children: [
                " · ",
                /* @__PURE__ */ c("span", { style: { color: F(I) }, children: [
                  "Top ",
                  D,
                  "%"
                ] })
              ] }),
              s && D == null && w && /* @__PURE__ */ c(X, { children: [
                " · ",
                /* @__PURE__ */ c("span", { style: { color: F(I) }, children: [
                  "#",
                  w
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ c("div", { className: "lcsc-stat", children: [
            /* @__PURE__ */ t("span", { className: "lcsc-stat-value", children: et || "—" }),
            /* @__PURE__ */ t("span", { className: "lcsc-stat-label", children: "Max" })
          ] })
        ] }),
        /* @__PURE__ */ t(mt, { history: P })
      ] })
    ] })
  ] });
}
function it({ buckets: e }) {
  const d = Math.max(1, ...e.map((s) => s.count));
  return e.reduce((s, m) => s + m.count, 0) === 0 ? /* @__PURE__ */ t("div", { className: "lcsc-dist-empty", children: "No problems solved yet." }) : /* @__PURE__ */ t("div", { className: "lcsc-dist", children: e.map((s) => /* @__PURE__ */ c("div", { className: "lcsc-dist-row", children: [
    /* @__PURE__ */ t("span", { className: "lcsc-dist-label", style: { color: s.color }, children: s.label }),
    /* @__PURE__ */ t("span", { className: "lcsc-dist-track", children: /* @__PURE__ */ t(
      "span",
      {
        className: "lcsc-dist-fill",
        style: { width: `${s.count / d * 100}%`, background: s.color }
      }
    ) }),
    /* @__PURE__ */ t("span", { className: "lcsc-dist-count", children: s.count }),
    s.total ? /* @__PURE__ */ c("span", { className: "lcsc-dist-total", children: [
      "/ ",
      s.total
    ] }) : null
  ] }, s.label)) });
}
function _({ title: e, handle: d, profileUrl: a }) {
  const s = /* @__PURE__ */ c("div", { className: "lcsc-header", children: [
    /* @__PURE__ */ c("span", { className: "lcsc-title", children: [
      /* @__PURE__ */ t(dt, {}),
      e
    ] }),
    d && /* @__PURE__ */ t("span", { className: "lcsc-handle", children: d })
  ] });
  return a ? /* @__PURE__ */ t("a", { className: "lcsc-header-link", href: a, target: "_blank", rel: "noopener noreferrer", children: s }) : s;
}
function dt() {
  return /* @__PURE__ */ c("svg", { className: "lcsc-logo", width: "20", height: "20", viewBox: "0 0 24 24", "aria-hidden": "true", fill: "none", children: [
    /* @__PURE__ */ t("path", { d: "M8 6 L3 12 L8 18", stroke: "#282828", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }),
    /* @__PURE__ */ t("path", { d: "M13.5 4 L10.5 20", stroke: "#FFA116", strokeWidth: "2.2", strokeLinecap: "round" }),
    /* @__PURE__ */ t("path", { d: "M16 6 L21 12 L16 18", stroke: "#282828", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" })
  ] });
}
function mt({ history: e }) {
  var b, y;
  const s = { top: 10, right: 8, bottom: 10, left: 8 }, [m, k] = Q(null), r = ot(() => {
    if (!e || e.length === 0) return null;
    const o = e.map((i) => i.rating), n = Math.min(...o), l = Math.max(...o), f = Math.floor((n - 100) / 100) * 100, h = Math.ceil((l + 100) / 100) * 100, v = h - f || 1, E = 400 - s.left - s.right, M = 150 - s.top - s.bottom, T = (i) => s.left + (e.length === 1 ? E / 2 : i / (e.length - 1) * E), L = (i) => s.top + M - (i - f) / v * M, w = e.map((i, A) => {
      const z = A === 0 ? 1500 : e[A - 1].rating;
      return {
        x: T(A),
        y: L(i.rating),
        r: i.rating,
        delta: i.rating - z,
        oldRating: z
      };
    }), R = w.map((i) => `${i.x.toFixed(1)},${i.y.toFixed(1)}`).join(" "), C = s.top + M, N = `${w[0].x.toFixed(1)},${C.toFixed(1)} ${R} ${w[w.length - 1].x.toFixed(1)},${C.toFixed(1)}`, j = Math.max(100, Math.ceil(v / 4 / 100) * 100), $ = [];
    for (let i = f; i <= h; i += j)
      $.push({ value: i, top: L(i) / 150 * 100 });
    return { lo: f, hi: h, points: w, line: R, area: N, y: L, baseY: C, ticks: $ };
  }, [e]);
  if (!r)
    return /* @__PURE__ */ t("div", { className: "lcsc-graph-empty", children: "No rated contests yet." });
  const p = [
    { from: 0, to: 1200, color: "#cccccc" },
    { from: 1200, to: 1400, color: "#77ff77" },
    { from: 1400, to: 1600, color: "#77ddbb" },
    { from: 1600, to: 1900, color: "#aaaaff" },
    { from: 1900, to: 2100, color: "#ff88ff" },
    { from: 2100, to: 2400, color: "#ffcc88" },
    { from: 2400, to: 4e3, color: "#ff7777" }
  ], u = e[0], x = e[e.length - 1];
  return /* @__PURE__ */ c("div", { className: "lcsc-graph-wrap", children: [
    /* @__PURE__ */ c("div", { className: "lcsc-graph-plot", children: [
      /* @__PURE__ */ t("div", { className: "lcsc-graph-axis", "aria-hidden": "true", children: r.ticks.map((o) => /* @__PURE__ */ t("span", { style: { top: `${o.top}%` }, children: o.value }, o.value)) }),
      /* @__PURE__ */ c("div", { className: "lcsc-graph-svg-wrap", children: [
        /* @__PURE__ */ c(
          "svg",
          {
            className: "lcsc-graph",
            viewBox: "0 0 400 150",
            preserveAspectRatio: "none",
            role: "img",
            "aria-label": "LeetCode contest rating history",
            children: [
              /* @__PURE__ */ t("defs", { children: /* @__PURE__ */ c("linearGradient", { id: "lcsc-area", x1: "0", y1: "0", x2: "0", y2: "1", children: [
                /* @__PURE__ */ t("stop", { offset: "0%", stopColor: "var(--lcsc-line)", stopOpacity: "0.35" }),
                /* @__PURE__ */ t("stop", { offset: "100%", stopColor: "var(--lcsc-line)", stopOpacity: "0" })
              ] }) }),
              p.map((o, n) => {
                const l = Math.min(r.hi, o.to), f = Math.max(r.lo, o.from);
                if (l <= f) return null;
                const h = r.y(l), v = r.y(f);
                return /* @__PURE__ */ t("rect", { x: 0, y: h, width: 400, height: Math.max(0, v - h), fill: o.color, opacity: "0.28" }, n);
              }),
              /* @__PURE__ */ t("polygon", { points: r.area, fill: "url(#lcsc-area)" }),
              r.points.map((o, n) => /* @__PURE__ */ t(
                "line",
                {
                  x1: o.x,
                  y1: o.y,
                  x2: o.x,
                  y2: r.baseY,
                  stroke: F(o.r),
                  strokeWidth: "1",
                  strokeOpacity: "0.28",
                  vectorEffect: "non-scaling-stroke"
                },
                `stem-${n}`
              )),
              /* @__PURE__ */ t(
                "polyline",
                {
                  points: r.line,
                  fill: "none",
                  stroke: "var(--lcsc-line)",
                  strokeWidth: "2",
                  strokeLinejoin: "round",
                  strokeLinecap: "round",
                  vectorEffect: "non-scaling-stroke"
                }
              ),
              r.points.map((o, n) => /* @__PURE__ */ t(
                "circle",
                {
                  cx: o.x,
                  cy: o.y,
                  r: m === n ? "5" : "3.4",
                  fill: F(o.r),
                  stroke: "#fff",
                  strokeWidth: "1.5",
                  vectorEffect: "non-scaling-stroke"
                },
                `pt-${n}`
              )),
              r.points.map((o, n) => /* @__PURE__ */ t(
                "circle",
                {
                  cx: o.x,
                  cy: o.y,
                  r: "9",
                  fill: "transparent",
                  style: { cursor: "pointer" },
                  onMouseEnter: () => k(n),
                  onMouseLeave: () => k((l) => l === n ? null : l)
                },
                `hit-${n}`
              ))
            ]
          }
        ),
        m != null && e[m] && /* @__PURE__ */ t(
          pt,
          {
            entry: e[m],
            oldRating: r.points[m].oldRating,
            newRating: r.points[m].r,
            delta: r.points[m].delta,
            leftPct: r.points[m].x / 400 * 100,
            topPct: r.points[m].y / 150 * 100
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ c("div", { className: "lcsc-graph-labels", children: [
      /* @__PURE__ */ t("span", { children: K(((b = u.contest) == null ? void 0 : b.startTime) || u.startTime) }),
      /* @__PURE__ */ c("span", { className: "lcsc-graph-contests", children: [
        e.length,
        " contests"
      ] }),
      /* @__PURE__ */ t("span", { children: K(((y = x.contest) == null ? void 0 : y.startTime) || x.startTime) })
    ] })
  ] });
}
function pt({ entry: e, oldRating: d, newRating: a, delta: s, leftPct: m, topPct: k }) {
  var h, v;
  const r = s >= 0, p = k < 38, u = m < 22 ? "left" : m > 78 ? "right" : "center", x = u === "left" ? "0" : u === "right" ? "-100%" : "-50%", b = p ? "12px" : "calc(-100% - 12px)", y = ((h = e.contest) == null ? void 0 : h.title) || e.contestTitle || "Contest", o = ((v = e.contest) == null ? void 0 : v.startTime) || e.startTime, n = e.ranking, l = e.problemsSolved, f = e.totalProblems;
  return /* @__PURE__ */ c(
    "div",
    {
      className: "lcsc-tip",
      style: { left: `${m}%`, top: `${k}%`, transform: `translate(${x}, ${b})` },
      children: [
        /* @__PURE__ */ t("div", { className: "lcsc-tip-title", children: y }),
        /* @__PURE__ */ c("div", { className: "lcsc-tip-row", children: [
          /* @__PURE__ */ t("span", { children: "Rating" }),
          /* @__PURE__ */ c("span", { children: [
            Math.round(d),
            " → ",
            /* @__PURE__ */ t("strong", { style: { color: F(a) }, children: Math.round(a) }),
            " ",
            /* @__PURE__ */ c("span", { className: r ? "lcsc-tip-up" : "lcsc-tip-down", children: [
              "(",
              r ? "+" : "",
              Math.round(s),
              ")"
            ] })
          ] })
        ] }),
        n != null && /* @__PURE__ */ c("div", { className: "lcsc-tip-row", children: [
          /* @__PURE__ */ t("span", { children: "Rank" }),
          /* @__PURE__ */ c("span", { children: [
            "#",
            n
          ] })
        ] }),
        l != null && /* @__PURE__ */ c("div", { className: "lcsc-tip-row", children: [
          /* @__PURE__ */ t("span", { children: "Solved" }),
          /* @__PURE__ */ c("span", { children: [
            l,
            "/",
            f || 4
          ] })
        ] }),
        o && /* @__PURE__ */ c("div", { className: "lcsc-tip-row", children: [
          /* @__PURE__ */ t("span", { children: "Date" }),
          /* @__PURE__ */ t("span", { children: ft(o) })
        ] })
      ]
    }
  );
}
function K(e) {
  return e ? new Date(e * 1e3).toLocaleDateString(void 0, { month: "short", year: "numeric" }) : "";
}
function ft(e) {
  return e ? new Date(e * 1e3).toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric" }) : "";
}
export {
  bt as LeetcodeCard,
  bt as default,
  O as difficultyColor,
  vt as difficultyList,
  gt as rankColor,
  xt as rankFromRating,
  F as ratingColor,
  rt as ratingTierName
};
//# sourceMappingURL=leetcode-stats-card.js.map
