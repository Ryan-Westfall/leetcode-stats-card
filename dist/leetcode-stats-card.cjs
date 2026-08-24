"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const t=require("react/jsx-runtime"),R=require("react"),oe="lcsc-styles",ve=`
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
`;function ye(){if(typeof document>"u"||document.getElementById(oe))return;const e=document.createElement("style");e.id=oe,e.textContent=ve,document.head.appendChild(e)}const le=[{min:3e3,name:"Legendary",color:"#FF0000"},{min:2600,name:"International Grandmaster",color:"#FF0000"},{min:2400,name:"Grandmaster",color:"#FF0000"},{min:2300,name:"International Master",color:"#FF8C00"},{min:2100,name:"Master",color:"#FF8C00"},{min:1900,name:"Candidate Master",color:"#AA00AA"},{min:1600,name:"Expert",color:"#0000FF"},{min:1400,name:"Specialist",color:"#03A89E"},{min:1200,name:"Pupil",color:"#008000"},{min:-1/0,name:"Newbie",color:"#808080"}];function ie(e){const c=Number(e)||0;for(const r of le)if(c>=r.min)return r.color;return"#808080"}const be=ie;function de(e){const c=Number(e)||0;for(const r of le)if(c>=r.min)return r.name;return"Unrated"}const we=de,ue=[{key:"Easy",color:"#00B8A3"},{key:"Medium",color:"#FFC01E"},{key:"Hard",color:"#FF375F"}];function z(e){const c=String(e||"").toLowerCase(),r=ue.find(s=>s.key.toLowerCase()===c);return r?r.color:"#808080"}function je(){return[...ue]}const Se="https://alfa-leetcode-api.onrender.com",X=[],B=5*60*1e3;function Ne(e){return e.startsWith("/")||e.includes("workers.dev")||e.includes("/api/leetcode")||e.includes("vercel.app")||e.endsWith(".netlify/functions/leetcode")}const H=new Map,D=new Map;function W(e,c){return`${e}::${c.toLowerCase()}`}function ee(e,c){return`lcsc-cache-v2:${W(e,c)}`}function $e(e,c){try{if(typeof localStorage>"u")return null;const r=localStorage.getItem(ee(e,c));if(!r)return null;const s=JSON.parse(r);return!s||!s.timestamp||!s.data||Date.now()-s.timestamp>B?null:s.data}catch{return null}}function ke(e,c,r){try{if(typeof localStorage>"u")return;localStorage.setItem(ee(e,c),JSON.stringify({timestamp:Date.now(),data:r}))}catch{}}function Ce(e,c){const r=W(e,c),s=H.get(r);return s?Date.now()-s.timestamp>B?(H.delete(r),null):s.data:null}function K(e,c,r){H.set(W(e,c),{data:r,timestamp:Date.now()})}async function Ae(e,c,r=3){let s;for(let n=0;n<=r;n++)try{const l=await fetch(e,{signal:c});if(l.status===429){const h=l.headers.get("Retry-After")||l.headers.get("retry-after"),a=h?Math.min(parseInt(h,10)*1e3,1e4):Math.min(1e3*Math.pow(2,n),8e3);if(n<r){await new Promise(o=>setTimeout(o,a));continue}throw new Error(`LeetCode API error 429 (rate limited). Retrying in ${Math.round(a/1e3)}s…`)}if(!l.ok){let h=`LeetCode API error ${l.status}`;try{const a=await l.clone().json();a&&a.error?h+=`: ${a.error}`:a&&a.message&&(h+=`: ${a.message}`)}catch{}throw new Error(h)}const d=await l.json();if(d&&d.error)throw new Error(d.error);return d}catch(l){if(l.name==="AbortError")throw l;if(s=l,n<r&&l.message.includes("429"))continue;if(n<r&&(l.message.includes("Failed to fetch")||l.message.includes("Network"))){await new Promise(d=>setTimeout(d,1e3*(n+1)));continue}if(n===r)break}throw s}async function k(e,c,r=3){return Ae(e,c,r)}function C(e,c){if(D.has(e))return D.get(e);const r=c().finally(()=>D.delete(e));return D.set(e,r),r}async function Me(e,c,r,s=X){const n=encodeURIComponent(e);async function l(){let h;for(const a of s)if(a&&!a.includes("cors-anywhere"))try{if(a.includes("alfa-leetcode-api")||a.includes("leetcode-stats-api"))return await V(e,a,r);{const g=a.includes("?")?`${a}&username=${n}`:`${a.replace(/\/$/,"")}?username=${n}`,i=await C(g,()=>k(g,r,2));return Z(i,e)}}catch(o){if(o.name==="AbortError")throw o;h=o;continue}throw h||new Error("All fallback APIs failed")}if(Ne(c)){const h=c.includes("?")?`${c}&username=${n}`:c.endsWith("/")?`${c}${n}`:c.includes("/api/leetcode")?`${c}?username=${n}`:`${c}/${n}`,a=[h];if(!h.includes("?username=")){const o=c.replace(/\/$/,"");a.push(`${o}?username=${n}`)}for(const o of a)try{const g=await C(o,()=>k(o,r,2));if(g)return Z(g,e)}catch(g){if(g.name==="AbortError")throw g;if(g.message.includes("404"))continue;if(o===a[a.length-1])break}if(s&&s.length)try{return await l()}catch(o){throw o.name==="AbortError",o}throw new Error(`Failed to load from ${c}`)}else return V(e,c,r)}async function V(e,c,r){const s=c.replace(/\/$/,""),n=encodeURIComponent(e),[l,d,h]=await Promise.all([C(`${s}/userProfile/${n}`,()=>k(`${s}/userProfile/${n}`,r)),C(`${s}/${n}/solved`,()=>k(`${s}/${n}/solved`,r).catch(()=>null)),C(`${s}/${n}/contest`,()=>k(`${s}/${n}/contest`,r).catch(()=>null))]);if(!l||l.totalSolved===void 0&&!d)throw new Error(`Username "${e}" not found.`);return{profile:l,solved:d,contest:h}}function Z(e,c){if(e.profile&&e.contest)return e;if(e.totalSolved!==void 0||e.easySolved!==void 0){const r={totalSolved:e.totalSolved,easySolved:e.easySolved,mediumSolved:e.mediumSolved,hardSolved:e.hardSolved,totalEasy:e.totalEasy,totalMedium:e.totalMedium,totalHard:e.totalHard,totalQuestions:e.totalQuestions,ranking:e.ranking,totalSubmissions:e.totalSubmissions},s=e.solved||{solvedProblem:e.totalSolved,easySolved:e.easySolved,mediumSolved:e.mediumSolved,hardSolved:e.hardSolved,totalSubmissionNum:e.totalSubmissionNum||e.totalSubmissions,acSubmissionNum:e.acSubmissionNum},n=e.contest||{contestRating:e.contestRating,contestGlobalRanking:e.contestGlobalRanking,contestTopPercentage:e.contestTopPercentage,contestAttend:e.contestAttend,contestParticipation:e.contestParticipation||e.contestHistory||[]};return{profile:r,solved:s,contest:n}}return{profile:e,solved:null,contest:null}}function me({username:e,handle:c,title:r="LeetCode",showRank:s=!0,apiBase:n=Se,fallbackApiBases:l=X,cacheTTL:d=B,className:h="",style:a}){const o=e||c,[g,i]=R.useState({status:"loading"});R.useEffect(()=>{ye()},[]),R.useEffect(()=>{if(!o){i({status:"error",error:"No LeetCode username provided."});return}const y=new AbortController,{signal:P}=y,te=Ce(n,o);if(te){i({status:"ready",...te,fromCache:!0});return}const Y=$e(n,o);if(Y){i({status:"ready",...Y,fromCache:!0}),K(n,o,Y);return}return i({status:"loading"}),(async()=>{try{const b=await Me(o,n,P,l);K(n,o,b),ke(n,o,b),P.aborted||i({status:"ready",...b})}catch(b){if(b.name==="AbortError")return;const se=H.get(W(n,o));if(se){i({status:"ready",...se.data,fromCache:!0,stale:!0});return}try{const I=typeof localStorage<"u"&&localStorage.getItem(ee(n,o));if(I){const N=JSON.parse(I);if(N&&N.data){i({status:"ready",...N.data,fromCache:!0,stale:!0});return}}}catch{}if(b.message.includes("429")||b.message.includes("404"))try{const I=Array.isArray(l)?l:X;let N;for(const q of I)try{const re=q.includes("alfa-leetcode-api")?await V(o,q,P):await(async()=>{const ce=`${q.replace(/\/$/,"")}?username=${encodeURIComponent(o)}`,xe=await C(ce,()=>k(ce,P,2));return Z(xe,o)})();K(n,o,re),i({status:"ready",...re,fromCache:!1});return}catch(ne){N=ne;continue}if(N)throw N}catch{}i({status:"error",error:b.message.includes("429")?"LeetCode API rate limited (429). Please wait a minute and refresh. This is from the shared proxy (120 req/hour). Self-host the proxy to avoid this – see README.":b.message||"Failed to load LeetCode data."})}})(),()=>y.abort()},[o,n,d,JSON.stringify(l)]);const x=`lcsc-card ${h}`.trim(),v=`https://leetcode.com/u/${encodeURIComponent(o||"")}/`;if(g.status==="loading")return t.jsxs("div",{className:x,style:a,children:[t.jsx(Q,{title:r,handle:o,profileUrl:v}),t.jsx("div",{className:"lcsc-message",children:"Loading LeetCode stats…"})]});if(g.status==="error")return t.jsxs("div",{className:x,style:a,children:[t.jsx(Q,{title:r,handle:o,profileUrl:v}),t.jsxs("div",{className:"lcsc-message lcsc-error",children:[g.error,t.jsxs("div",{style:{marginTop:"0.75rem",fontSize:"0.8rem",color:"var(--lcsc-muted)"},children:["Tip: Rate limits are per-IP on the shared proxy. Wait 60s, or self-host ",t.jsx("code",{children:"/api/leetcode"})," (Netlify Function) – see README."]})]})]});const{profile:u,solved:m,contest:f}=g,w=u.totalSolved??(m==null?void 0:m.solvedProblem)??0,A=u.easySolved??(m==null?void 0:m.easySolved)??0,U=u.mediumSolved??(m==null?void 0:m.mediumSolved)??0,M=u.hardSolved??(m==null?void 0:m.hardSolved)??0,j=u.ranking??null,F=(m==null?void 0:m.totalSubmissionNum)||u.totalSubmissions||u.totalSubmissionNum||[],$=(m==null?void 0:m.acSubmissionNum)||u.acSubmissionNum||[],S=Array.isArray(F)?F.find(y=>y.difficulty==="All"):null,_=(S==null?void 0:S.count)??u.attempted??w,L=(S==null?void 0:S.submissions)??u.totalSubmissionsCount??0,p=Array.isArray($)?$.find(y=>y.difficulty==="All"):null,E=(p==null?void 0:p.submissions)??u.acSubmissionsCount??0,T=L?Math.round(E/L*100):u.acceptance??0,O=(f==null?void 0:f.contestRating)??u.contestRating??0,fe=Math.round(O),G=(f==null?void 0:f.contestTopPercentage)??u.contestTopPercentage??null;(f==null?void 0:f.contestAttend)??(f==null?void 0:f.attendedContestsCount)??u.contestAttend;const J=((f==null?void 0:f.contestParticipation)||(f==null?void 0:f.contestHistory)||u.contestHistory||[]).filter(y=>y.attended!==!1),he=J.length?Math.max(O,...J.map(y=>y.rating)):O,pe=Math.round(he),ge=[{label:"Easy",count:A,color:z("Easy")},{label:"Medium",count:U,color:z("Medium")},{label:"Hard",count:M,color:z("Hard")}];return t.jsxs("a",{className:x,style:a,href:v,target:"_blank",rel:"noopener noreferrer",children:[t.jsx(Q,{title:r,handle:o}),t.jsxs("div",{className:"lcsc-body",children:[t.jsxs("section",{className:"lcsc-section lcsc-section--attempts",children:[t.jsxs("div",{className:"lcsc-stat",children:[t.jsx("span",{className:"lcsc-stat-value",children:_}),t.jsx("span",{className:"lcsc-stat-label",children:"Attempted"})]}),t.jsxs("div",{className:"lcsc-stat",children:[t.jsx("span",{className:"lcsc-stat-value",children:w}),t.jsx("span",{className:"lcsc-stat-label",children:"Solved"})]}),t.jsxs("div",{className:"lcsc-stat",children:[t.jsxs("span",{className:"lcsc-stat-value",children:[T,"%"]}),t.jsx("span",{className:"lcsc-stat-label",children:"Acceptance"})]})]}),t.jsxs("section",{className:"lcsc-section",children:[t.jsx("div",{className:"lcsc-section-title",children:"Solved by Difficulty"}),t.jsx(Fe,{buckets:ge})]}),t.jsxs("section",{className:"lcsc-section lcsc-section--graph",children:[t.jsx("div",{className:"lcsc-section-title",children:"Contest Rating"}),t.jsxs("div",{className:"lcsc-rating-grid",children:[t.jsxs("div",{className:"lcsc-stat",children:[t.jsx("span",{className:"lcsc-stat-value",children:fe||"—"}),t.jsxs("span",{className:"lcsc-stat-label",children:["Current",s&&G!=null&&t.jsxs(t.Fragment,{children:[" · ",t.jsxs("span",{style:{color:"var(--lcsc-line)"},children:["Top ",G,"%"]})]}),s&&G==null&&j&&t.jsxs(t.Fragment,{children:[" · ",t.jsxs("span",{style:{color:"var(--lcsc-line)"},children:["#",j]})]})]})]}),t.jsxs("div",{className:"lcsc-stat",children:[t.jsx("span",{className:"lcsc-stat-value",children:pe||"—"}),t.jsx("span",{className:"lcsc-stat-label",children:"Max"})]})]}),t.jsx(Ee,{history:J})]})]})]})}function Fe({buckets:e}){const c=Math.max(1,...e.map(s=>s.count));return e.reduce((s,n)=>s+n.count,0)===0?t.jsx("div",{className:"lcsc-dist-empty",children:"No problems solved yet."}):t.jsx("div",{className:"lcsc-dist",children:e.map(s=>t.jsxs("div",{className:"lcsc-dist-row",children:[t.jsx("span",{className:"lcsc-dist-label",style:{color:s.color},children:s.label}),t.jsx("span",{className:"lcsc-dist-track",children:t.jsx("span",{className:"lcsc-dist-fill",style:{width:`${s.count/c*100}%`,background:s.color}})}),t.jsx("span",{className:"lcsc-dist-count",children:s.count})]},s.label))})}function Q({title:e,handle:c,profileUrl:r}){const s=t.jsxs("div",{className:"lcsc-header",children:[t.jsxs("span",{className:"lcsc-title",children:[t.jsx(Le,{}),e]}),c&&t.jsx("span",{className:"lcsc-handle",children:c})]});return r?t.jsx("a",{className:"lcsc-header-link",href:r,target:"_blank",rel:"noopener noreferrer",children:s}):s}function Le(){return t.jsxs("svg",{className:"lcsc-logo",width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",fill:"none",children:[t.jsx("path",{d:"M8 6 L3 12 L8 18",stroke:"#282828",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"}),t.jsx("path",{d:"M13.5 4 L10.5 20",stroke:"#FFA116",strokeWidth:"2.2",strokeLinecap:"round"}),t.jsx("path",{d:"M16 6 L21 12 L16 18",stroke:"#282828",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Ee({history:e}){var o,g;const s={top:10,right:8,bottom:10,left:8},[n,l]=R.useState(null),d=R.useMemo(()=>{if(!e||e.length===0)return null;const i=e.map(p=>p.rating),x=Math.min(...i),v=Math.max(...i),u=Math.floor((x-100)/100)*100,m=Math.ceil((v+100)/100)*100,f=m-u||1,w=400-s.left-s.right,A=150-s.top-s.bottom,U=p=>s.left+(e.length===1?w/2:p/(e.length-1)*w),M=p=>s.top+A-(p-u)/f*A,j=e.map((p,E)=>{const T=E===0?1500:e[E-1].rating;return{x:U(E),y:M(p.rating),r:p.rating,delta:p.rating-T,oldRating:T}}),F=j.map(p=>`${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" "),$=s.top+A,S=`${j[0].x.toFixed(1)},${$.toFixed(1)} ${F} ${j[j.length-1].x.toFixed(1)},${$.toFixed(1)}`,_=Math.max(100,Math.ceil(f/4/100)*100),L=[];for(let p=u;p<=m;p+=_)L.push({value:p,top:M(p)/150*100});return{lo:u,hi:m,points:j,line:F,area:S,y:M,baseY:$,ticks:L}},[e]);if(!d)return t.jsx("div",{className:"lcsc-graph-empty",children:"No rated contests yet."});const h=e[0],a=e[e.length-1];return t.jsxs("div",{className:"lcsc-graph-wrap",children:[t.jsxs("div",{className:"lcsc-graph-plot",children:[t.jsx("div",{className:"lcsc-graph-axis","aria-hidden":"true",children:d.ticks.map(i=>t.jsx("span",{style:{top:`${i.top}%`},children:i.value},i.value))}),t.jsxs("div",{className:"lcsc-graph-svg-wrap",children:[t.jsxs("svg",{className:"lcsc-graph",viewBox:"0 0 400 150",preserveAspectRatio:"none",role:"img","aria-label":"LeetCode contest rating history",children:[t.jsx("defs",{children:t.jsxs("linearGradient",{id:"lcsc-area",x1:"0",y1:"0",x2:"0",y2:"1",children:[t.jsx("stop",{offset:"0%",stopColor:"var(--lcsc-line)",stopOpacity:"0.35"}),t.jsx("stop",{offset:"100%",stopColor:"var(--lcsc-line)",stopOpacity:"0"})]})}),t.jsx("polygon",{points:d.area,fill:"url(#lcsc-area)"}),d.points.map((i,x)=>t.jsx("line",{x1:i.x,y1:i.y,x2:i.x,y2:d.baseY,stroke:"var(--lcsc-line)",strokeWidth:"1",strokeOpacity:"0.28",vectorEffect:"non-scaling-stroke"},`stem-${x}`)),t.jsx("polyline",{points:d.line,fill:"none",stroke:"var(--lcsc-line)",strokeWidth:"2",strokeLinejoin:"round",strokeLinecap:"round",vectorEffect:"non-scaling-stroke"}),d.points.map((i,x)=>t.jsx("circle",{cx:i.x,cy:i.y,r:n===x?"5":"3.4",fill:"var(--lcsc-line)",stroke:"#fff",strokeWidth:"1.5",vectorEffect:"non-scaling-stroke"},`pt-${x}`)),d.points.map((i,x)=>t.jsx("circle",{cx:i.x,cy:i.y,r:"9",fill:"transparent",style:{cursor:"pointer"},onMouseEnter:()=>l(x),onMouseLeave:()=>l(v=>v===x?null:v)},`hit-${x}`))]}),n!=null&&e[n]&&t.jsx(Re,{entry:e[n],oldRating:d.points[n].oldRating,newRating:d.points[n].r,delta:d.points[n].delta,leftPct:d.points[n].x/400*100,topPct:d.points[n].y/150*100})]})]}),t.jsxs("div",{className:"lcsc-graph-labels",children:[t.jsx("span",{children:ae(((o=h.contest)==null?void 0:o.startTime)||h.startTime)}),t.jsxs("span",{className:"lcsc-graph-contests",children:[e.length," contests"]}),t.jsx("span",{children:ae(((g=a.contest)==null?void 0:g.startTime)||a.startTime)})]})]})}function Re({entry:e,oldRating:c,newRating:r,delta:s,leftPct:n,topPct:l}){var f,w;const d=s>=0,h=l<38,a=n<22?"left":n>78?"right":"center",o=a==="left"?"0":a==="right"?"-100%":"-50%",g=h?"12px":"calc(-100% - 12px)",i=((f=e.contest)==null?void 0:f.title)||e.contestTitle||"Contest",x=((w=e.contest)==null?void 0:w.startTime)||e.startTime,v=e.ranking,u=e.problemsSolved,m=e.totalProblems;return t.jsxs("div",{className:"lcsc-tip",style:{left:`${n}%`,top:`${l}%`,transform:`translate(${o}, ${g})`},children:[t.jsx("div",{className:"lcsc-tip-title",children:i}),t.jsxs("div",{className:"lcsc-tip-row",children:[t.jsx("span",{children:"Rating"}),t.jsxs("span",{children:[Math.round(c)," → ",t.jsx("strong",{style:{color:"var(--lcsc-line)"},children:Math.round(r)})," ",t.jsxs("span",{className:d?"lcsc-tip-up":"lcsc-tip-down",children:["(",d?"+":"",Math.round(s),")"]})]})]}),v!=null&&t.jsxs("div",{className:"lcsc-tip-row",children:[t.jsx("span",{children:"Rank"}),t.jsxs("span",{children:["#",v]})]}),u!=null&&t.jsxs("div",{className:"lcsc-tip-row",children:[t.jsx("span",{children:"Solved"}),t.jsxs("span",{children:[u,"/",m||4]})]}),x&&t.jsxs("div",{className:"lcsc-tip-row",children:[t.jsx("span",{children:"Date"}),t.jsx("span",{children:Te(x)})]})]})}function ae(e){return e?new Date(e*1e3).toLocaleDateString(void 0,{month:"short",year:"numeric"}):""}function Te(e){return e?new Date(e*1e3).toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"}):""}exports.LeetcodeCard=me;exports.default=me;exports.difficultyColor=z;exports.difficultyList=je;exports.rankColor=be;exports.rankFromRating=we;exports.ratingColor=ie;exports.ratingTierName=de;
//# sourceMappingURL=leetcode-stats-card.cjs.map
