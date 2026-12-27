// The app: screens, quizzes, exam, progress. (Moved out of index.html: the security policy forbids inline scripts.)
{
"use strict";
L10N.apply();
const tr=window.t,tp=window.tp;
const CRS={
 aida2:{k:"aida2",name:tr("Freediver"),full:tr("Freediver course"),sub:tr("The basics · max 20 m"),icon:"🤿",CH:window.CHAPTERS||[],CO:window.COURSE||{},maxd:20,req:"STA 2:00 · DYNB 40 m · CWTB 12 m",src:tr("the AIDA2 Freediver Manual v2.0 (2025)"),acr:[]},
 aida3:{k:"aida3",name:tr("Advanced"),full:tr("Advanced course"),sub:tr("Train & progress · max 30 m"),icon:"🚀",CH:window.CHAPTERS3||[],CO:window.COURSE3||{},maxd:30,req:"STA 2:45 · DYNB 55 m · CWTB 24 m",src:tr("the AIDA3 Advanced Freediver Manual v2.0 (2026)"),acr:[["RV · VC · TLC",tr("Residual volume · Vital capacity · Total lung capacity")],["TV · FRC",tr("Tidal volume · Functional residual capacity")],["NB",tr("Neutral buoyancy")],["MDR",tr("Mammalian dive response")],["AV",tr("Alternobaric vertigo")],["ppO₂",tr("Partial pressure of oxygen")],["AGE",tr("Arterial gas embolism")],["ENT",tr("Ear, nose & throat doctor")]]}};
Object.values(CRS).forEach(c=>{const H=(window.HARD||{})[c.k]||{};c.ALLQ=[];c.CH.forEach((ch,ci)=>ch.qs.forEach((q,qi)=>{q.id=ch.id+":"+qi;q.ch=ch.id;q.ci=ci;q.ae=q.a;const h=(H[ch.id]||[])[qi];if(h&&h[0]===q.a[0])q.ah=h;c.ALLQ.push(q);}));});
/* Hard mode: same questions and correct answer, wrong answers that are close and the same length */
let HARDON=localStorage.getItem("dd.hard")==="1";
function setHard(on){HARDON=!!on;try{localStorage.setItem("dd.hard",HARDON?"1":"0");}catch(e){}Object.values(CRS).forEach(c=>c.ALLQ.forEach(q=>{q.a=HARDON&&q.ah?q.ah:q.ae;}));}
setHard(HARDON);
function hardSw(){return `<button class="hsw g press ${HARDON?"on":""}" data-act="hard" aria-pressed="${HARDON}"><span class="hi">🔥</span><span class="ht"><b>${tr("Hard answers")}</b><small>${HARDON?tr("On: every wrong answer looks right"):tr("Off: tap for tricky wrong answers")}</small></span><i class="tg"></i></button>`;}
let CUR=CRS.aida2, CH, COURSE, MAXD, ALLQ;
function useCourse(k){CUR=CRS[k]||CRS.aida2;CH=CUR.CH;COURSE=CUR.CO;MAXD=CUR.maxd;ALLQ=CUR.ALLQ;}
useCourse("aida2");
const EXAM_N=30, EXAM_MIN=25, PASS=.75, BLITZ_S=60, GOAL=20;
const COLORS=["#9ff3ff","#ffd84a","#ff9fc3","#8ff5c4","#c6b4ff","#ffb37a"];
/* Levels come from course milestones, never from XP: complete stops (chapters) on the dive path, then pass the mock exam.
   need: 0 = start, 1 = first stop, a fraction = that share of the stops (rounded up), "all" = every stop, "exam" = every stop + a passed mock exam. */
const RANKS=[[tr("Snorkeler"),"🫧",0],[tr("Duck Diver"),"🦆",1],[tr("Reef Explorer"),"🐠",.25],[tr("Blue Diver"),"🐬",.5],[tr("Deep Diver"),"🐋",.75],[tr("Freediver"),"🤿","all"],[tr("Ocean Master"),"🔱","exam"]];
/* AIDA3 continues the same ladder: levels 8 to 14, same milestones */
const RANKS3=[[tr("Kelp Ranger"),"🌿"],[tr("Wreck Explorer"),"⚓"],[tr("Manta Glider"),"🌊"],[tr("Twilight Diver"),"🌒"],[tr("Abyss Walker"),"🦑"],[tr("Trench Diver"),"🐳"],[tr("Deep Legend"),"👑"]].map((x,i)=>[x[0],x[1],RANKS[i][2]]);
const RK=crs=>crs.k==="aida3"?RANKS3:RANKS, LBASE=crs=>crs.k==="aida3"?RANKS.length:0;
/* rank medal: img/tro/r<global index>.webp (r0–r6 AIDA2, r7–r13 AIDA3); a bubble with the emoji until the art exists */
const rImg=(crs,i)=>`<img src="img/tro/r${LBASE(crs)+i}.webp" alt="" data-fb="remo" data-e="${RK(crs)[i][1]}">`;
/* graduation: passing a course's mock exam. AIDA2 graduation unlocks AIDA3 */
const unlocked=(p,k)=>k!=="aida3"||!!(p.grad&&p.grad.aida2);
const LEGACY_XP=[0,150,400,800,1400,2200,3200]; /* the old XP thresholds: only used once, so nobody drops a level when they update */
const BADGES=[
 ["first","🫧",tr("First breath"),tr("First correct answer")],
 ["combo5","🔥",tr("On fire"),tr("5 correct in a row")],
 ["combo15","☄️",tr("Unstoppable"),tr("15 correct in a row")],
 ["perfect","💎",tr("Perfect dive"),tr("100% on a full chapter quiz")],
 ["pearl1","🦪",tr("First pearl"),tr("Complete your first stop")],
 ["pearl5","🐚",tr("Pearl diver"),tr("Complete 5 stops")],
 ["pearl11","👑",tr("All the pearls"),tr("Complete every stop")],
 ["comeback","🔁",tr("Comeback"),tr("Fix a question you got wrong")],
 ["exam","🎓",tr("Mock certified"),tr("Pass a mock exam")],
 ["exam90","🏆",tr("Top of the class"),tr("90%+ on a mock exam")],
 ["blitz10","⚡",tr("Speed demon"),tr("10+ in a blitz")],
 ["blitz20","🌩️",tr("Lightning"),tr("20+ in a blitz")],
 ["streak3","📅",tr("3-day streak"),tr("Train 3 days in a row")],
 ["streak7","🗓️",tr("Week warrior"),tr("Train 7 days in a row")],
 ["goal","🎯",tr("Daily goal"),tr("Answer 20 in one day")],
 ["plate","🏁",tr("Bottom plate"),tr("Become an Ocean Master")],
 ["buddy","🤝",tr("Challenger"),tr("Send a buddy challenge")],
 ["rank4","🐬",tr("Halfway down"),tr("Reach level 4: Blue Diver")],
 ["book","📚",tr("Bookworm"),tr("Finish every part of a chapter (Full course)")]];
const BGROUPS=[[tr("Course journey"),["pearl1","pearl5","rank4","pearl11","book","plate"]],[tr("Getting started"),["first","goal","streak3","streak7","comeback","buddy"]],[tr("Skill & speed"),["perfect","combo5","combo15","blitz10","blitz20","exam","exam90"]]];
const MODES={full:["🎓",tr("Full course"),tr("Every chapter split into parts: read a part, mini-quiz, next part… then the full chapter test. The complete course theory."),tr("≈ 15 min / chapter"),[tr("Every detail of the manual, in plain words"),tr("Learn step by step, quiz as you go")]],
 standard:["📘",tr("Standard"),tr("Each chapter explained topic by topic in short paragraphs, plus key numbers and traps, then the chapter quiz."),tr("≈ 5 min / chapter"),[tr("Understand the why, not just the what"),tr("Good balance of depth and speed")]],
 speed:["⚡",tr("Speedrun"),tr("The essentials only: TL;DR, key numbers, exam traps, then the chapter quiz."),tr("≈ 2 min / chapter"),[tr("Fastest way to exam-ready"),tr("Best if you've done a course before")]]};
const nParts=()=>CH.reduce((a,c)=>a+(COURSE[c.id]||[]).length,0);
const partsDone=(p,c)=>(COURSE[c.id]||[]).filter((x,k)=>p.parts[c.id+":"+k]).length;
const allPartsDone=p=>CH.reduce((a,c)=>a+partsDone(p,c),0);
/* ---------- storage ---------- */
const KEY="aida2speedrun.v1"; let mem=null;
function load(){ try{mem=JSON.parse(localStorage.getItem(KEY));}catch(e){} if(!mem||!mem.players) mem={players:{},cur:null}; Object.values(mem.players).forEach(fix); }
const PER=["q","exams","blitz","xp","badges","mast","parts","lvl"];
function fix(p){ p.cs=p.cs||{};
  if(!p.cs.aida2){ const o={}; PER.forEach(k=>{ if(p[k]!==undefined) o[k]=p[k]; delete p[k]; }); p.cs.aida2=o; }
  Object.keys(CRS).forEach(k=>{const s=p.cs[k]=p.cs[k]||{}; s.q=s.q||{}; s.exams=s.exams||[]; s.blitz=s.blitz||0; s.xp=s.xp||0; s.badges=s.badges||{}; s.mast=s.mast||{}; s.parts=s.parts||{};
    /* v49 migration: levels used to come from XP. Keep the level each diver already had, or the one their completed stops earn, whichever is higher */
    if(typeof s.lvl!=="number"){ let l=0; LEGACY_XP.forEach((x,i)=>{ if(s.xp>=x) l=i; }); s.lvl=Math.max(l,earnedLvl(s,CRS[k])); } });
  if(!CRS[p.course]) p.course="aida2";
  PER.forEach(k=>Object.defineProperty(p,k,{get(){return this.cs[this.course][k];},set(v){this.cs[this.course][k]=v;},enumerable:false,configurable:true}));
  /* graduation (v52): a passed AIDA2 exam counts; anyone already studying AIDA3 keeps access */
  p.grad=p.grad||{};
  Object.keys(CRS).forEach(k=>{ if(!p.grad[k]){ const e=(p.cs[k].exams||[]).find(x=>x.s/x.t>=PASS); if(e) p.grad[k]={d:e.d,s:e.s,t:e.t}; } });
  if(!p.grad.aida2&&(p.course==="aida3"||Object.keys(p.cs.aida3.q).length)) p.grad.aida2={d:Date.now(),legacy:1};
  p.streak=p.streak||{d:"",n:0}; p.day=p.day||{d:"",n:0}; p.mode=p.mode||"full"; return p; }
const cOf=x=>x.cs[CUR.k];
/* ---------- daily study reminder (iOS app only, see native.js) ---------- */
const REMK="dd.rem"; let REM={on:false,h:19,m:0}; try{Object.assign(REM,JSON.parse(localStorage.getItem(REMK)||"{}"));}catch(e){}
let remT=null;
const remSave=()=>{try{localStorage.setItem(REMK,JSON.stringify(REM));}catch(e){}};
const REMTX=[[tr("🦆 Time for a quick dive"),tr("5 questions or one lesson: 3 minutes is enough.")],[tr("🫁 Breath training today?"),tr("A CO₂ table, or a calm breathing session to unwind.")],[tr("🤿 Your rope is waiting"),tr("Every question you master takes you a little deeper.")],[tr("🎯 Close your daily goal"),tr("A few questions and today's ring is full.")]];
function remSoon(){clearTimeout(remT);remT=setTimeout(remRefresh,1500);}
/* the next 7 days at REM.h:REM.m, skipping today once you've practised; rebuilt after every save */
function remRefresh(){ if(!window.Native||!Native.ok) return; if(!REM.on){Native.cancel("rem");return;}
  const p=me(), now=new Date(), ts=p?Train.stats():{streak:0}, done=!!p&&(p.streak.d===today()||ts.trainedToday), st=p?Math.max(liveStreak(p),ts.streak):0, items=[];
  for(let i=0;i<7;i++){ const d=new Date(); d.setDate(d.getDate()+i); d.setHours(REM.h,REM.m,0,0); if(d<=now||(i===0&&done)) continue;
    const keep=st>=2&&(i===0||(i===1&&done)), tx=REMTX[d.getDate()%REMTX.length];
    items.push({id:"d"+i,title:keep?"🔥 "+tr("Your {n}-day streak ends tonight",{n:st}):tx[0],body:keep?tr("Two minutes keeps it alive: a quick quiz or a breathing session."):tx[1],at:d.getTime()}); }
  Native.schedule("rem",items); }
function remCard(){ if(!window.Native||!Native.ok) return "";
  const hm=String(REM.h).padStart(2,"0")+":"+String(REM.m).padStart(2,"0");
  return `<div class="g pl" style="margin-top:10px"><span style="font-size:26px">🔔</span><span class="tx"><b>${tr("Daily reminder")}</b><span>${REM.on?`${tr("Every day at")} <input type="time" id="remtime" value="${hm}" style="font:inherit;font-weight:800;color:inherit;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);border-radius:10px;padding:2px 6px">, ${tr("skipped once you've practised")}`:tr("A nudge each day, plus a warning before you lose your streak")}</span></span><button style="font-weight:800;color:inherit" data-act="remtoggle">${REM.on?tr("Turn off"):tr("Turn on")}</button></div>`; }
document.addEventListener("change",e=>{ if(e.target&&e.target.id==="remtime"&&e.target.value){ const [h,m]=e.target.value.split(":").map(Number); REM.h=h; REM.m=m; remSave(); remRefresh(); toast("🔔 "+tr("Reminder set for {t}",{t:e.target.value})); } });
document.addEventListener("visibilitychange",()=>{ if(document.visibilityState==="visible") remSoon(); });
function save(){ try{localStorage.setItem(KEY,JSON.stringify(mem));}catch(e){} remSoon(); }
load();
const me=()=>mem.players[mem.cur];
if(me()) useCourse(me().course);
Voice.init({store:()=>{const p=me();p.tr=p.tr||{};return p.tr;},save:()=>save(),toast:t=>toast(t),esc:x=>esc(x),go:(v,a)=>go(v,a),render:()=>render(),course:()=>CUR,addXP:n=>addXP(n),haptic:m=>haptic(m)});
Written.init({store:()=>me(),save:()=>save(),toast:t=>toast(t),esc:x=>esc(x),go:(v,a)=>go(v,a),render:()=>render(),course:()=>CUR,addXP:n=>addXP(n),haptic:m=>haptic(m)});
Search.init({courses:()=>CRS,cur:()=>CUR,unlocked:k=>unlocked(me(),k),setCourse:k=>{const p=me();p.course=k;useCourse(k);save();Q=null;E=null;B=null;toast(`${CUR.icon} ${tr("Switched to")} <b>${CUR.full}</b>`);},go:(v,a)=>go(v,a),esc:x=>esc(x),haptic:m=>haptic(m),gloss:()=>GLS.G});
Train.init({store:()=>{const p=me();p.tr=p.tr||{};return p.tr;},save:()=>save(),toast:t=>toast(t),haptic:m=>haptic(m),confetti:()=>confetti(),go:(v,a)=>go(v,a),esc:x=>esc(x)});
function newPlayer(name){ const id="p"+Date.now().toString(36); const n=Object.keys(mem.players).length;
  mem.players[id]=fix({name:name.trim().slice(0,20),color:COLORS[n%COLORS.length],created:Date.now()}); mem.cur=id; save(); }
/* ---------- helpers ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* keep a number and its unit on one line ("300 m" never splits into "300" / "m") */
const nbu=s=>esc(s).replace(/(\d) (?=(?:m|s|min|h|bar|kg|mm|cm|km|°C|%)(?![\w]))/g,"$1\u00a0");
const numCard=n=>`<div class="num g ${String(n[0]).length>11?"lg":""}"><b>${nbu(n[0])}</b><span>${nbu(n[1])}</span></div>`;
function rng(seed){let s=seed>>>0||1;return()=>{s^=s<<13;s>>>=0;s^=s>>17;s^=s<<5;s>>>=0;return s/4294967296;};}
function shuffle(a,r=Math.random){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const pick=a=>a[Math.floor(Math.random()*a.length)];
function dstr(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
const today=()=>dstr(new Date()); const yday=()=>{const d=new Date();d.setDate(d.getDate()-1);return dstr(d);};
const mastered=(p,id)=>{const q=p&&cOf(p).q[id];return !!(q&&q.last);};
const chPct=(p,c)=>Math.round(100*c.qs.filter(q=>mastered(p,q.id)).length/c.qs.length);
const stars=v=>v>=100?3:v>=80?2:v>=40?1:0;
const totalM=p=>ALLQ.filter(q=>mastered(p,q.id)).length;
const depthOf=p=>p?+(MAXD*totalM(p)/ALLQ.length).toFixed(1):0;
const mistakes=p=>ALLQ.filter(q=>cOf(p).q[q.id]&&!cOf(p).q[q.id].last);
const bestExam=p=>p.exams.length?Math.max(...p.exams.map(e=>Math.round(100*e.s/e.t))):null;
/* lesson icon: img/ch/<course>-<chapter>.webp when it exists, else the emoji (docs/LESSON-ICONS.md) */
const chIcon=c=>`<img class="chi" src="img/ch/${CUR.k}-${c.id}.webp" alt="" data-ld="im" data-fb="" data-e="${c.icon}">`;
const TIMG=id=>`<img class="bimg" src="img/tro/${id}.webp" alt="" data-fb="e" data-e="">`;
/* ---------- levels: s = one course's saved state (cOf(player)), crs = that course ---------- */
function stopsDone(s,crs=CUR){return crs.CH.filter(c=>s.mast[c.id]).length;}
function examPassed(s){return s.exams.some(e=>e.s/e.t>=PASS);}
function stopsNeed(k,N){const n=RANKS[k][2];return typeof n==="number"?(n<1&&n>0?Math.ceil(N*n):n):N;}
function needTxt(k,N){const n=RANKS[k][2];return k===0?tr("Start the course"):n===1?tr("Complete your first stop"):n==="all"?tr("Complete all {n} stops",{n:N}):n==="exam"?tr("All stops + pass the mock exam"):tr("Complete {k} of {n} stops",{k:stopsNeed(k,N),n:N});}
function earnedLvl(s,crs=CUR){const n=stopsDone(s,crs),N=crs.CH.length;let i=0;for(let k=1;k<RANKS.length;k++){if(n>=stopsNeed(k,N)&&(RANKS[k][2]!=="exam"||examPassed(s)))i=k;else break;}return i;}
function rankOf(s,crs=CUR){const RS=RK(crs),b=LBASE(crs),i=Math.min(RS.length-1,s.lvl||0),N=crs.CH.length,n=stopsDone(s,crs),nx=i+1<RS.length?i+1:null;
  const need=nx==null?N:stopsNeed(nx,N), exam=nx!=null&&RS[nx][2]==="exam"&&n>=N;
  const left=Math.max(0,need-n);
  return{i,b,RS,crs,lv:b+i+1,name:RS[i][0],e:RS[i][1],n,N,nx,need,exam,left,pct:nx==null?1:exam?0:Math.min(1,n/need),
    next:nx==null?(crs.k==="aida2"?tr("AIDA2 complete. Keep going in AIDA3!"):tr("Every level done. Legend of the deep!")):exam?tr("Pass the mock exam to become {r}",{r:RS[nx][1]+" "+RS[nx][0]}):tp(left,"{n} more stop to {r}","{n} more stops to {r}",{r:RS[nx][1]+" "+RS[nx][0]})};}
function av(p,s){return `<span class="av" style="background:${p.color};${s?`width:${s}px;height:${s}px;font-size:${s*.4}px`:""}">${esc((p.name||"?").charAt(0).toUpperCase())}</span>`;}
function haptic(ms){ if(window.Native&&Native.ok){ Native.haptic(Array.isArray(ms)?(ms[0]>=60?"heavy":ms[0]===40?"error":"success"):ms>=30?"medium":"light"); return; }
  try{navigator.vibrate&&navigator.vibrate(ms);}catch(e){}}
const toastQ=[]; let toasting=false;
function toast(t){toastQ.push(t); if(!toasting) nextToast();}
function nextToast(){const t=toastQ.shift(); const el=$("#toast"); if(!t){toasting=false;return;} toasting=true; el.innerHTML=t; el.classList.add("on"); setTimeout(()=>{el.classList.remove("on");setTimeout(nextToast,380);},2300);}
function floatXP(n,el){ if(!el||!n) return; const r=el.getBoundingClientRect(); const f=document.createElement("div"); f.className="float"; f.textContent="+"+n+" XP"; f.style.left=(r.right-90)+"px"; f.style.top=(r.top+r.height/2-14)+"px"; document.body.appendChild(f); setTimeout(()=>f.remove(),1000); }
(function(){const b=$("#bubbles");for(let i=0;i<16;i++){const e=document.createElement("i");const s=4+Math.random()*13;e.style.cssText=`left:${Math.random()*100}%;width:${s}px;height:${s}px;animation-duration:${10+Math.random()*14}s;animation-delay:${-Math.random()*20}s;opacity:${.25+Math.random()*.45}`;b.appendChild(e);}})();
function confetti(){const cv=$("#fx"),x=cv.getContext("2d");cv.width=innerWidth;cv.height=innerHeight;
  const P=Array.from({length:150},()=>({x:cv.width/2,y:cv.height*.35,vx:(Math.random()-.5)*15,vy:-Math.random()*15-4,s:4+Math.random()*7,c:COLORS[Math.floor(Math.random()*COLORS.length)],r:Math.random()*6}));
  let f=0;(function t(){x.clearRect(0,0,cv.width,cv.height);P.forEach(p=>{p.vy+=.36;p.x+=p.vx;p.y+=p.vy;p.r+=.2;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);x.restore();});if(++f<170)requestAnimationFrame(t);else x.clearRect(0,0,cv.width,cv.height);})();}
/* ---------- gamification core ---------- */
function award(id){const p=me(); if(!p||p.badges[id]) return false; const b=BADGES.find(x=>x[0]===id); if(!b) return false; p.badges[id]=Date.now(); save(); toast(`${b[1]} ${tr("Badge unlocked")} · <b>${b[2]}</b>`); haptic([20,40,20]); return true;}
/* XP = points (buddy leaderboard, daily fun). It never changes your level. */
function addXP(n){const p=me(); if(!p||!n) return; p.xp+=n; save();}
/* stops completed during a quiz/blitz/exam wait here and are celebrated at the end, with any level-up */
let PEND=[];
function milestones(){const p=me(); if(!p) return null; const s=cOf(p), stops=PEND.splice(0);
  const m=stopsDone(s); if(m>=1) award("pearl1"); if(m>=5) award("pearl5"); if(m>=CH.length) award("pearl11");
  const e=earnedLvl(s); let lv=null; if(e>s.lvl){ lv={from:s.lvl,to:e}; s.lvl=e; save(); if(e>=3) award("rank4"); if(e>=RANKS.length-1) award("plate"); }
  return (stops.length||lv)?{stops,lv}:null;}
function msCard(ms){ if(!ms) return ""; const r=rankOf(cOf(me()));
  return `${ms.lv?`<div class="lvup"><div class="lvi">${rImg(CUR,ms.lv.to)}</div><small>${tr("Level up!")}</small><b>${tr("Level")} ${r.b+ms.lv.to+1} · ${r.RS[ms.lv.to][0]}</b><span>${r.next}</span></div>`:""}
  ${ms.stops.map(c=>`<div class="stopok"><span>🦪</span><span><b>${tr("Stop complete")}</b>${esc(c.title)}</span><em>+50 XP</em></div>`).join("")}`;}
/* any other moment (leaving a quiz half way, a lesson…): announce with a toast */
function msToast(){const ms=milestones(); if(!ms) return; ms.stops.forEach(c=>toast(`🦪 ${tr("Stop complete")} · <b>${esc(c.title)}</b>`)); if(ms.lv){ const RS=RK(CUR); toast(`${RS[ms.lv.to][1]} ${tr("Level")} ${LBASE(CUR)+ms.lv.to+1} · <b>${RS[ms.lv.to][0]}</b>`); setTimeout(confetti,200); }}
function activity(){const p=me(), t=today();
  if(p.day.d!==t) p.day={d:t,n:0}; p.day.n++;
  if(p.streak.d!==t){ p.streak.n = p.streak.d===yday()? p.streak.n+1 : 1; p.streak.d=t; if(p.streak.n>1) toast("🔥 "+tr("{n}-day streak!",{n:p.streak.n})); }
  if(p.streak.n>=3) award("streak3"); if(p.streak.n>=7) award("streak7");
  if(p.day.n===GOAL){ toast("🎯 "+tr("Daily goal reached")+" · <b>+50 XP</b>"); addXP(50); award("goal"); }
  save(); }
function liveStreak(p){ return (p.streak.d===today()||p.streak.d===yday())?p.streak.n:0; }
function todayN(p){ return p.day.d===today()?p.day.n:0; }
function record(q,ok){const p=me(); const s=p.q[q.id]||{n:0,ok:0,last:false}; const wasWrong=s.n>0&&!s.last;
  s.n++; if(ok) s.ok++; s.last=ok; p.q[q.id]=s;
  if(ok){ award("first"); if(wasWrong) award("comeback"); }
  const c=CH[q.ci]; if(ok&&!p.mast[c.id]&&chPct(p,c)===100){ p.mast[c.id]=Date.now(); addXP(50); PEND.push(c); }
  activity(); save(); }
/* ---------- routing ---------- */
let view={name:"dive"}, timer=null, keyh=null, scrolled=false;
function go(name,arg){ if(name!=="explain"&&window.Voice)Voice.stop(); if(PEND.length&&!["quiz","results","exam","blitz"].includes(name)) msToast(); clearInterval(timer); timer=null; keyh=null; if(name==="dive") scrolled=false; view={name,arg}; render(); window.scrollTo(0,0); }
function render(){
  const p=me(); document.documentElement.style.setProperty("--depth",(depthOf(p)/MAXD).toFixed(3));
  if(!p && view.name!=="who") view={name:"who"};
  const V={dive,who,lesson,quiz,results,exam,blitz,sheet,meView,modes,part,courses,pods,train:()=>Train.home(),tsetup:a=>Train.setup(a),trun:()=>Train.runView(),tdone:()=>Train.doneView(),explain:()=>Voice.view(),written:()=>Written.view(),lib:()=>Lib.list(),search:()=>Search.view(),art:a=>Lib.view(a),unlock,diploma}[view.name]||dive;
  const focus=["lesson","quiz","sheet","who","part","modes","courses","pods","tsetup","trun","tdone","explain","written","unlock","diploma","lib","art","search"].includes(view.name)||(view.name==="exam"&&E&&!E.done)||(view.name==="blitz"&&B&&!B.done)||!p;
  $("#app").innerHTML=V(view.arg)+(focus?"":tabs());document.body.classList.toggle("notabs",!!focus);
  bind();hlGloss($("#app"));if(["lesson","part","sheet"].includes(view.name))hlNums($("#app"));Search.after(view.name);
  {const js=$("#ejs"),c=js&&js.querySelector(".c");if(c)js.scrollLeft=c.offsetLeft-js.clientWidth/2+c.offsetWidth/2;}
  if(view.name==="dive"&&!scrolled){ scrolled=true; const c=$(".dr.cur"); if(c&&totalM(p)>0) setTimeout(()=>c.scrollIntoView({block:"center",behavior:"smooth"}),350); }
}
const I={
 dive:'<img class="ti" src="img/duck.webp" alt="">',
 exam:'<svg class="i" viewBox="0 0 24 24"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/><path d="M22 9v6"/></svg>',
 blitz:'<svg class="i" viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
 train:'<svg class="i" viewBox="0 0 24 24"><path d="M12 4v7"/><path d="M12 11c-1.5 1-3 1-4-1-1.5-3-3.5-3-4.5 0-1 3 0 8 3 9.5 2 1 4 0 4.5-2.5"/><path d="M12 11c1.5 1 3 1 4-1 1.5-3 3.5-3 4.5 0 1 3 0 8-3 9.5-2 1-4 0-4.5-2.5"/></svg>',
 me:'<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>'};
const TI=k=>I[k];
function tabs(){const cur={dive:"dive",train:"train",exam:"exam",blitz:"blitz",meView:"me",who:"me",results:view.arg&&view.arg.mode==="exam"?"exam":"dive"}[view.name]||"dive";
  const nb=Object.keys(me().badges).length;
  return `<nav class="tabs tabs2">${[["dive",tr("Dive")],["train",tr("Train")],["exam",tr("Exam")],["blitz",tr("Blitz")],["me",tr("Me")]].map(([k,l])=>`<button class="tab ${cur===k?"on":""}" data-tab="${k}">${TI(k)}${l}${k==="dive"&&mistakes(me()).length?'<span class="dot"></span>':""}</button>`).join("")}</nav>`;}
/* ---------- challenge links ---------- */
function readChal(){const m=location.hash.match(/c=([^&]+)/);if(!m)return null;try{const o=JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/-/g,"+").replace(/_/g,"/")))));/* the link comes from anyone: keep only a short name, whole numbers in range and a course we know */
  const int=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b, seed=o&&o.seed, t=o&&o.t, sc=o&&o.s;
  if(!int(seed,1,2**32-1)||!int(t,1,200)||!int(sc,0,t)||(o.k!==undefined&&!Object.keys(CRS).includes(o.k)))return null;
  return {n:typeof o.n==="string"&&o.n?o.n.slice(0,20):"?",s:sc,t,seed,k:o.k};}catch(e){}return null;}
function chalURL(o){return location.href.split("#")[0]+"#c="+btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");}
let CHAL=readChal();
/* ---------- install ---------- */
let deferred=null; addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferred=e;if(view.name==="meView")render();});
const standalone=()=>(matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true;
const isIOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
function installCard(){ if(standalone()) return "";
  if(deferred) return `<button class="g pl press" data-act="install" style="margin-top:10px"><span style="font-size:26px">📲</span><span class="tx"><b>${tr("Install the app")}</b><span>${tr("Full screen, offline, one tap away")}</span></span><span style="font-weight:800">${tr("Install")}</span></button>`;
  if(isIOS&&location.protocol==="https:"&&!/claude/.test(location.hostname)) return `<div class="g pl" style="margin-top:10px"><span style="font-size:26px">📲</span><span class="tx"><b>${tr("Make it an app")}</b><span>${tr("Tap Share, then “Add to Home Screen”. Full screen + offline.")}</span></span></div>`;
  return ""; }
/* ---------- DIVE (home map) ---------- */
function dive(){
  const p=me(), d=depthOf(p), pct=d/MAXD, rk=rankOf(cOf(p)), st=liveStreak(p), tn=todayN(p), mk=mistakes(p).length;
  const curI=CH.findIndex(c=>chPct(p,c)<100);
  const msg= totalM(p)===0?tr("Tap the glowing stop to start your first dive.") : pct<.35?tr("Nice start. Keep descending.") : pct<.7?tr("Halfway down. Try a mock exam?") : pct<1?tr("Almost at the plate.") : tr("Bottom plate reached. Exam-ready.");
  const R=84, C=2*Math.PI*R, ticks=Array.from({length:60},(_,k)=>{const a=k/60*2*Math.PI-Math.PI/2, mj=k%5===0, r1=mj?62:66, r2=71;return `<line x1="${(100+r1*Math.cos(a)).toFixed(1)}" y1="${(100+r1*Math.sin(a)).toFixed(1)}" x2="${(100+r2*Math.cos(a)).toFixed(1)}" y2="${(100+r2*Math.sin(a)).toFixed(1)}" stroke="rgba(15,42,68,${mj?.32:.16})" stroke-width="${mj?2:1.2}" stroke-linecap="round"/>`;}).join("");
  const ea=pct*2*Math.PI-Math.PI/2, ex=100+R*Math.cos(ea), ey=100+R*Math.sin(ea);
  const doneUpTo=(()=>{let k=0;while(k<CH.length&&chPct(p,CH[k])===100)k++;return k;})();
  const QI={pod:'<svg class="i" viewBox="0 0 24 24"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/></svg>',quick:'<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2h4M12 2v3"/></svg>',fix:'<svg class="i" viewBox="0 0 24 24"><path d="M4 20l10-10M14 4l1 2.5L17.5 7.5 15 8.5 14 11l-1-2.5L10.5 7.5 13 6.5z"/><path d="M19 13l.6 1.4L21 15l-1.4.6L19 17l-.6-1.4L17 15l1.4-.6z"/></svg>',sheet:'<svg class="i" viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h7"/></svg>'};
  const rows=CH.map((c,i)=>{const v=chPct(p,c), s=stars(v), cls=v===100?"done":i===curI?"cur":v>0?"part":"todo", np=(COURSE[c.id]||[]).length;
    const sub=v===100?tr("Stop complete")+" ✓":p.mode==="full"?tr("{a}/{b} parts completed",{a:partsDone(p,c),b:np}):v>0?tr("{n}% mastered",{n:v}):tp(c.qs.length,"{n} question","{n} questions");
    return `<li><button class="dr ${cls}" data-go="lesson" data-arg="${c.id}"><span class="dd">${chIcon(c)}${v===100?'<i class="dck">✓</i>':""}</span><span class="dt"><small>${tr("Stop {n}",{n:i+1})}${i===curI?" · "+tr("Next dive"):""}</small><b>${esc(c.title)}</b><span class="ds">${sub}</span></span><span class="dx">${i===curI?`<span class="dgo">${v?tr("Continue"):tr("Dive")} →</span>`:v>0?`<span class="stars">${[0,1,2].map(k=>`<span class="${k<s?"on":"off"}">★</span>`).join("")}</span>`:"›"}</span></button></li>`;}).join("");
  const nxt=curI>=0?CH[curI].title:tr("Mock exam");
  const lab=[[-58,0],[0,.25],[58,.5],[122,.75],[180,1]].map(([deg,f])=>{const a=deg*Math.PI/180;return `<span class="ol" style="left:${(50+54*Math.cos(a)).toFixed(1)}%;top:${(50+54*Math.sin(a)).toFixed(1)}%">${Math.round(MAXD*f)}m</span>`;}).join("");
  const tk=Array.from({length:8},(_,k)=>{const a=(k/8+1/16)*2*Math.PI-Math.PI/2,r1=96,r2=103;return `<line x1="${(100+r1*Math.cos(a)).toFixed(1)}" y1="${(100+r1*Math.sin(a)).toFixed(1)}" x2="${(100+r2*Math.cos(a)).toFixed(1)}" y2="${(100+r2*Math.sin(a)).toFixed(1)}"/>`;}).join("");
  const RR=88,CC=2*Math.PI*RR;
  return `
  ${CHAL?`<div class="g banner">${tr("<b>🏁 {n}</b> scored <b>{s}</b> and challenged you to the same {c} mock exam.",{n:esc(CHAL.n),s:CHAL.s+"/"+CHAL.t,c:(CRS[CHAL.k]||CRS.aida2).name})}<div class="row" style="margin-top:12px"><button class="btn" style="min-height:48px" data-act="takechal">${tr("Accept")}</button><button class="btn gl" style="min-height:48px" data-act="dropchal">${tr("Later")}</button></div></div>`:""}
  <div class="hd2"><div class="br2"><img src="icon-192.png" alt=""><b>Ducky Dive</b></div>
    <button class="who2 g press" data-tab="me"><span class="wt"><b>${tr("Hi {n}",{n:esc(String(p.name).trim().split(/\s+/)[0])})}</b><small>${tr("Lv")} ${rk.lv} · ${rk.name}</small><i class="wbar"><u style="width:${Math.max(4,rk.pct*100)}%"></u></i></span>${rImg(CUR,rk.i)}</button></div>
  <button class="sbtn g press" data-go="search"><svg class="i" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><span>${tr("Search: equalization, LMC, 10 m…")}</span></button>
  <div class="sw2 g"><button class="press" data-act="crsmenu" aria-label="${tr("Change course")}"><span class="se">${CUR.icon}</span><b>${CUR.name}</b><svg class="cv" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></button><i></i><button class="press" data-go="modes" aria-label="${tr("Change speed")}"><span class="se">${MODES[p.mode][0]}</span><b>${p.mode==="full"&&LANG!=="en"?tr("Complete"):MODES[p.mode][1]}</b><svg class="cv" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></button></div>
  <div class="orb2"><div class="ow"><img class="orbimg" src="img/hd/orb.webp" alt="">
    <svg viewBox="0 0 200 200" aria-hidden="true"><circle class="o-ring" cx="100" cy="100" r="${RR}"/><g class="o-tk">${tk}</g>
      <circle class="o-arc" cx="100" cy="100" r="${RR}" stroke-dasharray="${CC}" stroke-dashoffset="${CC*(1-Math.max(pct,.002))}" transform="rotate(-90 100 100)"/></svg>
    ${lab}
    <div class="ob"><b>${num(d)}m</b><em>${tr("of {m}m",{m:MAXD})}</em><small>${tr("Next stop:")}<br>${esc(nxt)}</small></div>
    <img class="oduck" src="img/hd/duck.webp" alt="" style="left:${(50+44*Math.sin(pct*2*Math.PI)).toFixed(1)}%;top:${(50-44*Math.cos(pct*2*Math.PI)).toFixed(1)}%"></div></div>
  <div class="gpills"><span>✓ ${tr("{a}/{b} mastered",{a:totalM(p),b:ALLQ.length})}</span><span class="t" title="${tr("Questions answered today (daily goal: {n})",{n:GOAL})}">${tn>=GOAL?`✓ ${tr("Goal done · {n} today",{n:tn})}`:`◎ ${tr("Today {a}/{b}",{a:tn,b:GOAL})}`}</span><span class="s">🔥 ${tp(st,"{n} day","{n} days")}</span></div>
  <p class="gm2">${msg}</p>
  <div class="qgrid">
    <button class="qb g press" data-go="quiz" data-arg="random"><img class="ui" src="img/ui/quick.webp" alt="">${tr("Quick 10")}</button>
    <button class="qb g press" data-go="quiz" data-arg="mistakes" ${mk?"":"disabled"}><img class="ui" src="img/ui/fix.webp" alt="">${tr("Fix mistakes")}${mk?`<span class="n">${mk}</span>`:""}</button>
    <button class="qb g press" data-go="sheet"><img class="ui" src="img/ui/sheet.webp" alt="">${tr("Cheat sheet")}</button>
    <button class="qb g press" data-go="pods"><img class="ui" src="img/ui/podcast.webp" alt="">${tr("Listen")}</button>
  </div>
  ${hardSw()}
  <div class="dph2"><b>${tr("Dive path")}</b><span>${MAXD} m · ${tp(CH.length,"{n} stop","{n} stops")}</span></div>
  <ol class="dpl2">${rows}
    <li><button class="dr dexam" data-tab="exam"><span class="dd im"><img class="chi" src="img/ui/exam.webp" alt=""></span><span class="dt"><small>${tr("Bottom plate")} · ${MAXD} m</small><b>${tr("Mock exam")}</b><span class="ds">${tr("{n} questions · pass at 75%",{n:EXAM_N})}</span></span><span class="dx">›</span></button></li></ol>
  <p class="note">${tr("Unofficial study companion built from {src}. Not affiliated with or endorsed by AIDA International. The official manual and your instructor are the reference.",{src:CUR.src})}</p>`;
}
function courseBar(p){return `<div class="crs g">${Object.values(CRS).map(c=>`<button class="${p.course===c.k?"on":""}" data-act="setcourse" data-arg="${c.k}"><span class="ce">${c.icon}</span><span class="ct"><b>${c.name}</b><small>${c.maxd} m · ${tp(c.CH.length,"{n} stop","{n} stops")}</small></span></button>`).join("")}</div>`;}
function courses(a){const p=me(), first=a&&a.first;
  return `${first?`<div class="obh"><span></span><b><img src="icon-192.png" alt="">Ducky Dive</b><span></span></div>`:`<div class="ltop"><button class="x g" data-tab="dive" aria-label="${tr("Back")}">‹</button><span class="t">${tr("Each course keeps its own progress")}</span></div>`}
  <span class="spill">🎓 ${first?tr("Select your level"):tr("Your course")}</span>
  <h1 class="h1 obt">${first?`${tr("Welcome aboard,")}<br>${esc(p.name)}`:tr("Choose your course")}</h1>
  <p class="sub obs">${tr("Which course are you doing?")}</p>
  ${Object.values(CRS).map(c=>{const on=p.course===c.k&&!first||first&&c.k==="aida2";return `<button class="occ g press ${on?"on":""}" data-act="pickcourse" data-arg="${c.k}${first?":first":""}"><img src="img/ch/art/${c.k}-intro.webp" alt=""><span class="oct"><b>${c.full} • ${c.maxd}&nbsp;m</b><span>${tp(c.CH.length,"{n} chapter","{n} chapters")} • ${tp(c.ALLQ.length,"{n} question","{n} questions")} • ${tr("{k} theory",{k:c.k==="aida2"?"AIDA 2":"AIDA 3"})}</span><em>${on?tr("Select")+" ✓":unlocked(p,c.k)?tr("Choose"):"🔒 "+tr("Unlock with the AIDA2 exam")}</em></span></button>`;}).join("")}
  <p class="sub obn">${tr("Each course has its own dive map, XP, badges and exam. Switch any time from the top of the dive map.")}</p>`;}
function modeBar(p){const m=MODES[p.mode];const sub=p.mode==="full"?tr("{a}/{b} parts done",{a:allPartsDone(p),b:nParts()}):p.mode==="standard"?tr("Explained chapters + quizzes"):tr("Essentials + quizzes");
  return `<button class="modebar g press" data-go="modes"><span class="mi">${m[0]}</span><span class="mt"><small>${tr("Your level")}</small><b>${m[1]}</b><span>${sub}</span></span><span class="ch">${tr("Change")} ›</span></button>`;}
/* ---------- MODES ---------- */
const MODE_ART={full:"img/tro/book.webp",standard:"img/tro/goal.webp",speed:"img/tro/blitz10.webp"};
function modes(a){const p=me(), first=a&&a.first;
  return `${first?`<div class="obh"><span></span><span></span><span></span></div>`:`<div class="ltop"><button class="x g" data-tab="dive" aria-label="${tr("Back")}">‹</button><span class="t">${tr("Switch any time, progress is kept")}</span></div>`}
  <span class="spill">🎓 ${first?tr("Step 2 of 2"):tr("Study pace")}</span>
  <h1 class="h1 obt">${tr("How fast do you want to learn?")}</h1>
  <p class="sub obs">${tr("Choose your study pace (change anytime)")}</p>
  ${Object.entries(MODES).map(([k,m])=>`<button class="ocm g press ${p.mode===k?"on":""}" data-act="setmode" data-arg="${k}"><img src="${MODE_ART[k]}" alt=""><span class="oct"><b>${m[1]}${k==="full"?` <i class="rec">${tr("Recommended")}</i>`:""}</b><span>${{full:tr("All theory, detailed parts, mini-quizzes and chapter tests"),standard:tr("Key concepts, essential facts and quizzes"),speed:tr("Quick summary, key numbers, exam traps")}[k]} • ${m[3]}</span></span></button>`).join("")}
  <p class="sub obn" style="text-align:center">${tr("Tap a pace to start diving. You can change it anytime from the dive map.")}</p>`;}
/* ---------- PART (Full course) ---------- */
function part(arg){const [cid,ks]=String(arg).split(":"), k=+ks, c=CH.find(x=>x.id===cid), P=COURSE[cid], pt=P[k], p=me(), done=p.parts[cid+":"+k];
  return `<div class="fh"><button class="x g" data-go="lesson" data-arg="${cid}" aria-label="${tr("Back")}">‹</button><div class="prog"><i style="width:${(k+1)/P.length*100}%"></i></div><span class="meta">${tr("Part")} ${k+1}/${P.length}</span>${AA}</div>
  <div class="lhd2 sm"><div class="lt"><span class="spill">🎓 ${tr("Stop {a}/{b}",{a:CH.indexOf(c)+1,b:CH.length})} • ${tr("Part")} ${k+1}/${P.length}</span><h1 class="h1">${esc(c.title)}</h1></div><span class="la"><img class="${CUR.k}" src="img/ch/art/${CUR.k}-${c.id}.webp" alt="" data-fb="" data-e="${c.icon}"></span></div>
  <div class="pkick">${tr("Part {a} of {b}",{a:k+1,b:P.length})} • ${tr("Read &amp; learn")}</div><h2 class="ptitle">${esc(pt.t)}</h2>
  <div class="body g">${pt.body}${figsFor(cid,k)}</div>
  <div class="endcta"><div><button class="btn stack2 mq" data-go="quiz" data-arg="pt:${cid}:${k}"><span>${done?tr("Redo Mini-Quiz"):tr("Start Mini-Quiz")} (${tp(pt.q.length,"{n} question","{n} questions")}) →</span><small>${done?`${tr("best {n}%",{n:done})} · `:""}${tr("75% to complete the part")}</small></button></div></div>`;}
/* ---------- WHO (onboarding / players) ---------- */
function who(){
  const ps=Object.entries(mem.players);
  return `<div style="min-height:70vh;display:flex;flex-direction:column;justify-content:center">
   <div style="font-size:56px">🤿</div>
   <h1 class="h1" style="margin:10px 0 8px">${ps.length?tr("Who's diving?"):tr("Freediving theory,<br>minus the 250 pages.")}</h1>
   <p class="sub" style="margin-bottom:22px">${ps.length?tr("Pick a profile or add your buddy."):tr("Dive chapter by chapter, earn XP and badges, pass the mock exam. What's your name?")}</p>
   ${ps.length?`<div class="plist" style="margin-bottom:16px">${ps.map(([id,p])=>`<button class="g pl press ${id===mem.cur?"me":""}" data-act="pick" data-arg="${id}">${av(p)}<span class="tx"><b>${esc(p.name)}</b><span>${CRS[p.course].name} · ${(r=>`${r.e} ${tr("Lv")} ${r.lv} ${r.name}`)(rankOf(p.cs[p.course],CRS[p.course]))} · ${p.cs[p.course].xp} XP</span></span>${id===mem.cur?"✓":""}</button>`).join("")}</div>`:""}
   <form id="nf" style="display:grid;gap:10px"><input class="name" id="nm" placeholder="${ps.length?tr("Add a buddy's name"):tr("Your name")}" maxlength="20" autocomplete="off"><button class="btn y" type="submit">${ps.length?tr("Add diver"):tr("Start diving")}</button></form>${langRow()}
   ${me()?`<button class="btn gl" style="margin-top:10px" data-tab="me">${tr("Back to my profile")}</button>`:""}
  </div>`;
}
/* ---------- FIGURES ---------- */
const FM=()=>(window.FIGMAP||{})[CUR.k]||{};
const figIds=(cid,k)=>{const m=FM()[cid]||{};return k==null?[...new Set(Object.keys(m).sort((a,b)=>a-b).flatMap(x=>m[x]))]:(m[k]||[]);};
const heroIds=cid=>(((window.FIGHERO||{})[CUR.k]||{})[cid])||figIds(cid).slice(0,2);
const figHTML=id=>{const fi=(window.IFIGS||{})[id];if(fi)return `<figure class="fig g ifig" data-ifig="${id}"><span class="itag">${tr("TRY IT")}</span><figcaption><b>${esc(fi.t)}</b>${esc(fi.c)}</figcaption><div class="ifb"></div></figure>`;
  const f=(window.FIGS||{})[id];if(!f)return "";const im=(window.FIGIMG||{})[id];
  if(im)return `<figure class="fig g figimg" data-fig="${id}" role="button" aria-label="${tr("Enlarge diagram:")} ${esc(f.t)}"><span class="zi">⤢</span><img src="img/${id}.webp" width="${im[0]}" height="${im[1]}" loading="lazy" decoding="async" alt="${esc(f.t)}"><figcaption>${(window.FIGNEW||{})[id]?`<b>${esc(f.t)}</b>`:""}${esc(f.c)}</figcaption></figure>`;
  return `<figure class="fig g" data-fig="${id}" role="button" aria-label="${tr("Enlarge diagram:")} ${esc(f.t)}"><span class="zi">⤢</span>${f.s}<figcaption><b>${esc(f.t)}</b>${esc(f.c)}</figcaption></figure>`;};
const figsFor=(cid,k)=>figIds(cid,k).map(figHTML).join("");
function zoomFig(id){const f=(window.FIGS||{})[id];if(!f)return;const d=document.createElement("div");d.className="zoom";
  const im=(window.FIGIMG||{})[id];d.innerHTML=`<button class="zx" aria-label="${tr("Close")}">✕</button>${im?`<img class="zimg" src="img/${id}.webp" alt="${esc(f.t)}">`:f.s}<figcaption><b>${esc(f.t)}</b>${esc(f.c)}</figcaption>${(window.FIGDESC||{})[id]?`<button class="zl press" data-say="${id}"><span class="zli">🔊</span><span>${tr("Listen to this diagram")}</span></button>`:""}<p class="zh">${tr("Tip: turn your phone sideways or pinch to zoom.")}</p>`;
  d.onclick=e=>{if(e.target===d||e.target.closest(".zx")){sayStop();d.remove();return;}const b=e.target.closest("[data-say]");if(b)sayFig(b.dataset.say,b);};document.body.appendChild(d);haptic(8);}
const SAY={on:false,resume:false,btn:null};
function sayUI(on){if(!SAY.btn)return;SAY.btn.classList.toggle("on",on);SAY.btn.querySelector("span:last-child").textContent=on?tr("Stop"):tr("Listen to this diagram");SAY.btn.querySelector(".zli").textContent=on?"■":"🔊";}
function sayStop(){try{FA.pause();}catch(e){}if(SAY.on){SAY.on=false;sayUI(false);if(SAY.resume){SAY.resume=false;AU().play().catch(()=>{});}}}
const FA=new Audio();FA.preload="none";
function sayFig(id,btn){if(SAY.on){sayStop();return;}
  const a=AU();SAY.resume=!!(PO.id&&!a.paused);if(SAY.resume)a.pause();
  FA.src=`audio/fig/${id}.mp3`;FA.currentTime=0;FA.onended=FA.onerror=()=>{if(SAY.btn===btn)sayStop();};
  SAY.on=true;SAY.btn=btn;sayUI(true);FA.play().catch(()=>sayStop());haptic(8);}
function boldSum(x){let h=esc(x.sum);const T=[...new Set([...(x.body||"").matchAll(/<b>(.*?)<\/b>/g)].map(m=>m[1].replace(/<[^>]+>/g,"").replace(/[:.,;]+$/,"").trim()).filter(t=>t.length>=3&&t.length<=30))].sort((a,b)=>b.length-a.length);
  let n=0;for(const t of T){if(n>=4)break;const e=esc(t).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");const re=new RegExp(`(^|[^\\w>])(${e})(?![\\w<])`,"i");
    const parts=h.split(/(<b>.*?<\/b>)/);let done=false;h=parts.map(p=>{if(done||p.startsWith("<b>"))return p;const r=p.replace(re,(m,a,b)=>{done=true;return a+"<b>"+b+"</b>";});return r;}).join("");if(done)n++;}
  return h;}
/* number highlight: wrap values with units in reading text */
const NUMRE=/(\d+(?:[.,]\d+)?(?:\s?[–-]\s?\d+(?:[.,]\d+)?)?\s?(?:%|×|x(?=\s)|m(?![A-Za-z])|kg\b|L\b|l\b|bar\b|s\b|sec\b|min\b|mm\b|cm\b|h\b|ml\b|°C)|\b\d{1,2}:\d{2}\b|≈\s?\d+(?:[.,]\d+)?\s?%?)/g;
function hlNums(root){if(!root)return;root.querySelectorAll(".body,.expl2 p,.pts li:not(.figli),.tldr,.trap").forEach(el=>{
  const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest(".nm,.gt,small,figure,button,svg")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});const L=[];while(w.nextNode())L.push(w.currentNode);
  L.forEach(t=>{if(!NUMRE.test(t.nodeValue)){NUMRE.lastIndex=0;return;}NUMRE.lastIndex=0;const f=document.createElement("span");f.innerHTML=esc(t.nodeValue).replace(NUMRE,'<span class="nm">$1</span>');t.replaceWith(...f.childNodes);});});}
/* glossary: acronyms and key concepts in reading text show bold with a dotted underline; tap one for a reminder.
   Entries: glossary.js (English) and l10n/<lang>/glossary.js (the words the translated course uses). The first time a
   term appears in each block (a lesson part, the TL;DR, the checklist, a trap, a quiz explanation) is marked. */
const GLS=(()=>{const G=(LANG!=="en"&&window.GLOSS_TR)||window.GLOSS||{};return{G,M:window.glossMatcher?glossMatcher(G):null};})();
function hlGloss(root){const M=GLS.M;if(!root||!M)return;
  root.querySelectorAll(".body,.expl2 p,.pts,.tldr,.trap,.expl.why,.miss .me").forEach(el=>{if(el.dataset.gl)return;el.dataset.gl=1;const seen=new Set();
    const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest(".gt,.nm,small,figure,button,svg,a,.figli,.xpb")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});const L=[];while(w.nextNode())L.push(w.currentNode);
    L.forEach(t=>{const s=t.nodeValue;let out=null,last=0;M.re.lastIndex=0;let m;
      while((m=M.re.exec(s))){const id=M.id(m[2]);if(!id||seen.has(id))continue;seen.add(id);
        const st=m.index+m[1].length,en=st+m[2].length+m[3].length;out=out||document.createDocumentFragment();
        out.append(s.slice(last,st));const g=document.createElement("span");g.className="gt";g.dataset.g=id;g.setAttribute("role","button");g.tabIndex=0;g.textContent=s.slice(st,en);out.append(g);last=en;}
      if(out){out.append(s.slice(last));t.replaceWith(out);}});});}
function glossSheet(id){const e=GLS.G[id];if(!e)return;document.querySelectorAll(".psheet.gls").forEach(x=>x.remove());
  const d=document.createElement("div");d.className="psheet gls";
  d.innerHTML=`<div class="pin g" role="dialog" aria-modal="true" aria-label="${esc(e.t)}"><div class="ph"><span class="glh"><small>📖 ${tr("Glossary")}</small><b>${esc(e.t)}</b></span><button class="px" aria-label="${tr("Close")}">✕</button></div><p class="gld">${esc(e.d)}</p></div>`;
  const close=()=>{d.classList.add("out");setTimeout(()=>d.remove(),180);};
  d.onclick=ev=>{if(ev.target===d||ev.target.closest(".px"))close();};
  document.body.appendChild(d);d.querySelector(".px").focus({preventScroll:true});haptic(8);}
document.addEventListener("click",e=>{const g=e.target.closest&&e.target.closest(".gt");if(!g)return;e.preventDefault();e.stopPropagation();glossSheet(g.dataset.g);},true);
document.addEventListener("keydown",e=>{if(e.key==="Escape"){const d=$(".psheet.gls");if(d)d.click();return;}const g=e.target.closest&&e.target.closest(".gt");if(g&&(e.key==="Enter"||e.key===" ")){e.preventDefault();glossSheet(g.dataset.g);}});
/* reading text size */
const FS=[1,1.12,1.25];let fsI=+(localStorage.getItem("dd.fs")||0)||0;
function applyFS(){document.documentElement.style.setProperty("--rs",FS[fsI]);}
applyFS();
const AA=`<button class="aa g" data-act="fs" aria-label="${tr("Text size")}"><span>A</span><span>A</span></button>`;
/* ---------- LESSON ---------- */
function lesson(id){
  const c=CH.find(x=>x.id===id)||CH[0], i=CH.indexOf(c), p0=me(), v=chPct(p0,c), s=stars(v), P=COURSE[c.id]||[];
  const head=`<div class="ltop"><button class="x g" data-tab="dive" aria-label="${tr("Back")}">‹</button><span class="t"></span><span class="hr">${podHdr(c)}${AA}<span class="stars" style="font-size:16px">${[0,1,2].map(k=>`<span class="${k<s?"on":"off"}">★</span>`).join("")}</span></span></div>
  <div class="lhd2"><div class="lt"><span class="spill">🎓 ${tr("Stop {a}/{b}",{a:i+1,b:CH.length})}</span><h1 class="h1">${esc(c.title)}</h1></div><span class="la"><img class="${CUR.k}" src="img/ch/art/${CUR.k}-${c.id}.webp" alt="" data-fb="" data-e="${c.icon}"></span></div>`;
  const nums=`<h2 class="sec">${tr("Numbers to know")}</h2><div class="nums">${c.numbers.map(numCard).join("")}</div>`;
  const traps=`<h2 class="sec">${tr("Exam traps")}</h2>${c.traps.map(t=>`<div class="trap g"><small>⚠ ${tr("TRAP")}</small>${esc(t)}</div>`).join("")}`;
  const lis="";
  const quizBtn=`<div class="endcta"><div><button class="btn y stack2" data-go="quiz" data-arg="ch:${c.id}"><span>${tr("Dive in")} · ${tp(c.qs.length,"{n} question","{n} questions")}</span><small>${tr("up to +{n} XP",{n:c.qs.length*10})}</small></button></div></div>`;
  if(p0.mode==="standard"&&P.length) return head+`<div class="tldr g"><small>${tr("TL;DR")}</small>${esc(c.tldr)}</div>${lis}
    <h2 class="sec">${tr("Explained")}</h2>${P.map((x,k)=>`<div class="expl2 g"><b class="t">${k+1}. ${esc(x.t)}</b><p>${boldSum(x)}</p>${figsFor(c.id,k)}</div>`).join("")}${nums}<h2 class="sec">${tr("Must-know checklist")}</h2><ul class="pts">${c.points.map(x=>`<li class="g">${x}</li>`).join("")}</ul>${traps}${quizBtn}`;
  if(p0.mode==="full"&&P.length){const nd=partsDone(p0,c), nx=P.findIndex((x,k)=>!p0.parts[c.id+":"+k]);
    return head+`<div class="tldr g"><small>${tr("IN THIS CHAPTER")}</small>${esc(c.tldr)}</div>${lis}
    <h2 class="sec">${tr("Your path")} · ${tr("{a}/{b} parts",{a:nd,b:P.length})}</h2>
    <div class="steps">${P.map((x,k)=>{const d=p0.parts[c.id+":"+k], cls=d?"done":k===nx?"next":"";const nx2=P.findIndex((y,j)=>j>nx&&!p0.parts[c.id+":"+j]), pill=d?`<span class="spill ok">✓ ${d}%</span>`:k===nx?`<span class="spill go">${nd?tr("CONTINUE"):tr("START")}</span>`:k===nx2?`<span class="spill nx">${tr("UP NEXT")}</span>`:`<span class="spill lt">${tr("LATER")}</span>`;return `<button class="step g press ${cls}" data-go="part" data-arg="${c.id}:${k}"><span class="n">${d?"✓":k+1}</span><span class="tx"><b>${esc(x.t)}</b><span>${d?tr("Done · best {n}%",{n:d}):tr("Read + mini-quiz · {n} q.",{n:x.q.length})}</span></span>${pill}</button>`;}).join("")}
    <button class="step g press final" data-go="quiz" data-arg="ch:${c.id}"><span class="n">🏁</span><span class="tx"><b>${tr("Chapter test")}</b><span>${tr("All {n} questions",{n:c.qs.length})} · ${tr("{n}% mastered",{n:v})}</span></span>${nx<0?`<span class="spill go">${tr("READY")}</span>`:`<span class="spill lt">${tr("AFTER PARTS")}</span>`}</button></div>
    ${nums}${traps}
    <div class="endcta"><div>${nx>=0?`<button class="btn y stack2" data-go="part" data-arg="${c.id}:${nx}"><span>${nd?tr("Continue"):tr("Start")} · ${tr("Part {a} of {b}",{a:nx+1,b:P.length})}</span><small>${esc(P[nx].t)}</small></button>`:`<button class="btn y stack2" data-go="quiz" data-arg="ch:${c.id}"><span>${tr("Chapter test")} · ${tp(c.qs.length,"{n} question","{n} questions")}</span><small>${tr("all parts done")} 📚</small></button>`}</div></div>`;}
  return `<div class="ltop"><button class="x g" data-tab="dive" aria-label="${tr("Back")}">‹</button><span class="t"></span><span class="hr">${podHdr(c)}${AA}<span class="stars" style="font-size:16px">${[0,1,2].map(k=>`<span class="${k<s?"on":"off"}">★</span>`).join("")}</span></span></div>
  <div class="lhd2"><div class="lt"><span class="spill">🎓 ${tr("Stop {a}/{b}",{a:i+1,b:CH.length})}</span><h1 class="h1">${esc(c.title)}</h1></div><span class="la"><img class="${CUR.k}" src="img/ch/art/${CUR.k}-${c.id}.webp" alt="" data-fb="" data-e="${c.icon}"></span></div>
  <div class="tldr g"><small>${tr("TL;DR")}</small>${esc(c.tldr)}</div>${lis}
  <h2 class="sec">${tr("Numbers to know")}</h2>
  <div class="nums">${c.numbers.map(numCard).join("")}</div>
  <h2 class="sec">${tr("Must-know")}</h2>
  ${(()=>{const H=heroIds(c.id),M=figPlace(c,H),more=figIds(c.id).length-H.length;
    return `<ul class="pts">${c.points.map((x,i)=>`<li class="g">${x}</li>${(M[i]||[]).map(id=>`<li class="figli">${figHTML(id)}</li>`).join("")}`).join("")}${(M[-1]||[]).map(id=>`<li class="figli">${figHTML(id)}</li>`).join("")}</ul>${more>0?`<p class="note" style="margin-top:10px">${tp(more,"{n} more diagram in the Standard and Full course levels.","{n} more diagrams in the Standard and Full course levels.")}</p>`:""}`;})()}
  <h2 class="sec">${tr("Exam traps")}</h2>
  ${c.traps.map(t=>`<div class="trap g"><small>⚠ ${tr("TRAP")}</small>${esc(t)}</div>`).join("")}
  <div class="endcta"><div><button class="btn y stack2" data-go="quiz" data-arg="ch:${c.id}"><span>${tr("Dive in")} · ${tp(c.qs.length,"{n} question","{n} questions")}</span><small>${tr("up to +{n} XP",{n:c.qs.length*10})}</small></button></div></div>`;
}
const FIGPIN={aida2:{breath:{holdsim:4,recovery:7}},aida3:{physio:{holdsim:15},lungs:{boylei:9}}};
function figPlace(c,ids){const SW=new Set("with that this from your when then them they their have more less into only than what will just over each very also some much does about which there here after before being because while where these those dont cant".split(" "));
 const W=t=>new Set(String(t).toLowerCase().replace(/<[^>]+>/g," ").replace(/[^a-z0-9₂ ]+/g," ").split(/\s+/).filter(w=>w.length>=4&&!SW.has(w)).map(w=>w.replace(/(ing|ed|es|s)$/,"")));
 const P=c.points.map(W),out={},pin=(FIGPIN[CUR.k]||{})[c.id]||{};
 ids.forEach(id=>{let best=-1;if(id in pin)best=pin[id];else{const f=(window.IFIGS||{})[id]||(window.FIGS||{})[id];if(!f)return;const fw=W(f.t+" "+f.c);let bs=0;P.forEach((pw,i)=>{let n=0;pw.forEach(w=>{if(fw.has(w))n++;});if(n>bs){bs=n;best=i;}});}
   (out[best]=out[best]||[]).push(id);});
 return out;}
/* ---------- QUIZ ---------- */
let Q=null;
function buildSet(arg){const p=me();
  if(arg==="mistakes") return {title:tr("Fix mistakes"),items:shuffle(mistakes(p))};
  if(arg==="random") return {title:tr("Quick 10"),items:shuffle(ALLQ).slice(0,10)};
  if(String(arg).startsWith("pt:")){const [,cid,k]=arg.split(":"),c=CH.find(x=>x.id===cid),pt=COURSE[cid][+k];return {title:pt.t,items:shuffle(pt.q.map(i=>c.qs[i])),part:{cid,k:+k}};}
  const c=CH.find(x=>x.id===String(arg).slice(3))||CH[0];
  return {title:c.title,items:shuffle(c.qs.filter(q=>!mastered(p,q.id))).concat(shuffle(c.qs.filter(q=>mastered(p,q.id)))),ch:c.id};}
const prep=(q,r)=>({q,order:shuffle([0,1,2,3],r),pick:null});
function quiz(arg){
  if(!Q||Q.arg!==arg||Q.done){const s=buildSet(arg);Q={arg,...s,list:s.items.map(q=>prep(q)),i:0,score:0,streak:0,best:0,xp:0,rk0:me().xp,done:false};}
  if(!Q.list.length) return `<div class="g res"><div style="font-size:44px">🫧</div><p class="sub" style="margin:10px 0 16px">${tr("Nothing here yet.")}</p><button class="btn" data-tab="dive">${tr("Back to the dive")}</button></div>`;
  const it=Q.list[Q.i], q=it.q, c=CH[q.ci], ans=it.pick!==null, f=(Q.i+(ans?1:0))/Q.list.length;
  return `<div class="fh"><button class="x g" data-act="quitq" aria-label="${tr("Close")}">✕</button><div class="prog"><i style="width:${f*100}%"></i></div><span class="meta">${Q.streak>=2?`<span class="combo">🔥${Q.streak}</span> · `:""}${Q.i+1}/${Q.list.length}</span></div>
  <div class="qwrap"><div class="dline"><i style="height:${f*100}%"></i><b style="top:${f*100}%">🤿</b></div>
  <div class="cat">${HARDON?`<span class="hchip">🔥 ${tr("Hard")}</span> `:""}${tr("Question {a} of {b}",{a:Q.i+1,b:Q.list.length})} • ${tr("{n} answered",{n:Q.i+(ans?1:0)})} · ${esc(c.title)}</div>
  <div class="q">${esc(q.q)}</div>
  ${ans?(()=>{const ok=it.order[it.pick]===0;return `<div class="opts result" id="qc">
    ${it.order.map((oi,k)=>oi===0?`<div class="opt g ok pop"><span class="k">${"ABCD"[k]}</span><span>${esc(q.a[oi])} <b class="okt">• ${tr("Correct")} ✓</b></span></div>`:k===it.pick?`<div class="opt g bad yours"><span class="k">${"ABCD"[k]}</span><span>${esc(q.a[oi])}</span></div>`:`<div class="opt g dimo"><span class="k">${"ABCD"[k]}</span><span>${esc(q.a[oi])}</span></div>`).join("")}
    <div class="expl g why"><b>💡 ${ok?`${tr("Why?")} <span class="xpb">+${it.gain} XP</span>`:tr("Not quite. Why?")}</b>${esc(q.e)}</div></div>`;})()
  :`<div class="opts" id="qc">${it.order.map((oi,k)=>`<button class="opt g" data-act="ans" data-arg="${k}"><span class="k">${"ABCD"[k]}</span><span>${esc(q.a[oi])}</span></button>`).join("")}</div>`}
  <div class="kb">${tr("1–4 or A–D to answer · Enter for next")}</div></div>
  ${ans?`<div class="bottom"><div><button class="btn" data-act="nextq">${Q.i+1<Q.list.length?tr("Next Question")+" →":tr("See results")+" →"}</button></div></div>`:""}`;
}
function answer(k){const it=Q.list[Q.i]; if(it.pick!==null) return; it.pick=k; const ok=it.order[k]===0; const btn=document.querySelectorAll(".opt")[k];
  let gain=1; if(ok){Q.score++;Q.streak++;Q.best=Math.max(Q.best,Q.streak);gain=10+(Q.streak>=3?5:0);} else Q.streak=0;
  record(it.q,ok); Q.xp+=gain; addXP(gain);
  if(Q.streak===5) award("combo5"); if(Q.streak===15) award("combo15");
  it.gain=gain; it.v=pick([tr("Nailed it 🎯"),tr("Clean dive 🐬"),tr("Spot on ✨"),tr("Yes! 🔥"),tr("Perfect 💎")]);
  render(); window.scrollTo({top:0,behavior:"smooth"}); if(ok){haptic(15);} else {const y=$(".yours");y&&y.classList.add("shake");haptic([40,40,40]);}}
function nextQ(){ if(Q.i+1<Q.list.length){Q.i++;render();window.scrollTo(0,0);} else { Q.done=true;
  if(Q.ch&&Q.score===Q.list.length&&Q.list.length===CH.find(c=>c.id===Q.ch).qs.length) award("perfect");
  Q.ms=milestones(); go("results",{mode:"practice"}); } }
function partResults(){const p=me(), {cid,k}=Q.part, c=CH.find(x=>x.id===cid), P=COURSE[cid], t=Q.list.length, s=Q.score, pc=Math.round(100*s/t), ok=pc>=75, miss=Q.list.filter(x=>x.order[x.pick]!==0), key=cid+":"+k;
  if(ok&&!Q.saved){Q.saved=1; const first=!p.parts[key]; Q.firstDone=first; p.parts[key]=Math.max(pc,p.parts[key]||0); save(); if(first){addXP(20); toast("✅ "+tr("Part complete")+" · <b>+20 XP</b>"); if(partsDone(p,c)===P.length) award("book");} if(pc===100) setTimeout(confetti,200);}
  const nx=P.findIndex((x,j)=>!p.parts[cid+":"+j]);
  return `<div class="g res"><div class="sub">${c.icon} ${tr("Part")} ${k+1}/${P.length} · ${esc(P[k].t)}</div>
    <div class="big ${ok?"pass":"fail"}">${s}/${t}</div><div class="verdict">${ok?(pc===100?tr("Perfect. Part complete ✅"):tr("Part complete")+" ✅"):tr("Not yet: 75% completes the part")}</div>
    <div class="xpwin">✦ +${Q.xp+(ok&&Q.firstDone?20:0)} XP</div>${msCard(Q.ms)}${Q.ms&&Q.ms.lv?"":lvlBlock(p)}
    <div style="display:grid;gap:10px">
      ${ok?(nx>=0?`<button class="btn y stack2" data-go="part" data-arg="${cid}:${nx}"><span>${tr("Next")} · ${tr("Part {a} of {b}",{a:nx+1,b:P.length})}</span><small>${esc(P[nx].t)}</small></button>`:`<button class="btn y" data-go="quiz" data-arg="ch:${cid}">🏁 ${tr("Chapter test")} · ${c.qs.length} q</button>`):`<button class="btn y" data-go="part" data-arg="${cid}:${k}">${tr("Reread the part")}</button>`}
      <div class="row">${ok?"":`<button class="btn gl" data-go="quiz" data-arg="pt:${cid}:${k}">${tr("Retry")}</button>`}<button class="btn gl" data-go="lesson" data-arg="${cid}">${tr("Chapter path")}</button></div>
    </div></div>${miss.length?`<h2 class="sec">${tr("What you missed")}</h2>`+miss.map(missCard).join(""):""}`;}
function lvlBlock(p){const r=rankOf(cOf(p));return `<div class="lvl"><div class="top"><span>${r.e} ${tr("Level")} ${r.lv} · ${r.name}</span><span>${r.nx==null?tr("Top level"):r.exam?tr("Exam next"):tr("{a}/{b} stops",{a:r.n,b:r.need})}</span></div><div class="bar"><i style="width:${Math.max(2,r.pct*100)}%"></i></div><div class="nx">${r.next}</div></div>`;}
function missCard(x){const q=x.q;return `<div class="miss g"><div class="mq">${esc(q.q)}</div>${x.pick!=null?`<div class="my">${esc(q.a[x.order[x.pick]])}</div>`:`<div class="my">${tr("No answer")}</div>`}<div class="ma">✓ ${esc(q.a[0])}</div><div class="me">${esc(q.e)}</div></div>`;}
function results(r){
  if(r.mode==="exam") return examResults();
  if(Q.part) return partResults();
  const p=me(), t=Q.list.length, s=Q.score, pc=Math.round(100*s/t), miss=Q.list.filter(x=>x.order[x.pick]!==0);
  const c=Q.ch&&CH.find(x=>x.id===Q.ch), st=c?stars(chPct(p,c)):null;
  if(pc>=90||(Q.ms&&Q.ms.lv)) setTimeout(confetti,200);
  const nxt=c&&CH[CH.indexOf(c)+1];
  return `<div class="g res">
    ${c?`<div class="rstars">${[0,1,2].map(k=>`<span class="${k<st?"":"off"}" style="animation-delay:${.2+k*.18}s">⭐</span>`).join("")}</div>`:""}
    <div class="big ${pc>=75?"pass":"fail"}">${s}/${t}</div>
    <div class="verdict">${pc===100?tr("Perfect dive 🐬"):pc>=75?tr("Solid. Exam level."):pc>=50?tr("Getting there."):tr("Resurface, reread, retry.")}</div>
    <div class="xpwin">✦ +${Q.xp} XP · ${tr("best combo")} 🔥${Q.best}</div>
    ${msCard(Q.ms)}${Q.ms&&Q.ms.lv?"":lvlBlock(p)}
    <div style="display:grid;gap:10px">
      ${miss.length?`<button class="btn y" data-act="retrymiss">${tr("Retry {n} missed",{n:miss.length})}</button>`:nxt?`<button class="btn y" data-go="lesson" data-arg="${nxt.id}">${tr("Next stop:")} ${nxt.icon} ${esc(nxt.title)}</button>`:""}
      <div class="row">${c?`<button class="btn gl" data-go="lesson" data-arg="${c.id}">${tr("Reread")}</button>`:""}<button class="btn gl" data-tab="dive">${tr("Dive map")}</button></div>
    </div></div>
  ${miss.length?`<h2 class="sec">${tr("What you missed")}</h2>`+miss.map(missCard).join(""):""}`;
}
/* ---------- EXAM ---------- */
let E=null;
function startExam(seed,chal){seed=seed||Math.floor(Math.random()*1e9)+1;const r=rng(seed);let pool=[];CH.forEach(c=>{pool=pool.concat(shuffle(c.qs,r).slice(0,2));});
  const rest=shuffle(ALLQ.filter(q=>!pool.includes(q)),r).slice(0,EXAM_N-pool.length);
  E={seed,list:shuffle(pool.concat(rest),r).map(q=>prep(q,r)),i:0,end:Date.now()+EXAM_MIN*60000,chal:chal||null,done:false};}
const fmt=ms=>{const s=Math.ceil(ms/1000);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");};
function exam(){
  const p=me();
  if(!E||E.done){const be=bestExam(p);return `<h1 class="h1" style="margin:10px 0 6px">${tr("Bottom plate")}</h1><p class="sub" style="margin-bottom:18px">${tr("The mock theory exam. Like the real one: no feedback until the end.")}</p>
    <div class="g hero" style="flex-direction:column;align-items:stretch;gap:14px">
      <div class="grid4" style="margin:0"><div class="st g"><small>${tr("Questions")}</small><b>${EXAM_N}</b></div><div class="st g"><small>${tr("Time")}</small><b>${EXAM_MIN} min</b></div><div class="st g"><small>${tr("Pass mark")}</small><b>75%</b></div><div class="st g"><small>${tr("Your best")}</small><b>${be==null?"–":be+"%"}</b></div></div>
      <p class="sub" style="font-size:14px">${tr("Questions from every chapter. You can go back and change answers. Pass = +100 XP, plus +5 XP per correct answer.")}${CUR.k==="aida2"?` <b>${tr("Passing it is your AIDA2 graduation: you get your diploma and AIDA3 unlocks.")}</b>`:" "+tr("Passing it earns your AIDA3 diploma.")} ${tr("Once every stop is complete, passing makes you an 🔱 Ocean Master.")}</p>
      ${hardSw()}<button class="btn y" data-act="startexam">${tr("Start the exam")}${HARDON?" 🔥":""}</button></div>
    <h2 class="sec">${tr("Written exam")}</h2>
    <button class="vxgo g press" data-go="written"><span class="hi">✍️</span><span class="ht"><b>${tr("Open questions, like the real exam")}</b><small>${tr("Name the signs, the causes, the steps. Claude marks your paper.")}</small></span><span class="ch">›</span></button>
    <h2 class="sec">${tr("Oral exam")}</h2>
    <button class="vxgo g press" data-vact="next"><span class="hi">🎙️</span><span class="ht"><b>${tr("Explain it out loud")}</b><small>${tr("A question is read to you, you answer in your own words, Claude gives you feedback")}</small></span><span class="ch">›</span></button>
    ${p.exams.length?`<h2 class="sec">${tr("History")}</h2><div class="g brk">${p.exams.slice(-6).reverse().map(e=>{const v=Math.round(100*e.s/e.t);return `<div class="r"><span>${new Date(e.d).toLocaleDateString(LANG)}</span><b class="${v>=75?"pass":"fail"}">${v}%</b><div class="b"><i style="width:${v}%;background:${v>=75?"var(--green)":"var(--coral)"}"></i></div></div>`;}).join("")}</div>`:""}`;}
  const it=E.list[E.i], q=it.q, left=Math.max(0,E.end-Date.now()), an=E.list.filter(x=>x.pick!==null).length;
  return `<div class="exh"><button class="x g" data-act="quitexam" aria-label="${tr("Close")}">‹</button><b>${tr("Mock Exam")}</b><span class="ept ${left<120000?"low":""}">⏱ <span id="tm">${fmt(left)}</span></span><span class="ept">${an}/${E.list.length}</span></div>
  <div class="jump strip exs" id="ejs">${E.list.map((x,k)=>`<button class="${k===E.i?"c":x.pick!==null?"a":""}" data-act="ejump" data-arg="${k}">${k+1}</button>`).join("")}</div>
  <div class="exq g"><div class="cat"><span style="white-space:nowrap">${tr("Question {a} of {b}",{a:E.i+1,b:E.list.length})} • ${tr("{n} answered",{n:an})}</span> <span class="etag">${tr("{k} certification",{k:CUR.k.toUpperCase()})}</span></div>
  <div class="q">${esc(q.q)}</div>
  <div class="opts">${it.order.map((oi,k)=>`<button class="opt ${it.pick===k?"sel":""}" data-act="eans" data-arg="${k}"><span class="rad"></span><span>${"ABCD"[k]}. ${esc(q.a[oi])}</span></button>`).join("")}</div></div>
  <div class="bottom exb"><div><button class="btn gl" data-act="eprev" ${E.i?"":"style='opacity:.45'"}>${tr("Previous")}</button>${E.i+1<E.list.length?`<button class="btn y" data-act="enext">${tr("Next Question")} →</button>`:`<button class="btn y" data-act="esubmit">${tr("Submit exam")} →</button>`}</div></div>`;}
let armed={};
function confirm2(k,msg){if(Date.now()-(armed[k]||0)<4000){armed[k]=0;return true;}armed[k]=Date.now();toast(msg);return false;}
function submitExam(force){ if(!E||E.done) return; const un=E.list.filter(x=>x.pick===null).length;
  if(un&&!force&&!confirm2("sub",tr("{n} unanswered · tap Submit again",{n:un}))) return;
  E.done=true; let s=0; E.list.forEach(x=>{const ok=x.pick!==null&&x.order[x.pick]===0; if(ok)s++; if(x.pick!==null) record(x.q,ok);});
  E.score=s; const p=me(); p.exams.push({s,t:E.list.length,d:Date.now(),seed:E.seed}); save();
  const pc=s/E.list.length; let xp=s*5; if(pc>=PASS){xp+=100;award("exam");} if(pc>=.9) award("exam90"); E.xp=xp; addXP(xp); E.ms=milestones();
  if(pc>=PASS&&!p.grad[CUR.k]){ p.grad[CUR.k]={d:Date.now(),s,t:E.list.length}; E.grad=CUR.k; save(); }
  go("results",{mode:"exam"}); }
function examResults(){
  const t=E.list.length,s=E.score,pc=Math.round(100*s/t),ok=pc>=PASS*100,p=me(); if(ok||(E.ms&&E.ms.lv)) setTimeout(confetti,200);
  const by=CH.map(c=>{const xs=E.list.filter(x=>x.q.ch===c.id);return{c,n:xs.length,g:xs.filter(x=>x.pick!==null&&x.order[x.pick]===0).length};}).filter(o=>o.n);
  const miss=E.list.filter(x=>x.pick===null||x.order[x.pick]!==0), ch=E.chal;
  const vs=ch?(s>ch.s?tr("You beat <b>{n}</b> ({s})",{n:esc(ch.n),s:ch.s+"/"+ch.t})+" 🏆":s===ch.s?tr("Tied with <b>{n}</b>",{n:esc(ch.n)})+" 🤝":tr("<b>{n}</b> wins this round ({s})",{n:esc(ch.n),s:ch.s+"/"+ch.t})):"";
  return `<div class="g res"><div class="big ${ok?"pass":"fail"}">${pc}%</div><div class="verdict ${ok?"pass":"fail"}">${ok?tr("PASS")+" ✅":tr("Not yet")+" ❌"}</div>
    <p class="sub">${tr("{s}/{t} correct · pass mark {p}/{t}",{s,t,p:Math.ceil(t*PASS)})}${vs?`<br>${vs}`:""}</p>
    <div class="xpwin">✦ +${E.xp} XP</div>${E.grad?gradCard(E.grad):""}${msCard(E.ms)}${E.ms&&E.ms.lv?"":lvlBlock(p)}
    <div style="display:grid;gap:10px"><button class="btn y" data-act="sharechal">${tr("Challenge a buddy")}</button><div class="row"><button class="btn gl" data-act="startexam">${tr("New exam")}</button><button class="btn gl" data-tab="dive">${tr("Dive map")}</button></div></div></div>
  <h2 class="sec">${tr("By chapter")}</h2><div class="g brk">${by.map(o=>{const v=o.g/o.n;return `<div class="r"><span>${o.c.icon} ${esc(o.c.title)}</span><b>${o.g}/${o.n}</b><div class="b"><i style="width:${v*100}%;background:${v>=.75?"var(--green)":v>=.5?"var(--gold)":"var(--coral)"}"></i></div></div>`;}).join("")}</div>
  ${miss.length?`<h2 class="sec">${tr("Review")} (${miss.length})</h2>`+miss.map(missCard).join(""):""}`;}
/* ---------- BLITZ ---------- */
let B=null;
function blitz(){const p=me();
  if(!B||(B.done&&B.shown)) return `<div class="meh"><span></span><b>${tr("Blitz")}</b><span></span></div><h2 class="sec" style="margin-top:4px">${tr("60-Second Numbers Blitz")}</h2>
    <div class="g blz"><div class="bt"><span><small>${tr("60-second blitz")}</small><b>${tr("Rapid-Fire Numbers<br>&amp; Rules Game")}</b></span><img src="img/hd/blitz-duck.webp" alt=""></div>
    <div class="bb"><span><small>${tr("Personal best:")}</small><b>${tp(p.blitz,"{n} answer","{n} answers")}</b></span><button class="btn gl" data-act="startblitz">${tr("Play Blitz ({s}s)",{s:BLITZ_S})} ⚡</button></div>
    <div class="bch"><span>${tr("Depths")}</span><span>${tr("Times")}</span><span>${tr("Pressures")}</span><span>${tr("Safety rules")}</span></div><div style="margin-top:12px">${hardSw()}</div><p class="sub" style="font-size:13px;margin-top:10px">${tr("+3 XP per correct answer · badges at 10 and 20")}</p></div>`;
  if(B.done){B.shown=true;const nb=B.score>B.prev;if((nb&&B.score)||(B.ms&&B.ms.lv))setTimeout(confetti,150);
    return `<div class="g res"><div class="sub">${tr("Score")}</div><div class="big ${nb?"pass":""}">${B.score}</div><div class="verdict">${nb&&B.score?tr("New personal best ⚡"):tr("Time!")}</div><div class="xpwin">✦ +${B.score*3} XP</div>${msCard(B.ms)}
    <div style="display:grid;gap:10px"><button class="btn y" data-act="startblitz">${tr("Again")}</button><button class="btn gl" data-tab="dive">${tr("Dive map")}</button></div></div>${B.miss.length?`<h2 class="sec">${tr("Missed")}</h2>`+B.miss.map(missCard).join(""):""}`;}
  const it=B.cur,q=it.q,left=Math.max(0,B.end-Date.now());
  return `<div class="fh"><button class="x g" data-act="quitblitz" aria-label="${tr("Close")}">✕</button><div class="prog"><i id="bb" style="width:${left/(BLITZ_S*1000)*100}%;transition:none"></i></div><span class="meta"><span class="combo">⚡${B.score}</span> · <span class="timer ${left<10000?"low":""}" id="tm">${Math.ceil(left/1000)}s</span></span></div>
  <div class="q">${esc(q.q)}</div>
  <div class="opts" id="qc">${it.order.map((oi,k)=>`<button class="opt g ${it.pick!==null?(oi===0?"ok":k===it.pick?"bad":""):""}" data-act="bans" data-arg="${k}" ${it.pick!==null?"disabled":""}><span class="k">${"ABCD"[k]}</span><span>${esc(q.a[oi])}</span></button>`).join("")}</div>`;}
function startBlitz(){const pool=shuffle(ALLQ.filter(q=>q.n));B={pool,pi:0,score:0,miss:[],end:Date.now()+BLITZ_S*1000,done:false,prev:me().blitz};B.cur=prep(pool[0]);go("blitz");runTimer();}
function blitzAns(k){const it=B.cur;if(it.pick!==null||B.done)return;it.pick=k;const ok=it.order[k]===0;record(it.q,ok);
  if(ok){B.score++;addXP(3);}else B.miss.push(it); render(); if(ok){floatXP(3,document.querySelectorAll(".opt")[k]);haptic(12);}else{const qc=$("#qc");qc&&qc.classList.add("shake");haptic([40,40,40]);}
  setTimeout(()=>{if(B.done)return;B.pi=(B.pi+1)%B.pool.length;if(!B.pi)B.pool=shuffle(B.pool);B.cur=prep(B.pool[B.pi]);render();runTimer();},ok?350:900);}
function endBlitz(){B.done=true;B.ms=milestones();const p=me();if(B.score>p.blitz){p.blitz=B.score;save();}if(B.score>=10)award("blitz10");if(B.score>=20)award("blitz20");go("blitz");}
/* ---------- CHEAT SHEET ---------- */
function sheet(){return `<div class="ltop"><button class="x g" data-tab="dive" aria-label="${tr("Back")}">‹</button><span class="t">${tr("Every key number, one scroll")}</span></div><h1 class="h1">${tr("{c} cheat sheet",{c:CUR.name})}</h1>
  <div class="sheetg">${CH.map(c=>`<h3>${c.icon} ${esc(c.title)}</h3><div class="nums">${c.numbers.map(numCard).join("")}</div>`).join("")}
  <h3>🔤 ${tr("Acronyms")}</h3><div class="nums">${[["LMC",tr("Loss of Motor Control ('samba')")],["BO",tr("Blackout")],["SAFE",tr("Surface · Airways · Facial Equipment off")],["BTT",tr("Blow · Tap · Talk")],["STA",tr("Static apnea")],["DYN · DYNB · DNF",tr("Dynamic: monofin · bifins · no fins")],["FIM",tr("Free immersion")],["CWT · CWTB · CNF",tr("Constant weight: monofin · bifins · no fins")],["VWT · NLT",tr("Variable weight · No limits")],["BTV · VTO",tr("Hands-free equalization")],["DCI · DCS",tr("Decompression illness · sickness")]].concat(CUR.acr).map(n=>`<div class="num g"><b style="font-size:16px">${n[0]}</b><span>${n[1]}</span></div>`).join("")}</div></div>`;}
/* ---------- language ---------- */
function langBtns(){return Lang.list.map(l=>`<button class="press ${l===LANG?"on":""}" data-act="lang" data-arg="${l}" aria-pressed="${l===LANG}"><span>${Lang.flags[l]}</span>${Lang.names[l]}</button>`).join("");}
function langCard(){return `<div class="g langc"><b>🌐 ${tr("Language")}</b><div class="langs">${langBtns()}</div></div>`;}
function langRow(){return `<div class="langs langw">${langBtns()}</div>`;}
/* the podcast episodes exist in English only for now */
function podLangNote(){return LANG==="en"?"":`<p class="note" style="margin:0 2px 12px">🇬🇧 ${tr("The podcast episodes are in English for now.")}</p>`;}
/* ---------- ME ---------- */
/* Me is split into 4 tabs so it no longer scrolls forever. The tab stays picked while the app is open */
const METABS=[["progress","📈",tr("Progress")],["trophies","🏆",tr("Trophies")],["buddies","🤝",tr("Buddies")],["settings","⚙️",tr("Settings")]];
let meTab="progress";
function meView(arg){
  if(arg&&METABS.some(t=>t[0]===arg)) meTab=arg;
  const p=me(), r=rankOf(cOf(p)), be=bestExam(p), nb=Object.keys(p.badges).length;
  const ps=Object.entries(mem.players).map(([id,x])=>({id,x})).sort((a,b)=>(cOf(b.x).lvl-cOf(a.x).lvl)||(cOf(b.x).xp-cOf(a.x).xp));
  const qv=Object.values(p.q||{}), na=qv.reduce((a,x)=>a+x.n,0), nok=qv.reduce((a,x)=>a+x.ok,0), sk=liveStreak(p);
  const stat=(e,v,l)=>`<div class="g"><em>${e}</em><b>${v}</b><small>${l}</small></div>`;
  const T={
  progress:()=>`<div class="mst m6">${stat("🔥",sk,tr("Day streak"))}${stat("⭐",be==null?"–":be+"%",tr("Best exam"))}${stat("⚡",p.blitz,tr("Blitz best"))}${stat("✍️",na.toLocaleString(LANG),tr("Answered"))}${stat("🎯",na?Math.round(100*nok/na)+"%":"–",tr("Accuracy"))}${stat("🫧",`${totalM(p)}/${ALLQ.length}`,tr("Mastered"))}</div>
  <h2 class="sec">${tr("Your journey")}</h2>${journey(p)}
  <details class="mdl g"><summary><span><b>${tr("All levels")}</b><small>${tr("Level")} ${r.lv} · ${esc(r.name)}</small></span><i class="cv"></i></summary>
  <ol class="lad">${r.RS.map((x,k)=>`<li class="${k<r.i?"done":k===r.i?"on":"lock"}">${rImg(CUR,k)}<span class="lt2"><b>${tr("Level")} ${r.b+k+1} · ${x[0]}</b><small>${needTxt(k,r.N)}</small></span><em>${k<r.i?"✓":k===r.i?tr("You"):"🔒"}</em></li>`).join("")}</ol>
  <p class="note lnote">${tr("A stop is complete once every question of that chapter has been answered right: retry the ones you miss. XP keeps counting for the buddy board, but only stops and the exam raise your level.")}</p></details>`,
  trophies:()=>`<div class="g troom"><span><b>${tr("Your Trophy Room")}</b><small>${tr("{a} of {b} unlocked",{a:nb,b:BADGES.length})}</small></span><img src="img/tro/book.webp" alt=""></div>
  ${BGROUPS.map(([gt,ids])=>`<h3 class="bgh">${gt} · ${ids.filter(id=>p.badges[id]).length}/${ids.length}</h3><div class="badges">${BADGES.filter(b=>ids.includes(b[0])).map(([id,e,n,d])=>`<div class="bd g ${p.badges[id]?"":"lock"}">${TIMG(id).replace('data-e=""',`data-e="${e}"`)}<b>${n}</b><span>${d}</span></div>`).join("")}</div>`).join("")}`,
  buddies:()=>`<h2 class="sec">${tr("Buddy board")} · ${CUR.name}</h2>
  <div class="plist">${ps.map((o,i)=>`<button class="g pl press ${o.id===mem.cur?"me":""}" data-act="pick" data-arg="${o.id}"><span class="rkn">${["🥇","🥈","🥉"][i]||i+1}</span>${av(o.x)}<span class="tx"><b>${esc(o.x.name)}</b><span>${(r=>`${r.e} ${tr("Lv")} ${r.lv}`)(rankOf(cOf(o.x)))} · ${cOf(o.x).xp.toLocaleString(LANG)} XP · ${num(depthOf(o.x))} m · 🔥${liveStreak(o.x)}</span></span></button>`).join("")}</div>
  <button class="btn gl" style="margin-top:12px" data-go="who">+ ${tr("Add a diver on this phone")}</button>
  <div class="g" style="padding:18px;margin-top:12px"><b>${tr("Buddy on another phone?")}</b><p class="sub" style="font-size:14px;margin:4px 0 0">${tr("Finish a mock exam and tap “Challenge a buddy”. They get the exact same 30 questions and see your score at the end.")}</p></div>`,
  settings:()=>`${modeBar(p)}${hardSw()}
  <button class="g lbtn press mpod" data-go="pods"><span class="e">🎧</span><span class="mpt"><b>${tr("Podcast")} · ${CUR.name}</b><span>${tr("Every chapter as audio + oral quizzes")}</span></span><span class="mch">›</span></button>
  ${langCard()}${installCard()}${remCard()}${Voice.privacyCard()}
  <button class="btn gl" style="margin-top:22px;min-height:50px;font-size:15px" data-act="reset">${tr("Reset my progress")}</button>
  <p class="note">${tr("Progress, XP and badges are saved on this device only, separately for each course. Reset only clears your {c} progress.",{c:CUR.name})}</p>`};
  return `<div class="meh"><span></span><b>${tr("Me")}</b><span></span></div>
  <div class="mep"><span class="mav">${av(p,64)}</span><span class="mpn"><b>${esc(p.name)}</b><small>${tp(nb,"{n} badge","{n} badges")} · ${CUR.full}</small></span><img class="mduck" src="img/duck.webp" alt=""></div>
  <div class="lvc"><div class="lvi">${rImg(CUR,r.i)}</div><div class="lt"><small>${tr("Level {a} of {b}",{a:r.lv,b:RANKS.length+RANKS3.length})} · ${CUR.k.toUpperCase()}</small><b>${r.name}</b>
    ${r.nx==null?"":r.exam?`<div class="pips ex"><i class="on"></i></div>`:`<div class="pips">${Array.from({length:r.need},(_,k)=>`<i class="${k<r.n?"on":""}"></i>`).join("")}</div>`}
    <span>${r.next}</span></div></div>
  <div class="xpl"><span>✦ ${tr("<b>{n} XP</b> earned",{n:p.xp.toLocaleString(LANG)})}</span><span>${tr("{a}/{b} stops complete",{a:r.n,b:r.N})}</span></div>
  <div class="mtabs g" role="tablist">${METABS.map(([k,e,l])=>`<button class="press ${meTab===k?"on":""}" role="tab" aria-selected="${meTab===k}" data-act="metab" data-arg="${k}"><span class="e">${e}</span><span class="l">${l}</span></button>`).join("")}</div>
  <div class="mpane">${T[meTab]()}</div>`;
}

/* ---------- journey: AIDA2 → graduation → AIDA3 → diploma ---------- */
function journey(p){const c2=CRS.aida2,c3=CRS.aida3,r2=rankOf(p.cs.aida2,c2),r3=rankOf(p.cs.aida3,c3),g2=p.grad.aida2,g3=p.grad.aida3,u3=unlocked(p,"aida3");
  const crs=(c,r,on,lock)=>`<button class="jc g press ${on?"on":""} ${lock?"lock":""}" data-act="setcourse" data-arg="${c.k}"><img src="img/ch/art/${c.k}-intro.webp" alt=""><span class="t"><small>${c.k.toUpperCase()} · ${tr("levels {a}–{b}",{a:r.b+1,b:r.b+r.RS.length})}</small><b>${c.full}</b>${lock?`<span>🔒 ${tr("Pass the AIDA2 exam to unlock")}</span>`:`<span>${r.e} ${tr("Level")} ${r.lv} · ${r.name} · ${tr("{a}/{b} stops",{a:r.n,b:r.N})}</span><i><u style="width:${Math.max(3,100*r.n/r.N)}%"></u></i>`}</span><em>${on?tr("Now"):lock?"":tr("Switch")+" ›"}</em></button>`;
  const grad=(k,g,label)=>g?`<button class="jg done press" data-go="diploma" data-arg="${k}"><span class="jd">🎓</span><span class="t"><b>${label}</b><small>${g.legacy?tr("Unlocked"):new Date(g.d).toLocaleDateString(LANG)}${g.s?` · ${Math.round(100*g.s/g.t)}%`:""} · ${tr("see your diploma")} ›</small></span></button>`:`<div class="jg"><span class="jd">🎓</span><span class="t"><b>${label}</b><small>${k==="aida2"?tr("Pass the AIDA2 mock exam: diploma + AIDA3 unlocks"):tr("Pass the AIDA3 mock exam: your second diploma")}</small></span></div>`;
  return `<div class="jny">${crs(c2,r2,CUR.k==="aida2",false)}${grad("aida2",g2,tr("AIDA2 graduation"))}${crs(c3,r3,CUR.k==="aida3",!u3)}${grad("aida3",g3,tr("AIDA3 graduation"))}</div>`;}
function gradCard(k){const c=CRS[k];return `<div class="gradc"><span class="cap">🎓</span><small>${tr("Graduated!")}</small><b>${tr("{c} complete",{c:c.full})}</b><span>${k==="aida2"?tr("AIDA3 is now unlocked: levels 8 to 14 await."):tr("Your second diploma. Legend!")}</span><button class="btn y" data-go="diploma" data-arg="${k}">${tr("See your diploma")}</button></div>`;}
function unlock(a){const p=me(),first=a&&a.first;
  return `<div class="ltop"><button class="x g" data-tab="dive" aria-label="${tr("Back")}">‹</button><span class="t">${tr("AIDA3 Advanced")}</span></div>
  <div class="unl g"><img src="img/ch/art/aida3-intro.webp" alt=""><span class="spill">🔒 ${tr("Locked")}</span><h1 class="h1">${tr("Graduate AIDA2 first")}</h1>
  <p class="sub">${tr("AIDA3 builds on everything in AIDA2. Pass the AIDA2 mock exam ({n} questions, {m} min, 75% to pass) to graduate: you get your diploma and AIDA3 opens, starting at level 8.",{n:EXAM_N,m:EXAM_MIN})}</p>
  <p class="sub" style="font-size:14px">${tr("Already AIDA2 certified? Take the exam right now and skip ahead.")}</p>
  <div style="display:grid;gap:10px;margin-top:14px"><button class="btn y" data-act="gradexam">🎓 ${tr("Take the graduation exam")}</button><button class="btn gl" data-act="pickcourse" data-arg="aida2${first?":first":""}">${tr("Start with AIDA2")}</button></div></div>`;}
function diploma(k){const p=me(),c=CRS[k]||CRS.aida2,g=p.grad[c.k];if(!g)return unlock();const r=rankOf(p.cs[c.k],c);
  return `<div class="ltop"><button class="x g" data-tab="me" aria-label="${tr("Back")}">‹</button><span class="t">${tr("Diploma")}</span></div>
  <div class="dip"><div class="dpi"><img src="img/hd/duck.webp" alt=""><small>Ducky Dive</small><span class="dcap">🎓</span>
    <p>${tr("This certifies that")}</p><b class="dn">${esc(p.name)}</b><p>${tr("graduated the theory of the")}</p><b class="dc">${c.full}</b><em>${k.toUpperCase()} · ${c.maxd} m</em>
    <div class="dr2"><span><small>${tr("Date")}</small>${new Date(g.d).toLocaleDateString(LANG)}</span>${g.s?`<span><small>${tr("Exam")}</small>${Math.round(100*g.s/g.t)}%</span>`:""}<span><small>${tr("Level")}</small>${r.lv} · ${r.name}</span></div>
    <i>${tr("Study companion diploma. Not an AIDA certification.")}</i></div></div>
  <div style="display:grid;gap:10px;margin-top:16px"><button class="btn y" data-act="sharedip" data-arg="${c.k}">${tr("Share")}</button>${k==="aida2"?`<button class="btn gl" data-act="setcourse" data-arg="aida3">${tr("Go to AIDA3")} ›</button>`:""}</div>`;}
/* ---------- podcast ---------- */
const PODK="aida-pod";let PS={};try{PS=JSON.parse(localStorage.getItem(PODK)||"{}")||{};}catch(e){PS={};}
const podSave=()=>{try{localStorage.setItem(PODK,JSON.stringify(PS));}catch(e){}};
const PD=()=>window.POD||{};
const podId=(k,cid,t)=>`${k}-${cid}-${t}`;
const mins=s=>Math.max(1,Math.round(s/60))+" min";
const mmss=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");};
function podList(k){const c=CRS[k];return c.CH.flatMap(ch=>["lesson","quiz"].map(t=>podId(k,ch.id,t))).filter(id=>PD()[id]);}
function podInfo(id){const m=id.match(/^(aida\d)-(.+)-(lesson|quiz)$/);if(!m)return null;const c=CRS[m[1]],i=c.CH.findIndex(x=>x.id===m[2]),ch=c.CH[i];
  return {k:m[1],ch,i,t:m[3],title:(m[3]==="quiz"?tr("Oral quiz")+" · ":"")+ch.title,sub:`${c.name} · ${tr("Chapter {n}",{n:i+1})}`+(m[3]==="quiz"?` · ${tp(ch.qs.length,"{n} question","{n} questions")}`:"")};}
function podBtn(id,emo,lab,sub){const d=PD()[id];if(!d)return "";const st=PS[id]||{},pct=st.done?100:Math.round(100*(st.t||0)/d);
  return `<button class="g lbtn press ${PO.id===id?"on":""}" data-act="pod" data-arg="${id}"><span class="e">${emo}</span><b>${lab}</b><span>${st.done?"✓ "+tr("listened")+" · ":pct>2?mmss(st.t)+" / ":""}${mins(d)}${sub?" · "+sub:""}</span><span class="bar"><i style="width:${pct}%"></i></span></button>`;}
function listenCard(c,i){const L=podId(CUR.k,c.id,"lesson"),Qz=podId(CUR.k,c.id,"quiz");if(!PD()[L]&&!PD()[Qz])return "";
  return `<h2 class="sec">${tr("Listen")}</h2><div class="listen">${podBtn(L,"🎧",tr("Audio lesson"),"")}${podBtn(Qz,"🗣️",tr("Oral quiz"),c.qs.length+" q")}</div><button class="podall" data-go="pods">${tr("All episodes")} ›</button>`;}
function podHdr(c){const L=podId(CUR.k,c.id,"lesson"),Qz=podId(CUR.k,c.id,"quiz");if(!PD()[L]&&!PD()[Qz])return "";const on=PO.id===L||PO.id===Qz;
  return `<button class="hp g ${on?"on":""}" data-act="podmenu" data-arg="${c.id}" aria-label="${tr("Listen to this chapter")}">🎧</button>`;}
function podMenu(cid){const c=CH.find(x=>x.id===cid);if(!c)return;const L=podId(CUR.k,c.id,"lesson"),Qz=podId(CUR.k,c.id,"quiz");
  const d=document.createElement("div");d.className="psheet";
  d.innerHTML=`<div class="pin g"><div class="ph"><b>${tr("Listen to this chapter")}</b><button class="px" aria-label="${tr("Close")}">✕</button></div>${podLangNote()}<div class="listen">${podBtn(L,"🎧",tr("Audio lesson"),"")}${podBtn(Qz,"🗣️",tr("Oral quiz"),c.qs.length+" q")}</div><button class="podall" data-all>${tr("All episodes")} ›</button></div>`;
  const close=()=>{d.classList.add("out");setTimeout(()=>d.remove(),180);};
  d.onclick=e=>{const t=e.target;if(t===d||t.closest(".px")){close();return;}const b=t.closest("[data-act=pod]");if(b){podPlay(b.dataset.arg);close();return;}if(t.closest("[data-all]")){close();go("pods");}};
  document.body.appendChild(d);haptic(8);}
function pods(){const n=podList(CUR.k).length;
  return `<div class="ltop"><button class="x g" data-tab="dive" aria-label="${tr("Back")}">‹</button><span class="t">${tr("Podcast")} · ${CUR.name}</span><span></span></div>
  <div class="lhd2"><div class="lt"><span class="spill">🎧 ${tr("Podcast")}</span><h1 class="h1">${tr("Listen &amp; learn")}</h1></div><span class="la"><img src="img/hd/podcast-duck.webp" alt=""></span></div>
  <p class="sub" style="margin:0 2px 14px">${tr("Each chapter has an audio lesson and an oral quiz: you hear the question and 4 answers, get 5 seconds to answer out loud, then the correct answer. Keeps playing with the screen locked, and goes on to the next episode by itself.")}</p>${podLangNote()}
  ${n?"":`<p class="note">${tr("Audio for {c} is coming soon.",{c:CUR.name})}</p>`}
  ${podOffCard()}
  <div class="pods">${CH.map((c,i)=>{const L=podId(CUR.k,c.id,"lesson"),Qz=podId(CUR.k,c.id,"quiz");if(!PD()[L]&&!PD()[Qz])return "";
    return `<div class="row"><div class="ch g"><b>${i+1}. ${esc(c.title)}</b><span>${[L,Qz].filter(x=>PD()[x]).map(x=>mins(PD()[x])).join(" + ")}${POFF.has(L)?" · ✓ "+tr("offline"):""}</span></div>${podBtn(L,"🎧",tr("Lesson"),"").replace(/<span>[^<]*<\/span><span class="bar">/,'<span class="bar">')}${podBtn(Qz,"🗣️",tr("Quiz"),"").replace(/<span>[^<]*<\/span><span class="bar">/,'<span class="bar">')}</div>`;}).join("")}</div>
  <p class="note">${tr("Without a download, audio needs a connection. Voices are generated by AI.")}</p>`;}
/* ---------- podcast offline downloads ---------- */
const PODC="ducky-pods",PODMB={aida2:63,aida3:99},POFF=new Set(),PDL={k:null,n:0,of:0,err:0};
const podUrl=id=>`audio/${id}.mp3`;
(async()=>{try{if(!window.caches)return;const c=await caches.open(PODC);(await c.keys()).forEach(r=>{const m=r.url.match(/audio\/([^/?]+)\.mp3/);if(m)POFF.add(m[1]);});if(view&&view.name==="pods")render();}catch(e){}})();
function podSaved(k){const L=podList(k);return L.length&&L.every(id=>POFF.has(id));}
async function podDownload(k){if(PDL.k||!window.caches)return;const L=podList(k).filter(id=>!POFF.has(id));if(!L.length)return;
  try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist();}catch(e){}
  Object.assign(PDL,{k,n:0,of:L.length,err:0});if(view.name==="pods")render();const c=await caches.open(PODC);
  for(const id of L){try{const r=await fetch(podUrl(id),{cache:"no-store"});if(!r.ok)throw 0;await c.put(podUrl(id),r);POFF.add(id);}catch(e){PDL.err++;}
    PDL.n++;const el=$("#pdlp");if(el)el.textContent=tr("Downloading {a} of {b}…",{a:PDL.n,b:PDL.of});const b=$("#pdlb");if(b)b.style.width=Math.round(100*PDL.n/PDL.of)+"%";}
  const err=PDL.err;PDL.k=null;toast(err?"⚠️ "+tp(err,"{n} episode failed. Tap Download again.","{n} episodes failed. Tap Download again."):"✓ "+tr("Podcast saved for offline"));if(view.name==="pods")render();}
async function podRemove(k){try{const c=await caches.open(PODC);for(const id of podList(k)){await c.delete(podUrl(id));POFF.delete(id);}}catch(e){}toast(tr("Offline podcast removed"));if(view.name==="pods")render();}
function podOffCard(){const k=CUR.k,L=podList(k);if(!L.length||!window.caches)return "";const have=L.filter(id=>POFF.has(id)).length;
  if(PDL.k===k)return `<div class="g pdl"><b>⬇️ ${tr("Saving for offline")}</b><span id="pdlp">${tr("Downloading {a} of {b}…",{a:PDL.n,b:PDL.of})}</span><span class="bar"><i id="pdlb" style="width:${Math.round(100*PDL.n/PDL.of)}%"></i></span></div>`;
  if(have===L.length)return `<div class="g pdl"><b>✓ ${tr("Available offline")}</b><span>${tr("All {n} episodes are on this phone (~{mb} MB).",{n:L.length,mb:PODMB[k]||"?"})}</span><button class="btn gl" data-act="podrm" data-arg="${k}">${tr("Remove download")}</button></div>`;
  return `<div class="g pdl"><b>${tr("Listen without a connection")}</b><span>${have?tr("{a} of {b} episodes saved.",{a:have,b:L.length})+" ":""}${tr("Download all {n} episodes once (~{mb} MB, best on Wi-Fi).",{n:L.length,mb:PODMB[k]||"?"})}</span><button class="btn y" data-act="poddl" data-arg="${k}">⬇️ ${tr("Download for offline")}</button></div>`;}
const PO={id:null};const AU=()=>$("#pod");
function podPlay(id){const a=AU(),inf=podInfo(id);if(!inf)return;
  if(PO.id===id){a.paused?a.play().catch(()=>{}):a.pause();return;}
  PO.id=id;a.src=`audio/${id}.mp3`;a.playbackRate=PS.rate||1;const st=PS[id]||{};
  const start=st.done?0:(st.t||0);a.currentTime=0;
  const go2=()=>{if(start>3)try{a.currentTime=Math.max(0,start-2);}catch(e){}a.removeEventListener("loadedmetadata",go2);};a.addEventListener("loadedmetadata",go2);
  a.play().catch(()=>{});document.body.classList.add("haspod");podBar();
  if("mediaSession" in navigator){try{navigator.mediaSession.metadata=new MediaMetadata({title:inf.title,artist:inf.sub,album:"Ducky Dive",artwork:[{src:"icon-512.png",sizes:"512x512",type:"image/png"}]});}catch(e){}}
  if(["lesson","pods"].includes(view.name))render();}
function podBar(){const b=$("#podbar"),a=AU();if(!PO.id){b.hidden=true;document.body.classList.remove("haspod");return;}const inf=podInfo(PO.id);b.hidden=false;
  const d=a.duration||PD()[PO.id]||0;
  b.innerHTML=`<div class="r1"><div class="tt"><b>${esc(inf.title)}</b><span>${esc(inf.sub)} · <span id="pcur">${mmss(a.currentTime)}</span> / ${mmss(d)}</span></div><button class="x" data-p="close" aria-label="${tr("Close player")}">✕</button></div>
  <div class="r2"><button data-p="back" aria-label="${tr("Back 15 seconds")}">−15</button><button class="pp" data-p="pp" aria-label="${a.paused?tr("Play"):tr("Pause")}">${a.paused?"▶":"❚❚"}</button><button data-p="fwd" aria-label="${tr("Forward 15 seconds")}">+15</button><input type="range" id="pseek" min="0" max="${Math.max(1,Math.floor(d))}" value="${Math.floor(a.currentTime||0)}" aria-label="${tr("Seek")}"></div><div class="r3">${[1,1.2,1.5].map(v=>`<button class="sp ${(PS.rate||1)===v?"on":""}" data-p="rate" data-v="${v}">${v.toFixed(1)}×</button>`).join("")}</div>`;
  b.querySelectorAll("[data-p]").forEach(x=>x.onclick=()=>{const k=x.dataset.p;
    if(k==="pp")a.paused?a.play().catch(()=>{}):a.pause();
    if(k==="back")a.currentTime=Math.max(0,a.currentTime-15);
    if(k==="fwd")a.currentTime=Math.min((a.duration||1e9)-1,a.currentTime+15);
    if(k==="rate"){PS.rate=+x.dataset.v||1;a.playbackRate=PS.rate;podSave();podBar();}
    if(k==="close"){a.pause();podPos();PO.id=null;podBar();if(["lesson","pods"].includes(view.name))render();}});
  const sk=$("#pseek");sk.oninput=()=>{a.currentTime=+sk.value;$("#pcur").textContent=mmss(+sk.value);};}
function podPos(){if(!PO.id)return;const a=AU();PS[PO.id]=Object.assign(PS[PO.id]||{},{t:Math.floor(a.currentTime||0)});podSave();}
(function(){const a=AU();let last=0;
  a.addEventListener("timeupdate",()=>{const sk=$("#pseek"),pc=$("#pcur");if(sk&&document.activeElement!==sk){sk.value=Math.floor(a.currentTime);if(pc)pc.textContent=mmss(a.currentTime);}
    if(Date.now()-last>5000){last=Date.now();podPos();}});
  a.addEventListener("play",podBar);a.addEventListener("pause",()=>{podPos();podBar();});
  // iOS app: a notification read aloud / call pauses the lesson; resume it when the interruption ends
  let tu=0,wasOn=false;a.addEventListener("timeupdate",()=>{if(!a.paused)tu=Date.now();});
  if(window.Native&&Native.onAudio)Native.onAudio(e=>{if(!e)return;if(e.phase==="began"){wasOn=!!PO.id&&Date.now()-tu<2000;if(wasOn&&!a.paused)a.pause();}
    else if(wasOn&&e.resume!==false){wasOn=false;setTimeout(()=>{if(PO.id&&a.paused)a.play().catch(()=>{});},400);}});
  try{if(navigator.audioSession)navigator.audioSession.type="playback";}catch(e){}
  a.addEventListener("loadedmetadata",podBar);
  a.addEventListener("ended",()=>{const id=PO.id;if(!id)return;PS[id]={t:0,done:1};podSave();const inf=podInfo(id),L=podList(inf.k),nx=L[L.indexOf(id)+1];
    if(nx){PO.id=null;podPlay(nx);}else{PO.id=null;podBar();}if(["lesson","pods"].includes(view.name))render();});
  if("mediaSession" in navigator){const ms=navigator.mediaSession;try{ms.setActionHandler("play",()=>a.play());ms.setActionHandler("pause",()=>a.pause());
    ms.setActionHandler("seekbackward",()=>a.currentTime=Math.max(0,a.currentTime-15));ms.setActionHandler("seekforward",()=>a.currentTime=a.currentTime+15);}catch(e){}}
})();

/* ---------- events ---------- */
/* ---------- swipe right = back ---------- */
function backBtn(){if(document.querySelector(".zoom"))return null;
  if(view.name==="exam"&&E&&!E.done)return null; if(view.name==="trun")return null; if(view.name==="blitz"&&B&&!B.done)return null;
  const b=document.querySelector("#app .ltop .x, #app .fh .x"); if(b)return b;
  return view.name!=="dive"&&view.name!=="who"&&me()?"dive":null;}
(function(){let sx=0,sy=0,dx=0,on=false,lock=0,tgt=null;const app=()=>$("#app"),W=()=>innerWidth;
  const hint=document.createElement("div");hint.className="swb";hint.textContent="‹";document.body.appendChild(hint);
  const reset=anim=>{const a=app();a.style.transition=anim?"transform .25s cubic-bezier(.3,1.2,.5,1)":"";a.style.transform="";hint.style.opacity=0;hint.style.transform="translate(-30px,-50%)";};
  addEventListener("touchstart",e=>{on=false;lock=0;if(e.touches.length!==1)return;const t=e.target;
    if(t.closest&&t.closest("input,textarea,select,.ifig,.podbar,.zoom,.chips,.toast"))return;
    tgt=backBtn();if(!tgt)return;sx=e.touches[0].clientX;sy=e.touches[0].clientY;dx=0;on=true;},{passive:true});
  addEventListener("touchmove",e=>{if(!on)return;const x=e.touches[0].clientX-sx,y=e.touches[0].clientY-sy;
    if(!lock){if(Math.abs(x)<10&&Math.abs(y)<10)return;lock=(x>0&&Math.abs(x)>Math.abs(y)*1.4)?1:-1;if(lock<0){on=false;return;}app().style.transition="none";}
    dx=Math.max(0,x);const a=app();a.style.transform=`translateX(${dx*.55}px)`;
    const k=Math.min(1,dx/(W()*.28));hint.style.opacity=k;hint.style.transform=`translate(${-30+k*46}px,-50%) scale(${.7+.3*k})`;hint.classList.toggle("arm",k>=1);},{passive:true});
  const end=()=>{if(!on)return;on=false;if(lock!==1)return;
    if(dx>=W()*.28){haptic(10);const a=app();a.style.transition="transform .18s ease-in,opacity .18s";a.style.transform=`translateX(${W()*.5}px)`;a.style.opacity=".3";
      setTimeout(()=>{a.style.transition="";a.style.transform="";a.style.opacity="";hint.style.opacity=0;
        if(typeof tgt==="string")go(tgt);else tgt&&tgt.click();},170);}
    else reset(true);};
  addEventListener("touchend",end,{passive:true});addEventListener("touchcancel",()=>{if(on){on=false;reset(true);}},{passive:true});
})();
function bind(){
  document.querySelectorAll("[data-go]").forEach(el=>el.onclick=()=>{const g=el.dataset.go;if(g==="quiz")Q=null;haptic(8);go(g,el.dataset.arg);});
  document.querySelectorAll("[data-tab]").forEach(el=>el.onclick=()=>{const t=el.dataset.tab;haptic(8);if(t==="exam"&&E&&E.done)E=null;if(t==="blitz")B=null;go(t==="me"?"meView":t);});
  document.querySelectorAll("[data-act]").forEach(el=>el.onclick=()=>act(el.dataset.act,el.dataset.arg));
  document.querySelectorAll("[data-tact]").forEach(el=>el.onclick=()=>{haptic(8);Train.act(el.dataset.tact,el.dataset.arg);});
  document.querySelectorAll("[data-vact]").forEach(el=>el.onclick=()=>{haptic(8);Voice.act(el.dataset.vact);});
  if(view.name==="explain")Voice.bind();
  document.querySelectorAll("[data-wact]").forEach(el=>el.onclick=()=>{haptic(8);Written.act(el.dataset.wact,el.dataset.arg);});
  if(view.name==="written")Written.bind();
  document.querySelectorAll("[data-fig]").forEach(el=>el.onclick=()=>zoomFig(el.dataset.fig));
  document.querySelectorAll("[data-ifig]").forEach(el=>{const f=(window.IFIGS||{})[el.dataset.ifig];if(f)try{f.init(el.querySelector(".ifb"),CUR.k);}catch(e){console.error(e);}});
  const f=$("#nf"); if(f) f.onsubmit=e=>{e.preventDefault();const v=$("#nm").value.trim();if(!v)return toast(tr("Type a name first"));newPlayer(v);toast(tr("Welcome aboard, {n}",{n:esc(v)})+" 🤿");go("courses",{first:1});};
  keyh=null;
  if(view.name==="quiz") keyh=k=>{const it=Q&&Q.list[Q.i];if(!it)return;const n=ki(k);if(n!=null&&it.pick===null)answer(n);else if(k==="Enter"&&it.pick!==null)nextQ();};
  if(view.name==="exam"&&E&&!E.done){keyh=k=>{const n=ki(k);if(n!=null)act("eans",n);else if(k==="ArrowRight"||k==="Enter")act("enext");else if(k==="ArrowLeft")act("eprev");};runTimer();}
  if(view.name==="blitz"&&B&&!B.done) keyh=k=>{const n=ki(k);if(n!=null)blitzAns(n);};
}
const ki=k=>({"1":0,"2":1,"3":2,"4":3,a:0,b:1,c:2,d:3})[String(k).toLowerCase()] ?? null;
document.addEventListener("keydown",e=>{if(e.target.tagName==="INPUT")return;if(keyh)keyh(e.key);});
function runTimer(){clearInterval(timer);timer=setInterval(()=>{const tm=$("#tm");
  if(view.name==="exam"&&E&&!E.done){const l=E.end-Date.now();if(tm){tm.textContent=fmt(Math.max(0,l));tm.classList.toggle("low",l<120000);}if(l<=0){clearInterval(timer);toast("⏱ "+tr("Time's up!"));submitExam(true);}}
  else if(view.name==="blitz"&&B&&!B.done){const l=B.end-Date.now();if(tm)tm.textContent=Math.ceil(Math.max(0,l)/1000)+"s";const bb=$("#bb");if(bb)bb.style.width=Math.max(0,l)/(BLITZ_S*1000)*100+"%";if(l<=0){clearInterval(timer);endBlitz();}}
  else clearInterval(timer);},250);}
async function share(){const url=chalURL({n:me().name,s:E.score,t:E.list.length,seed:E.seed,k:CUR.k});const text=tr("I scored {s} on the {c} mock exam 🤿 Same 30 questions. Can you beat me?",{s:E.score+"/"+E.list.length,c:CUR.name});award("buddy");
  try{if(navigator.share){await navigator.share({title:tr("{c} challenge",{c:CUR.name}),text,url});return;}}catch(e){if(e&&e.name==="AbortError")return;}
  try{await navigator.clipboard.writeText(text+" "+url);toast("📋 "+tr("Challenge link copied"));}catch(e){toast(tr("Couldn't copy the link here"));}}
function act(a,arg){const p=me();switch(a){
  case "pod":podPlay(arg);break;
  case "poddl":podDownload(arg);break;
  case "podrm":podRemove(arg);break;
  case "podmenu":podMenu(arg);break;
  case "fs":fsI=(fsI+1)%FS.length;try{localStorage.setItem("dd.fs",fsI);}catch(e){}applyFS();toast(tr("Text size:")+" "+[tr("normal"),tr("large"),tr("extra large")][fsI]);break;
  case "ans":answer(+arg);break;
  case "nextq":nextQ();break;
  case "quitq":{const c=Q&&Q.ch, pt=Q&&Q.part;Q=null;pt?go("part",pt.cid+":"+pt.k):c?go("lesson",c):go("dive");break;}
  case "retrymiss":{const m=Q.list.filter(x=>x.order[x.pick]!==0).map(x=>x.q);Q={arg:"retry",title:tr("Retry"),items:m,list:m.map(q=>prep(q)),i:0,score:0,streak:0,best:0,xp:0,done:false,ch:Q.ch};go("quiz","retry");break;}
  case "pick":mem.cur=arg;useCourse(me().course);save();go("dive");break;
  case "reset":if(confirm2("reset",tr("Tap reset again to confirm"))){Object.assign(p,{q:{},exams:[],blitz:0,xp:0,badges:{},mast:{},parts:{},lvl:0});save();toast(tr("Back to the surface"));go("dive");}break;
  case "startexam":startExam();go("exam");break;
  case "metab":meTab=arg;haptic(8);render();break;
  case "hard":setHard(!HARDON);Q=null;toast(HARDON?"🔥 "+tr("Hard answers <b>on</b>"):tr("Hard answers <b>off</b>"));render();break;
  case "eans":E.list[E.i].pick=+arg;haptic(10);render();setTimeout(()=>{if(E&&!E.done&&E.i+1<E.list.length){E.i++;render();}},220);break;
  case "enext":if(E.i+1<E.list.length){E.i++;render();}break;
  case "eprev":if(E.i>0){E.i--;render();}break;
  case "ejump":E.i=+arg;render();break;
  case "esubmit":submitExam();break;
  case "quitexam":if(confirm2("quit",tr("Tap ✕ again to abandon the exam"))){E=null;go("exam");}break;
  case "sharechal":share();break;
  case "takechal":{const c=CHAL;if(c.k&&!unlocked(p,c.k)){go("unlock");break;}CHAL=null;if(c.k&&CRS[c.k]&&p.course!==c.k){p.course=c.k;useCourse(c.k);save();}history.replaceState(null,"",location.pathname+location.search);startExam(c.seed,c);go("exam");break;}
  case "dropchal":CHAL=null;history.replaceState(null,"",location.pathname+location.search);go("dive");break;
  case "startblitz":startBlitz();break;
  case "bans":blitzAns(+arg);break;
  case "quitblitz":if(B&&!B.done&&!confirm2("quitb",tr("Tap ✕ again to abandon the blitz")))break;clearInterval(timer);B=null;go("blitz");break;
  case "crsmenu":{const d=document.createElement("div");d.className="psheet";
    d.innerHTML=`<div class="pin g"><div class="ph"><b>${tr("Which course?")}</b><button class="px" aria-label="${tr("Close")}">✕</button></div><div class="cpick">${Object.values(CRS).map(c=>`<button class="g press ${p.course===c.k?"on":""}" data-c="${c.k}"><span class="de">${c.icon}</span><span class="dt"><b>${c.full}</b><small>${unlocked(p,c.k)?`${c.maxd} m · ${tp(c.CH.length,"{n} stop","{n} stops")} · ${tr("own progress")}`:"🔒 "+tr("Pass the AIDA2 exam to unlock")}</small></span>${p.course===c.k?'<span class="ok">✓</span>':unlocked(p,c.k)?"":'<span class="ok">🔒</span>'}</button>`).join("")}</div></div>`;
    const close=()=>{d.classList.add("out");setTimeout(()=>d.remove(),180);};
    d.onclick=e=>{const t=e.target;if(t===d||t.closest(".px")){close();return;}const b=t.closest("[data-c]");if(b){close();act("setcourse",b.dataset.c);}};
    document.body.appendChild(d);haptic(8);break;}
  case "setcourse":if(!unlocked(p,arg)){go("unlock");break;}if(p.course!==arg){p.course=arg;useCourse(arg);save();Q=null;E=null;B=null;haptic(10);toast(`${CUR.icon} ${tr("Switched to")} <b>${CUR.full}</b>`);}go("dive");break;
  case "pickcourse":{const [k,f]=String(arg).split(":");if(!unlocked(p,k)){go("unlock",{first:!!f});break;}p.course=k;useCourse(k);save();Q=null;E=null;B=null;if(f)go("modes",{first:1});else{toast(`${CUR.icon} ${tr("Course set")} · <b>${CUR.full}</b>`);go("dive");}break;}
  case "gradexam":p.course="aida2";useCourse("aida2");save();Q=null;E=null;B=null;startExam();go("exam");break;
  case "sharedip":{const g=p.grad[arg],c=CRS[arg],t="🎓 "+tr("I graduated the {c} ({k} theory) on Ducky Dive with {p}%",{c:c.full,k:arg.toUpperCase(),p:Math.round(100*g.s/g.t)})+" 🦆";if(navigator.share)navigator.share({text:t,url:location.href.split("#")[0]}).catch(()=>{});else{try{navigator.clipboard.writeText(t);toast(tr("Copied, paste it anywhere"));}catch(e){}}break;}
  case "setmode":p.mode=arg;save();toast(`${MODES[arg][0]} ${tr("Level set")} · <b>${MODES[arg][1]}</b>`);go("dive");break;
  case "remtoggle":if(REM.on){REM.on=false;remSave();remRefresh();render();}
    else Native.notifState(true).then(s=>{if(s==="granted"){REM.on=true;remSave();remRefresh();toast("🔔 "+tr("Daily reminder on"));}else toast(tr("Notifications are off for Ducky Dive: turn them on in iOS Settings › Ducky Dive"));render();});break;
  case "lang":Lang.set(arg);break;
  case "install":if(deferred){deferred.prompt();deferred.userChoice.finally(()=>{deferred=null;render();});}break;
}}
render(); remSoon();
/* opening screen: plays the opening film to its end (the title re-formed just under the surface), then "surfaces": the water drops away down the screen,
   the app comes up into the light above it, a few drops stay on the "lens", and the Ducky Dive title flies up into the header's name.
   A still poster stays ~1.4 s if the film cannot play (Low Power Mode, reduced motion). Tap skips to the surfacing. */
(function(){const d=$("#spl");if(!d)return;try{sessionStorage.setItem("dd.spl","1");}catch(e){}if(document.documentElement.classList.contains("nospl")){d.remove();return;}
  const v=$("#splv"),sv=d.querySelector(".spv"),endp=d.querySelector(".endp"),poster=sv&&sv.querySelector("img");
  let gone=false,ended=false,isStill=false,loaded=document.readyState==="complete";const t0=window.SPL0||0;
  const ttl=new Image();ttl.src="img/open/title.webp";ttl.alt="";
  /* film geometry (720×1280): the water surface line, and the title sprite's box at the end of the film / on the first frame */
  const SURF=236/1280,TX=46/720,TW=633/720,TY_END=325.5/1280,TY_START=783.5/1280,TH=154.5/1280;
  const ok=im=>im&&im.complete&&im.naturalWidth>0;
  const rise=()=>{if(gone)return;gone=true;
    const html=document.documentElement;html.style.background="";const a=$("#app");
    if(matchMedia("(prefers-reduced-motion: reduce)").matches||!sv||!d.animate){d.style.transition="opacity .5s";d.style.opacity=0;setTimeout(()=>{d.remove();const c=$("#splcss");if(c)c.remove();},550);return;}
    if(v)try{v.pause();}catch(e){}
    const film=!isStill&&ok(endp);if(film)d.classList.add("ended");
    const r=sv.getBoundingClientRect(),H=innerHeight,S=Math.round(r.top+r.height*SURF);
    /* the sky above the surface: a copy that fades, so the cut never shows */
    const src=film?endp.src:poster.src,sky=document.createElement("div");
    sky.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${S-r.top+8}px;z-index:1000;pointer-events:none;background:url("${src}") 0 0/${r.width}px ${r.height}px no-repeat;-webkit-mask-image:linear-gradient(#000 calc(100% - 12px),transparent);mask-image:linear-gradient(#000 calc(100% - 12px),transparent)`;
    document.body.appendChild(sky);
    const m=`linear-gradient(transparent ${S-3}px,#000 ${S+3}px)`;d.style.webkitMaskImage=m;d.style.maskImage=m;d.style.pointerEvents="none";
    haptic(10);
    d.animate([{transform:"none"},{transform:`translateY(${H-S+60}px)`}],{duration:1050,easing:"cubic-bezier(.55,0,.25,1)",fill:"forwards"});
    sky.animate([{opacity:1,transform:"none"},{opacity:0,transform:"translateY(-18px)"}],{duration:420,easing:"ease-out",fill:"forwards"});
    /* lens drops, dropped where the waterline has just passed */
    const drops=[];for(let i=0;i<9;i++){const z=10+Math.random()*26,x=Math.random()*(innerWidth-z),y=S+Math.random()*(H-S)*.75,el=document.createElement("i");
      el.className="spdrop";el.style.cssText=`left:${x}px;top:${y}px;width:${z}px;height:${z*1.08}px;opacity:0`;document.body.appendChild(el);drops.push(el);
      const at=Math.min(900,Math.max(80,(y-S)/(H-S)*700+Math.random()*120));
      el.animate([{opacity:0,transform:"scale(.6)"},{opacity:1,transform:"scale(1)",offset:.12},{opacity:1,offset:.55},{opacity:0,transform:`translateY(${30+Math.random()*70}px) scale(.85,1.1)`}],{duration:1500,delay:at,easing:"ease-in",fill:"forwards"});}
    /* the title flies up into the header's "Ducky Dive" */
    let spr=null;const hb=a.querySelector(".br2 b");
    if(ok(ttl)){spr=ttl;const w=r.width*TW,h=r.height*TH,x=r.left+r.width*TX,y=r.top+r.height*(film?TY_END:TY_START);
      spr.style.cssText=`position:fixed;left:${x}px;top:${y}px;width:${w}px;height:${h}px;z-index:1001;pointer-events:none;transform-origin:0 0`;document.body.appendChild(spr);
      if(hb){const b=hb.getBoundingClientRect(),iw=w*(1176/1266),ix=x+w*(45/1266),iy=y+h*(42/309),ih=h*(235/309),s=b.width/iw;
        const tx=b.left-(ix-x)*s-x,ty=b.top+b.height/2-(iy-y+ih/2)*s-y;
        html.classList.add("splttl");
        spr.animate([{transform:"none",opacity:1},{transform:`translate(${tx*.3}px,${ty*.55-20}px) scale(${1-(1-s)*.55})`,offset:.45},{transform:`translate(${tx}px,${ty}px) scale(${s})`,opacity:1}],{duration:1000,delay:120,easing:"cubic-bezier(.45,0,.2,1)",fill:"forwards"});
        setTimeout(()=>{spr.animate([{opacity:1},{opacity:0}],{duration:260,fill:"forwards"});html.classList.remove("splttl");html.classList.add("splland");haptic(14);},980);
      }else spr.animate([{transform:"none",opacity:1},{transform:"translateY(-70px) scale(.92)",opacity:0}],{duration:480,easing:"cubic-bezier(.4,0,.6,1)",fill:"forwards"});}
    a.animate([{transform:"translateY(-26px) scale(1.035)",filter:"blur(5px) brightness(1.18) saturate(1.2)",opacity:.35},{transform:"none",filter:"none",opacity:1}],{duration:1150,easing:"cubic-bezier(.2,.7,.3,1)"});
    setTimeout(()=>{d.remove();sky.remove();if(spr)spr.remove();drops.forEach(e=>e.remove());html.classList.remove("splttl","splland");const c=$("#splcss");if(c)c.remove();},2500);};
  const go=()=>{if(ended&&loaded)rise();};
  const still=()=>{if(gone||isStill)return;isStill=true;if(v)try{v.pause();}catch(e){}d.classList.remove("play");setTimeout(()=>{ended=true;go();},Math.max(0,1400-(performance.now()-t0)));};
  if(v){v.addEventListener("ended",()=>{ended=true;if(ok(endp))d.classList.add("ended");go();});v.addEventListener("error",still);}
  if(!v||window.SPLSTILL)still();
  /* film didn't start (autoplay refused, slow network): fall back to the still */
  setTimeout(()=>{if(v&&!ended&&(v.paused||v.currentTime===0))still();},Math.max(0,1600-(performance.now()-t0)));
  if(!loaded)addEventListener("load",()=>{loaded=true;go();},{once:true});
  setTimeout(rise,Math.max(0,11000-(performance.now()-t0)));d.onclick=rise;})();
try{if("serviceWorker" in navigator&&location.protocol==="https:"&&!/claude\.ai|claudeusercontent/.test(location.hostname))navigator.serviceWorker.register("sw.js").catch(()=>{});}catch(e){}
}
