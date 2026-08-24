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
  const c = Number(e) || 0;
  for (const o of he)
    if (c >= o.min) return o.color;
  return "#808080";
}
const je = E;
function ke(e) {
  const c = Number(e) || 0;
  for (const o of he)
    if (c >= o.min) return o.name;
  return "Unrated";
}
const Ue = ke, pe = [
  { key: "Easy", color: "#00B8A3" },
  { key: "Medium", color: "#FFC01E" },
  { key: "Hard", color: "#FF375F" }
];
function q(e) {
  const c = String(e || "").toLowerCase(), o = pe.find((t) => t.key.toLowerCase() === c);
  return o ? o.color : "#808080";
}
function Oe() {
  return [...pe];
}
const Ce = "https://alfa-leetcode-api.onrender.com", B = [], oe = 5 * 60 * 1e3;
function Me(e) {
  return e.startsWith("/") || e.includes("workers.dev") || e.includes("/api/leetcode") || e.includes("vercel.app") || e.endsWith(".netlify/functions/leetcode");
}
const U = /* @__PURE__ */ new Map(), j = /* @__PURE__ */ new Map();
function O(e, c) {
  return `${e}::${c.toLowerCase()}`;
}
function re(e, c) {
  return `lcsc-cache-v2:${O(e, c)}`;
}
function Ae(e, c) {
  try {
    if (typeof localStorage > "u") return null;
    const o = localStorage.getItem(re(e, c));
    if (!o) return null;
    const t = JSON.parse(o);
    return !t || !t.timestamp || !t.data || Date.now() - t.timestamp > oe ? null : t.data;
  } catch {
    return null;
  }
}
function Fe(e, c, o) {
  try {
    if (typeof localStorage > "u") return;
    localStorage.setItem(
      re(e, c),
      JSON.stringify({ timestamp: Date.now(), data: o })
    );
  } catch {
  }
}
function Le(e, c) {
  const o = O(e, c), t = U.get(o);
  return t ? Date.now() - t.timestamp > oe ? (U.delete(o), null) : t.data : null;
}
function V(e, c, o) {
  U.set(O(e, c), { data: o, timestamp: Date.now() });
}
async function Ee(e, c, o = 3) {
  let t;
  for (let r = 0; r <= o; r++)
    try {
      const d = await fetch(e, { signal: c });
      if (d.status === 429) {
        const p = d.headers.get("Retry-After") || d.headers.get("retry-after"), i = p ? Math.min(parseInt(p, 10) * 1e3, 1e4) : Math.min(1e3 * Math.pow(2, r), 8e3);
        if (r < o) {
          await new Promise((a) => setTimeout(a, i));
          continue;
        }
        throw new Error(`LeetCode API error 429 (rate limited). Retrying in ${Math.round(i / 1e3)}s…`);
      }
      if (!d.ok) {
        let p = `LeetCode API error ${d.status}`;
        try {
          const i = await d.clone().json();
          i && i.error ? p += `: ${i.error}` : i && i.message && (p += `: ${i.message}`);
        } catch {
        }
        throw new Error(p);
      }
      const l = await d.json();
      if (l && l.error) throw new Error(l.error);
      return l;
    } catch (d) {
      if (d.name === "AbortError") throw d;
      if (t = d, r < o && d.message.includes("429"))
        continue;
      if (r < o && (d.message.includes("Failed to fetch") || d.message.includes("Network"))) {
        await new Promise((l) => setTimeout(l, 1e3 * (r + 1)));
        continue;
      }
      if (r === o) break;
    }
  throw t;
}
async function F(e, c, o = 3) {
  return Ee(e, c, o);
}
function L(e, c) {
  if (j.has(e)) return j.get(e);
  const o = c().finally(() => j.delete(e));
  return j.set(e, o), o;
}
async function Re(e, c, o, t = B) {
  const r = encodeURIComponent(e);
  async function d() {
    let p;
    for (const i of t)
      if (i && !i.includes("cors-anywhere"))
        try {
          if (i.includes("alfa-leetcode-api") || i.includes("leetcode-stats-api"))
            return await ee(e, i, o);
          {
            const g = i.includes("?") ? `${i}&username=${r}` : `${i.replace(/\/$/, "")}?username=${r}`, x = await L(g, () => F(g, o, 2));
            return te(x, e);
          }
        } catch (a) {
          if (a.name === "AbortError") throw a;
          p = a;
          continue;
        }
    throw p || new Error("All fallback APIs failed");
  }
  if (Me(c)) {
    const p = c.includes("?") ? `${c}&username=${r}` : c.endsWith("/") ? `${c}${r}` : c.includes("/api/leetcode") ? `${c}?username=${r}` : `${c}/${r}`, i = [p];
    if (!p.includes("?username=")) {
      const a = c.replace(/\/$/, "");
      i.push(`${a}?username=${r}`);
    }
    for (const a of i)
      try {
        const g = await L(a, () => F(a, o, 2));
        if (g)
          return te(g, e);
      } catch (g) {
        if (g.name === "AbortError") throw g;
        if (g.message.includes("404"))
          continue;
        if (a === i[i.length - 1])
          break;
      }
    if (t && t.length)
      try {
        return await d();
      } catch (a) {
        throw a.name === "AbortError", a;
      }
    throw new Error(`Failed to load from ${c}`);
  } else
    return ee(e, c, o);
}
async function ee(e, c, o) {
  const t = c.replace(/\/$/, ""), r = encodeURIComponent(e), [d, l, p] = await Promise.all([
    L(`${t}/userProfile/${r}`, () => F(`${t}/userProfile/${r}`, o)),
    L(`${t}/${r}/solved`, () => F(`${t}/${r}/solved`, o).catch(() => null)),
    L(`${t}/${r}/contest`, () => F(`${t}/${r}/contest`, o).catch(() => null))
  ]);
  if (!d || d.totalSolved === void 0 && !l)
    throw new Error(`Username "${e}" not found.`);
  return { profile: d, solved: l, contest: p };
}
function te(e, c) {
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
    }, r = e.contest || {
      contestRating: e.contestRating,
      contestGlobalRanking: e.contestGlobalRanking,
      contestTopPercentage: e.contestTopPercentage,
      contestAttend: e.contestAttend,
      contestParticipation: e.contestParticipation || e.contestHistory || []
    };
    return { profile: o, solved: t, contest: r };
  }
  return { profile: e, solved: null, contest: null };
}
function _e({
  username: e,
  handle: c,
  title: o = "LeetCode",
  showRank: t = !0,
  apiBase: r = Ce,
  fallbackApiBases: d = B,
  cacheTTL: l = oe,
  className: p = "",
  style: i
}) {
  const a = e || c, [g, x] = fe({ status: "loading" });
  de(() => {
    $e();
  }, []), de(() => {
    if (!a) {
      x({ status: "error", error: "No LeetCode username provided." });
      return;
    }
    const w = new AbortController(), { signal: H } = w, ne = Le(r, a);
    if (ne) {
      x({ status: "ready", ...ne, fromCache: !0 });
      return;
    }
    const Q = Ae(r, a);
    if (Q) {
      x({ status: "ready", ...Q, fromCache: !0 }), V(r, a, Q);
      return;
    }
    return x({ status: "loading" }), (async () => {
      try {
        const N = await Re(a, r, H, d);
        V(r, a, N), Fe(r, a, N), H.aborted || x({ status: "ready", ...N });
      } catch (N) {
        if (N.name === "AbortError") return;
        const ce = U.get(O(r, a));
        if (ce) {
          x({ status: "ready", ...ce.data, fromCache: !0, stale: !0 });
          return;
        }
        try {
          const W = typeof localStorage < "u" && localStorage.getItem(re(r, a));
          if (W) {
            const k = JSON.parse(W);
            if (k && k.data) {
              x({ status: "ready", ...k.data, fromCache: !0, stale: !0 });
              return;
            }
          }
        } catch {
        }
        if (N.message.includes("429") || N.message.includes("404"))
          try {
            const W = Array.isArray(d) ? d : B;
            let k;
            for (const X of W)
              try {
                const ae = X.includes("alfa-leetcode-api") ? await ee(a, X, H) : await (async () => {
                  const le = `${X.replace(/\/$/, "")}?username=${encodeURIComponent(a)}`, we = await L(le, () => F(le, H, 2));
                  return te(we, a);
                })();
                V(r, a, ae), x({ status: "ready", ...ae, fromCache: !1 });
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
  }, [a, r, l, JSON.stringify(d)]);
  const u = `lcsc-card ${p}`.trim(), y = `https://leetcode.com/u/${encodeURIComponent(a || "")}/`;
  if (g.status === "loading")
    return /* @__PURE__ */ s("div", { className: u, style: i, children: [
      /* @__PURE__ */ n(Z, { title: o, handle: a, profileUrl: y }),
      /* @__PURE__ */ n("div", { className: "lcsc-message", children: "Loading LeetCode stats…" })
    ] });
  if (g.status === "error")
    return /* @__PURE__ */ s("div", { className: u, style: i, children: [
      /* @__PURE__ */ n(Z, { title: o, handle: a, profileUrl: y }),
      /* @__PURE__ */ s("div", { className: "lcsc-message lcsc-error", children: [
        g.error,
        /* @__PURE__ */ s("div", { style: { marginTop: "0.75rem", fontSize: "0.8rem", color: "var(--lcsc-muted)" }, children: [
          "Tip: Rate limits are per-IP on the shared proxy. Wait 60s, or self-host ",
          /* @__PURE__ */ n("code", { children: "/api/leetcode" }),
          " (Netlify Function) – see README."
        ] })
      ] })
    ] });
  const { profile: m, solved: f, contest: h } = g, b = m.totalSolved ?? (f == null ? void 0 : f.solvedProblem) ?? 0, P = m.easySolved ?? (f == null ? void 0 : f.easySolved) ?? 0, R = m.mediumSolved ?? (f == null ? void 0 : f.mediumSolved) ?? 0, _ = m.hardSolved ?? (f == null ? void 0 : f.hardSolved) ?? 0, T = m.totalEasy ?? 961, $ = m.totalMedium ?? 2105, I = m.totalHard ?? 967, C = m.ranking ?? null, D = (f == null ? void 0 : f.totalSubmissionNum) || m.totalSubmissions || m.totalSubmissionNum || [], z = (f == null ? void 0 : f.acSubmissionNum) || m.acSubmissionNum || [], S = Array.isArray(D) ? D.find((w) => w.difficulty === "All") : null, v = (S == null ? void 0 : S.count) ?? m.attempted ?? b, M = (S == null ? void 0 : S.submissions) ?? m.totalSubmissionsCount ?? 0, A = Array.isArray(z) ? z.find((w) => w.difficulty === "All") : null, ge = (A == null ? void 0 : A.submissions) ?? m.acSubmissionsCount ?? 0, ye = M ? Math.round(ge / M * 100) : m.acceptance ?? 0, G = (h == null ? void 0 : h.contestRating) ?? m.contestRating ?? 0, J = Math.round(G), Y = (h == null ? void 0 : h.contestTopPercentage) ?? m.contestTopPercentage ?? null;
  (h == null ? void 0 : h.contestAttend) ?? (h == null ? void 0 : h.attendedContestsCount) ?? m.contestAttend;
  const K = ((h == null ? void 0 : h.contestParticipation) || (h == null ? void 0 : h.contestHistory) || m.contestHistory || []).filter((w) => w.attended !== !1), ve = K.length ? Math.max(G, ...K.map((w) => w.rating)) : G, xe = Math.round(ve), be = [
    { label: "Easy", count: P, total: T, color: q("Easy") },
    { label: "Medium", count: R, total: $, color: q("Medium") },
    { label: "Hard", count: _, total: I, color: q("Hard") }
  ];
  return /* @__PURE__ */ s("a", { className: u, style: i, href: y, target: "_blank", rel: "noopener noreferrer", children: [
    /* @__PURE__ */ n(Z, { title: o, handle: a }),
    /* @__PURE__ */ s("div", { className: "lcsc-body", children: [
      /* @__PURE__ */ s("section", { className: "lcsc-section lcsc-section--attempts", children: [
        /* @__PURE__ */ s("div", { className: "lcsc-stat", children: [
          /* @__PURE__ */ n("span", { className: "lcsc-stat-value", children: v }),
          /* @__PURE__ */ n("span", { className: "lcsc-stat-label", children: "Attempted" })
        ] }),
        /* @__PURE__ */ s("div", { className: "lcsc-stat", children: [
          /* @__PURE__ */ n("span", { className: "lcsc-stat-value", children: b }),
          /* @__PURE__ */ n("span", { className: "lcsc-stat-label", children: "Solved" })
        ] }),
        /* @__PURE__ */ s("div", { className: "lcsc-stat", children: [
          /* @__PURE__ */ s("span", { className: "lcsc-stat-value", children: [
            ye,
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
              t && Y != null && /* @__PURE__ */ s(ie, { children: [
                " · ",
                /* @__PURE__ */ s("span", { style: { color: E(J) }, children: [
                  "Top ",
                  Y,
                  "%"
                ] })
              ] }),
              t && Y == null && C && /* @__PURE__ */ s(ie, { children: [
                " · ",
                /* @__PURE__ */ s("span", { style: { color: E(J) }, children: [
                  "#",
                  C
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ s("div", { className: "lcsc-stat", children: [
            /* @__PURE__ */ n("span", { className: "lcsc-stat-value", children: xe || "—" }),
            /* @__PURE__ */ n("span", { className: "lcsc-stat-label", children: "Max" })
          ] })
        ] }),
        /* @__PURE__ */ n(Ie, { history: K })
      ] })
    ] })
  ] });
}
function Te({ buckets: e }) {
  const c = Math.max(1, ...e.map((t) => t.count));
  return e.reduce((t, r) => t + r.count, 0) === 0 ? /* @__PURE__ */ n("div", { className: "lcsc-dist-empty", children: "No problems solved yet." }) : /* @__PURE__ */ n("div", { className: "lcsc-dist", children: e.map((t) => /* @__PURE__ */ s("div", { className: "lcsc-dist-row", children: [
    /* @__PURE__ */ n("span", { className: "lcsc-dist-label", style: { color: t.color }, children: t.label }),
    /* @__PURE__ */ n("span", { className: "lcsc-dist-track", children: /* @__PURE__ */ n("span", { className: "lcsc-dist-fill", style: { width: `${t.count / c * 100}%`, background: t.color } }) }),
    /* @__PURE__ */ n("span", { className: "lcsc-dist-count", children: t.count }),
    t.total ? /* @__PURE__ */ s("span", { className: "lcsc-dist-total", children: [
      "/ ",
      t.total
    ] }) : null
  ] }, t.label)) });
}
function Z({ title: e, handle: c, profileUrl: o }) {
  const t = /* @__PURE__ */ s("div", { className: "lcsc-header", children: [
    /* @__PURE__ */ s("span", { className: "lcsc-title", children: [
      /* @__PURE__ */ n(Pe, {}),
      e
    ] }),
    c && /* @__PURE__ */ n("span", { className: "lcsc-handle", children: c })
  ] });
  return o ? /* @__PURE__ */ n("a", { className: "lcsc-header-link", href: o, target: "_blank", rel: "noopener noreferrer", children: t }) : t;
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
  const t = { top: 10, right: 8, bottom: 10, left: 8 }, [r, d] = fe(null), l = Se(() => {
    if (!e || e.length === 0) return null;
    const u = e.map((v) => v.rating), y = Math.min(...u), m = Math.max(...u), f = Math.floor((y - 100) / 100) * 100, h = Math.ceil((m + 100) / 100) * 100, b = h - f || 1, P = 400 - t.left - t.right, R = 150 - t.top - t.bottom, _ = (v) => t.left + (e.length === 1 ? P / 2 : v / (e.length - 1) * P), T = (v) => t.top + R - (v - f) / b * R, $ = e.map((v, M) => {
      const A = M === 0 ? 1500 : e[M - 1].rating;
      return { x: _(M), y: T(v.rating), r: v.rating, delta: v.rating - A, oldRating: A };
    }), I = $.map((v) => `${v.x.toFixed(1)},${v.y.toFixed(1)}`).join(" "), C = t.top + R, D = `${$[0].x.toFixed(1)},${C.toFixed(1)} ${I} ${$[$.length - 1].x.toFixed(1)},${C.toFixed(1)}`, z = Math.max(100, Math.ceil(b / 4 / 100) * 100), S = [];
    for (let v = f; v <= h; v += z) S.push({ value: v, top: T(v) / 150 * 100 });
    return { lo: f, hi: h, points: $, line: I, area: D, y: T, baseY: C, ticks: S };
  }, [e]);
  if (!l) return /* @__PURE__ */ n("div", { className: "lcsc-graph-empty", children: "No rated contests yet." });
  const p = [{ from: 0, to: 1200, color: "#cccccc" }, { from: 1200, to: 1400, color: "#77ff77" }, { from: 1400, to: 1600, color: "#77ddbb" }, { from: 1600, to: 1900, color: "#aaaaff" }, { from: 1900, to: 2100, color: "#ff88ff" }, { from: 2100, to: 2400, color: "#ffcc88" }, { from: 2400, to: 4e3, color: "#ff7777" }], i = e[0], a = e[e.length - 1];
  return /* @__PURE__ */ s("div", { className: "lcsc-graph-wrap", children: [
    /* @__PURE__ */ s("div", { className: "lcsc-graph-plot", children: [
      /* @__PURE__ */ n("div", { className: "lcsc-graph-axis", "aria-hidden": "true", children: l.ticks.map((u) => /* @__PURE__ */ n("span", { style: { top: `${u.top}%` }, children: u.value }, u.value)) }),
      /* @__PURE__ */ s("div", { className: "lcsc-graph-svg-wrap", children: [
        /* @__PURE__ */ s("svg", { className: "lcsc-graph", viewBox: "0 0 400 150", preserveAspectRatio: "none", role: "img", "aria-label": "LeetCode contest rating history", children: [
          /* @__PURE__ */ n("defs", { children: /* @__PURE__ */ s("linearGradient", { id: "lcsc-area", x1: "0", y1: "0", x2: "0", y2: "1", children: [
            /* @__PURE__ */ n("stop", { offset: "0%", stopColor: "var(--lcsc-line)", stopOpacity: "0.35" }),
            /* @__PURE__ */ n("stop", { offset: "100%", stopColor: "var(--lcsc-line)", stopOpacity: "0" })
          ] }) }),
          p.map((u, y) => {
            const m = Math.min(l.hi, u.to), f = Math.max(l.lo, u.from);
            if (m <= f) return null;
            const h = l.y(m), b = l.y(f);
            return /* @__PURE__ */ n("rect", { x: 0, y: h, width: 400, height: Math.max(0, b - h), fill: u.color, opacity: "0.28" }, y);
          }),
          /* @__PURE__ */ n("polygon", { points: l.area, fill: "url(#lcsc-area)" }),
          l.points.map((u, y) => /* @__PURE__ */ n("line", { x1: u.x, y1: u.y, x2: u.x, y2: l.baseY, stroke: E(u.r), strokeWidth: "1", strokeOpacity: "0.28", vectorEffect: "non-scaling-stroke" }, `stem-${y}`)),
          /* @__PURE__ */ n("polyline", { points: l.line, fill: "none", stroke: "var(--lcsc-line)", strokeWidth: "2", strokeLinejoin: "round", strokeLinecap: "round", vectorEffect: "non-scaling-stroke" }),
          l.points.map((u, y) => /* @__PURE__ */ n("circle", { cx: u.x, cy: u.y, r: r === y ? "5" : "3.4", fill: E(u.r), stroke: "#fff", strokeWidth: "1.5", vectorEffect: "non-scaling-stroke" }, `pt-${y}`)),
          l.points.map((u, y) => /* @__PURE__ */ n("circle", { cx: u.x, cy: u.y, r: "9", fill: "transparent", style: { cursor: "pointer" }, onMouseEnter: () => d(y), onMouseLeave: () => d((m) => m === y ? null : m) }, `hit-${y}`))
        ] }),
        r != null && e[r] && /* @__PURE__ */ n(De, { entry: e[r], oldRating: l.points[r].oldRating, newRating: l.points[r].r, delta: l.points[r].delta, leftPct: l.points[r].x / 400 * 100, topPct: l.points[r].y / 150 * 100 })
      ] })
    ] }),
    /* @__PURE__ */ s("div", { className: "lcsc-graph-labels", children: [
      /* @__PURE__ */ n("span", { children: ue(((g = i.contest) == null ? void 0 : g.startTime) || i.startTime) }),
      /* @__PURE__ */ s("span", { className: "lcsc-graph-contests", children: [
        e.length,
        " contests"
      ] }),
      /* @__PURE__ */ n("span", { children: ue(((x = a.contest) == null ? void 0 : x.startTime) || a.startTime) })
    ] })
  ] });
}
function De({ entry: e, oldRating: c, newRating: o, delta: t, leftPct: r, topPct: d }) {
  var h, b;
  const l = t >= 0, p = d < 38, i = r < 22 ? "left" : r > 78 ? "right" : "center", a = i === "left" ? "0" : i === "right" ? "-100%" : "-50%", g = p ? "12px" : "calc(-100% - 12px)", x = ((h = e.contest) == null ? void 0 : h.title) || e.contestTitle || "Contest", u = ((b = e.contest) == null ? void 0 : b.startTime) || e.startTime, y = e.ranking, m = e.problemsSolved, f = e.totalProblems;
  return /* @__PURE__ */ s("div", { className: "lcsc-tip", style: { left: `${r}%`, top: `${d}%`, transform: `translate(${a}, ${g})` }, children: [
    /* @__PURE__ */ n("div", { className: "lcsc-tip-title", children: x }),
    /* @__PURE__ */ s("div", { className: "lcsc-tip-row", children: [
      /* @__PURE__ */ n("span", { children: "Rating" }),
      /* @__PURE__ */ s("span", { children: [
        Math.round(c),
        " → ",
        /* @__PURE__ */ n("strong", { style: { color: E(o) }, children: Math.round(o) }),
        " ",
        /* @__PURE__ */ s("span", { className: l ? "lcsc-tip-up" : "lcsc-tip-down", children: [
          "(",
          l ? "+" : "",
          Math.round(t),
          ")"
        ] })
      ] })
    ] }),
    y != null && /* @__PURE__ */ s("div", { className: "lcsc-tip-row", children: [
      /* @__PURE__ */ n("span", { children: "Rank" }),
      /* @__PURE__ */ s("span", { children: [
        "#",
        y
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
      /* @__PURE__ */ n("span", { children: ze(u) })
    ] })
  ] });
}
function ue(e) {
  return e ? new Date(e * 1e3).toLocaleDateString(void 0, { month: "short", year: "numeric" }) : "";
}
function ze(e) {
  return e ? new Date(e * 1e3).toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric" }) : "";
}
export {
  _e as LeetcodeCard,
  _e as default,
  q as difficultyColor,
  Oe as difficultyList,
  je as rankColor,
  Ue as rankFromRating,
  E as ratingColor,
  ke as ratingTierName
};
//# sourceMappingURL=leetcode-stats-card.js.map
