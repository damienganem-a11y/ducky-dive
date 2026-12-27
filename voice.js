// "Explain it" mode: the app asks a theory question (out loud), the learner answers
// in their own words by voice (or typing), and Claude gives feedback through a small
// server (worker/feedback-worker.js) that holds the API key.
// Host calls Voice.init(host) once. host = {store()->object, save(), toast(html), esc(s),
//   go(view,arg), render(), course()->{k,name,CH}, addXP(n), haptic(ms)}
(function(){
const tr=window.t;
let H=null, S=null, rec=null, listening=false, finalTxt="", busy=false, ext=false; // ext: the mic is used by another screen (Written exam)
const st=()=>{const t=H.store();t.ex=t.ex||{n:0,sum:0,best:0,lang:"",ch:"all",tts:true};return t.ex;};
/* the only server the app talks to; the security policy in index.html (connect-src) must name the same one */
const SERVER="https://ducky-feedback.damien-ganem.workers.dev";
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const canTTS="speechSynthesis" in window;
const $=s=>document.querySelector(s);
const OPEN=/^(why|how|what|when|in |during|after|before|which factors|explain|describe)/i;
const SKIP=/\bNOT\b|which of these|which list|true or false|roughly how much|about how many|what percentage|what minimum|what is the minimum|what diameter|how thick|at what minimum/i;

function pool(){const c=H.course(), t=st();
  const all=[];c.CH.forEach(ch=>ch.qs.forEach(q=>{if(t.ch!=="all"&&ch.id!==t.ch)return;const ref=(q.ae||q.a)[0];
    const en=q.en||q.q,eref=q.ren||ref;if(OPEN.test(en)&&!SKIP.test(en)&&!/(…|\.\.\.|:)\s*$/.test(en)&&eref.length>=25)all.push(q);}));
  /* exam-style list questions (open.js): "Name four signs of…" */
  if(window.Open)Open.all(c.k).forEach(o=>{if(t.ch!=="all"&&o.ch!==t.ch)return;const ci=c.CH.findIndex(ch=>ch.id===o.ch);if(ci<0)return;
    all.push({id:"o:"+o.id,q:o.q,a:[o.k.join(" · ")],k:o.k,n:o.n,o:o.o,ci,e:""});});
  return all;}
function pick(){const P=pool();if(!P.length)return null;const recent=st().recent||[];
  let c=P.filter(q=>!recent.includes(q.id));if(!c.length)c=P;return c[Math.floor(Math.random()*c.length)];}
/* answer language: the app's language; the 🌐 button switches between it and English (English app: English or French) */
const ALT=()=>LANG==="en"?"fr-FR":"en-US";
function lang(){const t=st(),a=Lang.speech();return t.lang===ALT()?t.lang:a;}
const LNAME={en:"English",fr:"French",es:"Spanish",it:"Italian"};

/* ---- Voice out: natural voice from the server (Deepgram Aura via Workers AI), device voice as fallback ---- */
const player=new Audio();player.preload="auto";let unlocked=false;const ttsCache=new Map();let speakId=0;
function unlock(){if(unlocked)return;unlocked=true;try{player.src="data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//NwwAAAAAAAAAAAAEluZm8AAAAPAAAABgAAAykAWlpaWlpaWlpaWlpaWlpaWnt7e3t7e3t7e3t7e3t7e3t7nJycnJycnJycnJycnJycnL29vb29vb29vb29vb29vb293t7e3t7e3t7e3t7e3t7e3t7/////////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQCowAAAAAAAAMpso+sIAAAAAAAAAAAAAAAAAD/80DEAAAAA0gAAAAATEFNRTMuMTAwVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsRbAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NCxKMAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NAxKQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80LEowAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=";player.play().catch(()=>{});}catch(e){}}
function stopSpeak(){speakId++;try{player.pause();}catch(e){}if(canTTS)try{speechSynthesis.cancel();}catch(e){}}
function deviceSpeak(text){if(!canTTS)return;try{speechSynthesis.cancel();const l=qlang();const u=new SpeechSynthesisUtterance(text);u.lang=Lang.list.includes(l)?{en:"en-US",fr:"fr-FR",es:"es-ES",it:"it-IT"}[l]:"en-US";
  const vs=speechSynthesis.getVoices().filter(v=>v.lang&&v.lang.slice(0,2).toLowerCase()===l);const best=vs.find(v=>/premium|enhanced|natural|neural/i.test(v.name))||vs.find(v=>/samantha|ava|allison|serena|daniel|thomas|amélie|amelie|audrey|mónica|monica|paulina|jorge|alice|federica|luca/i.test(v.name));if(best)u.voice=best;
  u.rate=.95;speechSynthesis.speak(u);}catch(e){}}
/* the questions are in the app's language; Workers AI has natural voices for English and Spanish only, so French and Italian use the device voice */
const qlang=()=>LANG;
/* sig: the server only reads aloud its own questions, and tips it has just written (it signs them) */
async function speak(text,sig){if(!st().tts||!text)return;stopSpeak();const id=speakId,l=qlang();
  if(l!=="en"&&l!=="es")return deviceSpeak(text);
  try{let url=ttsCache.get(l+text);
    if(!url){const r=await fetch(base()+"/tts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text,lang:l,sig})});
      if(!r.ok)throw 0;const b=await r.blob();if(b.size<200)throw 0;url=URL.createObjectURL(b);ttsCache.set(l+text,url);}
    if(id!==speakId)return;player.src=url;await player.play();
  }catch(e){if(id===speakId)deviceSpeak(text);}}
function base(){return SERVER;}

function startNew(){ext=false;stopRec(true);stopSpeak();const q=pick();S={q,said:"",fb:null,err:null,showRef:false};finalTxt="";
  if(q){const t=st();t.recent=[q.id,...(t.recent||[])].slice(0,25);H.save();}
  H.go("explain");if(q)speak(q.q);}

/* ---- Voice in: record with the microphone, transcribe on the server (Whisper). Works in iPhone home-screen apps. ---- */
let mr=null,chunks=[],stream=null,transcribing=false,recT0=0,recTimer=null;
const canRec=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);
function mime(){for(const m of["audio/mp4","audio/webm;codecs=opus","audio/webm","audio/ogg"])if(MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(m))return m;return "";}
function stopRec(silent){clearInterval(recTimer);
  if(mr&&mr.state!=="inactive"){if(silent)mr.onstop=()=>stopStream();try{mr.stop();}catch(e){}}else stopStream();
  if(rec){try{rec.onend=null;rec.stop();}catch(e){}rec=null;}
  listening=false;}
function setSession(t){try{if(navigator.audioSession)navigator.audioSession.type=t;}catch(e){}}
function stopStream(){if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;}setSession("playback");}
async function startRec(){
  stopSpeak();
  if(!canRec)return startBrowserRec();
  setSession("play-and-record"); // the podcast player sets "playback", which blocks the mic on iOS
  try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});}
  catch(e){setSession("playback");if(ext||!S){H.toast(tr("Microphone blocked: allow it in Settings, or type your answer"));return;}const ta=$("#vxt");if(ta)S.said=ta.value;S.err="mic:"+(e&&e.name||"Error");H.render();return;}
  const m=mime();chunks=[];
  try{mr=new MediaRecorder(stream,m?{mimeType:m}:undefined);}catch(e){mr=new MediaRecorder(stream);}
  mr.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data);};
  mr.onstop=()=>{stopStream();const blob=new Blob(chunks,{type:mr.mimeType||m||"audio/mp4"});mr=null;transcribe(blob);};
  mr.start();listening=true;recT0=Date.now();H.haptic(15);paintMic();
  recTimer=setInterval(()=>{const sec=Math.floor((Date.now()-recT0)/1000);const b=$("#vxmic b");if(b&&listening)b.textContent=tr("Listening… {s}s · tap to stop",{s:sec});if(sec>=120)stopRec();},500);}
async function transcribe(blob){
  if(blob.size<1500){H.toast(tr("I didn't hear anything, try again"));paintMic();return;}
  transcribing=true;paintMic();
  try{const r=await fetch(base()+"/stt?lang="+lang().slice(0,2),{method:"POST",headers:{"Content-Type":blob.type||"application/octet-stream"},body:blob});
    const j=await r.json().catch(()=>({}));
    if(!r.ok||j.error)H.toast(H.esc(j.error||tr("Couldn't transcribe, try again")));
    else if(j.text){const ta=$("#vxt");const prev=ta?ta.value.trim():"";const v=(prev?prev+" ":"")+j.text;if(ta){ta.value=v;ta.dispatchEvent(new Event("input"));}if(S&&!ext)S.said=v;}
    else H.toast(tr("I didn't catch that, try again"));
  }catch(e){H.toast(navigator.onLine===false?tr("You're offline: type your answer"):tr("Couldn't reach the server"));}
  transcribing=false;paintMic();}
/* old browsers without MediaRecorder: built-in speech recognition */
function startBrowserRec(){
  if(!SR){H.toast(tr("Voice isn't available here: use the 🎤 on your keyboard"));const ta=$("#vxt");if(ta)ta.focus();return;}
  const ta=$("#vxt");finalTxt=ta?ta.value.trim():"";if(finalTxt)finalTxt+=" ";
  rec=new SR();rec.lang=lang();rec.continuous=true;rec.interimResults=true;
  rec.onresult=e=>{let interim="";for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];if(r.isFinal)finalTxt+=r[0].transcript+" ";else interim+=r[0].transcript;}
    const t=$("#vxt");if(t){t.value=(finalTxt+interim).trimStart();t.dispatchEvent(new Event("input"));}};
  rec.onerror=e=>{if(e.error==="not-allowed"||e.error==="service-not-allowed")H.toast(tr("Microphone blocked: allow it in Settings, or type your answer"));};
  rec.onend=()=>{listening=false;rec=null;paintMic();};
  try{rec.start();listening=true;}catch(e){listening=false;}
  paintMic();}
function paintMic(){const b=$("#vxmic");if(!b)return;b.classList.toggle("on",listening);b.classList.toggle("busy",transcribing);b.disabled=transcribing;
  b.querySelector("b").textContent=transcribing?tr("Writing down what you said…"):listening?tr("Listening… tap to stop"):(b.dataset.idle||tr("Tap and explain out loud"));}

async function send(){
  if(listening)return H.toast(tr("Tap the mic to stop recording first"));if(transcribing)return H.toast(tr("Still writing down your answer…"));const ta=$("#vxt");const said=(ta?ta.value:"").trim();S.said=said;
  if(said.split(/\s+/).length<3)return H.toast(tr("Say a bit more first 🙂"));
  const t=st();const url=base();
  busy=true;S.err=null;H.render();
  const q=S.q;
  try{const r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.assign({q:q.q,ref:(q.ae||q.a)[0],e:q.e||"",said,lang:lang().slice(0,2)},q.k?{pts:q.k,n:q.n,o:q.o?1:0}:{}))});
    const j=await r.json().catch(()=>({error:tr("Unreadable answer from the server")}));
    if(!r.ok||j.error){S.err=j.error||tr("Server error {n}",{n:r.status});}
    else{S.fb=j;t.n++;t.sum+=j.score|0;t.best=Math.max(t.best,j.score|0);H.save();H.addXP(j.score>=80?10:j.score>=50?6:3);
      if(j.tip&&lang().slice(0,2)===qlang())speak(j.tip,j.tipSig);}
  }catch(e){S.err=navigator.onLine===false?tr("You're offline: feedback needs a connection."):tr("Couldn't reach the feedback server.");}
  busy=false;H.render();}

function ring(v){const c=v>=80?"#2fbf71":v>=50?"#f5a623":"#ff6b5b";return `<div class="vxr" style="--v:${v};--c:${c}"><b>${v}</b><small>/100</small></div>`;}
const VERD={correct:tr("Spot on 🎯"),partly:tr("Partly there 👍"),wrong:tr("Not quite yet"),off_topic:tr("Off topic 🤔")};
function list(cls,title,a){return a&&a.length?`<div class="vxl ${cls}"><h4>${title}</h4><ul>${a.map(x=>`<li>${H.esc(x)}</li>`).join("")}</ul></div>`:"";}

function micHelp(name){const home=navigator.standalone||matchMedia("(display-mode: standalone)").matches;
  return `<div class="g vxset"><h3>🎙️ ${tr("The microphone is blocked")}</h3>
  <p>${name==="NotAllowedError"?tr("Your iPhone said no to the microphone for Ducky Dive."):tr("The microphone couldn't start ({e}).",{e:H.esc(name)})} ${tr("To allow it:")}</p>
  <ol style="margin:0 0 10px;padding-left:20px;font-size:14px;line-height:1.5">
  <li>${tr("iPhone <b>Settings › Apps › Safari › Microphone</b>: choose <b>Ask</b> or <b>Allow</b>.")}</li>
  <li>${home?tr("Close Ducky Dive fully (swipe it away) and reopen it, then tap the mic and answer <b>Allow</b>."):tr("In Safari, tap <b>aA</b> in the address bar › <b>Website Settings</b> › <b>Microphone › Allow</b>, then reload.")}</li>
  </ol><p style="font-size:13px;opacity:.8">${tr("Meanwhile you can type your answer, or use the 🎤 on the keyboard.")}</p>
  <button class="btn gl" data-vact="mic">${tr("Try the mic again")}</button></div>`;}
/* ---- consent: nothing the learner says or writes leaves the phone before a yes ---- */
const CONSENT=()=>`<ul class="vxcs"><li>${tr("Your voice recording goes to our server at Cloudflare, which turns it into text.")}</li><li>${tr("The text of your answer goes to Claude, an AI by Anthropic, which writes the feedback. Anthropic may keep it for about 30 days.")}</li><li>${tr("Our server keeps no recording and no answer. Your name and your progress stay on this phone.")}</li></ul>`;
const allowed=()=>!!st().ok;
let asking=false;
/* runs yes() at once if already allowed, else asks; no() when refused */
function consent(yes,no){if(allowed())return yes();if(asking)return;asking=true;
  const d=document.createElement("div");d.className="psheet gls";
  d.innerHTML=`<div class="pin g" role="dialog" aria-modal="true" aria-label="${tr("Send your answers to an AI?")}"><div class="ph"><b>${tr("Send your answers to an AI?")}</b></div>${CONSENT()}<p class="sub" style="font-size:13px;margin:0 0 12px">${tr("Don't say or write anything personal in your answers. You can change this any time in Me › Settings.")}</p><div style="display:grid;gap:8px"><button class="btn y" data-c="1">${tr("Allow")}</button><button class="btn gl" data-c="0">${tr("Not now")}</button></div></div>`;
  d.onclick=e=>{const b=e.target.closest("[data-c]");if(!b&&e.target!==d)return;d.remove();asking=false;if(b&&b.dataset.c==="1"){st().ok=Date.now();H.save();yes();}else if(no)no();};
  document.body.appendChild(d);const y=d.querySelector("[data-c]");if(y)y.focus();}
function privacyCard(){return `<div class="g trem vxpriv"><div class="tr1"><span class="e">🔒</span><span class="tx"><b>${tr("Privacy")}</b><span>${allowed()?tr("AI feedback is on: your answers are sent"):tr("AI feedback is off: nothing is sent")}</span></span><button class="tsw ${allowed()?"on":""}" data-vact="priv" aria-label="${tr("AI feedback")}" aria-pressed="${allowed()}"><i></i></button></div><details><summary>${tr("What is sent, and where")}</summary>${CONSENT()}</details></div>`;}

function view(){const t=st();
  if(!S)S={q:pick(),said:"",fb:null,err:null};
  const q=S.q, c=H.course();
  const chs=`<select id="vxch" class="vxsel" aria-label="${tr("Chapter")}"><option value="all">${tr("All chapters")}</option>${c.CH.map(ch=>`<option value="${ch.id}" ${t.ch===ch.id?"selected":""}>${H.esc(ch.title)}</option>`).join("")}</select>`;
  const head=`<div class="fh"><button class="x g" data-vact="close" aria-label="${tr("Close")}">✕</button><span class="meta">🎙️ ${tr("Explain it")}${t.n?` · ${tr("avg {n}",{n:Math.round(t.sum/t.n)})}`:""}</span></div>`;
  if(!q)return head+`<div class="g res"><p class="sub">${tr("No open questions in this chapter. Pick another one.")}</p>${chs}</div>`;
  const ch=c.CH[q.ci]||{};
  const ref=q.k?`<div class="g vxref"><h4>📘 ${tr("Points that count")}</h4><ul class="vxpts">${q.k.map(x=>`<li>${H.esc(x)}</li>`).join("")}</ul></div>`
    :`<div class="g vxref"><h4>📘 ${tr("The manual says")}</h4><p><b>${H.esc((q.ae||q.a)[0])}</b></p>${q.e?`<p class="sub">${H.esc(q.e)}</p>`:""}</div>`;
  let body;
  if(S.fb){const f=S.fb;body=`<div class="g vxfb">${ring(f.score|0)}<div class="vxv"><b>${VERD[f.verdict]||""}</b><small>${H.esc(S.said)}</small></div></div>
    ${list("ok","✓ "+tr("What you got right"),f.good)}${list("miss","＋ "+tr("What's missing"),f.missing)}${list("bad","✗ "+tr("Not correct"),f.wrong)}
    ${f.tip?`<div class="g vxtip">💡 ${H.esc(f.tip)}</div>`:""}${ref}
    <div class="vxbtns"><button class="btn y" data-vact="next">${tr("Next question")} →</button><button class="btn gl" data-vact="retry">${tr("Try again")}</button></div>`;}
  else if(S.showRef){body=`<p class="sub" style="margin:6px 0 10px">${tr("Compare with what you said:")}</p><div class="g vxsaid">${H.esc(S.said||tr("(nothing yet)"))}</div>${ref}<div class="vxbtns"><button class="btn y" data-vact="next">${tr("Next question")} →</button></div>`;}
  else{body=`<button id="vxmic" class="vxmic press ${listening?"on":""}" data-vact="mic"><span class="dot">🎙️</span><b>${listening?tr("Listening… tap to stop"):tr("Tap and explain out loud")}</b></button>
    <textarea id="vxt" class="g vxt" rows="5" placeholder="${tr("Your explanation appears here. You can also type, or use the 🎤 on your keyboard.")}">${H.esc(S.said)}</textarea>
    ${String(S.err).startsWith("mic:")?micHelp(S.err.slice(4)):S.err?`<div class="g vxerr">⚠️ ${H.esc(S.err)}</div>`:""}
    <div class="vxbtns"><button class="btn y" data-vact="send" ${busy?"disabled":""}>${busy?tr("Claude is listening to your answer…"):tr("Get feedback ✨")}</button><button class="btn gl" data-vact="ref">${tr("Show the answer")}</button></div>
    <button class="vxskip" data-vact="next">${tr("Skip this question")}</button>`;}
  return head+`<div class="vxtop">${chs}<button class="vxlang" data-vact="lang" aria-label="${tr("Spoken language")}">${Lang.flags[lang().slice(0,2)]} ${lang().slice(0,2).toUpperCase()}</button><button class="vxlang" data-vact="tts" aria-label="${tr("Read questions aloud")}">${t.tts?"🔊":"🔇"}</button></div>
  <div class="cat">${H.esc(ch.title||"")}</div>
  <h1 class="vxq">${H.esc(q.q)} <button class="vxsay" data-vact="say" aria-label="${tr("Read the question")}">🔊</button></h1>
  <p class="sub" style="margin:-4px 0 14px">${q.k?tr("Give {n} points. Exam style: list them out loud, in your own words.",{n:q.n}):tr("Explain it in your own words, like you would to your buddy.")}</p>${body}`;}

function act(a){const t=st();unlock();
  switch(a){
  case "mic":if(transcribing)break;if(S&&String(S.err).startsWith("mic:")){const ta=$("#vxt");if(ta)S.said=ta.value;S.err=null;H.render();}listening?stopRec():consent(()=>{startRec();paintMic();});paintMic();break;
  case "send":if(listening||transcribing){send();break;}consent(send);break;
  case "priv":if(allowed()){st().ok=0;H.save();H.toast("🔒 "+tr("AI feedback is off: nothing is sent"));H.render();}else consent(()=>H.render());break;
  case "say":S&&S.q&&speak(S.q.q);break;
  case "next":startNew();break;
  case "retry":S.fb=null;S.err=null;H.render();break;
  case "ref":{stopRec(true);const ta=$("#vxt");S.said=ta?ta.value.trim():S.said;S.showRef=true;S.err=null;H.render();break;}
  case "close":stopRec(true);stopSpeak();S=null;H.go("exam");break;
  case "lang":t.lang=lang()===ALT()?Lang.speech():ALT();H.save();H.toast(tr("Answer language: {l}",{l:tr(LNAME[t.lang.slice(0,2)])}));{const ta=$("#vxt");if(ta)S.said=ta.value;}H.render();break;
  case "tts":t.tts=!t.tts;H.save();if(!t.tts)stopSpeak();{const ta=$("#vxt");if(ta)S.said=ta.value;}H.render();break;
  }}

function bind(){const s=$("#vxch");if(s)s.onchange=()=>{st().ch=s.value;H.save();startNew();};}

/* for other screens (Written exam): the same mic button (#vxmic) and text box (#vxt), the same server */
const micOn=()=>{unlock();ext=true;if(transcribing)return;listening?stopRec():consent(()=>{startRec();paintMic();});paintMic();};
window.Voice={init:h=>{H=h;},view,act,bind,start:startNew,settings:()=>st(),stop:()=>{stopRec(true);stopSpeak();},
  mic:micOn,paintMic,consent,allowed,privacyCard,speak:x=>{unlock();speak(x);},base,lang:()=>lang().slice(0,2),busy:()=>listening||transcribing};
})();
