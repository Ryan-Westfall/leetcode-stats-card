"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const t=require("react/jsx-runtime"),R=require("react"),ie="lcsc-styles",we=`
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
`;function je(){if(typeof document>"u"||document.getElementById(ie))return;const e=document.createElement("style");e.id=ie,e.textContent=we,document.head.appendChild(e)}const me=[{min:3e3,name:"Legendary",color:"#FF0000"},{min:2600,name:"International Grandmaster",color:"#FF0000"},{min:2400,name:"Grandmaster",color:"#FF0000"},{min:2300,name:"International Master",color:"#FF8C00"},{min:2100,name:"Master",color:"#FF8C00"},{min:1900,name:"Candidate Master",color:"#AA00AA"},{min:1600,name:"Expert",color:"#0000FF"},{min:1400,name:"Specialist",color:"#03A89E"},{min:1200,name:"Pupil",color:"#008000"},{min:-1/0,name:"Newbie",color:"#808080"}];function C(e){const s=Number(e)||0;for(const c of me)if(s>=c.min)return c.color;return"#808080"}const Se=C;function ue(e){const s=Number(e)||0;for(const c of me)if(s>=c.min)return c.name;return"Unrated"}const Ne=ue,fe=[{key:"Easy",color:"#00B8A3"},{key:"Medium",color:"#FFC01E"},{key:"Hard",color:"#FF375F"}];function _(e){const s=String(e||"").toLowerCase(),c=fe.find(o=>o.key.toLowerCase()===s);return c?c.color:"#808080"}function $e(){return[...fe]}const ke="/api/leetcode",Ce="https://leetcode-stats-card.ryan-westfall.workers.dev",ee=[Ce,"https://alfa-leetcode-api.onrender.com"],se=5*60*1e3,U=new Map,W=new Map;function G(e,s){return`${e}::${s.toLowerCase()}`}function oe(e,s){return`lcsc-cache-v2:${G(e,s)}`}function Ae(e,s){try{if(typeof localStorage>"u")return null;const c=localStorage.getItem(oe(e,s));if(!c)return null;const o=JSON.parse(c);return!o||!o.timestamp||!o.data||Date.now()-o.timestamp>se?null:o.data}catch{return null}}function Me(e,s,c){try{if(typeof localStorage>"u")return;localStorage.setItem(oe(e,s),JSON.stringify({timestamp:Date.now(),data:c}))}catch{}}function Fe(e,s){const c=G(e,s),o=U.get(c);return o?Date.now()-o.timestamp>se?(U.delete(c),null):o.data:null}function Z(e,s,c){U.set(G(e,s),{data:c,timestamp:Date.now()})}async function Le(e,s,c=3){let o;for(let r=0;r<=c;r++)try{const i=await fetch(e,{signal:s});if(i.status===429){const h=i.headers.get("Retry-After")||i.headers.get("retry-after"),a=h?Math.min(parseInt(h,10)*1e3,1e4):Math.min(1e3*Math.pow(2,r),8e3);if(r<c){await new Promise(n=>setTimeout(n,a));continue}throw new Error(`LeetCode API error 429 (rate limited). Retrying in ${Math.round(a/1e3)}s…`)}if(!i.ok){let h=`LeetCode API error ${i.status}`;try{const a=await i.clone().json();a&&a.error?h+=`: ${a.error}`:a&&a.message&&(h+=`: ${a.message}`)}catch{}throw new Error(h)}const l=await i.json();if(l&&l.error)throw new Error(l.error);return l}catch(i){if(i.name==="AbortError")throw i;if(o=i,r<c&&i.message.includes("429"))continue;if(r<c&&(i.message.includes("Failed to fetch")||i.message.includes("Network"))){await new Promise(l=>setTimeout(l,1e3*(r+1)));continue}if(r===c)break}throw o}async function $(e,s,c=3){return Le(e,s,c)}function k(e,s){if(W.has(e))return W.get(e);const c=s().finally(()=>W.delete(e));return W.set(e,c),c}async function Ee(e,s,c,o=ee){const r=encodeURIComponent(e);async function i(){let h;for(const a of o)if(a)try{if(a.includes("alfa-leetcode-api")||a.includes("leetcode-stats-api"))return await te(e,a,c);{const p=a.includes("?")?`${a}&username=${r}`:`${a.replace(/\/$/,"")}?username=${r}`,y=await k(p,()=>$(p,c,2));return O(y,e)}}catch(n){if(n.name==="AbortError")throw n;h=n;continue}throw h||new Error("All fallback APIs failed")}if(!s.includes("alfa-leetcode-api")&&!s.includes("leetcode-stats-api")&&!s.includes("workers.dev")){const h=s.includes("?")?`${s}&username=${r}`:s.endsWith("/")?`${s}${r}`:s.includes("/api/leetcode")?`${s}?username=${r}`:`${s}/${r}`,a=[h];if(!h.includes("?username=")){const n=s.replace(/\/$/,"");a.push(`${n}?username=${r}`)}for(const n of a)try{const p=await k(n,()=>$(n,c,2));if(p)return O(p,e)}catch(p){if(p.name==="AbortError")throw p;if(p.message.includes("404"))continue;if(n===a[a.length-1])break}try{return await i()}catch(n){throw n.name==="AbortError",n}}else if(s.includes("workers.dev")){const h=s.includes("?")?`${s}&username=${r}`:`${s.replace(/\/$/,"")}?username=${r}`,a=await k(h,()=>$(h,c,2));return O(a)}else return te(e,s,c)}async function te(e,s,c){const o=s.replace(/\/$/,""),r=encodeURIComponent(e),[i,l,h]=await Promise.all([k(`${o}/userProfile/${r}`,()=>$(`${o}/userProfile/${r}`,c)),k(`${o}/${r}/solved`,()=>$(`${o}/${r}/solved`,c).catch(()=>null)),k(`${o}/${r}/contest`,()=>$(`${o}/${r}/contest`,c).catch(()=>null))]);if(!i||i.totalSolved===void 0&&!l)throw new Error(`Username "${e}" not found.`);return{profile:i,solved:l,contest:h}}function O(e,s){if(e.profile&&e.contest)return e;if(e.totalSolved!==void 0||e.easySolved!==void 0){const c={totalSolved:e.totalSolved,easySolved:e.easySolved,mediumSolved:e.mediumSolved,hardSolved:e.hardSolved,totalEasy:e.totalEasy,totalMedium:e.totalMedium,totalHard:e.totalHard,totalQuestions:e.totalQuestions,ranking:e.ranking,totalSubmissions:e.totalSubmissions},o=e.solved||{solvedProblem:e.totalSolved,easySolved:e.easySolved,mediumSolved:e.mediumSolved,hardSolved:e.hardSolved,totalSubmissionNum:e.totalSubmissionNum||e.totalSubmissions,acSubmissionNum:e.acSubmissionNum},r=e.contest||{contestRating:e.contestRating,contestGlobalRanking:e.contestGlobalRanking,contestTopPercentage:e.contestTopPercentage,contestAttend:e.contestAttend,contestParticipation:e.contestParticipation||e.contestHistory||[]};return{profile:c,solved:o,contest:r}}return{profile:e,solved:null,contest:null}}function he({username:e,handle:s,title:c="LeetCode",showRank:o=!0,apiBase:r=ke,fallbackApiBases:i=ee,cacheTTL:l=se,className:h="",style:a}){const n=e||s,[p,y]=R.useState({status:"loading"});R.useEffect(()=>{je()},[]),R.useEffect(()=>{if(!n){y({status:"error",error:"No LeetCode username provided."});return}const b=new AbortController,{signal:H}=b,re=Fe(r,n);if(re){y({status:"ready",...re,fromCache:!0});return}const X=Ae(r,n);if(X){y({status:"ready",...X,fromCache:!0}),Z(r,n,X);return}return y({status:"loading"}),(async()=>{try{const j=await Ee(n,r,H,i);Z(r,n,j),Me(r,n,j),H.aborted||y({status:"ready",...j})}catch(j){if(j.name==="AbortError")return;const ce=U.get(G(r,n));if(ce){y({status:"ready",...ce.data,fromCache:!0,stale:!0});return}try{const z=typeof localStorage<"u"&&localStorage.getItem(oe(r,n));if(z){const N=JSON.parse(z);if(N&&N.data){y({status:"ready",...N.data,fromCache:!0,stale:!0});return}}}catch{}if(j.message.includes("429")||j.message.includes("404"))try{const z=Array.isArray(i)?i:ee;let N;for(const V of z)try{const ae=V.includes("alfa-leetcode-api")?await te(n,V,H):await(async()=>{const le=`${V.replace(/\/$/,"")}?username=${encodeURIComponent(n)}`,be=await k(le,()=>$(le,H,2));return O(be,n)})();Z(r,n,ae),y({status:"ready",...ae,fromCache:!1});return}catch(ne){N=ne;continue}if(N)throw N}catch{}y({status:"error",error:j.message.includes("429")?"LeetCode API rate limited (429). Please wait a minute and refresh. This is from the shared proxy (120 req/hour). Self-host the proxy to avoid this – see README.":j.message||"Failed to load LeetCode data."})}})(),()=>b.abort()},[n,r,i,l]);const m=`lcsc-card ${h}`.trim(),g=`https://leetcode.com/u/${encodeURIComponent(n||"")}/`;if(p.status==="loading")return t.jsxs("div",{className:m,style:a,children:[t.jsx(B,{title:c,handle:n,profileUrl:g}),t.jsx("div",{className:"lcsc-message",children:"Loading LeetCode stats…"})]});if(p.status==="error")return t.jsxs("div",{className:m,style:a,children:[t.jsx(B,{title:c,handle:n,profileUrl:g}),t.jsxs("div",{className:"lcsc-message lcsc-error",children:[p.error,t.jsxs("div",{style:{marginTop:"0.75rem",fontSize:"0.8rem",color:"var(--lcsc-muted)"},children:["Tip: Rate limits are per-IP on the shared proxy. Wait 60s, or self-host ",t.jsx("code",{children:"/api/leetcode"})," (Netlify Function) – see README."]})]})]});const{profile:d,solved:u,contest:f}=p,v=d.totalSolved??(u==null?void 0:u.solvedProblem)??0,T=d.easySolved??(u==null?void 0:u.easySolved)??0,L=d.mediumSolved??(u==null?void 0:u.mediumSolved)??0,Y=d.hardSolved??(u==null?void 0:u.hardSolved)??0,E=d.totalEasy??961,S=d.totalMedium??2105,P=d.totalHard??967,A=d.ranking??null,I=(u==null?void 0:u.totalSubmissionNum)||d.totalSubmissions||d.totalSubmissionNum||[],D=(u==null?void 0:u.acSubmissionNum)||d.acSubmissionNum||[],w=Array.isArray(I)?I.find(b=>b.difficulty==="All"):null,x=(w==null?void 0:w.count)??d.attempted??v,M=(w==null?void 0:w.submissions)??d.totalSubmissionsCount??0,F=Array.isArray(D)?D.find(b=>b.difficulty==="All"):null,pe=(F==null?void 0:F.submissions)??d.acSubmissionsCount??0,ge=M?Math.round(pe/M*100):d.acceptance??0,J=(f==null?void 0:f.contestRating)??d.contestRating??0,q=Math.round(J),K=(f==null?void 0:f.contestTopPercentage)??d.contestTopPercentage??null;(f==null?void 0:f.contestAttend)??(f==null?void 0:f.attendedContestsCount)??d.contestAttend;const Q=((f==null?void 0:f.contestParticipation)||(f==null?void 0:f.contestHistory)||d.contestHistory||[]).filter(b=>b.attended!==!1),xe=Q.length?Math.max(J,...Q.map(b=>b.rating)):J,ye=Math.round(xe),ve=[{label:"Easy",count:T,total:E,color:_("Easy")},{label:"Medium",count:L,total:S,color:_("Medium")},{label:"Hard",count:Y,total:P,color:_("Hard")}];return t.jsxs("a",{className:m,style:a,href:g,target:"_blank",rel:"noopener noreferrer",children:[t.jsx(B,{title:c,handle:n}),t.jsxs("div",{className:"lcsc-body",children:[t.jsxs("section",{className:"lcsc-section lcsc-section--attempts",children:[t.jsxs("div",{className:"lcsc-stat",children:[t.jsx("span",{className:"lcsc-stat-value",children:x}),t.jsx("span",{className:"lcsc-stat-label",children:"Attempted"})]}),t.jsxs("div",{className:"lcsc-stat",children:[t.jsx("span",{className:"lcsc-stat-value",children:v}),t.jsx("span",{className:"lcsc-stat-label",children:"Solved"})]}),t.jsxs("div",{className:"lcsc-stat",children:[t.jsxs("span",{className:"lcsc-stat-value",children:[ge,"%"]}),t.jsx("span",{className:"lcsc-stat-label",children:"Acceptance"})]})]}),t.jsxs("section",{className:"lcsc-section",children:[t.jsx("div",{className:"lcsc-section-title",children:"Solved by Difficulty"}),t.jsx(Re,{buckets:ve})]}),t.jsxs("section",{className:"lcsc-section lcsc-section--graph",children:[t.jsx("div",{className:"lcsc-section-title",children:"Contest Rating"}),t.jsxs("div",{className:"lcsc-rating-grid",children:[t.jsxs("div",{className:"lcsc-stat",children:[t.jsx("span",{className:"lcsc-stat-value",children:q||"—"}),t.jsxs("span",{className:"lcsc-stat-label",children:["Current",o&&K!=null&&t.jsxs(t.Fragment,{children:[" · ",t.jsxs("span",{style:{color:C(q)},children:["Top ",K,"%"]})]}),o&&K==null&&A&&t.jsxs(t.Fragment,{children:[" · ",t.jsxs("span",{style:{color:C(q)},children:["#",A]})]})]})]}),t.jsxs("div",{className:"lcsc-stat",children:[t.jsx("span",{className:"lcsc-stat-value",children:ye||"—"}),t.jsx("span",{className:"lcsc-stat-label",children:"Max"})]})]}),t.jsx(Pe,{history:Q})]})]})]})}function Re({buckets:e}){const s=Math.max(1,...e.map(o=>o.count));return e.reduce((o,r)=>o+r.count,0)===0?t.jsx("div",{className:"lcsc-dist-empty",children:"No problems solved yet."}):t.jsx("div",{className:"lcsc-dist",children:e.map(o=>t.jsxs("div",{className:"lcsc-dist-row",children:[t.jsx("span",{className:"lcsc-dist-label",style:{color:o.color},children:o.label}),t.jsx("span",{className:"lcsc-dist-track",children:t.jsx("span",{className:"lcsc-dist-fill",style:{width:`${o.count/s*100}%`,background:o.color}})}),t.jsx("span",{className:"lcsc-dist-count",children:o.count}),o.total?t.jsxs("span",{className:"lcsc-dist-total",children:["/ ",o.total]}):null]},o.label))})}function B({title:e,handle:s,profileUrl:c}){const o=t.jsxs("div",{className:"lcsc-header",children:[t.jsxs("span",{className:"lcsc-title",children:[t.jsx(Te,{}),e]}),s&&t.jsx("span",{className:"lcsc-handle",children:s})]});return c?t.jsx("a",{className:"lcsc-header-link",href:c,target:"_blank",rel:"noopener noreferrer",children:o}):o}function Te(){return t.jsxs("svg",{className:"lcsc-logo",width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",fill:"none",children:[t.jsx("path",{d:"M8 6 L3 12 L8 18",stroke:"#282828",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"}),t.jsx("path",{d:"M13.5 4 L10.5 20",stroke:"#FFA116",strokeWidth:"2.2",strokeLinecap:"round"}),t.jsx("path",{d:"M16 6 L21 12 L16 18",stroke:"#282828",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Pe({history:e}){var p,y;const o={top:10,right:8,bottom:10,left:8},[r,i]=R.useState(null),l=R.useMemo(()=>{if(!e||e.length===0)return null;const m=e.map(x=>x.rating),g=Math.min(...m),d=Math.max(...m),u=Math.floor((g-100)/100)*100,f=Math.ceil((d+100)/100)*100,v=f-u||1,T=400-o.left-o.right,L=150-o.top-o.bottom,Y=x=>o.left+(e.length===1?T/2:x/(e.length-1)*T),E=x=>o.top+L-(x-u)/v*L,S=e.map((x,M)=>{const F=M===0?1500:e[M-1].rating;return{x:Y(M),y:E(x.rating),r:x.rating,delta:x.rating-F,oldRating:F}}),P=S.map(x=>`${x.x.toFixed(1)},${x.y.toFixed(1)}`).join(" "),A=o.top+L,I=`${S[0].x.toFixed(1)},${A.toFixed(1)} ${P} ${S[S.length-1].x.toFixed(1)},${A.toFixed(1)}`,D=Math.max(100,Math.ceil(v/4/100)*100),w=[];for(let x=u;x<=f;x+=D)w.push({value:x,top:E(x)/150*100});return{lo:u,hi:f,points:S,line:P,area:I,y:E,baseY:A,ticks:w}},[e]);if(!l)return t.jsx("div",{className:"lcsc-graph-empty",children:"No rated contests yet."});const h=[{from:0,to:1200,color:"#cccccc"},{from:1200,to:1400,color:"#77ff77"},{from:1400,to:1600,color:"#77ddbb"},{from:1600,to:1900,color:"#aaaaff"},{from:1900,to:2100,color:"#ff88ff"},{from:2100,to:2400,color:"#ffcc88"},{from:2400,to:4e3,color:"#ff7777"}],a=e[0],n=e[e.length-1];return t.jsxs("div",{className:"lcsc-graph-wrap",children:[t.jsxs("div",{className:"lcsc-graph-plot",children:[t.jsx("div",{className:"lcsc-graph-axis","aria-hidden":"true",children:l.ticks.map(m=>t.jsx("span",{style:{top:`${m.top}%`},children:m.value},m.value))}),t.jsxs("div",{className:"lcsc-graph-svg-wrap",children:[t.jsxs("svg",{className:"lcsc-graph",viewBox:"0 0 400 150",preserveAspectRatio:"none",role:"img","aria-label":"LeetCode contest rating history",children:[t.jsx("defs",{children:t.jsxs("linearGradient",{id:"lcsc-area",x1:"0",y1:"0",x2:"0",y2:"1",children:[t.jsx("stop",{offset:"0%",stopColor:"var(--lcsc-line)",stopOpacity:"0.35"}),t.jsx("stop",{offset:"100%",stopColor:"var(--lcsc-line)",stopOpacity:"0"})]})}),h.map((m,g)=>{const d=Math.min(l.hi,m.to),u=Math.max(l.lo,m.from);if(d<=u)return null;const f=l.y(d),v=l.y(u);return t.jsx("rect",{x:0,y:f,width:400,height:Math.max(0,v-f),fill:m.color,opacity:"0.28"},g)}),t.jsx("polygon",{points:l.area,fill:"url(#lcsc-area)"}),l.points.map((m,g)=>t.jsx("line",{x1:m.x,y1:m.y,x2:m.x,y2:l.baseY,stroke:C(m.r),strokeWidth:"1",strokeOpacity:"0.28",vectorEffect:"non-scaling-stroke"},`stem-${g}`)),t.jsx("polyline",{points:l.line,fill:"none",stroke:"var(--lcsc-line)",strokeWidth:"2",strokeLinejoin:"round",strokeLinecap:"round",vectorEffect:"non-scaling-stroke"}),l.points.map((m,g)=>t.jsx("circle",{cx:m.x,cy:m.y,r:r===g?"5":"3.4",fill:C(m.r),stroke:"#fff",strokeWidth:"1.5",vectorEffect:"non-scaling-stroke"},`pt-${g}`)),l.points.map((m,g)=>t.jsx("circle",{cx:m.x,cy:m.y,r:"9",fill:"transparent",style:{cursor:"pointer"},onMouseEnter:()=>i(g),onMouseLeave:()=>i(d=>d===g?null:d)},`hit-${g}`))]}),r!=null&&e[r]&&t.jsx(Ie,{entry:e[r],oldRating:l.points[r].oldRating,newRating:l.points[r].r,delta:l.points[r].delta,leftPct:l.points[r].x/400*100,topPct:l.points[r].y/150*100})]})]}),t.jsxs("div",{className:"lcsc-graph-labels",children:[t.jsx("span",{children:de(((p=a.contest)==null?void 0:p.startTime)||a.startTime)}),t.jsxs("span",{className:"lcsc-graph-contests",children:[e.length," contests"]}),t.jsx("span",{children:de(((y=n.contest)==null?void 0:y.startTime)||n.startTime)})]})]})}function Ie({entry:e,oldRating:s,newRating:c,delta:o,leftPct:r,topPct:i}){var f,v;const l=o>=0,h=i<38,a=r<22?"left":r>78?"right":"center",n=a==="left"?"0":a==="right"?"-100%":"-50%",p=h?"12px":"calc(-100% - 12px)",y=((f=e.contest)==null?void 0:f.title)||e.contestTitle||"Contest",m=((v=e.contest)==null?void 0:v.startTime)||e.startTime,g=e.ranking,d=e.problemsSolved,u=e.totalProblems;return t.jsxs("div",{className:"lcsc-tip",style:{left:`${r}%`,top:`${i}%`,transform:`translate(${n}, ${p})`},children:[t.jsx("div",{className:"lcsc-tip-title",children:y}),t.jsxs("div",{className:"lcsc-tip-row",children:[t.jsx("span",{children:"Rating"}),t.jsxs("span",{children:[Math.round(s)," → ",t.jsx("strong",{style:{color:C(c)},children:Math.round(c)})," ",t.jsxs("span",{className:l?"lcsc-tip-up":"lcsc-tip-down",children:["(",l?"+":"",Math.round(o),")"]})]})]}),g!=null&&t.jsxs("div",{className:"lcsc-tip-row",children:[t.jsx("span",{children:"Rank"}),t.jsxs("span",{children:["#",g]})]}),d!=null&&t.jsxs("div",{className:"lcsc-tip-row",children:[t.jsx("span",{children:"Solved"}),t.jsxs("span",{children:[d,"/",u||4]})]}),m&&t.jsxs("div",{className:"lcsc-tip-row",children:[t.jsx("span",{children:"Date"}),t.jsx("span",{children:De(m)})]})]})}function de(e){return e?new Date(e*1e3).toLocaleDateString(void 0,{month:"short",year:"numeric"}):""}function De(e){return e?new Date(e*1e3).toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"}):""}exports.LeetcodeCard=he;exports.default=he;exports.difficultyColor=_;exports.difficultyList=$e;exports.rankColor=Se;exports.rankFromRating=Ne;exports.ratingColor=C;exports.ratingTierName=ue;
//# sourceMappingURL=leetcode-stats-card.cjs.map
