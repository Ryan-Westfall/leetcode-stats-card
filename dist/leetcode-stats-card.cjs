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
`;function je(){if(typeof document>"u"||document.getElementById(ie))return;const e=document.createElement("style");e.id=ie,e.textContent=we,document.head.appendChild(e)}const me=[{min:3e3,name:"Legendary",color:"#FF0000"},{min:2600,name:"International Grandmaster",color:"#FF0000"},{min:2400,name:"Grandmaster",color:"#FF0000"},{min:2300,name:"International Master",color:"#FF8C00"},{min:2100,name:"Master",color:"#FF8C00"},{min:1900,name:"Candidate Master",color:"#AA00AA"},{min:1600,name:"Expert",color:"#0000FF"},{min:1400,name:"Specialist",color:"#03A89E"},{min:1200,name:"Pupil",color:"#008000"},{min:-1/0,name:"Newbie",color:"#808080"}];function $(e){const n=Number(e)||0;for(const o of me)if(n>=o.min)return o.color;return"#808080"}const Se=$;function ue(e){const n=Number(e)||0;for(const o of me)if(n>=o.min)return o.name;return"Unrated"}const Ne=ue,fe=[{key:"Easy",color:"#00B8A3"},{key:"Medium",color:"#FFC01E"},{key:"Hard",color:"#FF375F"}];function U(e){const n=String(e||"").toLowerCase(),o=fe.find(s=>s.key.toLowerCase()===n);return o?o.color:"#808080"}function $e(){return[...fe]}const ke="https://alfa-leetcode-api.onrender.com",B=[],se=5*60*1e3;function Ce(e){return e.startsWith("/")||e.includes("workers.dev")||e.includes("/api/leetcode")||e.includes("vercel.app")||e.endsWith(".netlify/functions/leetcode")}const _=new Map,W=new Map;function O(e,n){return`${e}::${n.toLowerCase()}`}function oe(e,n){return`lcsc-cache-v2:${O(e,n)}`}function Me(e,n){try{if(typeof localStorage>"u")return null;const o=localStorage.getItem(oe(e,n));if(!o)return null;const s=JSON.parse(o);return!s||!s.timestamp||!s.data||Date.now()-s.timestamp>se?null:s.data}catch{return null}}function Ae(e,n,o){try{if(typeof localStorage>"u")return;localStorage.setItem(oe(e,n),JSON.stringify({timestamp:Date.now(),data:o}))}catch{}}function Fe(e,n){const o=O(e,n),s=_.get(o);return s?Date.now()-s.timestamp>se?(_.delete(o),null):s.data:null}function V(e,n,o){_.set(O(e,n),{data:o,timestamp:Date.now()})}async function Le(e,n,o=3){let s;for(let r=0;r<=o;r++)try{const i=await fetch(e,{signal:n});if(i.status===429){const h=i.headers.get("Retry-After")||i.headers.get("retry-after"),l=h?Math.min(parseInt(h,10)*1e3,1e4):Math.min(1e3*Math.pow(2,r),8e3);if(r<o){await new Promise(c=>setTimeout(c,l));continue}throw new Error(`LeetCode API error 429 (rate limited). Retrying in ${Math.round(l/1e3)}s…`)}if(!i.ok){let h=`LeetCode API error ${i.status}`;try{const l=await i.clone().json();l&&l.error?h+=`: ${l.error}`:l&&l.message&&(h+=`: ${l.message}`)}catch{}throw new Error(h)}const a=await i.json();if(a&&a.error)throw new Error(a.error);return a}catch(i){if(i.name==="AbortError")throw i;if(s=i,r<o&&i.message.includes("429"))continue;if(r<o&&(i.message.includes("Failed to fetch")||i.message.includes("Network"))){await new Promise(a=>setTimeout(a,1e3*(r+1)));continue}if(r===o)break}throw s}async function A(e,n,o=3){return Le(e,n,o)}function F(e,n){if(W.has(e))return W.get(e);const o=n().finally(()=>W.delete(e));return W.set(e,o),o}async function Ee(e,n,o,s=B){const r=encodeURIComponent(e);async function i(){let h;for(const l of s)if(l&&!l.includes("cors-anywhere"))try{if(l.includes("alfa-leetcode-api")||l.includes("leetcode-stats-api"))return await ee(e,l,o);{const p=l.includes("?")?`${l}&username=${r}`:`${l.replace(/\/$/,"")}?username=${r}`,y=await F(p,()=>A(p,o,2));return te(y,e)}}catch(c){if(c.name==="AbortError")throw c;h=c;continue}throw h||new Error("All fallback APIs failed")}if(Ce(n)){const h=n.includes("?")?`${n}&username=${r}`:n.endsWith("/")?`${n}${r}`:n.includes("/api/leetcode")?`${n}?username=${r}`:`${n}/${r}`,l=[h];if(!h.includes("?username=")){const c=n.replace(/\/$/,"");l.push(`${c}?username=${r}`)}for(const c of l)try{const p=await F(c,()=>A(c,o,2));if(p)return te(p,e)}catch(p){if(p.name==="AbortError")throw p;if(p.message.includes("404"))continue;if(c===l[l.length-1])break}if(s&&s.length)try{return await i()}catch(c){throw c.name==="AbortError",c}throw new Error(`Failed to load from ${n}`)}else return ee(e,n,o)}async function ee(e,n,o){const s=n.replace(/\/$/,""),r=encodeURIComponent(e),[i,a,h]=await Promise.all([F(`${s}/userProfile/${r}`,()=>A(`${s}/userProfile/${r}`,o)),F(`${s}/${r}/solved`,()=>A(`${s}/${r}/solved`,o).catch(()=>null)),F(`${s}/${r}/contest`,()=>A(`${s}/${r}/contest`,o).catch(()=>null))]);if(!i||i.totalSolved===void 0&&!a)throw new Error(`Username "${e}" not found.`);return{profile:i,solved:a,contest:h}}function te(e,n){if(e.profile&&e.contest)return e;if(e.totalSolved!==void 0||e.easySolved!==void 0){const o={totalSolved:e.totalSolved,easySolved:e.easySolved,mediumSolved:e.mediumSolved,hardSolved:e.hardSolved,totalEasy:e.totalEasy,totalMedium:e.totalMedium,totalHard:e.totalHard,totalQuestions:e.totalQuestions,ranking:e.ranking,totalSubmissions:e.totalSubmissions},s=e.solved||{solvedProblem:e.totalSolved,easySolved:e.easySolved,mediumSolved:e.mediumSolved,hardSolved:e.hardSolved,totalSubmissionNum:e.totalSubmissionNum||e.totalSubmissions,acSubmissionNum:e.acSubmissionNum},r=e.contest||{contestRating:e.contestRating,contestGlobalRanking:e.contestGlobalRanking,contestTopPercentage:e.contestTopPercentage,contestAttend:e.contestAttend,contestParticipation:e.contestParticipation||e.contestHistory||[]};return{profile:o,solved:s,contest:r}}return{profile:e,solved:null,contest:null}}function he({username:e,handle:n,title:o="LeetCode",showRank:s=!0,apiBase:r=ke,fallbackApiBases:i=B,cacheTTL:a=se,className:h="",style:l}){const c=e||n,[p,y]=R.useState({status:"loading"});R.useEffect(()=>{je()},[]),R.useEffect(()=>{if(!c){y({status:"error",error:"No LeetCode username provided."});return}const b=new AbortController,{signal:z}=b,re=Fe(r,c);if(re){y({status:"ready",...re,fromCache:!0});return}const Q=Me(r,c);if(Q){y({status:"ready",...Q,fromCache:!0}),V(r,c,Q);return}return y({status:"loading"}),(async()=>{try{const j=await Ee(c,r,z,i);V(r,c,j),Ae(r,c,j),z.aborted||y({status:"ready",...j})}catch(j){if(j.name==="AbortError")return;const ne=_.get(O(r,c));if(ne){y({status:"ready",...ne.data,fromCache:!0,stale:!0});return}try{const H=typeof localStorage<"u"&&localStorage.getItem(oe(r,c));if(H){const N=JSON.parse(H);if(N&&N.data){y({status:"ready",...N.data,fromCache:!0,stale:!0});return}}}catch{}if(j.message.includes("429")||j.message.includes("404"))try{const H=Array.isArray(i)?i:B;let N;for(const X of H)try{const ae=X.includes("alfa-leetcode-api")?await ee(c,X,z):await(async()=>{const le=`${X.replace(/\/$/,"")}?username=${encodeURIComponent(c)}`,be=await F(le,()=>A(le,z,2));return te(be,c)})();V(r,c,ae),y({status:"ready",...ae,fromCache:!1});return}catch(ce){N=ce;continue}if(N)throw N}catch{}y({status:"error",error:j.message.includes("429")?"LeetCode API rate limited (429). Please wait a minute and refresh. This is from the shared proxy (120 req/hour). Self-host the proxy to avoid this – see README.":j.message||"Failed to load LeetCode data."})}})(),()=>b.abort()},[c,r,a,JSON.stringify(i)]);const m=`lcsc-card ${h}`.trim(),g=`https://leetcode.com/u/${encodeURIComponent(c||"")}/`;if(p.status==="loading")return t.jsxs("div",{className:m,style:l,children:[t.jsx(Z,{title:o,handle:c,profileUrl:g}),t.jsx("div",{className:"lcsc-message",children:"Loading LeetCode stats…"})]});if(p.status==="error")return t.jsxs("div",{className:m,style:l,children:[t.jsx(Z,{title:o,handle:c,profileUrl:g}),t.jsxs("div",{className:"lcsc-message lcsc-error",children:[p.error,t.jsxs("div",{style:{marginTop:"0.75rem",fontSize:"0.8rem",color:"var(--lcsc-muted)"},children:["Tip: Rate limits are per-IP on the shared proxy. Wait 60s, or self-host ",t.jsx("code",{children:"/api/leetcode"})," (Netlify Function) – see README."]})]})]});const{profile:d,solved:u,contest:f}=p,v=d.totalSolved??(u==null?void 0:u.solvedProblem)??0,T=d.easySolved??(u==null?void 0:u.easySolved)??0,L=d.mediumSolved??(u==null?void 0:u.mediumSolved)??0,G=d.hardSolved??(u==null?void 0:u.hardSolved)??0,E=d.totalEasy??961,S=d.totalMedium??2105,P=d.totalHard??967,k=d.ranking??null,I=(u==null?void 0:u.totalSubmissionNum)||d.totalSubmissions||d.totalSubmissionNum||[],D=(u==null?void 0:u.acSubmissionNum)||d.acSubmissionNum||[],w=Array.isArray(I)?I.find(b=>b.difficulty==="All"):null,x=(w==null?void 0:w.count)??d.attempted??v,C=(w==null?void 0:w.submissions)??d.totalSubmissionsCount??0,M=Array.isArray(D)?D.find(b=>b.difficulty==="All"):null,pe=(M==null?void 0:M.submissions)??d.acSubmissionsCount??0,ge=C?Math.round(pe/C*100):d.acceptance??0,J=(f==null?void 0:f.contestRating)??d.contestRating??0,Y=Math.round(J),q=(f==null?void 0:f.contestTopPercentage)??d.contestTopPercentage??null;(f==null?void 0:f.contestAttend)??(f==null?void 0:f.attendedContestsCount)??d.contestAttend;const K=((f==null?void 0:f.contestParticipation)||(f==null?void 0:f.contestHistory)||d.contestHistory||[]).filter(b=>b.attended!==!1),xe=K.length?Math.max(J,...K.map(b=>b.rating)):J,ye=Math.round(xe),ve=[{label:"Easy",count:T,total:E,color:U("Easy")},{label:"Medium",count:L,total:S,color:U("Medium")},{label:"Hard",count:G,total:P,color:U("Hard")}];return t.jsxs("a",{className:m,style:l,href:g,target:"_blank",rel:"noopener noreferrer",children:[t.jsx(Z,{title:o,handle:c}),t.jsxs("div",{className:"lcsc-body",children:[t.jsxs("section",{className:"lcsc-section lcsc-section--attempts",children:[t.jsxs("div",{className:"lcsc-stat",children:[t.jsx("span",{className:"lcsc-stat-value",children:x}),t.jsx("span",{className:"lcsc-stat-label",children:"Attempted"})]}),t.jsxs("div",{className:"lcsc-stat",children:[t.jsx("span",{className:"lcsc-stat-value",children:v}),t.jsx("span",{className:"lcsc-stat-label",children:"Solved"})]}),t.jsxs("div",{className:"lcsc-stat",children:[t.jsxs("span",{className:"lcsc-stat-value",children:[ge,"%"]}),t.jsx("span",{className:"lcsc-stat-label",children:"Acceptance"})]})]}),t.jsxs("section",{className:"lcsc-section",children:[t.jsx("div",{className:"lcsc-section-title",children:"Solved by Difficulty"}),t.jsx(Re,{buckets:ve})]}),t.jsxs("section",{className:"lcsc-section lcsc-section--graph",children:[t.jsx("div",{className:"lcsc-section-title",children:"Contest Rating"}),t.jsxs("div",{className:"lcsc-rating-grid",children:[t.jsxs("div",{className:"lcsc-stat",children:[t.jsx("span",{className:"lcsc-stat-value",children:Y||"—"}),t.jsxs("span",{className:"lcsc-stat-label",children:["Current",s&&q!=null&&t.jsxs(t.Fragment,{children:[" · ",t.jsxs("span",{style:{color:$(Y)},children:["Top ",q,"%"]})]}),s&&q==null&&k&&t.jsxs(t.Fragment,{children:[" · ",t.jsxs("span",{style:{color:$(Y)},children:["#",k]})]})]})]}),t.jsxs("div",{className:"lcsc-stat",children:[t.jsx("span",{className:"lcsc-stat-value",children:ye||"—"}),t.jsx("span",{className:"lcsc-stat-label",children:"Max"})]})]}),t.jsx(Pe,{history:K})]})]})]})}function Re({buckets:e}){const n=Math.max(1,...e.map(s=>s.count));return e.reduce((s,r)=>s+r.count,0)===0?t.jsx("div",{className:"lcsc-dist-empty",children:"No problems solved yet."}):t.jsx("div",{className:"lcsc-dist",children:e.map(s=>t.jsxs("div",{className:"lcsc-dist-row",children:[t.jsx("span",{className:"lcsc-dist-label",style:{color:s.color},children:s.label}),t.jsx("span",{className:"lcsc-dist-track",children:t.jsx("span",{className:"lcsc-dist-fill",style:{width:`${s.count/n*100}%`,background:s.color}})}),t.jsx("span",{className:"lcsc-dist-count",children:s.count}),s.total?t.jsxs("span",{className:"lcsc-dist-total",children:["/ ",s.total]}):null]},s.label))})}function Z({title:e,handle:n,profileUrl:o}){const s=t.jsxs("div",{className:"lcsc-header",children:[t.jsxs("span",{className:"lcsc-title",children:[t.jsx(Te,{}),e]}),n&&t.jsx("span",{className:"lcsc-handle",children:n})]});return o?t.jsx("a",{className:"lcsc-header-link",href:o,target:"_blank",rel:"noopener noreferrer",children:s}):s}function Te(){return t.jsxs("svg",{className:"lcsc-logo",width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",fill:"none",children:[t.jsx("path",{d:"M8 6 L3 12 L8 18",stroke:"#282828",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"}),t.jsx("path",{d:"M13.5 4 L10.5 20",stroke:"#FFA116",strokeWidth:"2.2",strokeLinecap:"round"}),t.jsx("path",{d:"M16 6 L21 12 L16 18",stroke:"#282828",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Pe({history:e}){var p,y;const s={top:10,right:8,bottom:10,left:8},[r,i]=R.useState(null),a=R.useMemo(()=>{if(!e||e.length===0)return null;const m=e.map(x=>x.rating),g=Math.min(...m),d=Math.max(...m),u=Math.floor((g-100)/100)*100,f=Math.ceil((d+100)/100)*100,v=f-u||1,T=400-s.left-s.right,L=150-s.top-s.bottom,G=x=>s.left+(e.length===1?T/2:x/(e.length-1)*T),E=x=>s.top+L-(x-u)/v*L,S=e.map((x,C)=>{const M=C===0?1500:e[C-1].rating;return{x:G(C),y:E(x.rating),r:x.rating,delta:x.rating-M,oldRating:M}}),P=S.map(x=>`${x.x.toFixed(1)},${x.y.toFixed(1)}`).join(" "),k=s.top+L,I=`${S[0].x.toFixed(1)},${k.toFixed(1)} ${P} ${S[S.length-1].x.toFixed(1)},${k.toFixed(1)}`,D=Math.max(100,Math.ceil(v/4/100)*100),w=[];for(let x=u;x<=f;x+=D)w.push({value:x,top:E(x)/150*100});return{lo:u,hi:f,points:S,line:P,area:I,y:E,baseY:k,ticks:w}},[e]);if(!a)return t.jsx("div",{className:"lcsc-graph-empty",children:"No rated contests yet."});const h=[{from:0,to:1200,color:"#cccccc"},{from:1200,to:1400,color:"#77ff77"},{from:1400,to:1600,color:"#77ddbb"},{from:1600,to:1900,color:"#aaaaff"},{from:1900,to:2100,color:"#ff88ff"},{from:2100,to:2400,color:"#ffcc88"},{from:2400,to:4e3,color:"#ff7777"}],l=e[0],c=e[e.length-1];return t.jsxs("div",{className:"lcsc-graph-wrap",children:[t.jsxs("div",{className:"lcsc-graph-plot",children:[t.jsx("div",{className:"lcsc-graph-axis","aria-hidden":"true",children:a.ticks.map(m=>t.jsx("span",{style:{top:`${m.top}%`},children:m.value},m.value))}),t.jsxs("div",{className:"lcsc-graph-svg-wrap",children:[t.jsxs("svg",{className:"lcsc-graph",viewBox:"0 0 400 150",preserveAspectRatio:"none",role:"img","aria-label":"LeetCode contest rating history",children:[t.jsx("defs",{children:t.jsxs("linearGradient",{id:"lcsc-area",x1:"0",y1:"0",x2:"0",y2:"1",children:[t.jsx("stop",{offset:"0%",stopColor:"var(--lcsc-line)",stopOpacity:"0.35"}),t.jsx("stop",{offset:"100%",stopColor:"var(--lcsc-line)",stopOpacity:"0"})]})}),h.map((m,g)=>{const d=Math.min(a.hi,m.to),u=Math.max(a.lo,m.from);if(d<=u)return null;const f=a.y(d),v=a.y(u);return t.jsx("rect",{x:0,y:f,width:400,height:Math.max(0,v-f),fill:m.color,opacity:"0.28"},g)}),t.jsx("polygon",{points:a.area,fill:"url(#lcsc-area)"}),a.points.map((m,g)=>t.jsx("line",{x1:m.x,y1:m.y,x2:m.x,y2:a.baseY,stroke:$(m.r),strokeWidth:"1",strokeOpacity:"0.28",vectorEffect:"non-scaling-stroke"},`stem-${g}`)),t.jsx("polyline",{points:a.line,fill:"none",stroke:"var(--lcsc-line)",strokeWidth:"2",strokeLinejoin:"round",strokeLinecap:"round",vectorEffect:"non-scaling-stroke"}),a.points.map((m,g)=>t.jsx("circle",{cx:m.x,cy:m.y,r:r===g?"5":"3.4",fill:$(m.r),stroke:"#fff",strokeWidth:"1.5",vectorEffect:"non-scaling-stroke"},`pt-${g}`)),a.points.map((m,g)=>t.jsx("circle",{cx:m.x,cy:m.y,r:"9",fill:"transparent",style:{cursor:"pointer"},onMouseEnter:()=>i(g),onMouseLeave:()=>i(d=>d===g?null:d)},`hit-${g}`))]}),r!=null&&e[r]&&t.jsx(Ie,{entry:e[r],oldRating:a.points[r].oldRating,newRating:a.points[r].r,delta:a.points[r].delta,leftPct:a.points[r].x/400*100,topPct:a.points[r].y/150*100})]})]}),t.jsxs("div",{className:"lcsc-graph-labels",children:[t.jsx("span",{children:de(((p=l.contest)==null?void 0:p.startTime)||l.startTime)}),t.jsxs("span",{className:"lcsc-graph-contests",children:[e.length," contests"]}),t.jsx("span",{children:de(((y=c.contest)==null?void 0:y.startTime)||c.startTime)})]})]})}function Ie({entry:e,oldRating:n,newRating:o,delta:s,leftPct:r,topPct:i}){var f,v;const a=s>=0,h=i<38,l=r<22?"left":r>78?"right":"center",c=l==="left"?"0":l==="right"?"-100%":"-50%",p=h?"12px":"calc(-100% - 12px)",y=((f=e.contest)==null?void 0:f.title)||e.contestTitle||"Contest",m=((v=e.contest)==null?void 0:v.startTime)||e.startTime,g=e.ranking,d=e.problemsSolved,u=e.totalProblems;return t.jsxs("div",{className:"lcsc-tip",style:{left:`${r}%`,top:`${i}%`,transform:`translate(${c}, ${p})`},children:[t.jsx("div",{className:"lcsc-tip-title",children:y}),t.jsxs("div",{className:"lcsc-tip-row",children:[t.jsx("span",{children:"Rating"}),t.jsxs("span",{children:[Math.round(n)," → ",t.jsx("strong",{style:{color:$(o)},children:Math.round(o)})," ",t.jsxs("span",{className:a?"lcsc-tip-up":"lcsc-tip-down",children:["(",a?"+":"",Math.round(s),")"]})]})]}),g!=null&&t.jsxs("div",{className:"lcsc-tip-row",children:[t.jsx("span",{children:"Rank"}),t.jsxs("span",{children:["#",g]})]}),d!=null&&t.jsxs("div",{className:"lcsc-tip-row",children:[t.jsx("span",{children:"Solved"}),t.jsxs("span",{children:[d,"/",u||4]})]}),m&&t.jsxs("div",{className:"lcsc-tip-row",children:[t.jsx("span",{children:"Date"}),t.jsx("span",{children:De(m)})]})]})}function de(e){return e?new Date(e*1e3).toLocaleDateString(void 0,{month:"short",year:"numeric"}):""}function De(e){return e?new Date(e*1e3).toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"}):""}exports.LeetcodeCard=he;exports.default=he;exports.difficultyColor=U;exports.difficultyList=$e;exports.rankColor=Se;exports.rankFromRating=Ne;exports.ratingColor=$;exports.ratingTierName=ue;
//# sourceMappingURL=leetcode-stats-card.cjs.map
