"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const t=require("react/jsx-runtime"),T=require("react"),oe="lcsc-styles",ye=`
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
`;function ve(){if(typeof document>"u"||document.getElementById(oe))return;const e=document.createElement("style");e.id=oe,e.textContent=ye,document.head.appendChild(e)}const le=[{min:3e3,name:"Legendary",color:"#FF0000"},{min:2600,name:"International Grandmaster",color:"#FF0000"},{min:2400,name:"Grandmaster",color:"#FF0000"},{min:2300,name:"International Master",color:"#FF8C00"},{min:2100,name:"Master",color:"#FF8C00"},{min:1900,name:"Candidate Master",color:"#AA00AA"},{min:1600,name:"Expert",color:"#0000FF"},{min:1400,name:"Specialist",color:"#03A89E"},{min:1200,name:"Pupil",color:"#008000"},{min:-1/0,name:"Newbie",color:"#808080"}];function ie(e){const n=Number(e)||0;for(const r of le)if(n>=r.min)return r.color;return"#808080"}const we=ie;function de(e){const n=Number(e)||0;for(const r of le)if(n>=r.min)return r.name;return"Unrated"}const be=de,me=[{key:"Easy",color:"#00B8A3"},{key:"Medium",color:"#FFC01E"},{key:"Hard",color:"#FF375F"}];function D(e){const n=String(e||"").toLowerCase(),r=me.find(s=>s.key.toLowerCase()===n);return r?r.color:"#808080"}function Se(){return[...me]}const je="data:image/png;base64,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",Ae="https://alfa-leetcode-api.onrender.com",G=[],_=5*60*1e3;function Ne(e){return e.startsWith("/")||e.includes("workers.dev")||e.includes("/api/leetcode")||e.includes("vercel.app")||e.endsWith(".netlify/functions/leetcode")}const H=new Map,W=new Map;function O(e,n){return`${e}::${n.toLowerCase()}`}function ee(e,n){return`lcsc-cache-v2:${O(e,n)}`}function Ce(e,n){try{if(typeof localStorage>"u")return null;const r=localStorage.getItem(ee(e,n));if(!r)return null;const s=JSON.parse(r);return!s||!s.timestamp||!s.data||Date.now()-s.timestamp>_?null:s.data}catch{return null}}function Fe(e,n,r){try{if(typeof localStorage>"u")return;localStorage.setItem(ee(e,n),JSON.stringify({timestamp:Date.now(),data:r}))}catch{}}function Me(e,n){const r=O(e,n),s=H.get(r);return s?Date.now()-s.timestamp>_?(H.delete(r),null):s.data:null}function K(e,n,r){H.set(O(e,n),{data:r,timestamp:Date.now()})}async function Ee(e,n,r=3){let s;for(let c=0;c<=r;c++)try{const l=await fetch(e,{signal:n});if(l.status===429){const f=l.headers.get("Retry-After")||l.headers.get("retry-after"),a=f?Math.min(parseInt(f,10)*1e3,1e4):Math.min(1e3*Math.pow(2,c),8e3);if(c<r){await new Promise(o=>setTimeout(o,a));continue}throw new Error(`LeetCode API error 429 (rate limited). Retrying in ${Math.round(a/1e3)}s…`)}if(!l.ok){let f=`LeetCode API error ${l.status}`;try{const a=await l.clone().json();a&&a.error?f+=`: ${a.error}`:a&&a.message&&(f+=`: ${a.message}`)}catch{}throw new Error(f)}const d=await l.json();if(d&&d.error)throw new Error(d.error);return d}catch(l){if(l.name==="AbortError")throw l;if(s=l,c<r&&l.message.includes("429"))continue;if(c<r&&(l.message.includes("Failed to fetch")||l.message.includes("Network"))){await new Promise(d=>setTimeout(d,1e3*(c+1)));continue}if(c===r)break}throw s}async function F(e,n,r=3){return Ee(e,n,r)}function M(e,n){if(W.has(e))return W.get(e);const r=n().finally(()=>W.delete(e));return W.set(e,r),r}async function ke(e,n,r,s=G){const c=encodeURIComponent(e);async function l(){let f;for(const a of s)if(a&&!a.includes("cors-anywhere"))try{if(a.includes("alfa-leetcode-api")||a.includes("leetcode-stats-api"))return await V(e,a,r);{const p=a.includes("?")?`${a}&username=${c}`:`${a.replace(/\/$/,"")}?username=${c}`,i=await M(p,()=>F(p,r,2));return B(i,e)}}catch(o){if(o.name==="AbortError")throw o;f=o;continue}throw f||new Error("All fallback APIs failed")}if(Ne(n)){const f=n.includes("?")?`${n}&username=${c}`:n.endsWith("/")?`${n}${c}`:n.includes("/api/leetcode")?`${n}?username=${c}`:`${n}/${c}`,a=[f];if(!f.includes("?username=")){const o=n.replace(/\/$/,"");a.push(`${o}?username=${c}`)}for(const o of a)try{const p=await M(o,()=>F(o,r,2));if(p)return B(p,e)}catch(p){if(p.name==="AbortError")throw p;if(p.message.includes("404"))continue;if(o===a[a.length-1])break}if(s&&s.length)try{return await l()}catch(o){throw o.name==="AbortError",o}throw new Error(`Failed to load from ${n}`)}else return V(e,n,r)}async function V(e,n,r){const s=n.replace(/\/$/,""),c=encodeURIComponent(e),[l,d,f]=await Promise.all([M(`${s}/userProfile/${c}`,()=>F(`${s}/userProfile/${c}`,r)),M(`${s}/${c}/solved`,()=>F(`${s}/${c}/solved`,r).catch(()=>null)),M(`${s}/${c}/contest`,()=>F(`${s}/${c}/contest`,r).catch(()=>null))]);if(!l||l.totalSolved===void 0&&!d)throw new Error(`Username "${e}" not found.`);return{profile:l,solved:d,contest:f}}function B(e,n){if(e.profile&&e.contest)return e;if(e.totalSolved!==void 0||e.easySolved!==void 0){const r={totalSolved:e.totalSolved,easySolved:e.easySolved,mediumSolved:e.mediumSolved,hardSolved:e.hardSolved,totalEasy:e.totalEasy,totalMedium:e.totalMedium,totalHard:e.totalHard,totalQuestions:e.totalQuestions,ranking:e.ranking,totalSubmissions:e.totalSubmissions},s=e.solved||{solvedProblem:e.totalSolved,easySolved:e.easySolved,mediumSolved:e.mediumSolved,hardSolved:e.hardSolved,totalSubmissionNum:e.totalSubmissionNum||e.totalSubmissions,acSubmissionNum:e.acSubmissionNum},c=e.contest||{contestRating:e.contestRating,contestGlobalRanking:e.contestGlobalRanking,contestTopPercentage:e.contestTopPercentage,contestAttend:e.contestAttend,contestParticipation:e.contestParticipation||e.contestHistory||[]};return{profile:r,solved:s,contest:c}}return{profile:e,solved:null,contest:null}}function ue({username:e,handle:n,title:r="LeetCode",showRank:s=!0,apiBase:c=Ae,fallbackApiBases:l=G,cacheTTL:d=_,className:f="",style:a}){const o=e||n,[p,i]=T.useState({status:"loading"});T.useEffect(()=>{ve()},[]),T.useEffect(()=>{if(!o){i({status:"error",error:"No LeetCode username provided."});return}const v=new AbortController,{signal:P}=v,te=Me(c,o);if(te){i({status:"ready",...te,fromCache:!0});return}const Q=Ce(c,o);if(Q){i({status:"ready",...Q,fromCache:!0}),K(c,o,Q);return}return i({status:"loading"}),(async()=>{try{const b=await ke(o,c,P,l);K(c,o,b),Fe(c,o,b),P.aborted||i({status:"ready",...b})}catch(b){if(b.name==="AbortError")return;const se=H.get(O(c,o));if(se){i({status:"ready",...se.data,fromCache:!0,stale:!0});return}try{const $=typeof localStorage<"u"&&localStorage.getItem(ee(c,o));if($){const A=JSON.parse($);if(A&&A.data){i({status:"ready",...A.data,fromCache:!0,stale:!0});return}}}catch{}if(b.message.includes("429")||b.message.includes("404"))try{const $=Array.isArray(l)?l:G;let A;for(const J of $)try{const re=J.includes("alfa-leetcode-api")?await V(o,J,P):await(async()=>{const ne=`${J.replace(/\/$/,"")}?username=${encodeURIComponent(o)}`,xe=await M(ne,()=>F(ne,P,2));return B(xe,o)})();K(c,o,re),i({status:"ready",...re,fromCache:!1});return}catch(ce){A=ce;continue}if(A)throw A}catch{}i({status:"error",error:b.message.includes("429")?"LeetCode API rate limited (429). Please wait a minute and refresh. This is from the shared proxy (120 req/hour). Self-host the proxy to avoid this – see README.":b.message||"Failed to load LeetCode data."})}})(),()=>v.abort()},[o,c,d,JSON.stringify(l)]);const x=`lcsc-card ${f}`.trim(),y=`https://leetcode.com/u/${encodeURIComponent(o||"")}/`;if(p.status==="loading")return t.jsxs("div",{className:x,style:a,children:[t.jsx(Z,{title:r,handle:o,profileUrl:y}),t.jsx("div",{className:"lcsc-message",children:"Loading LeetCode stats…"})]});if(p.status==="error")return t.jsxs("div",{className:x,style:a,children:[t.jsx(Z,{title:r,handle:o,profileUrl:y}),t.jsxs("div",{className:"lcsc-message lcsc-error",children:[p.error,t.jsxs("div",{style:{marginTop:"0.75rem",fontSize:"0.8rem",color:"var(--lcsc-muted)"},children:["Tip: Rate limits are per-IP on the shared proxy. Wait 60s, or self-host ",t.jsx("code",{children:"/api/leetcode"})," (Netlify Function) – see README."]})]})]});const{profile:h,solved:m,contest:u}=p,w=h.totalSolved??(m==null?void 0:m.solvedProblem)??0,E=h.easySolved??(m==null?void 0:m.easySolved)??0,Y=h.mediumSolved??(m==null?void 0:m.mediumSolved)??0,k=h.hardSolved??(m==null?void 0:m.hardSolved)??0,S=h.ranking??null,R=(m==null?void 0:m.totalSubmissionNum)||h.totalSubmissions||h.totalSubmissionNum||[],N=(m==null?void 0:m.acSubmissionNum)||h.acSubmissionNum||[],L=Array.isArray(R)?R.find(v=>v.difficulty==="All"):null,I=(L==null?void 0:L.count)??h.attempted??w,C=Array.isArray(N)?N.find(v=>v.difficulty==="All"):null,g=(C==null?void 0:C.count)??w,j=I?g/I*100:0,U=Number.isInteger(j)?j:Number(j.toFixed(1)),z=(u==null?void 0:u.contestRating)??h.contestRating??0,fe=Math.round(z),X=(u==null?void 0:u.contestTopPercentage)??h.contestTopPercentage??null;(u==null?void 0:u.contestAttend)??(u==null?void 0:u.attendedContestsCount)??h.contestAttend;const q=((u==null?void 0:u.contestParticipation)||(u==null?void 0:u.contestHistory)||h.contestHistory||[]).filter(v=>v.attended!==!1),he=q.length?Math.max(z,...q.map(v=>v.rating)):z,pe=Math.round(he),ge=[{label:"Easy",count:E,color:D("Easy")},{label:"Medium",count:Y,color:D("Medium")},{label:"Hard",count:k,color:D("Hard")}];return t.jsxs("a",{className:x,style:a,href:y,target:"_blank",rel:"noopener noreferrer",children:[t.jsx(Z,{title:r,handle:o}),t.jsxs("div",{className:"lcsc-body",children:[t.jsxs("section",{className:"lcsc-section lcsc-section--attempts",children:[t.jsxs("div",{className:"lcsc-stat",children:[t.jsx("span",{className:"lcsc-stat-value",children:I}),t.jsx("span",{className:"lcsc-stat-label",children:"Attempted"})]}),t.jsxs("div",{className:"lcsc-stat",children:[t.jsx("span",{className:"lcsc-stat-value",children:w}),t.jsx("span",{className:"lcsc-stat-label",children:"Solved"})]}),t.jsxs("div",{className:"lcsc-stat",children:[t.jsxs("span",{className:"lcsc-stat-value",children:[U,"%"]}),t.jsx("span",{className:"lcsc-stat-label",children:"Acceptance"})]})]}),t.jsxs("section",{className:"lcsc-section",children:[t.jsx("div",{className:"lcsc-section-title",children:"Solved by Difficulty"}),t.jsx(Re,{buckets:ge})]}),t.jsxs("section",{className:"lcsc-section lcsc-section--graph",children:[t.jsx("div",{className:"lcsc-section-title",children:"Contest Rating"}),t.jsxs("div",{className:"lcsc-rating-grid",children:[t.jsxs("div",{className:"lcsc-stat",children:[t.jsx("span",{className:"lcsc-stat-value",children:fe||"—"}),t.jsxs("span",{className:"lcsc-stat-label",children:["Current",s&&X!=null&&t.jsxs(t.Fragment,{children:[" · ",t.jsxs("span",{style:{color:"var(--lcsc-line)"},children:["Top ",X,"%"]})]}),s&&X==null&&S&&t.jsxs(t.Fragment,{children:[" · ",t.jsxs("span",{style:{color:"var(--lcsc-line)"},children:["#",S]})]})]})]}),t.jsxs("div",{className:"lcsc-stat",children:[t.jsx("span",{className:"lcsc-stat-value",children:pe||"—"}),t.jsx("span",{className:"lcsc-stat-label",children:"Max"})]})]}),t.jsx(Ie,{history:q})]})]})]})}function Re({buckets:e}){const n=Math.max(1,...e.map(s=>s.count));return e.reduce((s,c)=>s+c.count,0)===0?t.jsx("div",{className:"lcsc-dist-empty",children:"No problems solved yet."}):t.jsx("div",{className:"lcsc-dist",children:e.map(s=>t.jsxs("div",{className:"lcsc-dist-row",children:[t.jsx("span",{className:"lcsc-dist-label",style:{color:s.color},children:s.label}),t.jsx("span",{className:"lcsc-dist-track",children:t.jsx("span",{className:"lcsc-dist-fill",style:{width:`${s.count/n*100}%`,background:s.color}})}),t.jsx("span",{className:"lcsc-dist-count",children:s.count})]},s.label))})}function Z({title:e,handle:n,profileUrl:r}){const s=t.jsxs("div",{className:"lcsc-header",children:[t.jsxs("span",{className:"lcsc-title",children:[t.jsx(Le,{}),e]}),n&&t.jsx("span",{className:"lcsc-handle",children:n})]});return r?t.jsx("a",{className:"lcsc-header-link",href:r,target:"_blank",rel:"noopener noreferrer",children:s}):s}function Le(){return t.jsx("img",{className:"lcsc-logo",src:je,width:"17",height:"20",alt:"","aria-hidden":"true"})}function Ie({history:e}){var o,p;const s={top:10,right:8,bottom:10,left:8},[c,l]=T.useState(null),d=T.useMemo(()=>{if(!e||e.length===0)return null;const i=e.map(g=>g.rating),x=Math.min(...i),y=Math.max(...i),h=Math.floor((x-100)/100)*100,m=Math.ceil((y+100)/100)*100,u=m-h||1,w=400-s.left-s.right,E=150-s.top-s.bottom,Y=g=>s.left+(e.length===1?w/2:g/(e.length-1)*w),k=g=>s.top+E-(g-h)/u*E,S=e.map((g,j)=>{const U=j===0?1500:e[j-1].rating;return{x:Y(j),y:k(g.rating),r:g.rating,delta:g.rating-U,oldRating:U}}),R=S.map(g=>`${g.x.toFixed(1)},${g.y.toFixed(1)}`).join(" "),N=s.top+E,L=`${S[0].x.toFixed(1)},${N.toFixed(1)} ${R} ${S[S.length-1].x.toFixed(1)},${N.toFixed(1)}`,I=Math.max(100,Math.ceil(u/4/100)*100),C=[];for(let g=h;g<=m;g+=I)C.push({value:g,top:k(g)/150*100});return{lo:h,hi:m,points:S,line:R,area:L,y:k,baseY:N,ticks:C}},[e]);if(!d)return t.jsx("div",{className:"lcsc-graph-empty",children:"No rated contests yet."});const f=e[0],a=e[e.length-1];return t.jsxs("div",{className:"lcsc-graph-wrap",children:[t.jsxs("div",{className:"lcsc-graph-plot",children:[t.jsx("div",{className:"lcsc-graph-axis","aria-hidden":"true",children:d.ticks.map(i=>t.jsx("span",{style:{top:`${i.top}%`},children:i.value},i.value))}),t.jsxs("div",{className:"lcsc-graph-svg-wrap",children:[t.jsxs("svg",{className:"lcsc-graph",viewBox:"0 0 400 150",preserveAspectRatio:"none",role:"img","aria-label":"LeetCode contest rating history",children:[t.jsx("defs",{children:t.jsxs("linearGradient",{id:"lcsc-area",x1:"0",y1:"0",x2:"0",y2:"1",children:[t.jsx("stop",{offset:"0%",stopColor:"var(--lcsc-line)",stopOpacity:"0.35"}),t.jsx("stop",{offset:"100%",stopColor:"var(--lcsc-line)",stopOpacity:"0"})]})}),t.jsx("polygon",{points:d.area,fill:"url(#lcsc-area)"}),d.points.map((i,x)=>t.jsx("line",{x1:i.x,y1:i.y,x2:i.x,y2:d.baseY,stroke:"var(--lcsc-line)",strokeWidth:"1",strokeOpacity:"0.28",vectorEffect:"non-scaling-stroke"},`stem-${x}`)),t.jsx("polyline",{points:d.line,fill:"none",stroke:"var(--lcsc-line)",strokeWidth:"2",strokeLinejoin:"round",strokeLinecap:"round",vectorEffect:"non-scaling-stroke"}),d.points.map((i,x)=>t.jsx("circle",{cx:i.x,cy:i.y,r:c===x?"5":"3.4",fill:"var(--lcsc-line)",stroke:"#fff",strokeWidth:"1.5",vectorEffect:"non-scaling-stroke"},`pt-${x}`)),d.points.map((i,x)=>t.jsx("circle",{cx:i.x,cy:i.y,r:"9",fill:"transparent",style:{cursor:"pointer"},onMouseEnter:()=>l(x),onMouseLeave:()=>l(y=>y===x?null:y)},`hit-${x}`))]}),c!=null&&e[c]&&t.jsx(Te,{entry:e[c],oldRating:d.points[c].oldRating,newRating:d.points[c].r,delta:d.points[c].delta,leftPct:d.points[c].x/400*100,topPct:d.points[c].y/150*100})]})]}),t.jsxs("div",{className:"lcsc-graph-labels",children:[t.jsx("span",{children:ae(((o=f.contest)==null?void 0:o.startTime)||f.startTime)}),t.jsxs("span",{className:"lcsc-graph-contests",children:[e.length," contests"]}),t.jsx("span",{children:ae(((p=a.contest)==null?void 0:p.startTime)||a.startTime)})]})]})}function Te({entry:e,oldRating:n,newRating:r,delta:s,leftPct:c,topPct:l}){var u,w;const d=s>=0,f=l<38,a=c<22?"left":c>78?"right":"center",o=a==="left"?"0":a==="right"?"-100%":"-50%",p=f?"12px":"calc(-100% - 12px)",i=((u=e.contest)==null?void 0:u.title)||e.contestTitle||"Contest",x=((w=e.contest)==null?void 0:w.startTime)||e.startTime,y=e.ranking,h=e.problemsSolved,m=e.totalProblems;return t.jsxs("div",{className:"lcsc-tip",style:{left:`${c}%`,top:`${l}%`,transform:`translate(${o}, ${p})`},children:[t.jsx("div",{className:"lcsc-tip-title",children:i}),t.jsxs("div",{className:"lcsc-tip-row",children:[t.jsx("span",{children:"Rating"}),t.jsxs("span",{children:[Math.round(n)," → ",t.jsx("strong",{style:{color:"var(--lcsc-line)"},children:Math.round(r)})," ",t.jsxs("span",{className:d?"lcsc-tip-up":"lcsc-tip-down",children:["(",d?"+":"",Math.round(s),")"]})]})]}),y!=null&&t.jsxs("div",{className:"lcsc-tip-row",children:[t.jsx("span",{children:"Rank"}),t.jsxs("span",{children:["#",y]})]}),h!=null&&t.jsxs("div",{className:"lcsc-tip-row",children:[t.jsx("span",{children:"Solved"}),t.jsxs("span",{children:[h,"/",m||4]})]}),x&&t.jsxs("div",{className:"lcsc-tip-row",children:[t.jsx("span",{children:"Date"}),t.jsx("span",{children:Ue(x)})]})]})}function ae(e){return e?new Date(e*1e3).toLocaleDateString(void 0,{month:"short",year:"numeric"}):""}function Ue(e){return e?new Date(e*1e3).toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"}):""}exports.LeetcodeCard=ue;exports.default=ue;exports.difficultyColor=D;exports.difficultyList=Se;exports.rankColor=we;exports.rankFromRating=be;exports.ratingColor=ie;exports.ratingTierName=de;
//# sourceMappingURL=leetcode-stats-card.cjs.map
