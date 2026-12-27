// Written exam: exam-style open questions (open.js), like the real AIDA theory exams.
// The learner writes (or dictates) each answer, hands the paper in, and Claude marks every
// answer against the list of accepted points, through the same server as "Explain it"
// (worker/feedback-worker.js). Offline or when the server fails, the learner ticks the
// points they gave and the app counts them.
// Host calls Written.init(host). host = {store()->player object, save(), toast(html), esc(s),
//   go(view,arg), render(), course()->{k,name,CH}, addXP(n), haptic(ms)}
(function(){
const tr=window.t;
const N=10, PASS=75;
let H=null, W=null, saveT=null;
const st=()=>{const p=H.store();p.wx=p.wx||{};const c=H.course().k;p.wx[c]=p.wx[c]||{hist:[],best:null,cur:null};return p.wx[c];};
const $=s=>document.querySelector(s);
const esc=s=>H.esc(s);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const byId=()=>{const m={};Open.all(H.course().k).forEach(q=>m[q.id]=q);return m;};
const chOf=q=>H.course().CH.find(c=>c.id===q.ch)||{title:"",icon:""};

/* a paper: one question per chapter in turn, so every chapter is covered, then in course order */
function build(){const c=H.course(),Q=Open.all(c.k),by={};
  shuffle(Q).forEach(q=>(by[q.ch]=by[q.ch]||[]).push(q));
  const chs=shuffle(Object.keys(by)),out=[],n=Math.min(N,Q.length);
  while(out.length<n)chs.forEach(ch=>{if(by[ch].length&&out.length<n)out.push(by[ch].pop());});
  const idx=id=>c.CH.findIndex(x=>x.id===id);
  out.sort((a,b)=>idx(a.ch)-idx(b.ch));
  return {ids:out.map(q=>q.id),ans:out.map(()=>""),i:0,phase:"q",res:out.map(()=>null),self:out.map(()=>[]),t0:Date.now()};}
function qs(){const m=byId();return W.ids.map(id=>m[id]).filter(Boolean);}
function persist(){st().cur=W;H.save();}
function keep(){const ta=$("#vxt");if(ta&&W&&W.phase==="q")W.ans[W.i]=ta.value;}

/* ---- marking ---- */
const scoreOf=(r,q,k)=>{if(r&&r.fb)return r.fb.score|0;if(r&&r.blank)return 0;const s=W.self[k]||[];return Math.round(100*Math.min(s.length,q.n)/q.n);};
const total=()=>{const Q=qs();if(!Q.length)return 0;return Math.round(Q.reduce((a,q,k)=>a+scoreOf(W.res[k],q,k),0)/Q.length);};
async function markOne(q,k){
  const said=(W.ans[k]||"").trim();
  if(said.split(/\s+/).filter(Boolean).length<1){W.res[k]={blank:1};return;}
  if(!Voice.allowed()){W.res[k]={err:tr("AI feedback is off.")};return;}
  try{const r=await fetch(Voice.base(),{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({q:q.q,ref:q.k.join(" · "),e:"",said,lang:Voice.lang(),pts:q.k,n:q.n,o:q.o?1:0})});
    const j=await r.json().catch(()=>({error:tr("Unreadable answer from the server")}));
    W.res[k]=(!r.ok||j.error)?{err:j.error||tr("Server error {n}",{n:r.status})}:{fb:j};
  }catch(e){W.res[k]={err:navigator.onLine===false?tr("You're offline: mark this one yourself."):tr("Couldn't reach the feedback server.")};}
  W.done=(W.done||0)+1;if(H&&W.phase==="mark"){const m=$("#wxprog");if(m)m.textContent=tr("{a} of {b} marked",{a:W.done,b:W.ids.length});}}
async function handIn(){keep();W.phase="mark";W.done=0;W.res=W.ids.map(()=>null);persist();H.render();
  const Q=qs();let next=0;
  const worker=async()=>{while(next<Q.length){const k=next++;await markOne(Q[k],k);}};
  await Promise.all([worker(),worker(),worker()]);
  W.phase="done";finish();}
function finish(){const s=st(),v=total();
  s.hist=(s.hist||[]).concat([{d:Date.now(),s:v,self:W.res.some(r=>r&&r.err)?1:0}]).slice(-20);
  s.best=Math.max(s.best||0,v);
  let xp=W.res.filter(r=>r&&r.fb&&(r.fb.score|0)>=80).length*5;if(v>=PASS)xp+=50;if(xp)H.addXP(xp);
  persist();H.render();window.scrollTo(0,0);}

/* ---- views ---- */
function ring(v,size){const c=v>=80?"#2fbf71":v>=50?"#f5a623":"#ff6b5b";return `<div class="vxr${size?" "+size:""}" style="--v:${v};--c:${c}"><b>${v}</b><small>/100</small></div>`;}
function list(cls,title,a){return a&&a.length?`<div class="vxl ${cls}"><h4>${title}</h4><ul>${a.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:"";}
const need=q=>q.o?tr("Give {n} points, in order",{n:q.n}):tr("Give {n} points",{n:q.n});
const head=(meta,act)=>`<div class="fh"><button class="x g" data-wact="${act||"close"}" aria-label="${tr("Close")}">✕</button><span class="meta">✍️ ${meta}</span></div>`;

function intro(){const s=st(),c=H.course(),cur=s.cur&&s.cur.phase==="q"?s.cur:null;
  return `${head(tr("Written exam"))}<h1 class="h1" style="margin:10px 0 6px">${tr("Written exam")}</h1>
  <p class="sub" style="margin-bottom:16px">${tr("Open questions like the real {c} exam: name the signs, the causes, the steps. Write or say your answers, hand in your paper, and Claude marks it against the manual.",{c:c.name})}</p>
  <div class="g hero" style="flex-direction:column;align-items:stretch;gap:14px">
    <div class="grid4" style="margin:0"><div class="st g"><small>${tr("Questions")}</small><b>${N}</b></div><div class="st g"><small>${tr("In the bank")}</small><b>${Open.all(c.k).length}</b></div><div class="st g"><small>${tr("Pass mark")}</small><b>${PASS}%</b></div><div class="st g"><small>${tr("Your best")}</small><b>${s.best==null?"–":s.best+"%"}</b></div></div>
    <p class="sub" style="font-size:14px">${tr("Each answer scores on how many of the asked points you give: \"name four signs\" needs four. Marking needs a connection; offline, you tick the points you gave yourself.")}</p>
    ${cur?`<button class="btn y" data-wact="resume">${tr("Continue your paper")} (${cur.ans.filter(a=>a.trim()).length}/${cur.ids.length})</button><button class="btn gl" data-wact="new">${tr("Start a new paper")}</button>`
      :`<button class="btn y" data-wact="new">${tr("Start the written exam")}</button>`}</div>
  ${(s.hist||[]).length?`<h2 class="sec">${tr("History")}</h2><div class="g brk">${s.hist.slice(-6).reverse().map(e=>`<div class="r"><span>${new Date(e.d).toLocaleDateString(LANG)}${e.self?" ✓":""}</span><b class="${e.s>=PASS?"pass":"fail"}">${e.s}%</b><div class="b"><i style="width:${e.s}%;background:${e.s>=PASS?"var(--green)":"var(--coral)"}"></i></div></div>`).join("")}</div>`:""}`;}

function question(){const Q=qs(),q=Q[W.i];if(!q){W=null;return intro();}
  const ch=chOf(q),last=W.i===Q.length-1,busy=Voice.busy();
  const dots=`<div class="wxdots">${Q.map((x,k)=>`<button class="${k===W.i?"on":""} ${(W.ans[k]||"").trim()?"done":""}" data-wact="jump" data-arg="${k}" aria-label="${tr("Question {n}",{n:k+1})}">${k+1}</button>`).join("")}</div>`;
  return `${head(tr("Question {a} of {b}",{a:W.i+1,b:Q.length}),"pause")}${dots}
  <div class="cat">${esc(ch.title)}</div>
  <h1 class="vxq">${esc(q.q)} <button class="vxsay" data-wact="say" aria-label="${tr("Read the question")}">🔊</button></h1>
  <p class="sub wxneed">${need(q)}</p>
  <button id="vxmic" class="vxmic press ${busy?"on":""}" data-wact="mic" data-idle="${tr("Tap and answer out loud")}"><span class="dot">🎙️</span><b>${tr("Tap and answer out loud")}</b></button>
  <textarea id="vxt" class="g vxt" rows="6" placeholder="${tr("One point per line, or in sentences. You can also dictate with the 🎤 on your keyboard.")}">${esc(W.ans[W.i]||"")}</textarea>
  <div class="wxnav">${W.i>0?`<button class="btn gl" data-wact="prev">‹ ${tr("Previous")}</button>`:"<span></span>"}
  ${last?`<button class="btn y" data-wact="handin">${tr("Hand in my paper")} ✨</button>`:`<button class="btn y" data-wact="next">${tr("Next")} ›</button>`}</div>
  ${last?"":`<button class="vxskip" data-wact="handin">${tr("Hand in now")}</button>`}`;}

function marking(){return `${head(tr("Written exam"),"none")}<div class="g wxmark"><div class="wxspin"></div><b>${tr("Claude is marking your paper…")}</b><small id="wxprog">${tr("{a} of {b} marked",{a:W.done||0,b:W.ids.length})}</small></div>`;}

function results(){const Q=qs(),v=total(),ok=v>=PASS,anyErr=W.res.some(r=>r&&r.err);
  const cards=Q.map((q,k)=>{const r=W.res[k]||{},sc=scoreOf(r,q,k),ans=(W.ans[k]||"").trim();
    let body="";
    if(r.fb){const f=r.fb;body=`${list("ok","✓ "+tr("What you got right"),f.good)}${list("miss","＋ "+tr("What's missing"),f.missing)}${list("bad","✗ "+tr("Not correct"),f.wrong)}${f.tip?`<div class="g vxtip">💡 ${esc(f.tip)}</div>`:""}
      <details class="wxpts"><summary>${tr("All the points that count")}</summary><ul>${q.k.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></details>`;}
    else if(r.blank){body=`<div class="vxl miss"><h4>${tr("Points that count")}</h4><ul>${q.k.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`;}
    else{body=`<p class="sub wxerr">⚠️ ${esc(r.err||"")} ${tr("Tick the points you gave:")}</p><div class="wxself">${q.k.map((x,i)=>`<label><input type="checkbox" data-wself="${k}:${i}" ${(W.self[k]||[]).includes(i)?"checked":""}> <span>${esc(x)}</span></label>`).join("")}</div>`;}
    return `<div class="g wxres"><div class="wxrh"><span class="wxn">${k+1}</span><b>${esc(q.q)}</b><span class="wxsc ${sc>=80?"hi":sc>=50?"mid":"lo"}">${sc}</span></div>
      <div class="wxans">${ans?esc(ans).replace(/\n/g,"<br>"):`<i>${tr("(no answer)")}</i>`}</div>${body}</div>`;}).join("");
  return `${head(tr("Written exam"))}<div class="g vxfb wxtot">${ring(v)}<div class="vxv"><b>${ok?tr("Passed 🎉"):tr("Not yet: {p}% needed",{p:PASS})}</b><small>${tr("Average of {n} answers",{n:Q.length})}${anyErr?" · "+tr("some marked by you"):""}</small></div></div>
  <div class="vxbtns"><button class="btn y" data-wact="new">${tr("New paper")}</button><button class="btn gl" data-wact="close">${tr("Back to the exams")}</button></div>
  ${cards}
  <div class="vxbtns"><button class="btn y" data-wact="new">${tr("New paper")}</button></div>`;}

function view(){if(!W){const c=st().cur;if(c&&c.phase==="mark")c.phase="q";if(c&&c.phase==="done")W=c;}
  if(!W)return intro();
  if(W.phase==="q"&&!W.started)return intro();
  if(W.phase==="mark")return marking();
  if(W.phase==="done")return results();
  return question();}

function act(a,arg){keep();
  switch(a){
  case "new":Voice.stop();W=build();W.started=1;persist();H.render();window.scrollTo(0,0);break;
  case "resume":W=st().cur;W.started=1;H.render();break;
  case "jump":Voice.stop();W.i=+arg;persist();H.render();break;
  case "next":Voice.stop();W.i=Math.min(W.ids.length-1,W.i+1);persist();H.render();window.scrollTo(0,0);break;
  case "prev":Voice.stop();W.i=Math.max(0,W.i-1);persist();H.render();window.scrollTo(0,0);break;
  case "mic":Voice.mic();break;
  case "say":{const q=qs()[W.i];if(q)Voice.speak(q.q);break;}
  case "handin":{Voice.stop();const left=W.ans.filter(x=>!x.trim()).length;
    if(left&&!W.warned){W.warned=1;H.toast(tr("{n} unanswered: tap again to hand in anyway",{n:left}));break;}
    Voice.consent(handIn,handIn);break;}
  case "pause":Voice.stop();if(W)W.started=0;persist();W=null;H.go("written");break;
  case "close":Voice.stop();if(W&&W.phase==="done")st().cur=null;W=null;H.save();H.go("exam");break;
  case "none":break;
  }}

function bind(){const ta=$("#vxt");
  if(ta)ta.oninput=()=>{W.ans[W.i]=ta.value;clearTimeout(saveT);saveT=setTimeout(persist,600);};
  document.querySelectorAll("[data-wself]").forEach(el=>el.onchange=()=>{const [k,i]=el.dataset.wself.split(":").map(Number);
    const s=new Set(W.self[k]||[]);el.checked?s.add(i):s.delete(i);W.self[k]=[...s];
    const v=total(),h=st().hist;if(h.length){h[h.length-1].s=v;st().best=Math.max(...h.map(x=>x.s));}persist();H.render();});}

window.Written={init:h=>{H=h;},view,act,bind,start:()=>{W=null;H.go("written");}};
})();
