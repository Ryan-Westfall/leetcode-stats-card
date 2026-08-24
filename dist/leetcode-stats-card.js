import { jsxs as s, jsx as c, Fragment as re } from "react/jsx-runtime";
import { useState as le, useEffect as ne, useMemo as pe } from "react";
const se = "lcsc-styles", ge = `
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
function ve() {
  if (typeof document > "u" || document.getElementById(se)) return;
  const e = document.createElement("style");
  e.id = se, e.textContent = ge, document.head.appendChild(e);
}
const ie = [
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
function M(e) {
  const r = Number(e) || 0;
  for (const o of ie)
    if (r >= o.min) return o.color;
  return "#808080";
}
const Te = M;
function ye(e) {
  const r = Number(e) || 0;
  for (const o of ie)
    if (r >= o.min) return o.name;
  return "Unrated";
}
const Pe = ye, de = [
  { key: "Easy", color: "#00B8A3" },
  { key: "Medium", color: "#FFC01E" },
  { key: "Hard", color: "#FF375F" }
];
function X(e) {
  const r = String(e || "").toLowerCase(), o = de.find((t) => t.key.toLowerCase() === r);
  return o ? o.color : "#808080";
}
function Ie() {
  return [...de];
}
const xe = "/api/leetcode", Z = "https://alfa-leetcode-api.onrender.com", ee = 5 * 60 * 1e3, j = /* @__PURE__ */ new Map(), D = /* @__PURE__ */ new Map();
function W(e, r) {
  return `${e}::${r.toLowerCase()}`;
}
function te(e, r) {
  return `lcsc-cache-v2:${W(e, r)}`;
}
function be(e, r) {
  try {
    if (typeof localStorage > "u") return null;
    const o = localStorage.getItem(te(e, r));
    if (!o) return null;
    const t = JSON.parse(o);
    return !t || !t.timestamp || !t.data || Date.now() - t.timestamp > ee ? null : t.data;
  } catch {
    return null;
  }
}
function we(e, r, o) {
  try {
    if (typeof localStorage > "u") return;
    localStorage.setItem(
      te(e, r),
      JSON.stringify({ timestamp: Date.now(), data: o })
    );
  } catch {
  }
}
function Se(e, r) {
  const o = W(e, r), t = j.get(o);
  return t ? Date.now() - t.timestamp > ee ? (j.delete(o), null) : t.data : null;
}
function q(e, r, o) {
  j.set(W(e, r), { data: o, timestamp: Date.now() });
}
async function Ne(e, r, o = 3) {
  let t;
  for (let n = 0; n <= o; n++)
    try {
      const d = await fetch(e, { signal: r });
      if (d.status === 429) {
        const h = d.headers.get("Retry-After") || d.headers.get("retry-after"), a = h ? Math.min(parseInt(h, 10) * 1e3, 1e4) : Math.min(1e3 * Math.pow(2, n), 8e3);
        if (n < o) {
          await new Promise((y) => setTimeout(y, a));
          continue;
        }
        throw new Error(`LeetCode API error 429 (rate limited). Retrying in ${Math.round(a / 1e3)}s…`);
      }
      if (!d.ok) {
        let h = `LeetCode API error ${d.status}`;
        try {
          const a = await d.clone().json();
          a && a.error ? h += `: ${a.error}` : a && a.message && (h += `: ${a.message}`);
        } catch {
        }
        throw new Error(h);
      }
      const l = await d.json();
      if (l && l.error) throw new Error(l.error);
      return l;
    } catch (d) {
      if (d.name === "AbortError") throw d;
      if (t = d, n < o && d.message.includes("429"))
        continue;
      if (n < o && (d.message.includes("Failed to fetch") || d.message.includes("Network"))) {
        await new Promise((l) => setTimeout(l, 1e3 * (n + 1)));
        continue;
      }
      if (n === o) break;
    }
  throw t;
}
async function z(e, r, o = 3) {
  return Ne(e, r, o);
}
function H(e, r) {
  if (D.has(e)) return D.get(e);
  const o = r().finally(() => D.delete(e));
  return D.set(e, o), o;
}
async function ke(e, r, o) {
  const t = encodeURIComponent(e);
  if (!r.includes("alfa-leetcode-api") && !r.includes("leetcode-stats-api")) {
    const d = r.includes("?") ? `${r}&username=${t}` : r.endsWith("/") ? `${r}${t}` : r.includes("/api/leetcode") ? `${r}?username=${t}` : `${r}/${t}`, l = [d];
    if (!d.includes("?username=")) {
      const h = r.replace(/\/$/, "");
      l.push(`${h}?username=${t}`);
    }
    for (const h of l)
      try {
        const a = await H(h, () => z(h, o, 2));
        if (a)
          return Ce(a, e);
      } catch (a) {
        if (a.name === "AbortError") throw a;
        if (a.message.includes("404"))
          continue;
        if (h === l[l.length - 1])
          break;
      }
    try {
      return await B(e, Z, o);
    } catch (h) {
      throw h.name === "AbortError", h;
    }
  } else
    return B(e, r, o);
}
async function B(e, r, o) {
  const t = r.replace(/\/$/, ""), n = encodeURIComponent(e), [d, l, h] = await Promise.all([
    H(`${t}/userProfile/${n}`, () => z(`${t}/userProfile/${n}`, o)),
    H(`${t}/${n}/solved`, () => z(`${t}/${n}/solved`, o).catch(() => null)),
    H(`${t}/${n}/contest`, () => z(`${t}/${n}/contest`, o).catch(() => null))
  ]);
  if (!d || d.totalSolved === void 0 && !l)
    throw new Error(`Username "${e}" not found.`);
  return { profile: d, solved: l, contest: h };
}
function Ce(e, r) {
  if (e.profile && e.contest)
    return e;
  if (e.totalSolved !== void 0 || e.easySolved !== void 0) {
    const o = {
      totalSolved: e.totalSolved,
      easySolved: e.easySolved,
      mediumSolved: e.mediumSolved,
      hardSolved: e.hardSolved,
      totalEasy: e.totalEasy,
      totalMedium: e.totalMedium,
      totalHard: e.totalHard,
      totalQuestions: e.totalQuestions,
      ranking: e.ranking,
      totalSubmissions: e.totalSubmissions
    }, t = e.solved || {
      solvedProblem: e.totalSolved,
      easySolved: e.easySolved,
      mediumSolved: e.mediumSolved,
      hardSolved: e.hardSolved,
      totalSubmissionNum: e.totalSubmissionNum || e.totalSubmissions,
      acSubmissionNum: e.acSubmissionNum
    }, n = e.contest || {
      contestRating: e.contestRating,
      contestGlobalRanking: e.contestGlobalRanking,
      contestTopPercentage: e.contestTopPercentage,
      contestAttend: e.contestAttend,
      contestParticipation: e.contestParticipation || e.contestHistory || []
    };
    return { profile: o, solved: t, contest: n };
  }
  return { profile: e, solved: null, contest: null };
}
function De({
  username: e,
  handle: r,
  title: o = "LeetCode",
  showRank: t = !0,
  apiBase: n = xe,
  cacheTTL: d = ee,
  className: l = "",
  style: h
}) {
  const a = e || r, [y, g] = le({ status: "loading" });
  ne(() => {
    ve();
  }, []), ne(() => {
    if (!a) {
      g({ status: "error", error: "No LeetCode username provided." });
      return;
    }
    const x = new AbortController(), { signal: J } = x, oe = Se(n, a);
    if (oe) {
      g({ status: "ready", ...oe, fromCache: !0 });
      return;
    }
    const K = be(n, a);
    if (K) {
      g({ status: "ready", ...K, fromCache: !0 }), q(n, a, K);
      return;
    }
    return g({ status: "loading" }), (async () => {
      try {
        const N = await ke(a, n, J);
        q(n, a, N), we(n, a, N), J.aborted || g({ status: "ready", ...N });
      } catch (N) {
        if (N.name === "AbortError") return;
        const ce = j.get(W(n, a));
        if (ce) {
          g({ status: "ready", ...ce.data, fromCache: !0, stale: !0 });
          return;
        }
        try {
          const E = typeof localStorage < "u" && localStorage.getItem(te(n, a));
          if (E) {
            const Q = JSON.parse(E);
            if (Q && Q.data) {
              g({ status: "ready", ...Q.data, fromCache: !0, stale: !0 });
              return;
            }
          }
        } catch {
        }
        if (n !== Z && N.message.includes("429"))
          try {
            const E = await B(a, Z, J);
            q(n, a, E), g({ status: "ready", ...E, fromCache: !1 });
            return;
          } catch {
          }
        g({
          status: "error",
          error: N.message.includes("429") ? "LeetCode API rate limited (429). Please wait a minute and refresh. This is from the shared proxy (120 req/hour). Self-host the proxy to avoid this – see README." : N.message || "Failed to load LeetCode data."
        });
      }
    })(), () => x.abort();
  }, [a, n, d]);
  const w = `lcsc-card ${l}`.trim(), m = `https://leetcode.com/u/${encodeURIComponent(a || "")}/`;
  if (y.status === "loading")
    return /* @__PURE__ */ s("div", { className: w, style: h, children: [
      /* @__PURE__ */ c(V, { title: o, handle: a, profileUrl: m }),
      /* @__PURE__ */ c("div", { className: "lcsc-message", children: "Loading LeetCode stats…" })
    ] });
  if (y.status === "error")
    return /* @__PURE__ */ s("div", { className: w, style: h, children: [
      /* @__PURE__ */ c(V, { title: o, handle: a, profileUrl: m }),
      /* @__PURE__ */ s("div", { className: "lcsc-message lcsc-error", children: [
        y.error,
        /* @__PURE__ */ s("div", { style: { marginTop: "0.75rem", fontSize: "0.8rem", color: "var(--lcsc-muted)" }, children: [
          "Tip: Rate limits are per-IP on the shared proxy. Wait 60s, or self-host ",
          /* @__PURE__ */ c("code", { children: "/api/leetcode" }),
          " (Netlify Function) – see README."
        ] })
      ] })
    ] });
  const { profile: i, solved: u, contest: f } = y, v = i.totalSolved ?? (u == null ? void 0 : u.solvedProblem) ?? 0, b = i.easySolved ?? (u == null ? void 0 : u.easySolved) ?? 0, R = i.mediumSolved ?? (u == null ? void 0 : u.mediumSolved) ?? 0, A = i.hardSolved ?? (u == null ? void 0 : u.hardSolved) ?? 0, U = i.totalEasy ?? 961, L = i.totalMedium ?? 2105, k = i.totalHard ?? 967, F = i.ranking ?? null, $ = (u == null ? void 0 : u.totalSubmissionNum) || i.totalSubmissions || i.totalSubmissionNum || [], T = (u == null ? void 0 : u.acSubmissionNum) || i.acSubmissionNum || [], S = Array.isArray($) ? $.find((x) => x.difficulty === "All") : null, P = (S == null ? void 0 : S.count) ?? i.attempted ?? v, p = (S == null ? void 0 : S.submissions) ?? i.totalSubmissionsCount ?? 0, C = Array.isArray(T) ? T.find((x) => x.difficulty === "All") : null, I = (C == null ? void 0 : C.submissions) ?? i.acSubmissionsCount ?? 0, me = p ? Math.round(I / p * 100) : i.acceptance ?? 0, _ = (f == null ? void 0 : f.contestRating) ?? i.contestRating ?? 0, O = Math.round(_), G = (f == null ? void 0 : f.contestTopPercentage) ?? i.contestTopPercentage ?? null;
  (f == null ? void 0 : f.contestAttend) ?? (f == null ? void 0 : f.attendedContestsCount) ?? i.contestAttend;
  const Y = ((f == null ? void 0 : f.contestParticipation) || (f == null ? void 0 : f.contestHistory) || i.contestHistory || []).filter((x) => x.attended !== !1), ue = Y.length ? Math.max(_, ...Y.map((x) => x.rating)) : _, fe = Math.round(ue), he = [
    { label: "Easy", count: b, total: U, color: X("Easy") },
    { label: "Medium", count: R, total: L, color: X("Medium") },
    { label: "Hard", count: A, total: k, color: X("Hard") }
  ];
  return /* @__PURE__ */ s("a", { className: w, style: h, href: m, target: "_blank", rel: "noopener noreferrer", children: [
    /* @__PURE__ */ c(V, { title: o, handle: a }),
    /* @__PURE__ */ s("div", { className: "lcsc-body", children: [
      /* @__PURE__ */ s("section", { className: "lcsc-section lcsc-section--attempts", children: [
        /* @__PURE__ */ s("div", { className: "lcsc-stat", children: [
          /* @__PURE__ */ c("span", { className: "lcsc-stat-value", children: P }),
          /* @__PURE__ */ c("span", { className: "lcsc-stat-label", children: "Attempted" })
        ] }),
        /* @__PURE__ */ s("div", { className: "lcsc-stat", children: [
          /* @__PURE__ */ c("span", { className: "lcsc-stat-value", children: v }),
          /* @__PURE__ */ c("span", { className: "lcsc-stat-label", children: "Solved" })
        ] }),
        /* @__PURE__ */ s("div", { className: "lcsc-stat", children: [
          /* @__PURE__ */ s("span", { className: "lcsc-stat-value", children: [
            me,
            "%"
          ] }),
          /* @__PURE__ */ c("span", { className: "lcsc-stat-label", children: "Acceptance" })
        ] })
      ] }),
      /* @__PURE__ */ s("section", { className: "lcsc-section", children: [
        /* @__PURE__ */ c("div", { className: "lcsc-section-title", children: "Solved by Difficulty" }),
        /* @__PURE__ */ c($e, { buckets: he })
      ] }),
      /* @__PURE__ */ s("section", { className: "lcsc-section lcsc-section--graph", children: [
        /* @__PURE__ */ c("div", { className: "lcsc-section-title", children: "Contest Rating" }),
        /* @__PURE__ */ s("div", { className: "lcsc-rating-grid", children: [
          /* @__PURE__ */ s("div", { className: "lcsc-stat", children: [
            /* @__PURE__ */ c("span", { className: "lcsc-stat-value", children: O || "—" }),
            /* @__PURE__ */ s("span", { className: "lcsc-stat-label", children: [
              "Current",
              t && G != null && /* @__PURE__ */ s(re, { children: [
                " · ",
                /* @__PURE__ */ s("span", { style: { color: M(O) }, children: [
                  "Top ",
                  G,
                  "%"
                ] })
              ] }),
              t && G == null && F && /* @__PURE__ */ s(re, { children: [
                " · ",
                /* @__PURE__ */ s("span", { style: { color: M(O) }, children: [
                  "#",
                  F
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ s("div", { className: "lcsc-stat", children: [
            /* @__PURE__ */ c("span", { className: "lcsc-stat-value", children: fe || "—" }),
            /* @__PURE__ */ c("span", { className: "lcsc-stat-label", children: "Max" })
          ] })
        ] }),
        /* @__PURE__ */ c(Ae, { history: Y })
      ] })
    ] })
  ] });
}
function $e({ buckets: e }) {
  const r = Math.max(1, ...e.map((t) => t.count));
  return e.reduce((t, n) => t + n.count, 0) === 0 ? /* @__PURE__ */ c("div", { className: "lcsc-dist-empty", children: "No problems solved yet." }) : /* @__PURE__ */ c("div", { className: "lcsc-dist", children: e.map((t) => /* @__PURE__ */ s("div", { className: "lcsc-dist-row", children: [
    /* @__PURE__ */ c("span", { className: "lcsc-dist-label", style: { color: t.color }, children: t.label }),
    /* @__PURE__ */ c("span", { className: "lcsc-dist-track", children: /* @__PURE__ */ c("span", { className: "lcsc-dist-fill", style: { width: `${t.count / r * 100}%`, background: t.color } }) }),
    /* @__PURE__ */ c("span", { className: "lcsc-dist-count", children: t.count }),
    t.total ? /* @__PURE__ */ s("span", { className: "lcsc-dist-total", children: [
      "/ ",
      t.total
    ] }) : null
  ] }, t.label)) });
}
function V({ title: e, handle: r, profileUrl: o }) {
  const t = /* @__PURE__ */ s("div", { className: "lcsc-header", children: [
    /* @__PURE__ */ s("span", { className: "lcsc-title", children: [
      /* @__PURE__ */ c(Me, {}),
      e
    ] }),
    r && /* @__PURE__ */ c("span", { className: "lcsc-handle", children: r })
  ] });
  return o ? /* @__PURE__ */ c("a", { className: "lcsc-header-link", href: o, target: "_blank", rel: "noopener noreferrer", children: t }) : t;
}
function Me() {
  return /* @__PURE__ */ s("svg", { className: "lcsc-logo", width: "20", height: "20", viewBox: "0 0 24 24", "aria-hidden": "true", fill: "none", children: [
    /* @__PURE__ */ c("path", { d: "M8 6 L3 12 L8 18", stroke: "#282828", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }),
    /* @__PURE__ */ c("path", { d: "M13.5 4 L10.5 20", stroke: "#FFA116", strokeWidth: "2.2", strokeLinecap: "round" }),
    /* @__PURE__ */ c("path", { d: "M16 6 L21 12 L16 18", stroke: "#282828", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" })
  ] });
}
function Ae({ history: e }) {
  var g, w;
  const t = { top: 10, right: 8, bottom: 10, left: 8 }, [n, d] = le(null), l = pe(() => {
    if (!e || e.length === 0) return null;
    const m = e.map((p) => p.rating), i = Math.min(...m), u = Math.max(...m), f = Math.floor((i - 100) / 100) * 100, v = Math.ceil((u + 100) / 100) * 100, b = v - f || 1, R = 400 - t.left - t.right, A = 150 - t.top - t.bottom, U = (p) => t.left + (e.length === 1 ? R / 2 : p / (e.length - 1) * R), L = (p) => t.top + A - (p - f) / b * A, k = e.map((p, C) => {
      const I = C === 0 ? 1500 : e[C - 1].rating;
      return { x: U(C), y: L(p.rating), r: p.rating, delta: p.rating - I, oldRating: I };
    }), F = k.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" "), $ = t.top + A, T = `${k[0].x.toFixed(1)},${$.toFixed(1)} ${F} ${k[k.length - 1].x.toFixed(1)},${$.toFixed(1)}`, S = Math.max(100, Math.ceil(b / 4 / 100) * 100), P = [];
    for (let p = f; p <= v; p += S) P.push({ value: p, top: L(p) / 150 * 100 });
    return { lo: f, hi: v, points: k, line: F, area: T, y: L, baseY: $, ticks: P };
  }, [e]);
  if (!l) return /* @__PURE__ */ c("div", { className: "lcsc-graph-empty", children: "No rated contests yet." });
  const h = [{ from: 0, to: 1200, color: "#cccccc" }, { from: 1200, to: 1400, color: "#77ff77" }, { from: 1400, to: 1600, color: "#77ddbb" }, { from: 1600, to: 1900, color: "#aaaaff" }, { from: 1900, to: 2100, color: "#ff88ff" }, { from: 2100, to: 2400, color: "#ffcc88" }, { from: 2400, to: 4e3, color: "#ff7777" }], a = e[0], y = e[e.length - 1];
  return /* @__PURE__ */ s("div", { className: "lcsc-graph-wrap", children: [
    /* @__PURE__ */ s("div", { className: "lcsc-graph-plot", children: [
      /* @__PURE__ */ c("div", { className: "lcsc-graph-axis", "aria-hidden": "true", children: l.ticks.map((m) => /* @__PURE__ */ c("span", { style: { top: `${m.top}%` }, children: m.value }, m.value)) }),
      /* @__PURE__ */ s("div", { className: "lcsc-graph-svg-wrap", children: [
        /* @__PURE__ */ s("svg", { className: "lcsc-graph", viewBox: "0 0 400 150", preserveAspectRatio: "none", role: "img", "aria-label": "LeetCode contest rating history", children: [
          /* @__PURE__ */ c("defs", { children: /* @__PURE__ */ s("linearGradient", { id: "lcsc-area", x1: "0", y1: "0", x2: "0", y2: "1", children: [
            /* @__PURE__ */ c("stop", { offset: "0%", stopColor: "var(--lcsc-line)", stopOpacity: "0.35" }),
            /* @__PURE__ */ c("stop", { offset: "100%", stopColor: "var(--lcsc-line)", stopOpacity: "0" })
          ] }) }),
          h.map((m, i) => {
            const u = Math.min(l.hi, m.to), f = Math.max(l.lo, m.from);
            if (u <= f) return null;
            const v = l.y(u), b = l.y(f);
            return /* @__PURE__ */ c("rect", { x: 0, y: v, width: 400, height: Math.max(0, b - v), fill: m.color, opacity: "0.28" }, i);
          }),
          /* @__PURE__ */ c("polygon", { points: l.area, fill: "url(#lcsc-area)" }),
          l.points.map((m, i) => /* @__PURE__ */ c("line", { x1: m.x, y1: m.y, x2: m.x, y2: l.baseY, stroke: M(m.r), strokeWidth: "1", strokeOpacity: "0.28", vectorEffect: "non-scaling-stroke" }, `stem-${i}`)),
          /* @__PURE__ */ c("polyline", { points: l.line, fill: "none", stroke: "var(--lcsc-line)", strokeWidth: "2", strokeLinejoin: "round", strokeLinecap: "round", vectorEffect: "non-scaling-stroke" }),
          l.points.map((m, i) => /* @__PURE__ */ c("circle", { cx: m.x, cy: m.y, r: n === i ? "5" : "3.4", fill: M(m.r), stroke: "#fff", strokeWidth: "1.5", vectorEffect: "non-scaling-stroke" }, `pt-${i}`)),
          l.points.map((m, i) => /* @__PURE__ */ c("circle", { cx: m.x, cy: m.y, r: "9", fill: "transparent", style: { cursor: "pointer" }, onMouseEnter: () => d(i), onMouseLeave: () => d((u) => u === i ? null : u) }, `hit-${i}`))
        ] }),
        n != null && e[n] && /* @__PURE__ */ c(Le, { entry: e[n], oldRating: l.points[n].oldRating, newRating: l.points[n].r, delta: l.points[n].delta, leftPct: l.points[n].x / 400 * 100, topPct: l.points[n].y / 150 * 100 })
      ] })
    ] }),
    /* @__PURE__ */ s("div", { className: "lcsc-graph-labels", children: [
      /* @__PURE__ */ c("span", { children: ae(((g = a.contest) == null ? void 0 : g.startTime) || a.startTime) }),
      /* @__PURE__ */ s("span", { className: "lcsc-graph-contests", children: [
        e.length,
        " contests"
      ] }),
      /* @__PURE__ */ c("span", { children: ae(((w = y.contest) == null ? void 0 : w.startTime) || y.startTime) })
    ] })
  ] });
}
function Le({ entry: e, oldRating: r, newRating: o, delta: t, leftPct: n, topPct: d }) {
  var v, b;
  const l = t >= 0, h = d < 38, a = n < 22 ? "left" : n > 78 ? "right" : "center", y = a === "left" ? "0" : a === "right" ? "-100%" : "-50%", g = h ? "12px" : "calc(-100% - 12px)", w = ((v = e.contest) == null ? void 0 : v.title) || e.contestTitle || "Contest", m = ((b = e.contest) == null ? void 0 : b.startTime) || e.startTime, i = e.ranking, u = e.problemsSolved, f = e.totalProblems;
  return /* @__PURE__ */ s("div", { className: "lcsc-tip", style: { left: `${n}%`, top: `${d}%`, transform: `translate(${y}, ${g})` }, children: [
    /* @__PURE__ */ c("div", { className: "lcsc-tip-title", children: w }),
    /* @__PURE__ */ s("div", { className: "lcsc-tip-row", children: [
      /* @__PURE__ */ c("span", { children: "Rating" }),
      /* @__PURE__ */ s("span", { children: [
        Math.round(r),
        " → ",
        /* @__PURE__ */ c("strong", { style: { color: M(o) }, children: Math.round(o) }),
        " ",
        /* @__PURE__ */ s("span", { className: l ? "lcsc-tip-up" : "lcsc-tip-down", children: [
          "(",
          l ? "+" : "",
          Math.round(t),
          ")"
        ] })
      ] })
    ] }),
    i != null && /* @__PURE__ */ s("div", { className: "lcsc-tip-row", children: [
      /* @__PURE__ */ c("span", { children: "Rank" }),
      /* @__PURE__ */ s("span", { children: [
        "#",
        i
      ] })
    ] }),
    u != null && /* @__PURE__ */ s("div", { className: "lcsc-tip-row", children: [
      /* @__PURE__ */ c("span", { children: "Solved" }),
      /* @__PURE__ */ s("span", { children: [
        u,
        "/",
        f || 4
      ] })
    ] }),
    m && /* @__PURE__ */ s("div", { className: "lcsc-tip-row", children: [
      /* @__PURE__ */ c("span", { children: "Date" }),
      /* @__PURE__ */ c("span", { children: Fe(m) })
    ] })
  ] });
}
function ae(e) {
  return e ? new Date(e * 1e3).toLocaleDateString(void 0, { month: "short", year: "numeric" }) : "";
}
function Fe(e) {
  return e ? new Date(e * 1e3).toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric" }) : "";
}
export {
  De as LeetcodeCard,
  De as default,
  X as difficultyColor,
  Ie as difficultyList,
  Te as rankColor,
  Pe as rankFromRating,
  M as ratingColor,
  ye as ratingTierName
};
//# sourceMappingURL=leetcode-stats-card.js.map
