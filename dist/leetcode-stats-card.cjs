"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const t=require("react/jsx-runtime"),F=require("react"),re="lcsc-styles",he=`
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
`;function pe(){if(typeof document>"u"||document.getElementById(re))return;const e=document.createElement("style");e.id=re,e.textContent=he,document.head.appendChild(e)}const ne=[{min:3e3,name:"Legendary",color:"#FF0000"},{min:2600,name:"International Grandmaster",color:"#FF0000"},{min:2400,name:"Grandmaster",color:"#FF0000"},{min:2300,name:"International Master",color:"#FF8C00"},{min:2100,name:"Master",color:"#FF8C00"},{min:1900,name:"Candidate Master",color:"#AA00AA"},{min:1600,name:"Expert",color:"#0000FF"},{min:1400,name:"Specialist",color:"#03A89E"},{min:1200,name:"Pupil",color:"#008000"},{min:-1/0,name:"Newbie",color:"#808080"}];function k(e){const r=Number(e)||0;for(const o of ne)if(r>=o.min)return o.color;return"#808080"}const ge=k;function ae(e){const r=Number(e)||0;for(const o of ne)if(r>=o.min)return o.name;return"Unrated"}const xe=ae,le=[{key:"Easy",color:"#00B8A3"},{key:"Medium",color:"#FFC01E"},{key:"Hard",color:"#FF375F"}];function D(e){const r=String(e||"").toLowerCase(),o=le.find(s=>s.key.toLowerCase()===r);return o?o.color:"#808080"}function ve(){return[...le]}const ye="/api/leetcode",Z="https://alfa-leetcode-api.onrender.com",ee=5*60*1e3,W=new Map,I=new Map;function _(e,r){return`${e}::${r.toLowerCase()}`}function te(e,r){return`lcsc-cache-v2:${_(e,r)}`}function be(e,r){try{if(typeof localStorage>"u")return null;const o=localStorage.getItem(te(e,r));if(!o)return null;const s=JSON.parse(o);return!s||!s.timestamp||!s.data||Date.now()-s.timestamp>ee?null:s.data}catch{return null}}function we(e,r,o){try{if(typeof localStorage>"u")return;localStorage.setItem(te(e,r),JSON.stringify({timestamp:Date.now(),data:o}))}catch{}}function je(e,r){const o=_(e,r),s=W.get(o);return s?Date.now()-s.timestamp>ee?(W.delete(o),null):s.data:null}function X(e,r,o){W.set(_(e,r),{data:o,timestamp:Date.now()})}async function Se(e,r,o=3){let s;for(let c=0;c<=o;c++)try{const i=await fetch(e,{signal:r});if(i.status===429){const f=i.headers.get("Retry-After")||i.headers.get("retry-after"),n=f?Math.min(parseInt(f,10)*1e3,1e4):Math.min(1e3*Math.pow(2,c),8e3);if(c<o){await new Promise(x=>setTimeout(x,n));continue}throw new Error(`LeetCode API error 429 (rate limited). Retrying in ${Math.round(n/1e3)}s…`)}if(!i.ok){let f=`LeetCode API error ${i.status}`;try{const n=await i.clone().json();n&&n.error?f+=`: ${n.error}`:n&&n.message&&(f+=`: ${n.message}`)}catch{}throw new Error(f)}const a=await i.json();if(a&&a.error)throw new Error(a.error);return a}catch(i){if(i.name==="AbortError")throw i;if(s=i,c<o&&i.message.includes("429"))continue;if(c<o&&(i.message.includes("Failed to fetch")||i.message.includes("Network"))){await new Promise(a=>setTimeout(a,1e3*(c+1)));continue}if(c===o)break}throw s}async function z(e,r,o=3){return Se(e,r,o)}function H(e,r){if(I.has(e))return I.get(e);const o=r().finally(()=>I.delete(e));return I.set(e,o),o}async function Ne(e,r,o){const s=encodeURIComponent(e);if(!r.includes("alfa-leetcode-api")&&!r.includes("leetcode-stats-api")){const i=r.includes("?")?`${r}&username=${s}`:r.endsWith("/")?`${r}${s}`:r.includes("/api/leetcode")?`${r}?username=${s}`:`${r}/${s}`,a=[i];if(!i.includes("?username=")){const f=r.replace(/\/$/,"");a.push(`${f}?username=${s}`)}for(const f of a)try{const n=await H(f,()=>z(f,o,2));if(n)return ke(n,e)}catch(n){if(n.name==="AbortError")throw n;if(n.message.includes("404"))continue;if(f===a[a.length-1])break}try{return await B(e,Z,o)}catch(f){throw f.name==="AbortError",f}}else return B(e,r,o)}async function B(e,r,o){const s=r.replace(/\/$/,""),c=encodeURIComponent(e),[i,a,f]=await Promise.all([H(`${s}/userProfile/${c}`,()=>z(`${s}/userProfile/${c}`,o)),H(`${s}/${c}/solved`,()=>z(`${s}/${c}/solved`,o).catch(()=>null)),H(`${s}/${c}/contest`,()=>z(`${s}/${c}/contest`,o).catch(()=>null))]);if(!i||i.totalSolved===void 0&&!a)throw new Error(`Username "${e}" not found.`);return{profile:i,solved:a,contest:f}}function ke(e,r){if(e.profile&&e.contest)return e;if(e.totalSolved!==void 0||e.easySolved!==void 0){const o={totalSolved:e.totalSolved,easySolved:e.easySolved,mediumSolved:e.mediumSolved,hardSolved:e.hardSolved,totalEasy:e.totalEasy,totalMedium:e.totalMedium,totalHard:e.totalHard,totalQuestions:e.totalQuestions,ranking:e.ranking,totalSubmissions:e.totalSubmissions},s=e.solved||{solvedProblem:e.totalSolved,easySolved:e.easySolved,mediumSolved:e.mediumSolved,hardSolved:e.hardSolved,totalSubmissionNum:e.totalSubmissionNum||e.totalSubmissions,acSubmissionNum:e.acSubmissionNum},c=e.contest||{contestRating:e.contestRating,contestGlobalRanking:e.contestGlobalRanking,contestTopPercentage:e.contestTopPercentage,contestAttend:e.contestAttend,contestParticipation:e.contestParticipation||e.contestHistory||[]};return{profile:o,solved:s,contest:c}}return{profile:e,solved:null,contest:null}}function ie({username:e,handle:r,title:o="LeetCode",showRank:s=!0,apiBase:c=ye,cacheTTL:i=ee,className:a="",style:f}){const n=e||r,[x,p]=F.useState({status:"loading"});F.useEffect(()=>{pe()},[]),F.useEffect(()=>{if(!n){p({status:"error",error:"No LeetCode username provided."});return}const v=new AbortController,{signal:q}=v,se=je(c,n);if(se){p({status:"ready",...se,fromCache:!0});return}const K=be(c,n);if(K){p({status:"ready",...K,fromCache:!0}),X(c,n,K);return}return p({status:"loading"}),(async()=>{try{const j=await Ne(n,c,q);X(c,n,j),we(c,n,j),q.aborted||p({status:"ready",...j})}catch(j){if(j.name==="AbortError")return;const oe=W.get(_(c,n));if(oe){p({status:"ready",...oe.data,fromCache:!0,stale:!0});return}try{const L=typeof localStorage<"u"&&localStorage.getItem(te(c,n));if(L){const Q=JSON.parse(L);if(Q&&Q.data){p({status:"ready",...Q.data,fromCache:!0,stale:!0});return}}}catch{}if(c!==Z&&j.message.includes("429"))try{const L=await B(n,Z,q);X(c,n,L),p({status:"ready",...L,fromCache:!1});return}catch{}p({status:"error",error:j.message.includes("429")?"LeetCode API rate limited (429). Please wait a minute and refresh. This is from the shared proxy (120 req/hour). Self-host the proxy to avoid this – see README.":j.message||"Failed to load LeetCode data."})}})(),()=>v.abort()},[n,c,i]);const b=`lcsc-card ${a}`.trim(),d=`https://leetcode.com/u/${encodeURIComponent(n||"")}/`;if(x.status==="loading")return t.jsxs("div",{className:b,style:f,children:[t.jsx(V,{title:o,handle:n,profileUrl:d}),t.jsx("div",{className:"lcsc-message",children:"Loading LeetCode stats…"})]});if(x.status==="error")return t.jsxs("div",{className:b,style:f,children:[t.jsx(V,{title:o,handle:n,profileUrl:d}),t.jsxs("div",{className:"lcsc-message lcsc-error",children:[x.error,t.jsxs("div",{style:{marginTop:"0.75rem",fontSize:"0.8rem",color:"var(--lcsc-muted)"},children:["Tip: Rate limits are per-IP on the shared proxy. Wait 60s, or self-host ",t.jsx("code",{children:"/api/leetcode"})," (Netlify Function) – see README."]})]})]});const{profile:l,solved:m,contest:u}=x,g=l.totalSolved??(m==null?void 0:m.solvedProblem)??0,y=l.easySolved??(m==null?void 0:m.easySolved)??0,E=l.mediumSolved??(m==null?void 0:m.mediumSolved)??0,M=l.hardSolved??(m==null?void 0:m.hardSolved)??0,U=l.totalEasy??961,$=l.totalMedium??2105,S=l.totalHard??967,A=l.ranking??null,C=(m==null?void 0:m.totalSubmissionNum)||l.totalSubmissions||l.totalSubmissionNum||[],R=(m==null?void 0:m.acSubmissionNum)||l.acSubmissionNum||[],w=Array.isArray(C)?C.find(v=>v.difficulty==="All"):null,T=(w==null?void 0:w.count)??l.attempted??g,h=(w==null?void 0:w.submissions)??l.totalSubmissionsCount??0,N=Array.isArray(R)?R.find(v=>v.difficulty==="All"):null,P=(N==null?void 0:N.submissions)??l.acSubmissionsCount??0,de=h?Math.round(P/h*100):l.acceptance??0,O=(u==null?void 0:u.contestRating)??l.contestRating??0,G=Math.round(O),Y=(u==null?void 0:u.contestTopPercentage)??l.contestTopPercentage??null;(u==null?void 0:u.contestAttend)??(u==null?void 0:u.attendedContestsCount)??l.contestAttend;const J=((u==null?void 0:u.contestParticipation)||(u==null?void 0:u.contestHistory)||l.contestHistory||[]).filter(v=>v.attended!==!1),me=J.length?Math.max(O,...J.map(v=>v.rating)):O,ue=Math.round(me),fe=[{label:"Easy",count:y,total:U,color:D("Easy")},{label:"Medium",count:E,total:$,color:D("Medium")},{label:"Hard",count:M,total:S,color:D("Hard")}];return t.jsxs("a",{className:b,style:f,href:d,target:"_blank",rel:"noopener noreferrer",children:[t.jsx(V,{title:o,handle:n}),t.jsxs("div",{className:"lcsc-body",children:[t.jsxs("section",{className:"lcsc-section lcsc-section--attempts",children:[t.jsxs("div",{className:"lcsc-stat",children:[t.jsx("span",{className:"lcsc-stat-value",children:T}),t.jsx("span",{className:"lcsc-stat-label",children:"Attempted"})]}),t.jsxs("div",{className:"lcsc-stat",children:[t.jsx("span",{className:"lcsc-stat-value",children:g}),t.jsx("span",{className:"lcsc-stat-label",children:"Solved"})]}),t.jsxs("div",{className:"lcsc-stat",children:[t.jsxs("span",{className:"lcsc-stat-value",children:[de,"%"]}),t.jsx("span",{className:"lcsc-stat-label",children:"Acceptance"})]})]}),t.jsxs("section",{className:"lcsc-section",children:[t.jsx("div",{className:"lcsc-section-title",children:"Solved by Difficulty"}),t.jsx(Ce,{buckets:fe})]}),t.jsxs("section",{className:"lcsc-section lcsc-section--graph",children:[t.jsx("div",{className:"lcsc-section-title",children:"Contest Rating"}),t.jsxs("div",{className:"lcsc-rating-grid",children:[t.jsxs("div",{className:"lcsc-stat",children:[t.jsx("span",{className:"lcsc-stat-value",children:G||"—"}),t.jsxs("span",{className:"lcsc-stat-label",children:["Current",s&&Y!=null&&t.jsxs(t.Fragment,{children:[" · ",t.jsxs("span",{style:{color:k(G)},children:["Top ",Y,"%"]})]}),s&&Y==null&&A&&t.jsxs(t.Fragment,{children:[" · ",t.jsxs("span",{style:{color:k(G)},children:["#",A]})]})]})]}),t.jsxs("div",{className:"lcsc-stat",children:[t.jsx("span",{className:"lcsc-stat-value",children:ue||"—"}),t.jsx("span",{className:"lcsc-stat-label",children:"Max"})]})]}),t.jsx($e,{history:J})]})]})]})}function Ce({buckets:e}){const r=Math.max(1,...e.map(s=>s.count));return e.reduce((s,c)=>s+c.count,0)===0?t.jsx("div",{className:"lcsc-dist-empty",children:"No problems solved yet."}):t.jsx("div",{className:"lcsc-dist",children:e.map(s=>t.jsxs("div",{className:"lcsc-dist-row",children:[t.jsx("span",{className:"lcsc-dist-label",style:{color:s.color},children:s.label}),t.jsx("span",{className:"lcsc-dist-track",children:t.jsx("span",{className:"lcsc-dist-fill",style:{width:`${s.count/r*100}%`,background:s.color}})}),t.jsx("span",{className:"lcsc-dist-count",children:s.count}),s.total?t.jsxs("span",{className:"lcsc-dist-total",children:["/ ",s.total]}):null]},s.label))})}function V({title:e,handle:r,profileUrl:o}){const s=t.jsxs("div",{className:"lcsc-header",children:[t.jsxs("span",{className:"lcsc-title",children:[t.jsx(Me,{}),e]}),r&&t.jsx("span",{className:"lcsc-handle",children:r})]});return o?t.jsx("a",{className:"lcsc-header-link",href:o,target:"_blank",rel:"noopener noreferrer",children:s}):s}function Me(){return t.jsxs("svg",{className:"lcsc-logo",width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",fill:"none",children:[t.jsx("path",{d:"M8 6 L3 12 L8 18",stroke:"#282828",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"}),t.jsx("path",{d:"M13.5 4 L10.5 20",stroke:"#FFA116",strokeWidth:"2.2",strokeLinecap:"round"}),t.jsx("path",{d:"M16 6 L21 12 L16 18",stroke:"#282828",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})]})}function $e({history:e}){var p,b;const s={top:10,right:8,bottom:10,left:8},[c,i]=F.useState(null),a=F.useMemo(()=>{if(!e||e.length===0)return null;const d=e.map(h=>h.rating),l=Math.min(...d),m=Math.max(...d),u=Math.floor((l-100)/100)*100,g=Math.ceil((m+100)/100)*100,y=g-u||1,E=400-s.left-s.right,M=150-s.top-s.bottom,U=h=>s.left+(e.length===1?E/2:h/(e.length-1)*E),$=h=>s.top+M-(h-u)/y*M,S=e.map((h,N)=>{const P=N===0?1500:e[N-1].rating;return{x:U(N),y:$(h.rating),r:h.rating,delta:h.rating-P,oldRating:P}}),A=S.map(h=>`${h.x.toFixed(1)},${h.y.toFixed(1)}`).join(" "),C=s.top+M,R=`${S[0].x.toFixed(1)},${C.toFixed(1)} ${A} ${S[S.length-1].x.toFixed(1)},${C.toFixed(1)}`,w=Math.max(100,Math.ceil(y/4/100)*100),T=[];for(let h=u;h<=g;h+=w)T.push({value:h,top:$(h)/150*100});return{lo:u,hi:g,points:S,line:A,area:R,y:$,baseY:C,ticks:T}},[e]);if(!a)return t.jsx("div",{className:"lcsc-graph-empty",children:"No rated contests yet."});const f=[{from:0,to:1200,color:"#cccccc"},{from:1200,to:1400,color:"#77ff77"},{from:1400,to:1600,color:"#77ddbb"},{from:1600,to:1900,color:"#aaaaff"},{from:1900,to:2100,color:"#ff88ff"},{from:2100,to:2400,color:"#ffcc88"},{from:2400,to:4e3,color:"#ff7777"}],n=e[0],x=e[e.length-1];return t.jsxs("div",{className:"lcsc-graph-wrap",children:[t.jsxs("div",{className:"lcsc-graph-plot",children:[t.jsx("div",{className:"lcsc-graph-axis","aria-hidden":"true",children:a.ticks.map(d=>t.jsx("span",{style:{top:`${d.top}%`},children:d.value},d.value))}),t.jsxs("div",{className:"lcsc-graph-svg-wrap",children:[t.jsxs("svg",{className:"lcsc-graph",viewBox:"0 0 400 150",preserveAspectRatio:"none",role:"img","aria-label":"LeetCode contest rating history",children:[t.jsx("defs",{children:t.jsxs("linearGradient",{id:"lcsc-area",x1:"0",y1:"0",x2:"0",y2:"1",children:[t.jsx("stop",{offset:"0%",stopColor:"var(--lcsc-line)",stopOpacity:"0.35"}),t.jsx("stop",{offset:"100%",stopColor:"var(--lcsc-line)",stopOpacity:"0"})]})}),f.map((d,l)=>{const m=Math.min(a.hi,d.to),u=Math.max(a.lo,d.from);if(m<=u)return null;const g=a.y(m),y=a.y(u);return t.jsx("rect",{x:0,y:g,width:400,height:Math.max(0,y-g),fill:d.color,opacity:"0.28"},l)}),t.jsx("polygon",{points:a.area,fill:"url(#lcsc-area)"}),a.points.map((d,l)=>t.jsx("line",{x1:d.x,y1:d.y,x2:d.x,y2:a.baseY,stroke:k(d.r),strokeWidth:"1",strokeOpacity:"0.28",vectorEffect:"non-scaling-stroke"},`stem-${l}`)),t.jsx("polyline",{points:a.line,fill:"none",stroke:"var(--lcsc-line)",strokeWidth:"2",strokeLinejoin:"round",strokeLinecap:"round",vectorEffect:"non-scaling-stroke"}),a.points.map((d,l)=>t.jsx("circle",{cx:d.x,cy:d.y,r:c===l?"5":"3.4",fill:k(d.r),stroke:"#fff",strokeWidth:"1.5",vectorEffect:"non-scaling-stroke"},`pt-${l}`)),a.points.map((d,l)=>t.jsx("circle",{cx:d.x,cy:d.y,r:"9",fill:"transparent",style:{cursor:"pointer"},onMouseEnter:()=>i(l),onMouseLeave:()=>i(m=>m===l?null:m)},`hit-${l}`))]}),c!=null&&e[c]&&t.jsx(Ae,{entry:e[c],oldRating:a.points[c].oldRating,newRating:a.points[c].r,delta:a.points[c].delta,leftPct:a.points[c].x/400*100,topPct:a.points[c].y/150*100})]})]}),t.jsxs("div",{className:"lcsc-graph-labels",children:[t.jsx("span",{children:ce(((p=n.contest)==null?void 0:p.startTime)||n.startTime)}),t.jsxs("span",{className:"lcsc-graph-contests",children:[e.length," contests"]}),t.jsx("span",{children:ce(((b=x.contest)==null?void 0:b.startTime)||x.startTime)})]})]})}function Ae({entry:e,oldRating:r,newRating:o,delta:s,leftPct:c,topPct:i}){var g,y;const a=s>=0,f=i<38,n=c<22?"left":c>78?"right":"center",x=n==="left"?"0":n==="right"?"-100%":"-50%",p=f?"12px":"calc(-100% - 12px)",b=((g=e.contest)==null?void 0:g.title)||e.contestTitle||"Contest",d=((y=e.contest)==null?void 0:y.startTime)||e.startTime,l=e.ranking,m=e.problemsSolved,u=e.totalProblems;return t.jsxs("div",{className:"lcsc-tip",style:{left:`${c}%`,top:`${i}%`,transform:`translate(${x}, ${p})`},children:[t.jsx("div",{className:"lcsc-tip-title",children:b}),t.jsxs("div",{className:"lcsc-tip-row",children:[t.jsx("span",{children:"Rating"}),t.jsxs("span",{children:[Math.round(r)," → ",t.jsx("strong",{style:{color:k(o)},children:Math.round(o)})," ",t.jsxs("span",{className:a?"lcsc-tip-up":"lcsc-tip-down",children:["(",a?"+":"",Math.round(s),")"]})]})]}),l!=null&&t.jsxs("div",{className:"lcsc-tip-row",children:[t.jsx("span",{children:"Rank"}),t.jsxs("span",{children:["#",l]})]}),m!=null&&t.jsxs("div",{className:"lcsc-tip-row",children:[t.jsx("span",{children:"Solved"}),t.jsxs("span",{children:[m,"/",u||4]})]}),d&&t.jsxs("div",{className:"lcsc-tip-row",children:[t.jsx("span",{children:"Date"}),t.jsx("span",{children:Le(d)})]})]})}function ce(e){return e?new Date(e*1e3).toLocaleDateString(void 0,{month:"short",year:"numeric"}):""}function Le(e){return e?new Date(e*1e3).toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"}):""}exports.LeetcodeCard=ie;exports.default=ie;exports.difficultyColor=D;exports.difficultyList=ve;exports.rankColor=ge;exports.rankFromRating=xe;exports.ratingColor=k;exports.ratingTierName=ae;
//# sourceMappingURL=leetcode-stats-card.cjs.map
