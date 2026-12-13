// "Explain it" mode: the app asks a theory question (out loud), the learner answers
// in their own words by voice (or typing), and Claude gives feedback through a small
// server (worker/feedback-worker.js) that holds the API key.
// Host calls Voice.init(host) once. host = {store()->object, save(), toast(html), esc(s),
//   go(view,arg), render(), course()->{k,name,CH}, addXP(n), haptic(ms)}
(function(){
let H=null, S=null, rec=null, listening=false, finalTxt="", busy=false;
const st=()=>{const t=H.store();t.ex=t.ex||{n:0,sum:0,best:0,url:"",lang:"",ch:"all",tts:true};return t.ex;};
const DEFAULT_URL="https://ducky-feedback.damien-ganem.workers.dev";
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const canTTS="speechSynthesis" in window;
const $=s=>document.querySelector(s);
const OPEN=/^(why|how|what|when|in |during|after|before|which factors|explain|describe)/i;
const SKIP=/\bNOT\b|which of these|which list|true or false|roughly how much|about how many|what percentage|what minimum|what is the minimum|what diameter|how thick|at what minimum/i;

function pool(){const c=H.course(), t=st();
  const all=[];c.CH.forEach(ch=>ch.qs.forEach(q=>{if(t.ch!=="all"&&ch.id!==t.ch)return;const ref=(q.ae||q.a)[0];
    if(OPEN.test(q.q)&&!SKIP.test(q.q)&&ref.length>=25)all.push(q);}));
  return all;}
function pick(){const P=pool();if(!P.length)return null;const recent=st().recent||[];
  let c=P.filter(q=>!recent.includes(q.id));if(!c.length)c=P;return c[Math.floor(Math.random()*c.length)];}
function lang(){const t=st();return t.lang||(/^fr/i.test(navigator.language)?"fr-FR":"en-US");}

function speak(text){if(!canTTS||!st().tts)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="en-US";u.rate=1;speechSynthesis.speak(u);}catch(e){}}

function startNew(){stopRec();const q=pick();S={q,said:"",fb:null,err:null,showRef:false};finalTxt="";
  if(q){const t=st();t.recent=[q.id,...(t.recent||[])].slice(0,25);H.save();}
  H.go("explain");if(q)setTimeout(()=>speak(q.q),350);}

function stopRec(){if(rec){try{rec.onend=null;rec.stop();}catch(e){}}rec=null;listening=false;}
function startRec(){
  if(!SR){H.toast("Voice typing isn't available here: use the 🎤 on your keyboard");const ta=$("#vxt");if(ta)ta.focus();return;}
  if(canTTS)try{speechSynthesis.cancel();}catch(e){}
  const ta=$("#vxt");finalTxt=ta?ta.value.trim():"";if(finalTxt)finalTxt+=" ";
  rec=new SR();rec.lang=lang();rec.continuous=true;rec.interimResults=true;
  rec.onresult=e=>{let interim="";for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];if(r.isFinal)finalTxt+=r[0].transcript+" ";else interim+=r[0].transcript;}
    const t=$("#vxt");if(t)t.value=(finalTxt+interim).trimStart();};
  rec.onerror=e=>{if(e.error==="not-allowed"||e.error==="service-not-allowed")H.toast("Microphone blocked: allow it in Settings, or type your answer");else if(e.error!=="no-speech"&&e.error!=="aborted")H.toast("Voice stopped ("+H.esc(e.error)+")");};
  rec.onend=()=>{listening=false;rec=null;paintMic();};
  try{rec.start();listening=true;H.haptic(15);}catch(e){listening=false;}
  paintMic();}
function paintMic(){const b=$("#vxmic");if(!b)return;b.classList.toggle("on",listening);b.querySelector("b").textContent=listening?"Listening… tap to stop":"Tap and explain out loud";}

async function send(){
  stopRec();const ta=$("#vxt");const said=(ta?ta.value:"").trim();S.said=said;
  if(said.split(/\s+/).length<3)return H.toast("Say a bit more first 🙂");
  const t=st();const url=t.url||DEFAULT_URL;
  busy=true;S.err=null;H.render();
  const q=S.q;
  try{const r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({q:q.q,ref:(q.ae||q.a)[0],e:q.e||"",said})});
    const j=await r.json().catch(()=>({error:"Unreadable answer from the server"}));
    if(!r.ok||j.error){S.err=j.error||("Server error "+r.status);}
    else{S.fb=j;t.n++;t.sum+=j.score|0;t.best=Math.max(t.best,j.score|0);H.save();H.addXP(j.score>=80?10:j.score>=50?6:3);
      if(t.tts&&j.tip)speak(j.tip);}
  }catch(e){S.err=navigator.onLine===false?"You're offline: feedback needs a connection.":"Couldn't reach the feedback server.";}
  busy=false;H.render();}

function ring(v){const c=v>=80?"#2fbf71":v>=50?"#f5a623":"#ff6b5b";return `<div class="vxr" style="--v:${v};--c:${c}"><b>${v}</b><small>/100</small></div>`;}
const VERD={correct:"Spot on 🎯",partly:"Partly there 👍",wrong:"Not quite yet",off_topic:"Off topic 🤔"};
function list(cls,title,a){return a&&a.length?`<div class="vxl ${cls}"><h4>${title}</h4><ul>${a.map(x=>`<li>${H.esc(x)}</li>`).join("")}</ul></div>`:"";}

function setupCard(){const t=st();return `<div class="g vxset"><h3>🔌 Connect the feedback server</h3>
  <p>Claude's feedback runs on your own small server, so the API key never sits inside the app. Paste its address once (it looks like <code>https://ducky-feedback.yourname.workers.dev</code>).</p>
  <input id="vxurl" type="url" inputmode="url" placeholder="https://…workers.dev" value="${H.esc(t.url||DEFAULT_URL)}" autocomplete="off" autocapitalize="off">
  <div class="row"><button class="btn y" data-vact="saveurl">Save</button><button class="btn gl" data-vact="ref">Just show the manual answer</button></div></div>`;}

function view(){const t=st();
  if(!S)S={q:pick(),said:"",fb:null,err:null};
  const q=S.q, c=H.course();
  const chs=`<select id="vxch" class="vxsel" aria-label="Chapter"><option value="all">All chapters</option>${c.CH.map(ch=>`<option value="${ch.id}" ${t.ch===ch.id?"selected":""}>${H.esc(ch.title)}</option>`).join("")}</select>`;
  const head=`<div class="fh"><button class="x g" data-vact="close" aria-label="Close">✕</button><span class="meta">🎙️ Explain it${t.n?` · avg ${Math.round(t.sum/t.n)}`:""}</span></div>`;
  if(!q)return head+`<div class="g res"><p class="sub">No open questions in this chapter. Pick another one.</p>${chs}</div>`;
  const ch=c.CH[q.ci]||{};
  const ref=`<div class="g vxref"><h4>📘 The manual says</h4><p><b>${H.esc((q.ae||q.a)[0])}</b></p>${q.e?`<p class="sub">${H.esc(q.e)}</p>`:""}</div>`;
  let body;
  if(S.fb){const f=S.fb;body=`<div class="g vxfb">${ring(f.score|0)}<div class="vxv"><b>${VERD[f.verdict]||""}</b><small>${H.esc(S.said)}</small></div></div>
    ${list("ok","✓ What you got right",f.good)}${list("miss","＋ What's missing",f.missing)}${list("bad","✗ Not correct",f.wrong)}
    ${f.tip?`<div class="g vxtip">💡 ${H.esc(f.tip)}</div>`:""}${ref}
    <div class="vxbtns"><button class="btn y" data-vact="next">Next question →</button><button class="btn gl" data-vact="retry">Try again</button></div>`;}
  else if(S.showRef){body=`<p class="sub" style="margin:6px 0 10px">Compare with what you said:</p><div class="g vxsaid">${H.esc(S.said||"(nothing yet)")}</div>${ref}<div class="vxbtns"><button class="btn y" data-vact="next">Next question →</button></div>`;}
  else{body=`<button id="vxmic" class="vxmic press ${listening?"on":""}" data-vact="mic"><span class="dot">🎙️</span><b>${listening?"Listening… tap to stop":"Tap and explain out loud"}</b></button>
    <textarea id="vxt" class="g vxt" rows="5" placeholder="Your explanation appears here. You can also type, or use the 🎤 on your keyboard.">${H.esc(S.said)}</textarea>
    ${S.err==="nourl"?setupCard():S.err?`<div class="g vxerr">⚠️ ${H.esc(S.err)}</div>`:""}
    <div class="vxbtns"><button class="btn y" data-vact="send" ${busy?"disabled":""}>${busy?"Claude is listening to your answer…":"Get feedback ✨"}</button><button class="btn gl" data-vact="ref">Show the answer</button></div>
    <button class="vxskip" data-vact="next">Skip this question</button>`;}
  return head+`<div class="vxtop">${chs}<button class="vxlang" data-vact="lang" aria-label="Spoken language">${lang().startsWith("fr")?"🇫🇷 FR":"🇬🇧 EN"}</button><button class="vxlang" data-vact="tts" aria-label="Read questions aloud">${t.tts?"🔊":"🔇"}</button><button class="vxlang" data-vact="setup" aria-label="Feedback server">⚙️</button></div>
  <div class="cat">${H.esc(ch.title||"")}</div>
  <h1 class="vxq">${H.esc(q.q)} <button class="vxsay" data-vact="say" aria-label="Read the question">🔊</button></h1>
  <p class="sub" style="margin:-4px 0 14px">Explain it in your own words, like you would to your buddy.</p>${body}`;}

function act(a){const t=st();
  switch(a){
  case "mic":listening?stopRec():startRec();paintMic();break;
  case "send":send();break;
  case "setup":{const ta=$("#vxt");if(ta)S.said=ta.value;S.fb=null;S.showRef=false;S.err="nourl";H.render();break;}
  case "say":S&&S.q&&speak(S.q.q);break;
  case "next":startNew();break;
  case "retry":S.fb=null;S.err=null;H.render();break;
  case "ref":{stopRec();const ta=$("#vxt");S.said=ta?ta.value.trim():S.said;S.showRef=true;S.err=null;H.render();break;}
  case "close":stopRec();if(canTTS)try{speechSynthesis.cancel();}catch(e){}S=null;H.go("dive");break;
  case "lang":t.lang=lang().startsWith("fr")?"en-US":"fr-FR";H.save();H.toast("Answer language: "+(t.lang==="fr-FR"?"French":"English"));{const ta=$("#vxt");if(ta)S.said=ta.value;}H.render();break;
  case "tts":t.tts=!t.tts;H.save();if(!t.tts&&canTTS)speechSynthesis.cancel();{const ta=$("#vxt");if(ta)S.said=ta.value;}H.render();break;
  case "saveurl":{const v=($("#vxurl")||{}).value||"";const u=v.trim().replace(/\/+$/,"");if(!/^https:\/\/[^\s]+$/.test(u))return H.toast("That doesn't look like an https address");t.url=u;H.save();S.err=null;H.toast("Feedback server saved ✓");{const ta=$("#vxt");if(ta)S.said=ta.value;}H.render();break;}
  }}

function bind(){const s=$("#vxch");if(s)s.onchange=()=>{st().ch=s.value;H.save();startNew();};}

window.Voice={init:h=>{H=h;},view,act,bind,start:startNew,settings:()=>st(),stop:stopRec};
})();
