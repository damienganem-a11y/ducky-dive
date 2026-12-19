// Search: type a keyword, find every lesson that talks about it.
// Two ways to read the results: a Topic page (everything the course says about it in one place,
// each piece with a quick link to its lesson) or By lesson (the lessons ranked, matches in red).
// Opening a result highlights the keyword in red in the lesson and scrolls to it; a small bar
// steps through the matches and leads back to the results.
// Searches the course text in the current language (lessons, parts, numbers, checklists, traps,
// quiz questions), the glossary and the Train library. Accents, case, CO₂/CO2 and -ise/-ize are ignored.
// A glossary word also finds its other forms: "LMC" finds "loss of motor control", "samba" finds LMC.
// Host calls Search.init(host). host = {courses()->{k:{k,name,full,icon,CH,CO}}, cur()->course, unlocked(k),
//   setCourse(k), go(view,arg), esc(s), haptic(ms), gloss()->glossary entries in the current language}
(function(){
const tr=window.t, tp=window.tp;
let H=null, Q="", SCOPE="cur", MODE="topic", MORE={}, HL=null, HLI=0;
const IDX={};
const $=s=>document.querySelector(s);
const esc=s=>H.esc(s);
const RK="dd.srch";
let recent=[];try{recent=JSON.parse(localStorage.getItem(RK))||[];}catch(e){}
const saveRecent=q=>{q=q.trim();if(!q)return;recent=[q,...recent.filter(x=>x.toLowerCase()!==q.toLowerCase())].slice(0,6);try{localStorage.setItem(RK,JSON.stringify(recent));}catch(e){}};

/* ---------- text ---------- */
const SUB="₀₁₂₃₄₅₆₇₈₉";
// same length as the input, so positions found in the folded text are positions in the original
function fold(s){s=String(s);let o="";for(let i=0;i<s.length;i++){const ch=s[i];let c=ch;
    const k=SUB.indexOf(ch);if(k>=0)c=String(k);else if(ch==="’"||ch==="‘")c="'";else if(ch==="\u00a0")c=" ";
    else{const d=ch.normalize("NFD")[0];const l=(d||ch).toLowerCase();c=l.length===1?l:ch;}
    o+=c;}
  return o.replace(/is(?=(?:e|ed|es|ing|ation|ations)(?![\p{L}]))/gu,"iz");}
const div=document.createElement("div");
const plain=h=>{div.innerHTML=String(h||"").replace(/<(figure|svg)[\s\S]*?<\/\1>/g," ");return div.textContent.replace(/\s+/g," ").trim();};
const STOP=new Set("the and of in on at to for is are a an what how why when do does with my your about de la le les des du un une et en el los las y que es il lo gli di da per con una".split(" "));
const RX=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
// a word: short words and numbers must match whole (so "bo" doesn't find "body"), longer ones match the start of a word
function wordRe(w){const num=/^\d/.test(w);const u=w.match(/^([\d.,:]+) (\S+)$/);
  if(u)return new RegExp("(^|[^\\p{N}.,])("+RX(u[1])+"\\s?"+RX(u[2])+")(?![\\p{L}\\p{N}])","gu");const pre=num?"(^|[^\\p{N}.,])":"(^|[^\\p{L}\\p{N}])";
  const post=num?"(?![\\p{N}]|[.,]\\d)":w.length<=3?"(?:s|')?(?![\\p{L}\\p{N}])":"";
  return new RegExp(pre+"("+RX(w)+post+")","gu");}
// "10 m", "10m", "75 %" stay one word: the number with its unit
const UNIT=new Set(["m","s","min","sec","h","bar","kg","l","%","cm","mm"]);
function words(s){const W=fold(s).replace(/(\d)([a-z%])/g,"$1 $2").split(/[^\p{L}\p{N}'%:.]+/u).map(w=>w.replace(/^[.:']+|[.:']+$/g,"")).filter(Boolean);
  const o=[];W.forEach(w=>{const l=o[o.length-1];if(l&&/^\d[\d.,:]*$/.test(l)&&UNIT.has(w))o[o.length-1]=l+" "+w;else o.push(w);});
  return o.filter(w=>w.length>=2||/\d/.test(w));}
/* the query becomes one or more alternatives; each is a list of words that must all appear */
function parse(q){const W=words(q);if(!W.length)return null;const kept=W.filter(w=>!STOP.has(w));const main=kept.length?kept:W;
  const alts=[main.map(wordRe)];const gl=[];const fq=main.join(" ");
  const G=H.gloss()||{};
  Object.keys(G).forEach(id=>{const e=G[id];const forms=[...e.m,...String(e.t).split(" · ")];
    const hit=forms.some(f=>{const ff=words(f).join(" ");return ff&&(ff===fq||(fq.length>=4&&ff.startsWith(fq))||(ff.length>=4&&fq.length>ff.length&&fq.startsWith(ff)&&main.length===words(f).length));});
    if(!hit)return;gl.push(id);
    e.m.forEach(f=>{const fw=words(f);if(fw.length&&fw.join(" ")!==fq)alts.push(fw.map(wordRe));});});
  return {q:q.trim(),main,alts,gl,phrase:main.length>1?new RegExp(RX(main.join(" ")),"u"):null};}
const allIn=(f,alt)=>alt.every(re=>{re.lastIndex=0;return re.test(f);});
const matches=(f,P)=>P.alts.some(a=>allIn(f,a));
function ranges(f,P){const R=[];P.alts.forEach(a=>a.forEach(re=>{re.lastIndex=0;let m;while((m=re.exec(f))){const s=m.index+m[1].length;R.push([s,s+m[2].length]);if(!m[0].length)re.lastIndex++;}}));
  R.sort((a,b)=>a[0]-b[0]);const o=[];R.forEach(r=>{const l=o[o.length-1];if(l&&r[0]<=l[1])l[1]=Math.max(l[1],r[1]);else o.push(r.slice());});return o;}
// escaped text with the matches in <mark>
function hl(s,P){s=String(s);const R=ranges(fold(s),P);let o="",i=0;R.forEach(([a,b])=>{o+=esc(s.slice(i,a))+'<mark class="shl">'+esc(s.slice(a,b))+"</mark>";i=b;});return o+esc(s.slice(i));}
// the sentence(s) that hold the match, cut to a readable length
function snip(s,P,max=260){const S=String(s).split(/(?<=[.!?:])\s+(?=[A-ZÀ-Ý¿¡“"(])/u);const f=S.map(fold);
  let best=-1,bs=0;S.forEach((x,i)=>{const n=ranges(f[i],P).length;if(n>bs){bs=n;best=i;}});if(best<0)return null;
  let t=S[best];if(t.length<90&&S[best+1])t+=" "+S[best+1];
  if(t.length>max){const r=ranges(fold(t),P)[0];const st=Math.max(0,Math.min(r?r[0]-60:0,t.length-max));t=(st?"…":"")+t.slice(st,st+max).replace(/\s+\S*$/,"")+"…";}
  return t;}

/* ---------- index ---------- */
function index(k){if(IDX[k])return IDX[k];const c=H.courses()[k];const L=[];
  const add=(o)=>{o.f=fold(o.text+(o.t?" "+o.t:""));L.push(o);};
  c.CH.forEach((ch,ci)=>{const base={k,cid:ch.id,ci};
    add({...base,type:"title",text:ch.title,w:14});
    add({...base,type:"tldr",text:ch.tldr,w:5});
    (ch.numbers||[]).forEach(n=>add({...base,type:"num",text:n[0]+" · "+n[1],n,w:6}));
    (ch.points||[]).forEach(p=>add({...base,type:"pt",text:plain(p),w:4}));
    (ch.traps||[]).forEach(p=>add({...base,type:"trap",text:plain(p),w:4}));
    (c.CO[ch.id]||[]).forEach((p,pi)=>{add({...base,pi,type:"ptitle",text:p.t,w:9});
      add({...base,pi,type:"part",text:plain(p.body)||p.sum,sum:p.sum,w:3});});
    (ch.qs||[]).forEach(q=>add({...base,type:"q",text:q.q+" "+((q.ae||q.a)[0])+" "+(q.e||""),q,w:1.5}));});
  return IDX[k]=L;}
function libIndex(){if(IDX.lib)return IDX.lib;const L=[];
  if(window.Lib)Lib.articles.forEach(a0=>{const a=Lib.get?Lib.get(a0.id):a0;const md=s=>String(s).replace(/\*\*/g,"").replace(/\s?\{\d+\}/g,"");
    const text=[a.tl,...a.s.flatMap(x=>[x.h,...x.p])].map(md).join(" ");L.push({type:"lib",a,text,t:a.t,f:fold(a.t+" "+text),w:3});});
  return IDX.lib=L;}

function scopeKeys(){const C=H.courses(),cur=H.cur().k;return SCOPE==="all"?Object.keys(C).filter(k=>k===cur||H.unlocked(k)):[cur];}
function run(P){const hits=[];scopeKeys().forEach(k=>index(k).forEach(e=>{if(matches(e.f,P))hits.push(e);}));
  const lib=libIndex().filter(e=>matches(e.f,P));
  const G=H.gloss()||{};const gls=[...new Set([...P.gl,...Object.keys(G).filter(id=>matches(fold(G[id].t),P))])].slice(0,3);
  // lessons ranked by how much they talk about it
  const by={};hits.forEach(e=>{const id=e.k+":"+e.cid;const L=by[id]=by[id]||{k:e.k,cid:e.cid,ci:e.ci,s:0,n:0,hits:[]};
    L.n+=ranges(e.f,P).length;L.s+=e.w*(P.phrase&&P.phrase.test(e.f)?1.6:1);L.hits.push(e);});
  const lessons=Object.values(by).sort((a,b)=>b.s-a.s);
  return {hits,lessons,lib,gls};}

/* ---------- view ---------- */
const chOf=(k,cid)=>H.courses()[k].CH.find(c=>c.id===cid);
const icon=(k,c)=>`<span class="sic"><img src="img/ch/${k}-${c.id}.webp" alt="" onerror="this.replaceWith(document.createTextNode(this.dataset.e))" data-e="${c.icon}"></span>`;
const multi=()=>scopeKeys().length>1;
const where=(e,withPart)=>{const C=H.courses()[e.k],c=chOf(e.k,e.cid);const P=(C.CO[e.cid]||[])[e.pi];
  return `${multi()?C.icon+" ":""}${tr("Stop {n}",{n:e.ci+1})} · ${esc(c.title)}${withPart&&P?` · ${tr("Part")} ${e.pi+1}`:""}`;};
const link=(e)=>e.pi!=null?`${e.k}|part|${e.cid}:${e.pi}`:`${e.k}|lesson|${e.cid}`;
const go2=(e,lab)=>`<button class="sgo press" data-sgo="${link(e)}">${lab||where(e,true)} ›</button>`;

function topic(P,R){const out=[];const G=H.gloss()||{};
  out.push(`<div class="sjump">${R.lessons.slice(0,12).map(L=>{const c=chOf(L.k,L.cid);return `<button class="sjc g press" data-sgo="${L.k}|lesson|${L.cid}">${icon(L.k,c)}<span><small>${multi()?H.courses()[L.k].icon+" ":""}${tr("Stop {n}",{n:L.ci+1})}</small><b>${esc(c.title)}</b></span></button>`;}).join("")}</div>`);
  R.gls.forEach(id=>{const e=G[id];out.push(`<div class="sgl g"><small>📖 ${tr("Glossary")}</small><b>${hl(e.t,P)}</b><p>${hl(e.d,P)}</p></div>`);});
  const nums=R.hits.filter(e=>e.type==="num");
  if(nums.length)out.push(`<h2 class="sec">${tr("Numbers to know")}</h2><div class="snums">${nums.slice(0,MORE.num?99:6).map(e=>`<div class="snum g"><b>${hl(e.n[0],P)}</b><span>${hl(e.n[1],P)}</span>${go2(e,where(e))}</div>`).join("")}</div>${more("num",nums.length,6)}`);
  // what the lessons say: one best sentence per part / point / summary, no repeats
  const seen=new Set();const say=[];
  R.lessons.forEach(L=>L.hits.forEach(e=>{if(!["tldr","pt","part"].includes(e.type))return;const s=snip(e.text,P);if(!s)return;const key=fold(s).slice(0,80);if(seen.has(key))return;seen.add(key);say.push({e,s});}));
  if(say.length)out.push(`<h2 class="sec">${tr("What the lessons say")}</h2>${say.slice(0,MORE.say?99:8).map(({e,s})=>`<div class="ssay g"><p>${hl(s,P)}</p>${go2(e)}</div>`).join("")}${more("say",say.length,8)}`);
  const traps=R.hits.filter(e=>e.type==="trap");
  if(traps.length)out.push(`<h2 class="sec">${tr("Exam traps")}</h2>${traps.slice(0,MORE.trap?99:4).map(e=>`<div class="trap g strap"><small>⚠ ${tr("TRAP")}</small>${hl(e.text,P)}${go2(e)}</div>`).join("")}${more("trap",traps.length,4)}`);
  const qs=R.hits.filter(e=>e.type==="q");
  if(qs.length)out.push(`<h2 class="sec">${tr("Quiz questions")}</h2>${qs.slice(0,MORE.q?99:5).map(e=>`<div class="sq g"><b>${hl(e.q.q,P)}</b><span class="sa">✓ ${hl((e.q.ae||e.q.a)[0],P)}</span>${e.q.e?`<p>${hl(e.q.e,P)}</p>`:""}${go2(e)}</div>`).join("")}${more("q",qs.length,5)}`);
  out.push(libHTML(P,R));
  return out.join("");}
function libHTML(P,R){if(!R.lib.length)return "";
  return `<h2 class="sec">${tr("Library")}</h2>${R.lib.map(e=>`<div class="ssay g"><b class="slt">${e.a.e} ${hl(e.a.t,P)}</b><p>${hl(snip(e.text,P)||"",P)}</p><button class="sgo press" data-sgo="lib|art|${e.a.id}">${tr("Read the article")} ›</button></div>`).join("")}`;}
function more(k,n,lim){return n>lim&&!MORE[k]?`<button class="smore press" data-smore="${k}">${tp(n-lim,"Show {n} more","Show {n} more")}</button>`:"";}
function byLesson(P,R){return R.lessons.slice(0,MORE.les?99:15).map(L=>{const c=chOf(L.k,L.cid),C=H.courses()[L.k];
    const sn=[];const seen=new Set();L.hits.forEach(e=>{if(sn.length>=2||e.type==="title"||e.type==="ptitle"||e.type==="q")return;const s=snip(e.text,P,180);if(s&&!seen.has(s)){seen.add(s);sn.push(s);}});
    const parts=[...new Set(L.hits.filter(e=>e.pi!=null).map(e=>e.pi))].sort((a,b)=>a-b);
    return `<div class="sles g"><button class="slh press" data-sgo="${L.k}|lesson|${L.cid}">${icon(L.k,c)}<span class="slt2"><small>${multi()?C.icon+" "+esc(C.name)+" · ":""}${tr("Stop {n}",{n:L.ci+1})} · ${tp(L.n,"{n} match","{n} matches")}</small><b>${hl(c.title,P)}</b></span><span class="sch">›</span></button>
      ${sn.map(s=>`<p class="ssn">${hl(s,P)}</p>`).join("")}
      ${parts.length?`<div class="sparts">${parts.map(pi=>`<button class="spt press" data-sgo="${L.k}|part|${L.cid}:${pi}"><span>${tr("Part")} ${pi+1}</span>${hl(C.CO[L.cid][pi].t,P)} ›</button>`).join("")}</div>`:""}</div>`;}).join("")+(R.lessons.length>15?more("les",R.lessons.length,15):"")+libHTML(P,R);}
function results(){const P=parse(Q);const box=$("#sres");if(!box)return;
  if(!P){box.innerHTML=empty();return;}
  const R=run(P);const n=R.lessons.length;
  if(!n&&!R.lib.length&&!R.gls.length){box.innerHTML=`<div class="snone g"><b>${tr("Nothing found for “{q}”",{q:esc(P.q)})}</b><span>${tr("Try a shorter word, or another way to say it.")}</span></div>`+empty(true);return;}
  box.innerHTML=`<div class="shead"><span>${tp(n,"Found in {n} lesson","Found in {n} lessons")}${R.lib.length?" · "+tp(R.lib.length,"{n} article","{n} articles"):""}</span></div>
  <div class="sseg g"><button class="${MODE==="topic"?"on":""}" data-smode="topic">📄 ${tr("Topic page")}</button><button class="${MODE==="les"?"on":""}" data-smode="les">📚 ${tr("By lesson")}</button></div>
  ${MODE==="topic"?topic(P,R):byLesson(P,R)}`;}
const POP=["equal","lmc","bo","frenzel","nb","boyle","hypervent","safe","contraction","recovery","freefall","baro"];
function empty(noRecent){const G=H.gloss()||{};const chips=POP.filter(id=>G[id]).map(id=>String(G[id].t).split(" · ").pop());
  return `${!noRecent&&recent.length?`<h2 class="sec">${tr("Recent searches")}</h2><div class="schips">${recent.map(q=>`<button class="press" data-sq="${esc(q)}">🕘 ${esc(q)}</button>`).join("")}</div>`:""}
  <h2 class="sec">${tr("Popular topics")}</h2><div class="schips">${chips.map(q=>`<button class="press" data-sq="${esc(q)}">${esc(q)}</button>`).join("")}</div>
  <p class="note" style="margin-top:14px">${tr("Searches every lesson, key number, exam trap and quiz question, plus the glossary and the library.")}</p>`;}
function scopeBar(){const C=H.courses(),cur=H.cur(),o=Object.keys(C).filter(k=>k!==cur.k&&H.unlocked(k));if(!o.length)return "";
  return `<div class="sscope">${[["cur",cur.icon+" "+cur.name],["all","🌊 "+tr("All courses")]].map(([k,l])=>`<button class="press ${SCOPE===k?"on":""}" data-sscope="${k}">${esc(l)}</button>`).join("")}</div>`;}
function view(){MORE={};
  return `<div class="ltop"><button class="x g" data-tab="dive" aria-label="${tr("Back")}">‹</button><span class="t">${tr("Search the course")}</span></div>
  <form class="sbox g" id="sform" role="search"><svg class="i" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="sq" type="search" value="${esc(Q)}" placeholder="${tr("A topic or keyword, e.g. equalization")}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" aria-label="${tr("Search the course")}"><button type="button" class="sx" aria-label="${tr("Clear")}" ${Q?"":"hidden"}>✕</button></form>
  ${scopeBar()}<div id="sres"></div>`;}
let deb=null;
function bind(){const i=$("#sq");if(!i)return;results();
  i.oninput=()=>{Q=i.value;$(".sx").hidden=!Q;MORE={};clearTimeout(deb);deb=setTimeout(results,140);};
  $("#sform").onsubmit=e=>{e.preventDefault();i.blur();saveRecent(Q);};
  $(".sx").onclick=()=>{Q="";i.value="";$(".sx").hidden=true;results();i.focus();};
  if(!Q)setTimeout(()=>{try{i.focus({preventScroll:true});}catch(e){}},60);}
document.addEventListener("click",ev=>{const t=ev.target.closest&&ev.target.closest("[data-sgo],[data-sq],[data-smode],[data-smore],[data-sscope],[data-shl]");if(!t||!H)return;
  const d=t.dataset;H.haptic(8);
  if(d.sq!=null){Q=d.sq;const i=$("#sq");if(i){i.value=Q;$(".sx").hidden=false;}MORE={};results();return;}
  if(d.smode){MODE=d.smode;MORE={};results();return;}
  if(d.smore){MORE[d.smore]=1;const y=scrollY;results();scrollTo(0,y);return;}
  if(d.sscope){SCOPE=d.sscope;document.querySelectorAll("[data-sscope]").forEach(b=>b.classList.toggle("on",b.dataset.sscope===SCOPE));MORE={};results();return;}
  if(d.shl){const a=d.shl;if(a==="x"){HL=null;clear();}else if(a==="back"){H.go("search");}else step(a==="next"?1:-1);return;}
  if(d.sgo){const [k,v,arg]=d.sgo.split("|");saveRecent(Q);HL=parse(Q);HLI=0;
    if(k!=="lib"&&k!==H.cur().k){if(!H.unlocked(k)){H.go("unlock");return;}H.setCourse(k);}
    H.go(v,arg);}});

/* ---------- highlight inside the lesson ---------- */
const HV=["lesson","part","art"];
function clear(){document.querySelectorAll("mark.shl2").forEach(m=>m.replaceWith(...m.childNodes));const b=$(".shbar");if(b)b.remove();}
function mark(root,P){const blocks=root.querySelectorAll(".h1,.tldr,.body,.expl2,.pts li,.trap,.num,.step .tx b,.ptitle");
  blocks.forEach(el=>{if(el.closest(".shbar"))return;const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest("svg,button:not(.step),.shl2,figure,sup")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
    const N=[];let txt="";while(w.nextNode()){N.push([w.currentNode,txt.length]);txt+=w.currentNode.nodeValue;}if(!N.length)return;
    const R=ranges(fold(txt),P);if(!R.length)return;
    // wrap each range, piece by piece across the text nodes it spans (last first, so offsets stay valid)
    for(let r=R.length-1;r>=0;r--){const [a,b]=R[r];let first=null;for(let j=N.length-1;j>=0;j--){const [node,off]=N[j];const end=off+node.nodeValue.length;if(end<=a||off>=b)continue;
        const s=Math.max(a,off)-off,e=Math.min(b,end)-off;const mid=node.splitText(s);mid.splitText(e-s);const m=document.createElement("mark");m.className="shl2";mid.replaceWith(m);m.append(mid);first=m;}
      if(first&&!el.matches(".h1"))first.classList.add("sh1");}});}
// one entry per match, even when a match runs across bold text and is cut in pieces
const marks=()=>[...document.querySelectorAll("#app mark.sh1")];
function step(d){const M=marks();if(!M.length)return;HLI=(HLI+d+M.length)%M.length;document.querySelectorAll("mark.shl2.cur").forEach(m=>m.classList.remove("cur"));M[HLI].classList.add("cur");
  M[HLI].scrollIntoView({block:"center",behavior:"smooth"});const c=$(".shbar .shn");if(c)c.textContent=(HLI+1)+"/"+M.length;}
function after(name){if(!H)return;if(name==="search"){bind();return;}
  if(!HV.includes(name)){HL=null;return;}if(!HL)return;
  const app=$("#app");mark(app,HL);const M=marks();HLI=0;
  const b=document.createElement("div");b.className="shbar g";
  b.innerHTML=`<span class="shq">🔍 <b>${esc(HL.q)}</b></span>${M.length?`<span class="shn">1/${M.length}</span><button class="press" data-shl="prev" aria-label="${tr("Previous")}">↑</button><button class="press" data-shl="next" aria-label="${tr("Next")}">↓</button>`:`<span class="shn sh0">${tr("Not on this page")}</span>`}<button class="press shr" data-shl="back">${tr("Results")}</button><button class="press" data-shl="x" aria-label="${tr("Close")}">✕</button>`;
  app.appendChild(b);
  if(M.length){M[0].classList.add("cur");setTimeout(()=>M[0].scrollIntoView({block:"center",behavior:"smooth"}),120);}}

window.Search={init:h=>{H=h;},view,after,
  // test hook: the result data for a query, without the page
  find:(q,scope)=>{const s=SCOPE;if(scope)SCOPE=scope;const P=parse(q);const R=P?run(P):null;SCOPE=s;return R;}};
})();
