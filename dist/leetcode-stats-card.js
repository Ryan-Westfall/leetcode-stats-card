import { jsxs as s, jsx as n, Fragment as ie } from "react/jsx-runtime";
import { useState as fe, useEffect as de, useMemo as Se } from "react";
const me = "lcsc-styles", Ne = `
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
function $e() {
  if (typeof document > "u" || document.getElementById(me)) return;
  const e = document.createElement("style");
  e.id = me, e.textContent = Ne, document.head.appendChild(e);
}
const he = [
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
function E(e) {
  const t = Number(e) || 0;
  for (const c of he)
    if (t >= c.min) return c.color;
  return "#808080";
}
const We = E;
function ke(e) {
  const t = Number(e) || 0;
  for (const c of he)
    if (t >= c.min) return c.name;
  return "Unrated";
}
const Ue = ke, pe = [
  { key: "Easy", color: "#00B8A3" },
  { key: "Medium", color: "#FFC01E" },
  { key: "Hard", color: "#FF375F" }
];
function V(e) {
  const t = String(e || "").toLowerCase(), c = pe.find((o) => o.key.toLowerCase() === t);
  return c ? c.color : "#808080";
}
function _e() {
  return [...pe];
}
const Ce = "/api/leetcode", Ae = "https://leetcode-stats-card.ryan-westfall.workers.dev", ee = [
  Ae,
  "https://alfa-leetcode-api.onrender.com"
], oe = 5 * 60 * 1e3, _ = /* @__PURE__ */ new Map(), W = /* @__PURE__ */ new Map();
function O(e, t) {
  return `${e}::${t.toLowerCase()}`;
}
function re(e, t) {
  return `lcsc-cache-v2:${O(e, t)}`;
}
function Me(e, t) {
  try {
    if (typeof localStorage > "u") return null;
    const c = localStorage.getItem(re(e, t));
    if (!c) return null;
    const o = JSON.parse(c);
    return !o || !o.timestamp || !o.data || Date.now() - o.timestamp > oe ? null : o.data;
  } catch {
    return null;
  }
}
function Fe(e, t, c) {
  try {
    if (typeof localStorage > "u") return;
    localStorage.setItem(
      re(e, t),
      JSON.stringify({ timestamp: Date.now(), data: c })
    );
  } catch {
  }
}
function Le(e, t) {
  const c = O(e, t), o = _.get(c);
  return o ? Date.now() - o.timestamp > oe ? (_.delete(c), null) : o.data : null;
}
function Z(e, t, c) {
  _.set(O(e, t), { data: c, timestamp: Date.now() });
}
async function Ee(e, t, c = 3) {
  let o;
  for (let r = 0; r <= c; r++)
    try {
      const d = await fetch(e, { signal: t });
      if (d.status === 429) {
        const p = d.headers.get("Retry-After") || d.headers.get("retry-after"), l = p ? Math.min(parseInt(p, 10) * 1e3, 1e4) : Math.min(1e3 * Math.pow(2, r), 8e3);
        if (r < c) {
          await new Promise((a) => setTimeout(a, l));
          continue;
        }
        throw new Error(`LeetCode API error 429 (rate limited). Retrying in ${Math.round(l / 1e3)}s…`);
      }
      if (!d.ok) {
        let p = `LeetCode API error ${d.status}`;
        try {
          const l = await d.clone().json();
          l && l.error ? p += `: ${l.error}` : l && l.message && (p += `: ${l.message}`);
        } catch {
        }
        throw new Error(p);
      }
      const i = await d.json();
      if (i && i.error) throw new Error(i.error);
      return i;
    } catch (d) {
      if (d.name === "AbortError") throw d;
      if (o = d, r < c && d.message.includes("429"))
        continue;
      if (r < c && (d.message.includes("Failed to fetch") || d.message.includes("Network"))) {
        await new Promise((i) => setTimeout(i, 1e3 * (r + 1)));
        continue;
      }
      if (r === c) break;
    }
  throw o;
}
async function C(e, t, c = 3) {
  return Ee(e, t, c);
}
function A(e, t) {
  if (W.has(e)) return W.get(e);
  const c = t().finally(() => W.delete(e));
  return W.set(e, c), c;
}
async function Re(e, t, c, o = ee) {
  const r = encodeURIComponent(e);
  async function d() {
    let p;
    for (const l of o)
      if (l)
        try {
          if (l.includes("alfa-leetcode-api") || l.includes("leetcode-stats-api"))
            return await te(e, l, c);
          {
            const g = l.includes("?") ? `${l}&username=${r}` : `${l.replace(/\/$/, "")}?username=${r}`, x = await A(g, () => C(g, c, 2));
            return U(x, e);
          }
        } catch (a) {
          if (a.name === "AbortError") throw a;
          p = a;
          continue;
        }
    throw p || new Error("All fallback APIs failed");
  }
  if (!t.includes("alfa-leetcode-api") && !t.includes("leetcode-stats-api") && !t.includes("workers.dev")) {
    const p = t.includes("?") ? `${t}&username=${r}` : t.endsWith("/") ? `${t}${r}` : t.includes("/api/leetcode") ? `${t}?username=${r}` : `${t}/${r}`, l = [p];
    if (!p.includes("?username=")) {
      const a = t.replace(/\/$/, "");
      l.push(`${a}?username=${r}`);
    }
    for (const a of l)
      try {
        const g = await A(a, () => C(a, c, 2));
        if (g)
          return U(g, e);
      } catch (g) {
        if (g.name === "AbortError") throw g;
        if (g.message.includes("404"))
          continue;
        if (a === l[l.length - 1])
          break;
      }
    try {
      return await d();
    } catch (a) {
      throw a.name === "AbortError", a;
    }
  } else if (t.includes("workers.dev")) {
    const p = t.includes("?") ? `${t}&username=${r}` : `${t.replace(/\/$/, "")}?username=${r}`, l = await A(p, () => C(p, c, 2));
    return U(l);
  } else
    return te(e, t, c);
}
async function te(e, t, c) {
  const o = t.replace(/\/$/, ""), r = encodeURIComponent(e), [d, i, p] = await Promise.all([
    A(`${o}/userProfile/${r}`, () => C(`${o}/userProfile/${r}`, c)),
    A(`${o}/${r}/solved`, () => C(`${o}/${r}/solved`, c).catch(() => null)),
    A(`${o}/${r}/contest`, () => C(`${o}/${r}/contest`, c).catch(() => null))
  ]);
  if (!d || d.totalSolved === void 0 && !i)
    throw new Error(`Username "${e}" not found.`);
  return { profile: d, solved: i, contest: p };
}
function U(e, t) {
  if (e.profile && e.contest)
    return e;
  if (e.totalSolved !== void 0 || e.easySolved !== void 0) {
    const c = {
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
    }, o = e.solved || {
      solvedProblem: e.totalSolved,
      easySolved: e.easySolved,
      mediumSolved: e.mediumSolved,
      hardSolved: e.hardSolved,
      totalSubmissionNum: e.totalSubmissionNum || e.totalSubmissions,
      acSubmissionNum: e.acSubmissionNum
    }, r = e.contest || {
      contestRating: e.contestRating,
      contestGlobalRanking: e.contestGlobalRanking,
      contestTopPercentage: e.contestTopPercentage,
      contestAttend: e.contestAttend,
      contestParticipation: e.contestParticipation || e.contestHistory || []
    };
    return { profile: c, solved: o, contest: r };
  }
  return { profile: e, solved: null, contest: null };
}
function Oe({
  username: e,
  handle: t,
  title: c = "LeetCode",
  showRank: o = !0,
  apiBase: r = Ce,
  fallbackApiBases: d = ee,
  cacheTTL: i = oe,
  className: p = "",
  style: l
}) {
  const a = e || t, [g, x] = fe({ status: "loading" });
  de(() => {
    $e();
  }, []), de(() => {
    if (!a) {
      x({ status: "error", error: "No LeetCode username provided." });
      return;
    }
    const w = new AbortController(), { signal: z } = w, ce = Le(r, a);
    if (ce) {
      x({ status: "ready", ...ce, fromCache: !0 });
      return;
    }
    const X = Me(r, a);
    if (X) {
      x({ status: "ready", ...X, fromCache: !0 }), Z(r, a, X);
      return;
    }
    return x({ status: "loading" }), (async () => {
      try {
        const N = await Re(a, r, z, d);
        Z(r, a, N), Fe(r, a, N), z.aborted || x({ status: "ready", ...N });
      } catch (N) {
        if (N.name === "AbortError") return;
        const ne = _.get(O(r, a));
        if (ne) {
          x({ status: "ready", ...ne.data, fromCache: !0, stale: !0 });
          return;
        }
        try {
          const j = typeof localStorage < "u" && localStorage.getItem(re(r, a));
          if (j) {
            const k = JSON.parse(j);
            if (k && k.data) {
              x({ status: "ready", ...k.data, fromCache: !0, stale: !0 });
              return;
            }
          }
        } catch {
        }
        if (N.message.includes("429") || N.message.includes("404"))
          try {
            const j = Array.isArray(d) ? d : ee;
            let k;
            for (const q of j)
              try {
                const ae = q.includes("alfa-leetcode-api") ? await te(a, q, z) : await (async () => {
                  const le = `${q.replace(/\/$/, "")}?username=${encodeURIComponent(a)}`, we = await A(le, () => C(le, z, 2));
                  return U(we, a);
                })();
                Z(r, a, ae), x({ status: "ready", ...ae, fromCache: !1 });
                return;
              } catch (se) {
                k = se;
                continue;
              }
            if (k) throw k;
          } catch {
          }
        x({
          status: "error",
          error: N.message.includes("429") ? "LeetCode API rate limited (429). Please wait a minute and refresh. This is from the shared proxy (120 req/hour). Self-host the proxy to avoid this – see README." : N.message || "Failed to load LeetCode data."
        });
      }
    })(), () => w.abort();
  }, [a, r, d, i]);
  const u = `lcsc-card ${p}`.trim(), v = `https://leetcode.com/u/${encodeURIComponent(a || "")}/`;
  if (g.status === "loading")
    return /* @__PURE__ */ s("div", { className: u, style: l, children: [
      /* @__PURE__ */ n(B, { title: c, handle: a, profileUrl: v }),
      /* @__PURE__ */ n("div", { className: "lcsc-message", children: "Loading LeetCode stats…" })
    ] });
  if (g.status === "error")
    return /* @__PURE__ */ s("div", { className: u, style: l, children: [
      /* @__PURE__ */ n(B, { title: c, handle: a, profileUrl: v }),
      /* @__PURE__ */ s("div", { className: "lcsc-message lcsc-error", children: [
        g.error,
        /* @__PURE__ */ s("div", { style: { marginTop: "0.75rem", fontSize: "0.8rem", color: "var(--lcsc-muted)" }, children: [
          "Tip: Rate limits are per-IP on the shared proxy. Wait 60s, or self-host ",
          /* @__PURE__ */ n("code", { children: "/api/leetcode" }),
          " (Netlify Function) – see README."
        ] })
      ] })
    ] });
  const { profile: m, solved: f, contest: h } = g, b = m.totalSolved ?? (f == null ? void 0 : f.solvedProblem) ?? 0, P = m.easySolved ?? (f == null ? void 0 : f.easySolved) ?? 0, R = m.mediumSolved ?? (f == null ? void 0 : f.mediumSolved) ?? 0, G = m.hardSolved ?? (f == null ? void 0 : f.hardSolved) ?? 0, T = m.totalEasy ?? 961, $ = m.totalMedium ?? 2105, I = m.totalHard ?? 967, M = m.ranking ?? null, D = (f == null ? void 0 : f.totalSubmissionNum) || m.totalSubmissions || m.totalSubmissionNum || [], H = (f == null ? void 0 : f.acSubmissionNum) || m.acSubmissionNum || [], S = Array.isArray(D) ? D.find((w) => w.difficulty === "All") : null, y = (S == null ? void 0 : S.count) ?? m.attempted ?? b, F = (S == null ? void 0 : S.submissions) ?? m.totalSubmissionsCount ?? 0, L = Array.isArray(H) ? H.find((w) => w.difficulty === "All") : null, ge = (L == null ? void 0 : L.submissions) ?? m.acSubmissionsCount ?? 0, ve = F ? Math.round(ge / F * 100) : m.acceptance ?? 0, Y = (h == null ? void 0 : h.contestRating) ?? m.contestRating ?? 0, J = Math.round(Y), K = (h == null ? void 0 : h.contestTopPercentage) ?? m.contestTopPercentage ?? null;
  (h == null ? void 0 : h.contestAttend) ?? (h == null ? void 0 : h.attendedContestsCount) ?? m.contestAttend;
  const Q = ((h == null ? void 0 : h.contestParticipation) || (h == null ? void 0 : h.contestHistory) || m.contestHistory || []).filter((w) => w.attended !== !1), ye = Q.length ? Math.max(Y, ...Q.map((w) => w.rating)) : Y, xe = Math.round(ye), be = [
    { label: "Easy", count: P, total: T, color: V("Easy") },
    { label: "Medium", count: R, total: $, color: V("Medium") },
    { label: "Hard", count: G, total: I, color: V("Hard") }
  ];
  return /* @__PURE__ */ s("a", { className: u, style: l, href: v, target: "_blank", rel: "noopener noreferrer", children: [
    /* @__PURE__ */ n(B, { title: c, handle: a }),
    /* @__PURE__ */ s("div", { className: "lcsc-body", children: [
      /* @__PURE__ */ s("section", { className: "lcsc-section lcsc-section--attempts", children: [
        /* @__PURE__ */ s("div", { className: "lcsc-stat", children: [
          /* @__PURE__ */ n("span", { className: "lcsc-stat-value", children: y }),
          /* @__PURE__ */ n("span", { className: "lcsc-stat-label", children: "Attempted" })
        ] }),
        /* @__PURE__ */ s("div", { className: "lcsc-stat", children: [
          /* @__PURE__ */ n("span", { className: "lcsc-stat-value", children: b }),
          /* @__PURE__ */ n("span", { className: "lcsc-stat-label", children: "Solved" })
        ] }),
        /* @__PURE__ */ s("div", { className: "lcsc-stat", children: [
          /* @__PURE__ */ s("span", { className: "lcsc-stat-value", children: [
            ve,
            "%"
          ] }),
          /* @__PURE__ */ n("span", { className: "lcsc-stat-label", children: "Acceptance" })
        ] })
      ] }),
      /* @__PURE__ */ s("section", { className: "lcsc-section", children: [
        /* @__PURE__ */ n("div", { className: "lcsc-section-title", children: "Solved by Difficulty" }),
        /* @__PURE__ */ n(Te, { buckets: be })
      ] }),
      /* @__PURE__ */ s("section", { className: "lcsc-section lcsc-section--graph", children: [
        /* @__PURE__ */ n("div", { className: "lcsc-section-title", children: "Contest Rating" }),
        /* @__PURE__ */ s("div", { className: "lcsc-rating-grid", children: [
          /* @__PURE__ */ s("div", { className: "lcsc-stat", children: [
            /* @__PURE__ */ n("span", { className: "lcsc-stat-value", children: J || "—" }),
            /* @__PURE__ */ s("span", { className: "lcsc-stat-label", children: [
              "Current",
              o && K != null && /* @__PURE__ */ s(ie, { children: [
                " · ",
                /* @__PURE__ */ s("span", { style: { color: E(J) }, children: [
                  "Top ",
                  K,
                  "%"
                ] })
              ] }),
              o && K == null && M && /* @__PURE__ */ s(ie, { children: [
                " · ",
                /* @__PURE__ */ s("span", { style: { color: E(J) }, children: [
                  "#",
                  M
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ s("div", { className: "lcsc-stat", children: [
            /* @__PURE__ */ n("span", { className: "lcsc-stat-value", children: xe || "—" }),
            /* @__PURE__ */ n("span", { className: "lcsc-stat-label", children: "Max" })
          ] })
        ] }),
        /* @__PURE__ */ n(Ie, { history: Q })
      ] })
    ] })
  ] });
}
function Te({ buckets: e }) {
  const t = Math.max(1, ...e.map((o) => o.count));
  return e.reduce((o, r) => o + r.count, 0) === 0 ? /* @__PURE__ */ n("div", { className: "lcsc-dist-empty", children: "No problems solved yet." }) : /* @__PURE__ */ n("div", { className: "lcsc-dist", children: e.map((o) => /* @__PURE__ */ s("div", { className: "lcsc-dist-row", children: [
    /* @__PURE__ */ n("span", { className: "lcsc-dist-label", style: { color: o.color }, children: o.label }),
    /* @__PURE__ */ n("span", { className: "lcsc-dist-track", children: /* @__PURE__ */ n("span", { className: "lcsc-dist-fill", style: { width: `${o.count / t * 100}%`, background: o.color } }) }),
    /* @__PURE__ */ n("span", { className: "lcsc-dist-count", children: o.count }),
    o.total ? /* @__PURE__ */ s("span", { className: "lcsc-dist-total", children: [
      "/ ",
      o.total
    ] }) : null
  ] }, o.label)) });
}
function B({ title: e, handle: t, profileUrl: c }) {
  const o = /* @__PURE__ */ s("div", { className: "lcsc-header", children: [
    /* @__PURE__ */ s("span", { className: "lcsc-title", children: [
      /* @__PURE__ */ n(Pe, {}),
      e
    ] }),
    t && /* @__PURE__ */ n("span", { className: "lcsc-handle", children: t })
  ] });
  return c ? /* @__PURE__ */ n("a", { className: "lcsc-header-link", href: c, target: "_blank", rel: "noopener noreferrer", children: o }) : o;
}
function Pe() {
  return /* @__PURE__ */ s("svg", { className: "lcsc-logo", width: "20", height: "20", viewBox: "0 0 24 24", "aria-hidden": "true", fill: "none", children: [
    /* @__PURE__ */ n("path", { d: "M8 6 L3 12 L8 18", stroke: "#282828", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }),
    /* @__PURE__ */ n("path", { d: "M13.5 4 L10.5 20", stroke: "#FFA116", strokeWidth: "2.2", strokeLinecap: "round" }),
    /* @__PURE__ */ n("path", { d: "M16 6 L21 12 L16 18", stroke: "#282828", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" })
  ] });
}
function Ie({ history: e }) {
  var g, x;
  const o = { top: 10, right: 8, bottom: 10, left: 8 }, [r, d] = fe(null), i = Se(() => {
    if (!e || e.length === 0) return null;
    const u = e.map((y) => y.rating), v = Math.min(...u), m = Math.max(...u), f = Math.floor((v - 100) / 100) * 100, h = Math.ceil((m + 100) / 100) * 100, b = h - f || 1, P = 400 - o.left - o.right, R = 150 - o.top - o.bottom, G = (y) => o.left + (e.length === 1 ? P / 2 : y / (e.length - 1) * P), T = (y) => o.top + R - (y - f) / b * R, $ = e.map((y, F) => {
      const L = F === 0 ? 1500 : e[F - 1].rating;
      return { x: G(F), y: T(y.rating), r: y.rating, delta: y.rating - L, oldRating: L };
    }), I = $.map((y) => `${y.x.toFixed(1)},${y.y.toFixed(1)}`).join(" "), M = o.top + R, D = `${$[0].x.toFixed(1)},${M.toFixed(1)} ${I} ${$[$.length - 1].x.toFixed(1)},${M.toFixed(1)}`, H = Math.max(100, Math.ceil(b / 4 / 100) * 100), S = [];
    for (let y = f; y <= h; y += H) S.push({ value: y, top: T(y) / 150 * 100 });
    return { lo: f, hi: h, points: $, line: I, area: D, y: T, baseY: M, ticks: S };
  }, [e]);
  if (!i) return /* @__PURE__ */ n("div", { className: "lcsc-graph-empty", children: "No rated contests yet." });
  const p = [{ from: 0, to: 1200, color: "#cccccc" }, { from: 1200, to: 1400, color: "#77ff77" }, { from: 1400, to: 1600, color: "#77ddbb" }, { from: 1600, to: 1900, color: "#aaaaff" }, { from: 1900, to: 2100, color: "#ff88ff" }, { from: 2100, to: 2400, color: "#ffcc88" }, { from: 2400, to: 4e3, color: "#ff7777" }], l = e[0], a = e[e.length - 1];
  return /* @__PURE__ */ s("div", { className: "lcsc-graph-wrap", children: [
    /* @__PURE__ */ s("div", { className: "lcsc-graph-plot", children: [
      /* @__PURE__ */ n("div", { className: "lcsc-graph-axis", "aria-hidden": "true", children: i.ticks.map((u) => /* @__PURE__ */ n("span", { style: { top: `${u.top}%` }, children: u.value }, u.value)) }),
      /* @__PURE__ */ s("div", { className: "lcsc-graph-svg-wrap", children: [
        /* @__PURE__ */ s("svg", { className: "lcsc-graph", viewBox: "0 0 400 150", preserveAspectRatio: "none", role: "img", "aria-label": "LeetCode contest rating history", children: [
          /* @__PURE__ */ n("defs", { children: /* @__PURE__ */ s("linearGradient", { id: "lcsc-area", x1: "0", y1: "0", x2: "0", y2: "1", children: [
            /* @__PURE__ */ n("stop", { offset: "0%", stopColor: "var(--lcsc-line)", stopOpacity: "0.35" }),
            /* @__PURE__ */ n("stop", { offset: "100%", stopColor: "var(--lcsc-line)", stopOpacity: "0" })
          ] }) }),
          p.map((u, v) => {
            const m = Math.min(i.hi, u.to), f = Math.max(i.lo, u.from);
            if (m <= f) return null;
            const h = i.y(m), b = i.y(f);
            return /* @__PURE__ */ n("rect", { x: 0, y: h, width: 400, height: Math.max(0, b - h), fill: u.color, opacity: "0.28" }, v);
          }),
          /* @__PURE__ */ n("polygon", { points: i.area, fill: "url(#lcsc-area)" }),
          i.points.map((u, v) => /* @__PURE__ */ n("line", { x1: u.x, y1: u.y, x2: u.x, y2: i.baseY, stroke: E(u.r), strokeWidth: "1", strokeOpacity: "0.28", vectorEffect: "non-scaling-stroke" }, `stem-${v}`)),
          /* @__PURE__ */ n("polyline", { points: i.line, fill: "none", stroke: "var(--lcsc-line)", strokeWidth: "2", strokeLinejoin: "round", strokeLinecap: "round", vectorEffect: "non-scaling-stroke" }),
          i.points.map((u, v) => /* @__PURE__ */ n("circle", { cx: u.x, cy: u.y, r: r === v ? "5" : "3.4", fill: E(u.r), stroke: "#fff", strokeWidth: "1.5", vectorEffect: "non-scaling-stroke" }, `pt-${v}`)),
          i.points.map((u, v) => /* @__PURE__ */ n("circle", { cx: u.x, cy: u.y, r: "9", fill: "transparent", style: { cursor: "pointer" }, onMouseEnter: () => d(v), onMouseLeave: () => d((m) => m === v ? null : m) }, `hit-${v}`))
        ] }),
        r != null && e[r] && /* @__PURE__ */ n(De, { entry: e[r], oldRating: i.points[r].oldRating, newRating: i.points[r].r, delta: i.points[r].delta, leftPct: i.points[r].x / 400 * 100, topPct: i.points[r].y / 150 * 100 })
      ] })
    ] }),
    /* @__PURE__ */ s("div", { className: "lcsc-graph-labels", children: [
      /* @__PURE__ */ n("span", { children: ue(((g = l.contest) == null ? void 0 : g.startTime) || l.startTime) }),
      /* @__PURE__ */ s("span", { className: "lcsc-graph-contests", children: [
        e.length,
        " contests"
      ] }),
      /* @__PURE__ */ n("span", { children: ue(((x = a.contest) == null ? void 0 : x.startTime) || a.startTime) })
    ] })
  ] });
}
function De({ entry: e, oldRating: t, newRating: c, delta: o, leftPct: r, topPct: d }) {
  var h, b;
  const i = o >= 0, p = d < 38, l = r < 22 ? "left" : r > 78 ? "right" : "center", a = l === "left" ? "0" : l === "right" ? "-100%" : "-50%", g = p ? "12px" : "calc(-100% - 12px)", x = ((h = e.contest) == null ? void 0 : h.title) || e.contestTitle || "Contest", u = ((b = e.contest) == null ? void 0 : b.startTime) || e.startTime, v = e.ranking, m = e.problemsSolved, f = e.totalProblems;
  return /* @__PURE__ */ s("div", { className: "lcsc-tip", style: { left: `${r}%`, top: `${d}%`, transform: `translate(${a}, ${g})` }, children: [
    /* @__PURE__ */ n("div", { className: "lcsc-tip-title", children: x }),
    /* @__PURE__ */ s("div", { className: "lcsc-tip-row", children: [
      /* @__PURE__ */ n("span", { children: "Rating" }),
      /* @__PURE__ */ s("span", { children: [
        Math.round(t),
        " → ",
        /* @__PURE__ */ n("strong", { style: { color: E(c) }, children: Math.round(c) }),
        " ",
        /* @__PURE__ */ s("span", { className: i ? "lcsc-tip-up" : "lcsc-tip-down", children: [
          "(",
          i ? "+" : "",
          Math.round(o),
          ")"
        ] })
      ] })
    ] }),
    v != null && /* @__PURE__ */ s("div", { className: "lcsc-tip-row", children: [
      /* @__PURE__ */ n("span", { children: "Rank" }),
      /* @__PURE__ */ s("span", { children: [
        "#",
        v
      ] })
    ] }),
    m != null && /* @__PURE__ */ s("div", { className: "lcsc-tip-row", children: [
      /* @__PURE__ */ n("span", { children: "Solved" }),
      /* @__PURE__ */ s("span", { children: [
        m,
        "/",
        f || 4
      ] })
    ] }),
    u && /* @__PURE__ */ s("div", { className: "lcsc-tip-row", children: [
      /* @__PURE__ */ n("span", { children: "Date" }),
      /* @__PURE__ */ n("span", { children: He(u) })
    ] })
  ] });
}
function ue(e) {
  return e ? new Date(e * 1e3).toLocaleDateString(void 0, { month: "short", year: "numeric" }) : "";
}
function He(e) {
  return e ? new Date(e * 1e3).toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric" }) : "";
}
export {
  Oe as LeetcodeCard,
  Oe as default,
  V as difficultyColor,
  _e as difficultyList,
  We as rankColor,
  Ue as rankFromRating,
  E as ratingColor,
  ke as ratingTierName
};
//# sourceMappingURL=leetcode-stats-card.js.map
