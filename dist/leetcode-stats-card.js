import { jsxs as s, jsx as o, Fragment as se } from "react/jsx-runtime";
import { useState as de, useEffect as ae, useMemo as ye } from "react";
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
function be() {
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
function we(e) {
  const c = Number(e) || 0;
  for (const r of me)
    if (c >= r.min) return r.color;
  return "#808080";
}
const ze = we;
function Se(e) {
  const c = Number(e) || 0;
  for (const r of me)
    if (c >= r.min) return r.name;
  return "Unrated";
}
const He = Se, ue = [
  { key: "Easy", color: "#00B8A3" },
  { key: "Medium", color: "#FFC01E" },
  { key: "Hard", color: "#FF375F" }
];
function K(e) {
  const c = String(e || "").toLowerCase(), r = ue.find((t) => t.key.toLowerCase() === c);
  return r ? r.color : "#808080";
}
function je() {
  return [...ue];
}
const Ne = "https://alfa-leetcode-api.onrender.com", q = [], B = 5 * 60 * 1e3;
function $e(e) {
  return e.startsWith("/") || e.includes("workers.dev") || e.includes("/api/leetcode") || e.includes("vercel.app") || e.endsWith(".netlify/functions/leetcode");
}
const H = /* @__PURE__ */ new Map(), z = /* @__PURE__ */ new Map();
function j(e, c) {
  return `${e}::${c.toLowerCase()}`;
}
function ee(e, c) {
  return `lcsc-cache-v2:${j(e, c)}`;
}
function ke(e, c) {
  try {
    if (typeof localStorage > "u") return null;
    const r = localStorage.getItem(ee(e, c));
    if (!r) return null;
    const t = JSON.parse(r);
    return !t || !t.timestamp || !t.data || Date.now() - t.timestamp > B ? null : t.data;
  } catch {
    return null;
  }
}
function Ce(e, c, r) {
  try {
    if (typeof localStorage > "u") return;
    localStorage.setItem(
      ee(e, c),
      JSON.stringify({ timestamp: Date.now(), data: r })
    );
  } catch {
  }
}
function Ae(e, c) {
  const r = j(e, c), t = H.get(r);
  return t ? Date.now() - t.timestamp > B ? (H.delete(r), null) : t.data : null;
}
function Q(e, c, r) {
  H.set(j(e, c), { data: r, timestamp: Date.now() });
}
async function Me(e, c, r = 3) {
  let t;
  for (let n = 0; n <= r; n++)
    try {
      const i = await fetch(e, { signal: c });
      if (i.status === 429) {
        const p = i.headers.get("Retry-After") || i.headers.get("retry-after"), l = p ? Math.min(parseInt(p, 10) * 1e3, 1e4) : Math.min(1e3 * Math.pow(2, n), 8e3);
        if (n < r) {
          await new Promise((a) => setTimeout(a, l));
          continue;
        }
        throw new Error(`LeetCode API error 429 (rate limited). Retrying in ${Math.round(l / 1e3)}s…`);
      }
      if (!i.ok) {
        let p = `LeetCode API error ${i.status}`;
        try {
          const l = await i.clone().json();
          l && l.error ? p += `: ${l.error}` : l && l.message && (p += `: ${l.message}`);
        } catch {
        }
        throw new Error(p);
      }
      const m = await i.json();
      if (m && m.error) throw new Error(m.error);
      return m;
    } catch (i) {
      if (i.name === "AbortError") throw i;
      if (t = i, n < r && i.message.includes("429"))
        continue;
      if (n < r && (i.message.includes("Failed to fetch") || i.message.includes("Network"))) {
        await new Promise((m) => setTimeout(m, 1e3 * (n + 1)));
        continue;
      }
      if (n === r) break;
    }
  throw t;
}
async function A(e, c, r = 3) {
  return Me(e, c, r);
}
function M(e, c) {
  if (z.has(e)) return z.get(e);
  const r = c().finally(() => z.delete(e));
  return z.set(e, r), r;
}
async function Fe(e, c, r, t = q) {
  const n = encodeURIComponent(e);
  async function i() {
    let p;
    for (const l of t)
      if (l && !l.includes("cors-anywhere"))
        try {
          if (l.includes("alfa-leetcode-api") || l.includes("leetcode-stats-api"))
            return await V(e, l, r);
          {
            const v = l.includes("?") ? `${l}&username=${n}` : `${l.replace(/\/$/, "")}?username=${n}`, d = await M(v, () => A(v, r, 2));
            return Z(d, e);
          }
        } catch (a) {
          if (a.name === "AbortError") throw a;
          p = a;
          continue;
        }
    throw p || new Error("All fallback APIs failed");
  }
  if ($e(c)) {
    const p = c.includes("?") ? `${c}&username=${n}` : c.endsWith("/") ? `${c}${n}` : c.includes("/api/leetcode") ? `${c}?username=${n}` : `${c}/${n}`, l = [p];
    if (!p.includes("?username=")) {
      const a = c.replace(/\/$/, "");
      l.push(`${a}?username=${n}`);
    }
    for (const a of l)
      try {
        const v = await M(a, () => A(a, r, 2));
        if (v)
          return Z(v, e);
      } catch (v) {
        if (v.name === "AbortError") throw v;
        if (v.message.includes("404"))
          continue;
        if (a === l[l.length - 1])
          break;
      }
    if (t && t.length)
      try {
        return await i();
      } catch (a) {
        throw a.name === "AbortError", a;
      }
    throw new Error(`Failed to load from ${c}`);
  } else
    return V(e, c, r);
}
async function V(e, c, r) {
  const t = c.replace(/\/$/, ""), n = encodeURIComponent(e), [i, m, p] = await Promise.all([
    M(`${t}/userProfile/${n}`, () => A(`${t}/userProfile/${n}`, r)),
    M(`${t}/${n}/solved`, () => A(`${t}/${n}/solved`, r).catch(() => null)),
    M(`${t}/${n}/contest`, () => A(`${t}/${n}/contest`, r).catch(() => null))
  ]);
  if (!i || i.totalSolved === void 0 && !m)
    throw new Error(`Username "${e}" not found.`);
  return { profile: i, solved: m, contest: p };
}
function Z(e, c) {
  if (e.profile && e.contest)
    return e;
  if (e.totalSolved !== void 0 || e.easySolved !== void 0) {
    const r = {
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
    return { profile: r, solved: t, contest: n };
  }
  return { profile: e, solved: null, contest: null };
}
function We({
  username: e,
  handle: c,
  title: r = "LeetCode",
  showRank: t = !0,
  apiBase: n = Ne,
  fallbackApiBases: i = q,
  cacheTTL: m = B,
  className: p = "",
  style: l
}) {
  const a = e || c, [v, d] = de({ status: "loading" });
  ae(() => {
    be();
  }, []), ae(() => {
    if (!a) {
      d({ status: "error", error: "No LeetCode username provided." });
      return;
    }
    const b = new AbortController(), { signal: I } = b, te = Ae(n, a);
    if (te) {
      d({ status: "ready", ...te, fromCache: !0 });
      return;
    }
    const J = ke(n, a);
    if (J) {
      d({ status: "ready", ...J, fromCache: !0 }), Q(n, a, J);
      return;
    }
    return d({ status: "loading" }), (async () => {
      try {
        const w = await Fe(a, n, I, i);
        Q(n, a, w), Ce(n, a, w), I.aborted || d({ status: "ready", ...w });
      } catch (w) {
        if (w.name === "AbortError") return;
        const ne = H.get(j(n, a));
        if (ne) {
          d({ status: "ready", ...ne.data, fromCache: !0, stale: !0 });
          return;
        }
        try {
          const D = typeof localStorage < "u" && localStorage.getItem(ee(n, a));
          if (D) {
            const k = JSON.parse(D);
            if (k && k.data) {
              d({ status: "ready", ...k.data, fromCache: !0, stale: !0 });
              return;
            }
          }
        } catch {
        }
        if (w.message.includes("429") || w.message.includes("404"))
          try {
            const D = Array.isArray(i) ? i : q;
            let k;
            for (const Y of D)
              try {
                const ce = Y.includes("alfa-leetcode-api") ? await V(a, Y, I) : await (async () => {
                  const oe = `${Y.replace(/\/$/, "")}?username=${encodeURIComponent(a)}`, ve = await M(oe, () => A(oe, I, 2));
                  return Z(ve, a);
                })();
                Q(n, a, ce), d({ status: "ready", ...ce, fromCache: !1 });
                return;
              } catch (re) {
                k = re;
                continue;
              }
            if (k) throw k;
          } catch {
          }
        d({
          status: "error",
          error: w.message.includes("429") ? "LeetCode API rate limited (429). Please wait a minute and refresh. This is from the shared proxy (120 req/hour). Self-host the proxy to avoid this – see README." : w.message || "Failed to load LeetCode data."
        });
      }
    })(), () => b.abort();
  }, [a, n, m, JSON.stringify(i)]);
  const y = `lcsc-card ${p}`.trim(), x = `https://leetcode.com/u/${encodeURIComponent(a || "")}/`;
  if (v.status === "loading")
    return /* @__PURE__ */ s("div", { className: y, style: l, children: [
      /* @__PURE__ */ o(X, { title: r, handle: a, profileUrl: x }),
      /* @__PURE__ */ o("div", { className: "lcsc-message", children: "Loading LeetCode stats…" })
    ] });
  if (v.status === "error")
    return /* @__PURE__ */ s("div", { className: y, style: l, children: [
      /* @__PURE__ */ o(X, { title: r, handle: a, profileUrl: x }),
      /* @__PURE__ */ s("div", { className: "lcsc-message lcsc-error", children: [
        v.error,
        /* @__PURE__ */ s("div", { style: { marginTop: "0.75rem", fontSize: "0.8rem", color: "var(--lcsc-muted)" }, children: [
          "Tip: Rate limits are per-IP on the shared proxy. Wait 60s, or self-host ",
          /* @__PURE__ */ o("code", { children: "/api/leetcode" }),
          " (Netlify Function) – see README."
        ] })
      ] })
    ] });
  const { profile: u, solved: f, contest: h } = v, S = u.totalSolved ?? (f == null ? void 0 : f.solvedProblem) ?? 0, F = u.easySolved ?? (f == null ? void 0 : f.easySolved) ?? 0, W = u.mediumSolved ?? (f == null ? void 0 : f.mediumSolved) ?? 0, L = u.hardSolved ?? (f == null ? void 0 : f.hardSolved) ?? 0, N = u.ranking ?? null, E = (f == null ? void 0 : f.totalSubmissionNum) || u.totalSubmissions || u.totalSubmissionNum || [], C = (f == null ? void 0 : f.acSubmissionNum) || u.acSubmissionNum || [], $ = Array.isArray(E) ? E.find((b) => b.difficulty === "All") : null, U = ($ == null ? void 0 : $.count) ?? u.attempted ?? S, R = ($ == null ? void 0 : $.submissions) ?? u.totalSubmissionsCount ?? 0, g = Array.isArray(C) ? C.find((b) => b.difficulty === "All") : null, P = (g == null ? void 0 : g.submissions) ?? u.acSubmissionsCount ?? 0, T = R ? Math.round(P / R * 100) : u.acceptance ?? 0, O = (h == null ? void 0 : h.contestRating) ?? u.contestRating ?? 0, fe = Math.round(O), _ = (h == null ? void 0 : h.contestTopPercentage) ?? u.contestTopPercentage ?? null;
  (h == null ? void 0 : h.contestAttend) ?? (h == null ? void 0 : h.attendedContestsCount) ?? u.contestAttend;
  const G = ((h == null ? void 0 : h.contestParticipation) || (h == null ? void 0 : h.contestHistory) || u.contestHistory || []).filter((b) => b.attended !== !1), he = G.length ? Math.max(O, ...G.map((b) => b.rating)) : O, pe = Math.round(he), ge = [
    { label: "Easy", count: F, color: K("Easy") },
    { label: "Medium", count: W, color: K("Medium") },
    { label: "Hard", count: L, color: K("Hard") }
  ];
  return /* @__PURE__ */ s("a", { className: y, style: l, href: x, target: "_blank", rel: "noopener noreferrer", children: [
    /* @__PURE__ */ o(X, { title: r, handle: a }),
    /* @__PURE__ */ s("div", { className: "lcsc-body", children: [
      /* @__PURE__ */ s("section", { className: "lcsc-section lcsc-section--attempts", children: [
        /* @__PURE__ */ s("div", { className: "lcsc-stat", children: [
          /* @__PURE__ */ o("span", { className: "lcsc-stat-value", children: U }),
          /* @__PURE__ */ o("span", { className: "lcsc-stat-label", children: "Attempted" })
        ] }),
        /* @__PURE__ */ s("div", { className: "lcsc-stat", children: [
          /* @__PURE__ */ o("span", { className: "lcsc-stat-value", children: S }),
          /* @__PURE__ */ o("span", { className: "lcsc-stat-label", children: "Solved" })
        ] }),
        /* @__PURE__ */ s("div", { className: "lcsc-stat", children: [
          /* @__PURE__ */ s("span", { className: "lcsc-stat-value", children: [
            T,
            "%"
          ] }),
          /* @__PURE__ */ o("span", { className: "lcsc-stat-label", children: "Acceptance" })
        ] })
      ] }),
      /* @__PURE__ */ s("section", { className: "lcsc-section", children: [
        /* @__PURE__ */ o("div", { className: "lcsc-section-title", children: "Solved by Difficulty" }),
        /* @__PURE__ */ o(Le, { buckets: ge })
      ] }),
      /* @__PURE__ */ s("section", { className: "lcsc-section lcsc-section--graph", children: [
        /* @__PURE__ */ o("div", { className: "lcsc-section-title", children: "Contest Rating" }),
        /* @__PURE__ */ s("div", { className: "lcsc-rating-grid", children: [
          /* @__PURE__ */ s("div", { className: "lcsc-stat", children: [
            /* @__PURE__ */ o("span", { className: "lcsc-stat-value", children: fe || "—" }),
            /* @__PURE__ */ s("span", { className: "lcsc-stat-label", children: [
              "Current",
              t && _ != null && /* @__PURE__ */ s(se, { children: [
                " · ",
                /* @__PURE__ */ s("span", { style: { color: "var(--lcsc-line)" }, children: [
                  "Top ",
                  _,
                  "%"
                ] })
              ] }),
              t && _ == null && N && /* @__PURE__ */ s(se, { children: [
                " · ",
                /* @__PURE__ */ s("span", { style: { color: "var(--lcsc-line)" }, children: [
                  "#",
                  N
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ s("div", { className: "lcsc-stat", children: [
            /* @__PURE__ */ o("span", { className: "lcsc-stat-value", children: pe || "—" }),
            /* @__PURE__ */ o("span", { className: "lcsc-stat-label", children: "Max" })
          ] })
        ] }),
        /* @__PURE__ */ o(Re, { history: G })
      ] })
    ] })
  ] });
}
function Le({ buckets: e }) {
  const c = Math.max(1, ...e.map((t) => t.count));
  return e.reduce((t, n) => t + n.count, 0) === 0 ? /* @__PURE__ */ o("div", { className: "lcsc-dist-empty", children: "No problems solved yet." }) : /* @__PURE__ */ o("div", { className: "lcsc-dist", children: e.map((t) => /* @__PURE__ */ s("div", { className: "lcsc-dist-row", children: [
    /* @__PURE__ */ o("span", { className: "lcsc-dist-label", style: { color: t.color }, children: t.label }),
    /* @__PURE__ */ o("span", { className: "lcsc-dist-track", children: /* @__PURE__ */ o("span", { className: "lcsc-dist-fill", style: { width: `${t.count / c * 100}%`, background: t.color } }) }),
    /* @__PURE__ */ o("span", { className: "lcsc-dist-count", children: t.count })
  ] }, t.label)) });
}
function X({ title: e, handle: c, profileUrl: r }) {
  const t = /* @__PURE__ */ s("div", { className: "lcsc-header", children: [
    /* @__PURE__ */ s("span", { className: "lcsc-title", children: [
      /* @__PURE__ */ o(Ee, {}),
      e
    ] }),
    c && /* @__PURE__ */ o("span", { className: "lcsc-handle", children: c })
  ] });
  return r ? /* @__PURE__ */ o("a", { className: "lcsc-header-link", href: r, target: "_blank", rel: "noopener noreferrer", children: t }) : t;
}
function Ee() {
  return /* @__PURE__ */ s("svg", { className: "lcsc-logo", width: "20", height: "20", viewBox: "0 0 24 24", "aria-hidden": "true", fill: "none", children: [
    /* @__PURE__ */ o("path", { d: "M8 6 L3 12 L8 18", stroke: "#282828", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }),
    /* @__PURE__ */ o("path", { d: "M13.5 4 L10.5 20", stroke: "#FFA116", strokeWidth: "2.2", strokeLinecap: "round" }),
    /* @__PURE__ */ o("path", { d: "M16 6 L21 12 L16 18", stroke: "#282828", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" })
  ] });
}
function Re({ history: e }) {
  var a, v;
  const t = { top: 10, right: 8, bottom: 10, left: 8 }, [n, i] = de(null), m = ye(() => {
    if (!e || e.length === 0) return null;
    const d = e.map((g) => g.rating), y = Math.min(...d), x = Math.max(...d), u = Math.floor((y - 100) / 100) * 100, f = Math.ceil((x + 100) / 100) * 100, h = f - u || 1, S = 400 - t.left - t.right, F = 150 - t.top - t.bottom, W = (g) => t.left + (e.length === 1 ? S / 2 : g / (e.length - 1) * S), L = (g) => t.top + F - (g - u) / h * F, N = e.map((g, P) => {
      const T = P === 0 ? 1500 : e[P - 1].rating;
      return { x: W(P), y: L(g.rating), r: g.rating, delta: g.rating - T, oldRating: T };
    }), E = N.map((g) => `${g.x.toFixed(1)},${g.y.toFixed(1)}`).join(" "), C = t.top + F, $ = `${N[0].x.toFixed(1)},${C.toFixed(1)} ${E} ${N[N.length - 1].x.toFixed(1)},${C.toFixed(1)}`, U = Math.max(100, Math.ceil(h / 4 / 100) * 100), R = [];
    for (let g = u; g <= f; g += U) R.push({ value: g, top: L(g) / 150 * 100 });
    return { lo: u, hi: f, points: N, line: E, area: $, y: L, baseY: C, ticks: R };
  }, [e]);
  if (!m) return /* @__PURE__ */ o("div", { className: "lcsc-graph-empty", children: "No rated contests yet." });
  const p = e[0], l = e[e.length - 1];
  return /* @__PURE__ */ s("div", { className: "lcsc-graph-wrap", children: [
    /* @__PURE__ */ s("div", { className: "lcsc-graph-plot", children: [
      /* @__PURE__ */ o("div", { className: "lcsc-graph-axis", "aria-hidden": "true", children: m.ticks.map((d) => /* @__PURE__ */ o("span", { style: { top: `${d.top}%` }, children: d.value }, d.value)) }),
      /* @__PURE__ */ s("div", { className: "lcsc-graph-svg-wrap", children: [
        /* @__PURE__ */ s("svg", { className: "lcsc-graph", viewBox: "0 0 400 150", preserveAspectRatio: "none", role: "img", "aria-label": "LeetCode contest rating history", children: [
          /* @__PURE__ */ o("defs", { children: /* @__PURE__ */ s("linearGradient", { id: "lcsc-area", x1: "0", y1: "0", x2: "0", y2: "1", children: [
            /* @__PURE__ */ o("stop", { offset: "0%", stopColor: "var(--lcsc-line)", stopOpacity: "0.35" }),
            /* @__PURE__ */ o("stop", { offset: "100%", stopColor: "var(--lcsc-line)", stopOpacity: "0" })
          ] }) }),
          /* @__PURE__ */ o("polygon", { points: m.area, fill: "url(#lcsc-area)" }),
          m.points.map((d, y) => /* @__PURE__ */ o("line", { x1: d.x, y1: d.y, x2: d.x, y2: m.baseY, stroke: "var(--lcsc-line)", strokeWidth: "1", strokeOpacity: "0.28", vectorEffect: "non-scaling-stroke" }, `stem-${y}`)),
          /* @__PURE__ */ o("polyline", { points: m.line, fill: "none", stroke: "var(--lcsc-line)", strokeWidth: "2", strokeLinejoin: "round", strokeLinecap: "round", vectorEffect: "non-scaling-stroke" }),
          m.points.map((d, y) => /* @__PURE__ */ o("circle", { cx: d.x, cy: d.y, r: n === y ? "5" : "3.4", fill: "var(--lcsc-line)", stroke: "#fff", strokeWidth: "1.5", vectorEffect: "non-scaling-stroke" }, `pt-${y}`)),
          m.points.map((d, y) => /* @__PURE__ */ o("circle", { cx: d.x, cy: d.y, r: "9", fill: "transparent", style: { cursor: "pointer" }, onMouseEnter: () => i(y), onMouseLeave: () => i((x) => x === y ? null : x) }, `hit-${y}`))
        ] }),
        n != null && e[n] && /* @__PURE__ */ o(Pe, { entry: e[n], oldRating: m.points[n].oldRating, newRating: m.points[n].r, delta: m.points[n].delta, leftPct: m.points[n].x / 400 * 100, topPct: m.points[n].y / 150 * 100 })
      ] })
    ] }),
    /* @__PURE__ */ s("div", { className: "lcsc-graph-labels", children: [
      /* @__PURE__ */ o("span", { children: ie(((a = p.contest) == null ? void 0 : a.startTime) || p.startTime) }),
      /* @__PURE__ */ s("span", { className: "lcsc-graph-contests", children: [
        e.length,
        " contests"
      ] }),
      /* @__PURE__ */ o("span", { children: ie(((v = l.contest) == null ? void 0 : v.startTime) || l.startTime) })
    ] })
  ] });
}
function Pe({ entry: e, oldRating: c, newRating: r, delta: t, leftPct: n, topPct: i }) {
  var h, S;
  const m = t >= 0, p = i < 38, l = n < 22 ? "left" : n > 78 ? "right" : "center", a = l === "left" ? "0" : l === "right" ? "-100%" : "-50%", v = p ? "12px" : "calc(-100% - 12px)", d = ((h = e.contest) == null ? void 0 : h.title) || e.contestTitle || "Contest", y = ((S = e.contest) == null ? void 0 : S.startTime) || e.startTime, x = e.ranking, u = e.problemsSolved, f = e.totalProblems;
  return /* @__PURE__ */ s("div", { className: "lcsc-tip", style: { left: `${n}%`, top: `${i}%`, transform: `translate(${a}, ${v})` }, children: [
    /* @__PURE__ */ o("div", { className: "lcsc-tip-title", children: d }),
    /* @__PURE__ */ s("div", { className: "lcsc-tip-row", children: [
      /* @__PURE__ */ o("span", { children: "Rating" }),
      /* @__PURE__ */ s("span", { children: [
        Math.round(c),
        " → ",
        /* @__PURE__ */ o("strong", { style: { color: "var(--lcsc-line)" }, children: Math.round(r) }),
        " ",
        /* @__PURE__ */ s("span", { className: m ? "lcsc-tip-up" : "lcsc-tip-down", children: [
          "(",
          m ? "+" : "",
          Math.round(t),
          ")"
        ] })
      ] })
    ] }),
    x != null && /* @__PURE__ */ s("div", { className: "lcsc-tip-row", children: [
      /* @__PURE__ */ o("span", { children: "Rank" }),
      /* @__PURE__ */ s("span", { children: [
        "#",
        x
      ] })
    ] }),
    u != null && /* @__PURE__ */ s("div", { className: "lcsc-tip-row", children: [
      /* @__PURE__ */ o("span", { children: "Solved" }),
      /* @__PURE__ */ s("span", { children: [
        u,
        "/",
        f || 4
      ] })
    ] }),
    y && /* @__PURE__ */ s("div", { className: "lcsc-tip-row", children: [
      /* @__PURE__ */ o("span", { children: "Date" }),
      /* @__PURE__ */ o("span", { children: Te(y) })
    ] })
  ] });
}
function ie(e) {
  return e ? new Date(e * 1e3).toLocaleDateString(void 0, { month: "short", year: "numeric" }) : "";
}
function Te(e) {
  return e ? new Date(e * 1e3).toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric" }) : "";
}
export {
  We as LeetcodeCard,
  We as default,
  K as difficultyColor,
  je as difficultyList,
  ze as rankColor,
  He as rankFromRating,
  we as ratingColor,
  Se as ratingTierName
};
//# sourceMappingURL=leetcode-stats-card.js.map
