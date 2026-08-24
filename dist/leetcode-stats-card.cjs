"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("react/jsx-runtime"),$=require("react"),q="lcsc-styles",ce=`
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
`;function oe(){if(typeof document>"u"||document.getElementById(q))return;const t=document.createElement("style");t.id=q,t.textContent=ce,document.head.appendChild(t)}const J=[{min:3e3,name:"Legendary",color:"#FF0000"},{min:2600,name:"International Grandmaster",color:"#FF0000"},{min:2400,name:"Grandmaster",color:"#FF0000"},{min:2300,name:"International Master",color:"#FF8C00"},{min:2100,name:"Master",color:"#FF8C00"},{min:1900,name:"Candidate Master",color:"#AA00AA"},{min:1600,name:"Expert",color:"#0000FF"},{min:1400,name:"Specialist",color:"#03A89E"},{min:1200,name:"Pupil",color:"#008000"},{min:-1/0,name:"Newbie",color:"#808080"}];function N(t){const i=Number(t)||0;for(const n of J)if(i>=n.min)return n.color;return"#808080"}const ne=N;function K(t){const i=Number(t)||0;for(const n of J)if(i>=n.min)return n.name;return"Unrated"}const re=K,Q=[{key:"Easy",color:"#00B8A3"},{key:"Medium",color:"#FFC01E"},{key:"Hard",color:"#FF375F"}];function T(t){const i=String(t||"").toLowerCase(),n=Q.find(s=>s.key.toLowerCase()===i);return n?n.color:"#808080"}function ae(){return[...Q]}const le="https://alfa-leetcode-api.onrender.com";async function O(t,i){const n=await fetch(t,{signal:i});if(!n.ok)throw new Error(`LeetCode API error ${n.status}`);const s=await n.json();if(s&&s.error)throw new Error(s.error);if(s&&s.message&&n.status!==200)throw new Error(s.message);return s}function V({username:t,handle:i,title:n="LeetCode",showRank:s=!0,apiBase:d=le,className:w="",style:r}){const m=t||i,[f,x]=$.useState({status:"loading"});$.useEffect(()=>{oe()},[]),$.useEffect(()=>{if(!m){x({status:"error",error:"No LeetCode username provided."});return}const h=new AbortController,{signal:U}=h;return x({status:"loading"}),(async()=>{try{const k=d.replace(/\/$/,""),B=encodeURIComponent(m),[_,G,se]=await Promise.all([O(`${k}/userProfile/${B}`,U),O(`${k}/${B}/solved`,U).catch(()=>null),O(`${k}/${B}/contest`,U).catch(()=>null)]);if(!_||_.totalSolved===void 0&&!G)throw new Error(`Username "${m}" not found.`);x({status:"ready",profile:_,solved:G,contest:se})}catch(k){if(k.name==="AbortError")return;x({status:"error",error:k.message||"Failed to load LeetCode data."})}})(),()=>h.abort()},[m,d]);const v=`lcsc-card ${w}`.trim(),j=`https://leetcode.com/u/${encodeURIComponent(m||"")}/`;if(f.status==="loading")return e.jsxs("div",{className:v,style:r,children:[e.jsx(Y,{title:n,handle:m,profileUrl:j}),e.jsx("div",{className:"lcsc-message",children:"Loading LeetCode stats…"})]});if(f.status==="error")return e.jsxs("div",{className:v,style:r,children:[e.jsx(Y,{title:n,handle:m,profileUrl:j}),e.jsx("div",{className:"lcsc-message lcsc-error",children:f.error})]});const{profile:c,solved:o,contest:a}=f,p=c.totalSolved??(o==null?void 0:o.solvedProblem)??0,u=c.easySolved??(o==null?void 0:o.easySolved)??0,g=c.mediumSolved??(o==null?void 0:o.mediumSolved)??0,E=c.hardSolved??(o==null?void 0:o.hardSolved)??0,S=c.totalEasy??0,z=c.totalMedium??0,F=c.totalHard??0,b=c.ranking??null,A=(o==null?void 0:o.totalSubmissionNum)||c.totalSubmissions||[],M=(o==null?void 0:o.acSubmissionNum)||[],y=A.find(h=>h.difficulty==="All"),H=(y==null?void 0:y.count)??p,C=(y==null?void 0:y.submissions)??0,l=M.find(h=>h.difficulty==="All"),L=(l==null?void 0:l.submissions)??0,R=C?Math.round(L/C*100):0,I=(a==null?void 0:a.contestRating)??0,P=Math.round(I),D=(a==null?void 0:a.contestTopPercentage)??null;a==null||a.contestAttend;const W=((a==null?void 0:a.contestParticipation)||[]).filter(h=>h.attended),Z=W.length?Math.max(I,...W.map(h=>h.rating)):I,ee=Math.round(Z),te=[{label:"Easy",count:u,total:S,color:T("Easy")},{label:"Medium",count:g,total:z,color:T("Medium")},{label:"Hard",count:E,total:F,color:T("Hard")}];return e.jsxs("a",{className:v,style:r,href:j,target:"_blank",rel:"noopener noreferrer",children:[e.jsx(Y,{title:n,handle:m}),e.jsxs("div",{className:"lcsc-body",children:[e.jsxs("section",{className:"lcsc-section lcsc-section--attempts",children:[e.jsxs("div",{className:"lcsc-stat",children:[e.jsx("span",{className:"lcsc-stat-value",children:H}),e.jsx("span",{className:"lcsc-stat-label",children:"Attempted"})]}),e.jsxs("div",{className:"lcsc-stat",children:[e.jsx("span",{className:"lcsc-stat-value",children:p}),e.jsx("span",{className:"lcsc-stat-label",children:"Solved"})]}),e.jsxs("div",{className:"lcsc-stat",children:[e.jsxs("span",{className:"lcsc-stat-value",children:[R,"%"]}),e.jsx("span",{className:"lcsc-stat-label",children:"Acceptance"})]})]}),e.jsxs("section",{className:"lcsc-section",children:[e.jsx("div",{className:"lcsc-section-title",children:"Solved by Difficulty"}),e.jsx(ie,{buckets:te})]}),e.jsxs("section",{className:"lcsc-section lcsc-section--graph",children:[e.jsx("div",{className:"lcsc-section-title",children:"Contest Rating"}),e.jsxs("div",{className:"lcsc-rating-grid",children:[e.jsxs("div",{className:"lcsc-stat",children:[e.jsx("span",{className:"lcsc-stat-value",children:P||"—"}),e.jsxs("span",{className:"lcsc-stat-label",children:["Current",s&&D!=null&&e.jsxs(e.Fragment,{children:[" · ",e.jsxs("span",{style:{color:N(P)},children:["Top ",D,"%"]})]}),s&&D==null&&b&&e.jsxs(e.Fragment,{children:[" · ",e.jsxs("span",{style:{color:N(P)},children:["#",b]})]})]})]}),e.jsxs("div",{className:"lcsc-stat",children:[e.jsx("span",{className:"lcsc-stat-value",children:ee||"—"}),e.jsx("span",{className:"lcsc-stat-label",children:"Max"})]})]}),e.jsx(me,{history:W})]})]})]})}function ie({buckets:t}){const i=Math.max(1,...t.map(s=>s.count));return t.reduce((s,d)=>s+d.count,0)===0?e.jsx("div",{className:"lcsc-dist-empty",children:"No problems solved yet."}):e.jsx("div",{className:"lcsc-dist",children:t.map(s=>e.jsxs("div",{className:"lcsc-dist-row",children:[e.jsx("span",{className:"lcsc-dist-label",style:{color:s.color},children:s.label}),e.jsx("span",{className:"lcsc-dist-track",children:e.jsx("span",{className:"lcsc-dist-fill",style:{width:`${s.count/i*100}%`,background:s.color}})}),e.jsx("span",{className:"lcsc-dist-count",children:s.count}),s.total?e.jsxs("span",{className:"lcsc-dist-total",children:["/ ",s.total]}):null]},s.label))})}function Y({title:t,handle:i,profileUrl:n}){const s=e.jsxs("div",{className:"lcsc-header",children:[e.jsxs("span",{className:"lcsc-title",children:[e.jsx(de,{}),t]}),i&&e.jsx("span",{className:"lcsc-handle",children:i})]});return n?e.jsx("a",{className:"lcsc-header-link",href:n,target:"_blank",rel:"noopener noreferrer",children:s}):s}function de(){return e.jsxs("svg",{className:"lcsc-logo",width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",fill:"none",children:[e.jsx("path",{d:"M8 6 L3 12 L8 18",stroke:"#282828",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"}),e.jsx("path",{d:"M13.5 4 L10.5 20",stroke:"#FFA116",strokeWidth:"2.2",strokeLinecap:"round"}),e.jsx("path",{d:"M16 6 L21 12 L16 18",stroke:"#282828",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})]})}function me({history:t}){var v,j;const s={top:10,right:8,bottom:10,left:8},[d,w]=$.useState(null),r=$.useMemo(()=>{if(!t||t.length===0)return null;const c=t.map(l=>l.rating),o=Math.min(...c),a=Math.max(...c),p=Math.floor((o-100)/100)*100,u=Math.ceil((a+100)/100)*100,g=u-p||1,E=400-s.left-s.right,S=150-s.top-s.bottom,z=l=>s.left+(t.length===1?E/2:l/(t.length-1)*E),F=l=>s.top+S-(l-p)/g*S,b=t.map((l,L)=>{const R=L===0?1500:t[L-1].rating;return{x:z(L),y:F(l.rating),r:l.rating,delta:l.rating-R,oldRating:R}}),A=b.map(l=>`${l.x.toFixed(1)},${l.y.toFixed(1)}`).join(" "),M=s.top+S,y=`${b[0].x.toFixed(1)},${M.toFixed(1)} ${A} ${b[b.length-1].x.toFixed(1)},${M.toFixed(1)}`,H=Math.max(100,Math.ceil(g/4/100)*100),C=[];for(let l=p;l<=u;l+=H)C.push({value:l,top:F(l)/150*100});return{lo:p,hi:u,points:b,line:A,area:y,y:F,baseY:M,ticks:C}},[t]);if(!r)return e.jsx("div",{className:"lcsc-graph-empty",children:"No rated contests yet."});const m=[{from:0,to:1200,color:"#cccccc"},{from:1200,to:1400,color:"#77ff77"},{from:1400,to:1600,color:"#77ddbb"},{from:1600,to:1900,color:"#aaaaff"},{from:1900,to:2100,color:"#ff88ff"},{from:2100,to:2400,color:"#ffcc88"},{from:2400,to:4e3,color:"#ff7777"}],f=t[0],x=t[t.length-1];return e.jsxs("div",{className:"lcsc-graph-wrap",children:[e.jsxs("div",{className:"lcsc-graph-plot",children:[e.jsx("div",{className:"lcsc-graph-axis","aria-hidden":"true",children:r.ticks.map(c=>e.jsx("span",{style:{top:`${c.top}%`},children:c.value},c.value))}),e.jsxs("div",{className:"lcsc-graph-svg-wrap",children:[e.jsxs("svg",{className:"lcsc-graph",viewBox:"0 0 400 150",preserveAspectRatio:"none",role:"img","aria-label":"LeetCode contest rating history",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:"lcsc-area",x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx("stop",{offset:"0%",stopColor:"var(--lcsc-line)",stopOpacity:"0.35"}),e.jsx("stop",{offset:"100%",stopColor:"var(--lcsc-line)",stopOpacity:"0"})]})}),m.map((c,o)=>{const a=Math.min(r.hi,c.to),p=Math.max(r.lo,c.from);if(a<=p)return null;const u=r.y(a),g=r.y(p);return e.jsx("rect",{x:0,y:u,width:400,height:Math.max(0,g-u),fill:c.color,opacity:"0.28"},o)}),e.jsx("polygon",{points:r.area,fill:"url(#lcsc-area)"}),r.points.map((c,o)=>e.jsx("line",{x1:c.x,y1:c.y,x2:c.x,y2:r.baseY,stroke:N(c.r),strokeWidth:"1",strokeOpacity:"0.28",vectorEffect:"non-scaling-stroke"},`stem-${o}`)),e.jsx("polyline",{points:r.line,fill:"none",stroke:"var(--lcsc-line)",strokeWidth:"2",strokeLinejoin:"round",strokeLinecap:"round",vectorEffect:"non-scaling-stroke"}),r.points.map((c,o)=>e.jsx("circle",{cx:c.x,cy:c.y,r:d===o?"5":"3.4",fill:N(c.r),stroke:"#fff",strokeWidth:"1.5",vectorEffect:"non-scaling-stroke"},`pt-${o}`)),r.points.map((c,o)=>e.jsx("circle",{cx:c.x,cy:c.y,r:"9",fill:"transparent",style:{cursor:"pointer"},onMouseEnter:()=>w(o),onMouseLeave:()=>w(a=>a===o?null:a)},`hit-${o}`))]}),d!=null&&t[d]&&e.jsx(pe,{entry:t[d],oldRating:r.points[d].oldRating,newRating:r.points[d].r,delta:r.points[d].delta,leftPct:r.points[d].x/400*100,topPct:r.points[d].y/150*100})]})]}),e.jsxs("div",{className:"lcsc-graph-labels",children:[e.jsx("span",{children:X(((v=f.contest)==null?void 0:v.startTime)||f.startTime)}),e.jsxs("span",{className:"lcsc-graph-contests",children:[t.length," contests"]}),e.jsx("span",{children:X(((j=x.contest)==null?void 0:j.startTime)||x.startTime)})]})]})}function pe({entry:t,oldRating:i,newRating:n,delta:s,leftPct:d,topPct:w}){var u,g;const r=s>=0,m=w<38,f=d<22?"left":d>78?"right":"center",x=f==="left"?"0":f==="right"?"-100%":"-50%",v=m?"12px":"calc(-100% - 12px)",j=((u=t.contest)==null?void 0:u.title)||t.contestTitle||"Contest",c=((g=t.contest)==null?void 0:g.startTime)||t.startTime,o=t.ranking,a=t.problemsSolved,p=t.totalProblems;return e.jsxs("div",{className:"lcsc-tip",style:{left:`${d}%`,top:`${w}%`,transform:`translate(${x}, ${v})`},children:[e.jsx("div",{className:"lcsc-tip-title",children:j}),e.jsxs("div",{className:"lcsc-tip-row",children:[e.jsx("span",{children:"Rating"}),e.jsxs("span",{children:[Math.round(i)," → ",e.jsx("strong",{style:{color:N(n)},children:Math.round(n)})," ",e.jsxs("span",{className:r?"lcsc-tip-up":"lcsc-tip-down",children:["(",r?"+":"",Math.round(s),")"]})]})]}),o!=null&&e.jsxs("div",{className:"lcsc-tip-row",children:[e.jsx("span",{children:"Rank"}),e.jsxs("span",{children:["#",o]})]}),a!=null&&e.jsxs("div",{className:"lcsc-tip-row",children:[e.jsx("span",{children:"Solved"}),e.jsxs("span",{children:[a,"/",p||4]})]}),c&&e.jsxs("div",{className:"lcsc-tip-row",children:[e.jsx("span",{children:"Date"}),e.jsx("span",{children:ue(c)})]})]})}function X(t){return t?new Date(t*1e3).toLocaleDateString(void 0,{month:"short",year:"numeric"}):""}function ue(t){return t?new Date(t*1e3).toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"}):""}exports.LeetcodeCard=V;exports.default=V;exports.difficultyColor=T;exports.difficultyList=ae;exports.rankColor=ne;exports.rankFromRating=re;exports.ratingColor=N;exports.ratingTierName=K;
//# sourceMappingURL=leetcode-stats-card.cjs.map
