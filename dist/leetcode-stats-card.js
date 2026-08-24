import { jsxs as a, jsx as s, Fragment as oe } from "react/jsx-runtime";
import { useState as de, useEffect as ae, useMemo as ve } from "react";
const le = "lcsc-styles", xe = `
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
function we() {
  if (typeof document > "u" || document.getElementById(le)) return;
  const e = document.createElement("style");
  e.id = le, e.textContent = xe, document.head.appendChild(e);
}
const me = [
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
function be(e) {
  const r = Number(e) || 0;
  for (const n of me)
    if (r >= n.min) return n.color;
  return "#808080";
}
const De = be;
function Se(e) {
  const r = Number(e) || 0;
  for (const n of me)
    if (r >= n.min) return n.name;
  return "Unrated";
}
const He = Se, ue = [
  { key: "Easy", color: "#00B8A3" },
  { key: "Medium", color: "#FFC01E" },
  { key: "Hard", color: "#FF375F" }
];
function Z(e) {
  const r = String(e || "").toLowerCase(), n = ue.find((t) => t.key.toLowerCase() === r);
  return n ? n.color : "#808080";
}
function Oe() {
  return [...ue];
}
const Ae = "data:image/png;base64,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", Ne = "https://alfa-leetcode-api.onrender.com", G = [], _ = 5 * 60 * 1e3;
function Ce(e) {
  return e.startsWith("/") || e.includes("workers.dev") || e.includes("/api/leetcode") || e.includes("vercel.app") || e.endsWith(".netlify/functions/leetcode");
}
const H = /* @__PURE__ */ new Map(), D = /* @__PURE__ */ new Map();
function O(e, r) {
  return `${e}::${r.toLowerCase()}`;
}
function ee(e, r) {
  return `lcsc-cache-v2:${O(e, r)}`;
}
function Fe(e, r) {
  try {
    if (typeof localStorage > "u") return null;
    const n = localStorage.getItem(ee(e, r));
    if (!n) return null;
    const t = JSON.parse(n);
    return !t || !t.timestamp || !t.data || Date.now() - t.timestamp > _ ? null : t.data;
  } catch {
    return null;
  }
}
function Me(e, r, n) {
  try {
    if (typeof localStorage > "u") return;
    localStorage.setItem(
      ee(e, r),
      JSON.stringify({ timestamp: Date.now(), data: n })
    );
  } catch {
  }
}
function Ee(e, r) {
  const n = O(e, r), t = H.get(n);
  return t ? Date.now() - t.timestamp > _ ? (H.delete(n), null) : t.data : null;
}
function q(e, r, n) {
  H.set(O(e, r), { data: n, timestamp: Date.now() });
}
async function ke(e, r, n = 3) {
  let t;
  for (let c = 0; c <= n; c++)
    try {
      const i = await fetch(e, { signal: r });
      if (i.status === 429) {
        const h = i.headers.get("Retry-After") || i.headers.get("retry-after"), l = h ? Math.min(parseInt(h, 10) * 1e3, 1e4) : Math.min(1e3 * Math.pow(2, c), 8e3);
        if (c < n) {
          await new Promise((o) => setTimeout(o, l));
          continue;
        }
        throw new Error(`LeetCode API error 429 (rate limited). Retrying in ${Math.round(l / 1e3)}s…`);
      }
      if (!i.ok) {
        let h = `LeetCode API error ${i.status}`;
        try {
          const l = await i.clone().json();
          l && l.error ? h += `: ${l.error}` : l && l.message && (h += `: ${l.message}`);
        } catch {
        }
        throw new Error(h);
      }
      const m = await i.json();
      if (m && m.error) throw new Error(m.error);
      return m;
    } catch (i) {
      if (i.name === "AbortError") throw i;
      if (t = i, c < n && i.message.includes("429"))
        continue;
      if (c < n && (i.message.includes("Failed to fetch") || i.message.includes("Network"))) {
        await new Promise((m) => setTimeout(m, 1e3 * (c + 1)));
        continue;
      }
      if (c === n) break;
    }
  throw t;
}
async function E(e, r, n = 3) {
  return ke(e, r, n);
}
function k(e, r) {
  if (D.has(e)) return D.get(e);
  const n = r().finally(() => D.delete(e));
  return D.set(e, n), n;
}
async function Re(e, r, n, t = G) {
  const c = encodeURIComponent(e);
  async function i() {
    let h;
    for (const l of t)
      if (l && !l.includes("cors-anywhere"))
        try {
          if (l.includes("alfa-leetcode-api") || l.includes("leetcode-stats-api"))
            return await V(e, l, n);
          {
            const g = l.includes("?") ? `${l}&username=${c}` : `${l.replace(/\/$/, "")}?username=${c}`, d = await k(g, () => E(g, n, 2));
            return B(d, e);
          }
        } catch (o) {
          if (o.name === "AbortError") throw o;
          h = o;
          continue;
        }
    throw h || new Error("All fallback APIs failed");
  }
  if (Ce(r)) {
    const h = r.includes("?") ? `${r}&username=${c}` : r.endsWith("/") ? `${r}${c}` : r.includes("/api/leetcode") ? `${r}?username=${c}` : `${r}/${c}`, l = [h];
    if (!h.includes("?username=")) {
      const o = r.replace(/\/$/, "");
      l.push(`${o}?username=${c}`);
    }
    for (const o of l)
      try {
        const g = await k(o, () => E(o, n, 2));
        if (g)
          return B(g, e);
      } catch (g) {
        if (g.name === "AbortError") throw g;
        if (g.message.includes("404"))
          continue;
        if (o === l[l.length - 1])
          break;
      }
    if (t && t.length)
      try {
        return await i();
      } catch (o) {
        throw o.name === "AbortError", o;
      }
    throw new Error(`Failed to load from ${r}`);
  } else
    return V(e, r, n);
}
async function V(e, r, n) {
  const t = r.replace(/\/$/, ""), c = encodeURIComponent(e), [i, m, h] = await Promise.all([
    k(`${t}/userProfile/${c}`, () => E(`${t}/userProfile/${c}`, n)),
    k(`${t}/${c}/solved`, () => E(`${t}/${c}/solved`, n).catch(() => null)),
    k(`${t}/${c}/contest`, () => E(`${t}/${c}/contest`, n).catch(() => null))
  ]);
  if (!i || i.totalSolved === void 0 && !m)
    throw new Error(`Username "${e}" not found.`);
  return { profile: i, solved: m, contest: h };
}
function B(e, r) {
  if (e.profile && e.contest)
    return e;
  if (e.totalSolved !== void 0 || e.easySolved !== void 0) {
    const n = {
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
    }, c = e.contest || {
      contestRating: e.contestRating,
      contestGlobalRanking: e.contestGlobalRanking,
      contestTopPercentage: e.contestTopPercentage,
      contestAttend: e.contestAttend,
      contestParticipation: e.contestParticipation || e.contestHistory || []
    };
    return { profile: n, solved: t, contest: c };
  }
  return { profile: e, solved: null, contest: null };
}
function Ye({
  username: e,
  handle: r,
  title: n = "LeetCode",
  showRank: t = !0,
  apiBase: c = Ne,
  fallbackApiBases: i = G,
  cacheTTL: m = _,
  className: h = "",
  style: l
}) {
  const o = e || r, [g, d] = de({ status: "loading" });
  ae(() => {
    we();
  }, []), ae(() => {
    if (!o) {
      d({ status: "error", error: "No LeetCode username provided." });
      return;
    }
    const w = new AbortController(), { signal: $ } = w, te = Ee(c, o);
    if (te) {
      d({ status: "ready", ...te, fromCache: !0 });
      return;
    }
    const J = Fe(c, o);
    if (J) {
      d({ status: "ready", ...J, fromCache: !0 }), q(c, o, J);
      return;
    }
    return d({ status: "loading" }), (async () => {
      try {
        const S = await Re(o, c, $, i);
        q(c, o, S), Me(c, o, S), $.aborted || d({ status: "ready", ...S });
      } catch (S) {
        if (S.name === "AbortError") return;
        const ce = H.get(O(c, o));
        if (ce) {
          d({ status: "ready", ...ce.data, fromCache: !0, stale: !0 });
          return;
        }
        try {
          const W = typeof localStorage < "u" && localStorage.getItem(ee(c, o));
          if (W) {
            const C = JSON.parse(W);
            if (C && C.data) {
              d({ status: "ready", ...C.data, fromCache: !0, stale: !0 });
              return;
            }
          }
        } catch {
        }
        if (S.message.includes("429") || S.message.includes("404"))
          try {
            const W = Array.isArray(i) ? i : G;
            let C;
            for (const K of W)
              try {
                const re = K.includes("alfa-leetcode-api") ? await V(o, K, $) : await (async () => {
                  const se = `${K.replace(/\/$/, "")}?username=${encodeURIComponent(o)}`, ye = await k(se, () => E(se, $, 2));
                  return B(ye, o);
                })();
                q(c, o, re), d({ status: "ready", ...re, fromCache: !1 });
                return;
              } catch (ne) {
                C = ne;
                continue;
              }
            if (C) throw C;
          } catch {
          }
        d({
          status: "error",
          error: S.message.includes("429") ? "LeetCode API rate limited (429). Please wait a minute and refresh. This is from the shared proxy (120 req/hour). Self-host the proxy to avoid this – see README." : S.message || "Failed to load LeetCode data."
        });
      }
    })(), () => w.abort();
  }, [o, c, m, JSON.stringify(i)]);
  const v = `lcsc-card ${h}`.trim(), x = `https://leetcode.com/u/${encodeURIComponent(o || "")}/`;
  if (g.status === "loading")
    return /* @__PURE__ */ a("div", { className: v, style: l, children: [
      /* @__PURE__ */ s(j, { title: n, handle: o, profileUrl: x }),
      /* @__PURE__ */ s("div", { className: "lcsc-message", children: "Loading LeetCode stats…" })
    ] });
  if (g.status === "error")
    return /* @__PURE__ */ a("div", { className: v, style: l, children: [
      /* @__PURE__ */ s(j, { title: n, handle: o, profileUrl: x }),
      /* @__PURE__ */ a("div", { className: "lcsc-message lcsc-error", children: [
        g.error,
        /* @__PURE__ */ a("div", { style: { marginTop: "0.75rem", fontSize: "0.8rem", color: "var(--lcsc-muted)" }, children: [
          "Tip: Rate limits are per-IP on the shared proxy. Wait 60s, or self-host ",
          /* @__PURE__ */ s("code", { children: "/api/leetcode" }),
          " (Netlify Function) – see README."
        ] })
      ] })
    ] });
  const { profile: p, solved: u, contest: f } = g, b = p.totalSolved ?? (u == null ? void 0 : u.solvedProblem) ?? 0, R = p.easySolved ?? (u == null ? void 0 : u.easySolved) ?? 0, Y = p.mediumSolved ?? (u == null ? void 0 : u.mediumSolved) ?? 0, L = p.hardSolved ?? (u == null ? void 0 : u.hardSolved) ?? 0, A = p.ranking ?? null, I = (u == null ? void 0 : u.totalSubmissionNum) || p.totalSubmissions || p.totalSubmissionNum || [], F = (u == null ? void 0 : u.acSubmissionNum) || p.acSubmissionNum || [], T = Array.isArray(I) ? I.find((w) => w.difficulty === "All") : null, U = (T == null ? void 0 : T.count) ?? p.attempted ?? b, M = Array.isArray(F) ? F.find((w) => w.difficulty === "All") : null, y = (M == null ? void 0 : M.count) ?? b, N = U ? y / U * 100 : 0, P = Number.isInteger(N) ? N : Number(N.toFixed(1)), z = (f == null ? void 0 : f.contestRating) ?? p.contestRating ?? 0, fe = Math.round(z), X = (f == null ? void 0 : f.contestTopPercentage) ?? p.contestTopPercentage ?? null;
  (f == null ? void 0 : f.contestAttend) ?? (f == null ? void 0 : f.attendedContestsCount) ?? p.contestAttend;
  const Q = ((f == null ? void 0 : f.contestParticipation) || (f == null ? void 0 : f.contestHistory) || p.contestHistory || []).filter((w) => w.attended !== !1), he = Q.length ? Math.max(z, ...Q.map((w) => w.rating)) : z, pe = Math.round(he), ge = [
    { label: "Easy", count: R, color: Z("Easy") },
    { label: "Medium", count: Y, color: Z("Medium") },
    { label: "Hard", count: L, color: Z("Hard") }
  ];
  return /* @__PURE__ */ a("a", { className: v, style: l, href: x, target: "_blank", rel: "noopener noreferrer", children: [
    /* @__PURE__ */ s(j, { title: n, handle: o }),
    /* @__PURE__ */ a("div", { className: "lcsc-body", children: [
      /* @__PURE__ */ a("section", { className: "lcsc-section lcsc-section--attempts", children: [
        /* @__PURE__ */ a("div", { className: "lcsc-stat", children: [
          /* @__PURE__ */ s("span", { className: "lcsc-stat-value", children: U }),
          /* @__PURE__ */ s("span", { className: "lcsc-stat-label", children: "Attempted" })
        ] }),
        /* @__PURE__ */ a("div", { className: "lcsc-stat", children: [
          /* @__PURE__ */ s("span", { className: "lcsc-stat-value", children: b }),
          /* @__PURE__ */ s("span", { className: "lcsc-stat-label", children: "Solved" })
        ] }),
        /* @__PURE__ */ a("div", { className: "lcsc-stat", children: [
          /* @__PURE__ */ a("span", { className: "lcsc-stat-value", children: [
            P,
            "%"
          ] }),
          /* @__PURE__ */ s("span", { className: "lcsc-stat-label", children: "Acceptance" })
        ] })
      ] }),
      /* @__PURE__ */ a("section", { className: "lcsc-section", children: [
        /* @__PURE__ */ s("div", { className: "lcsc-section-title", children: "Solved by Difficulty" }),
        /* @__PURE__ */ s(Le, { buckets: ge })
      ] }),
      /* @__PURE__ */ a("section", { className: "lcsc-section lcsc-section--graph", children: [
        /* @__PURE__ */ s("div", { className: "lcsc-section-title", children: "Contest Rating" }),
        /* @__PURE__ */ a("div", { className: "lcsc-rating-grid", children: [
          /* @__PURE__ */ a("div", { className: "lcsc-stat", children: [
            /* @__PURE__ */ s("span", { className: "lcsc-stat-value", children: fe || "—" }),
            /* @__PURE__ */ a("span", { className: "lcsc-stat-label", children: [
              "Current",
              t && X != null && /* @__PURE__ */ a(oe, { children: [
                " · ",
                /* @__PURE__ */ a("span", { style: { color: "var(--lcsc-line)" }, children: [
                  "Top ",
                  X,
                  "%"
                ] })
              ] }),
              t && X == null && A && /* @__PURE__ */ a(oe, { children: [
                " · ",
                /* @__PURE__ */ a("span", { style: { color: "var(--lcsc-line)" }, children: [
                  "#",
                  A
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ a("div", { className: "lcsc-stat", children: [
            /* @__PURE__ */ s("span", { className: "lcsc-stat-value", children: pe || "—" }),
            /* @__PURE__ */ s("span", { className: "lcsc-stat-label", children: "Max" })
          ] })
        ] }),
        /* @__PURE__ */ s(Te, { history: Q })
      ] })
    ] })
  ] });
}
function Le({ buckets: e }) {
  const r = Math.max(1, ...e.map((t) => t.count));
  return e.reduce((t, c) => t + c.count, 0) === 0 ? /* @__PURE__ */ s("div", { className: "lcsc-dist-empty", children: "No problems solved yet." }) : /* @__PURE__ */ s("div", { className: "lcsc-dist", children: e.map((t) => /* @__PURE__ */ a("div", { className: "lcsc-dist-row", children: [
    /* @__PURE__ */ s("span", { className: "lcsc-dist-label", style: { color: t.color }, children: t.label }),
    /* @__PURE__ */ s("span", { className: "lcsc-dist-track", children: /* @__PURE__ */ s("span", { className: "lcsc-dist-fill", style: { width: `${t.count / r * 100}%`, background: t.color } }) }),
    /* @__PURE__ */ s("span", { className: "lcsc-dist-count", children: t.count })
  ] }, t.label)) });
}
function j({ title: e, handle: r, profileUrl: n }) {
  const t = /* @__PURE__ */ a("div", { className: "lcsc-header", children: [
    /* @__PURE__ */ a("span", { className: "lcsc-title", children: [
      /* @__PURE__ */ s(Ie, {}),
      e
    ] }),
    r && /* @__PURE__ */ s("span", { className: "lcsc-handle", children: r })
  ] });
  return n ? /* @__PURE__ */ s("a", { className: "lcsc-header-link", href: n, target: "_blank", rel: "noopener noreferrer", children: t }) : t;
}
function Ie() {
  return /* @__PURE__ */ s("img", { className: "lcsc-logo", src: Ae, width: "17", height: "20", alt: "", "aria-hidden": "true" });
}
function Te({ history: e }) {
  var o, g;
  const t = { top: 10, right: 8, bottom: 10, left: 8 }, [c, i] = de(null), m = ve(() => {
    if (!e || e.length === 0) return null;
    const d = e.map((y) => y.rating), v = Math.min(...d), x = Math.max(...d), p = Math.floor((v - 100) / 100) * 100, u = Math.ceil((x + 100) / 100) * 100, f = u - p || 1, b = 400 - t.left - t.right, R = 150 - t.top - t.bottom, Y = (y) => t.left + (e.length === 1 ? b / 2 : y / (e.length - 1) * b), L = (y) => t.top + R - (y - p) / f * R, A = e.map((y, N) => {
      const P = N === 0 ? 1500 : e[N - 1].rating;
      return { x: Y(N), y: L(y.rating), r: y.rating, delta: y.rating - P, oldRating: P };
    }), I = A.map((y) => `${y.x.toFixed(1)},${y.y.toFixed(1)}`).join(" "), F = t.top + R, T = `${A[0].x.toFixed(1)},${F.toFixed(1)} ${I} ${A[A.length - 1].x.toFixed(1)},${F.toFixed(1)}`, U = Math.max(100, Math.ceil(f / 4 / 100) * 100), M = [];
    for (let y = p; y <= u; y += U) M.push({ value: y, top: L(y) / 150 * 100 });
    return { lo: p, hi: u, points: A, line: I, area: T, y: L, baseY: F, ticks: M };
  }, [e]);
  if (!m) return /* @__PURE__ */ s("div", { className: "lcsc-graph-empty", children: "No rated contests yet." });
  const h = e[0], l = e[e.length - 1];
  return /* @__PURE__ */ a("div", { className: "lcsc-graph-wrap", children: [
    /* @__PURE__ */ a("div", { className: "lcsc-graph-plot", children: [
      /* @__PURE__ */ s("div", { className: "lcsc-graph-axis", "aria-hidden": "true", children: m.ticks.map((d) => /* @__PURE__ */ s("span", { style: { top: `${d.top}%` }, children: d.value }, d.value)) }),
      /* @__PURE__ */ a("div", { className: "lcsc-graph-svg-wrap", children: [
        /* @__PURE__ */ a("svg", { className: "lcsc-graph", viewBox: "0 0 400 150", preserveAspectRatio: "none", role: "img", "aria-label": "LeetCode contest rating history", children: [
          /* @__PURE__ */ s("defs", { children: /* @__PURE__ */ a("linearGradient", { id: "lcsc-area", x1: "0", y1: "0", x2: "0", y2: "1", children: [
            /* @__PURE__ */ s("stop", { offset: "0%", stopColor: "var(--lcsc-line)", stopOpacity: "0.35" }),
            /* @__PURE__ */ s("stop", { offset: "100%", stopColor: "var(--lcsc-line)", stopOpacity: "0" })
          ] }) }),
          /* @__PURE__ */ s("polygon", { points: m.area, fill: "url(#lcsc-area)" }),
          m.points.map((d, v) => /* @__PURE__ */ s("line", { x1: d.x, y1: d.y, x2: d.x, y2: m.baseY, stroke: "var(--lcsc-line)", strokeWidth: "1", strokeOpacity: "0.28", vectorEffect: "non-scaling-stroke" }, `stem-${v}`)),
          /* @__PURE__ */ s("polyline", { points: m.line, fill: "none", stroke: "var(--lcsc-line)", strokeWidth: "2", strokeLinejoin: "round", strokeLinecap: "round", vectorEffect: "non-scaling-stroke" }),
          m.points.map((d, v) => /* @__PURE__ */ s("circle", { cx: d.x, cy: d.y, r: c === v ? "5" : "3.4", fill: "var(--lcsc-line)", stroke: "#fff", strokeWidth: "1.5", vectorEffect: "non-scaling-stroke" }, `pt-${v}`)),
          m.points.map((d, v) => /* @__PURE__ */ s("circle", { cx: d.x, cy: d.y, r: "9", fill: "transparent", style: { cursor: "pointer" }, onMouseEnter: () => i(v), onMouseLeave: () => i((x) => x === v ? null : x) }, `hit-${v}`))
        ] }),
        c != null && e[c] && /* @__PURE__ */ s(Ue, { entry: e[c], oldRating: m.points[c].oldRating, newRating: m.points[c].r, delta: m.points[c].delta, leftPct: m.points[c].x / 400 * 100, topPct: m.points[c].y / 150 * 100 })
      ] })
    ] }),
    /* @__PURE__ */ a("div", { className: "lcsc-graph-labels", children: [
      /* @__PURE__ */ s("span", { children: ie(((o = h.contest) == null ? void 0 : o.startTime) || h.startTime) }),
      /* @__PURE__ */ a("span", { className: "lcsc-graph-contests", children: [
        e.length,
        " contests"
      ] }),
      /* @__PURE__ */ s("span", { children: ie(((g = l.contest) == null ? void 0 : g.startTime) || l.startTime) })
    ] })
  ] });
}
function Ue({ entry: e, oldRating: r, newRating: n, delta: t, leftPct: c, topPct: i }) {
  var f, b;
  const m = t >= 0, h = i < 38, l = c < 22 ? "left" : c > 78 ? "right" : "center", o = l === "left" ? "0" : l === "right" ? "-100%" : "-50%", g = h ? "12px" : "calc(-100% - 12px)", d = ((f = e.contest) == null ? void 0 : f.title) || e.contestTitle || "Contest", v = ((b = e.contest) == null ? void 0 : b.startTime) || e.startTime, x = e.ranking, p = e.problemsSolved, u = e.totalProblems;
  return /* @__PURE__ */ a("div", { className: "lcsc-tip", style: { left: `${c}%`, top: `${i}%`, transform: `translate(${o}, ${g})` }, children: [
    /* @__PURE__ */ s("div", { className: "lcsc-tip-title", children: d }),
    /* @__PURE__ */ a("div", { className: "lcsc-tip-row", children: [
      /* @__PURE__ */ s("span", { children: "Rating" }),
      /* @__PURE__ */ a("span", { children: [
        Math.round(r),
        " → ",
        /* @__PURE__ */ s("strong", { style: { color: "var(--lcsc-line)" }, children: Math.round(n) }),
        " ",
        /* @__PURE__ */ a("span", { className: m ? "lcsc-tip-up" : "lcsc-tip-down", children: [
          "(",
          m ? "+" : "",
          Math.round(t),
          ")"
        ] })
      ] })
    ] }),
    x != null && /* @__PURE__ */ a("div", { className: "lcsc-tip-row", children: [
      /* @__PURE__ */ s("span", { children: "Rank" }),
      /* @__PURE__ */ a("span", { children: [
        "#",
        x
      ] })
    ] }),
    p != null && /* @__PURE__ */ a("div", { className: "lcsc-tip-row", children: [
      /* @__PURE__ */ s("span", { children: "Solved" }),
      /* @__PURE__ */ a("span", { children: [
        p,
        "/",
        u || 4
      ] })
    ] }),
    v && /* @__PURE__ */ a("div", { className: "lcsc-tip-row", children: [
      /* @__PURE__ */ s("span", { children: "Date" }),
      /* @__PURE__ */ s("span", { children: Pe(v) })
    ] })
  ] });
}
function ie(e) {
  return e ? new Date(e * 1e3).toLocaleDateString(void 0, { month: "short", year: "numeric" }) : "";
}
function Pe(e) {
  return e ? new Date(e * 1e3).toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric" }) : "";
}
export {
  Ye as LeetcodeCard,
  Ye as default,
  Z as difficultyColor,
  Oe as difficultyList,
  De as rankColor,
  He as rankFromRating,
  be as ratingColor,
  Se as ratingTierName
};
//# sourceMappingURL=leetcode-stats-card.js.map
