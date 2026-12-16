// Breath-hold & breathing training module. No course content: reusable as-is in another app.
// Host calls Train.init(host) once. host = {store()->object (persisted), save(), toast(html), haptic(ms), confetti(), go(view,arg), esc(s)}
(function(){
let H=null;
const tr=window.t,tp=window.tp;
/* step titles stay English inside the catalogue (the English voice clips are named after them); tl() translates one for display */
const tl=x=>{x=String(x||"");let m;
  if((m=x.match(/^Hold (\d+)\/(\d+)$/)))return tr("Hold {i}/{n}",{i:m[1],n:m[2]});
  if((m=x.match(/^Hold (\d+)$/)))return tr("Hold {i}",{i:m[1]});
  if((m=x.match(/^Warm-up hold (\d+)$/)))return tr("Warm-up hold {i}",{i:m[1]});
  return tr(x);};
const S=()=>{const t=H.store();t.pb=t.pb||0;t.pbHist=t.pbHist||[];t.log=t.log||[];t.tro=t.tro||{};t.lvl=t.lvl||{co2:1,o2:1};if(t.voice===undefined)t.voice=true;return t;};
const fmt=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");};
const r5=x=>Math.max(5,Math.round(x/5)*5);
const day=ts=>{const d=new Date(ts);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");};
const today=()=>day(Date.now());
const e=s=>H.esc(String(s));

/* ---------- catalogue ---------- */
// phase: {k:"breathe"|"in"|"out"|"hold"|"empty"|"rest"|"move"|"stretch", d:seconds or 0 = open (tap to end), t:title, s:subtitle}
const P=(k,d,t,s)=>({k,d,t,s});
function cyc(n,parts){const a=[];for(let i=0;i<n;i++)parts.forEach(p=>a.push(Object.assign({},p,{c:i+1,n})));return a;}
const EX={
 box:{g:"relax",e:"🟦",n:tr("Box breathing"),d:tr("Inhale 4 · hold 4 · exhale 4 · hold 4. Calms the mind before training or a dive day."),min:5,
   ph:()=>cyc(18,[P("in",4,"Inhale","through the nose, belly first"),P("hold",4,"Hold","soft, no tension"),P("out",4,"Exhale","slow and passive"),P("empty",4,"Pause","lungs relaxed")]),noApnea:true},
 calm:{g:"relax",e:"🌊",n:tr("Calm breathing 1:2"),d:tr("Inhale 4, exhale 8. The long exhale slows the heart: the classic relaxation breathe-up."),min:5,
   ph:()=>cyc(25,[P("in",4,"Inhale","belly, then ribs"),P("out",8,"Exhale","long, passive, let it go")])},
 full:{g:"relax",e:"🫁",n:tr("Full breath practice"),d:tr("Learn the 3-stage full breath: belly, ribs, chest. Short comfortable holds only."),min:4,
   ph:()=>cyc(6,[P("out",6,"Exhale","passive, a bit more than usual"),P("in",3,"Belly","fill the belly"),P("in",3,"Ribs","expand the sides"),P("in",3,"Chest","top up, shoulders soft"),P("hold",4,"Hold","relax everything"),P("out",8,"Exhale","slow"),P("rest",14,"Breathe normally","")]),noApnea:true},
 recov:{g:"relax",e:"👌",n:tr("Recovery breathing drill"),d:tr("Make the post-dive hook breaths automatic: passive exhale, quick full inhale, short hold. 3 sets with normal breathing between."),min:3,
   ph:()=>{const a=[];for(let s=0;s<3;s++){for(let i=0;i<3;i++)a.push(P("out",2,"Passive exhale","open airways"),P("in",1,"Quick full inhale","“hope”"),P("hold",2,"Brief hold",""));a.push(P("rest",s<2?50:5,s<2?"Breathe normally":"OK sign + smile",s<2?"no extra breaths":"👌"));}return a;},noApnea:true},
 max:{g:"hold",e:"⏱️",n:tr("Max test (dry)"),d:tr("Two easy warm-up holds, then your maximum. Sets your PB and builds your tables. Every 2 weeks is enough."),min:12,
   ph:t=>[P("breathe",120,"Breathe-up","relaxed, normal volume, long exhales"),P("hold",0,"Warm-up hold 1","easy · stop at the first contraction"),P("rest",120,"Recover","recovery breaths, then calm breathing"),P("hold",0,"Warm-up hold 2","a little longer, still easy"),P("rest",150,"Breathe-up","longer rest before the max"),P("hold",0,"MAX","relax, observe, stop while you still feel in control")],max:true},
 co2:{g:"hold",e:"🟡",n:tr("CO₂ table"),d:tr("Same hold every round, rest shrinks by 15 s. Builds tolerance to the urge to breathe. No low O₂."),min:20,table:true},
 o2:{g:"hold",e:"🔵",n:tr("O₂ table"),d:tr("Full 2:00 rest each round, hold grows. Gets you used to longer holds. Never past 80% of your PB."),min:22,table:true},
 wu:{g:"hold",e:"🌅",n:tr("Dive-day warm-up"),d:tr("Three progressive holds to wake up the dive response before a pool or sea session."),min:8,
   ph:t=>[P("breathe",90,"Breathe-up","relaxed, normal volume"),P("hold",r5(t.pb*.3)||30,"Hold 1","easy"),P("rest",90,"Recover",""),P("hold",r5(t.pb*.4)||40,"Hold 2","relax the face and shoulders"),P("rest",120,"Recover",""),P("hold",r5(t.pb*.5)||50,"Hold 3","you're ready")],needPB:false},
 walk:{g:"hold",e:"🚶",n:tr("Apnea walk"),d:tr("Hold and walk slowly. Advanced, with a buddy at your side, on soft ground, far from roads, stairs and water."),min:12,buddy:true,
   ph:t=>cyc(5,[P("breathe",90,"Breathe-up","standing, relaxed"),P("move",0,"Walk on a breath hold","slow steps · stop at strong contractions")])},
 uddi:{g:"flex",e:"🌀",n:tr("Uddiyana bandha"),d:tr("Diaphragm flexibility for depth. Empty stomach, seated or standing. Gentle: never force it."),min:4,
   ph:()=>cyc(5,[P("breathe",12,"Breathe calmly",""),P("out",4,"Exhale fully","relaxed"),P("empty",8,"Pull the belly in & up","fake inhale, glottis closed"),P("in",4,"Release, then inhale","soft"),P("rest",15,"Recover","normal breathing")]),noApnea:true},
 stretch:{g:"flex",e:"🧘",n:tr("Rib & chest stretch"),d:tr("Open the ribcage for a fuller breath: side bends and twists, breathing slowly."),min:4,
   ph:()=>[P("stretch",25,"Side bend left","arms overhead, breathe into the right ribs"),P("stretch",25,"Side bend right","breathe into the left ribs"),P("stretch",25,"Twist left","lengthen the spine"),P("stretch",25,"Twist right",""),P("stretch",30,"Chest opener","hands behind, lift the chest"),P("stretch",30,"Child's pose","breathe into the back"),P("stretch",30,"Side bend left","deeper"),P("stretch",30,"Side bend right","deeper")],noApnea:true}
};
const GROUPS=[["relax",tr("Breathe & relax"),tr("No breath holds beyond a few seconds. Do them any day.")],["hold",tr("Breath-hold training"),tr("Dry only, lying down or seated, with someone nearby.")],["flex",tr("Flexibility"),tr("Diaphragm and ribcage. Great on rest days.")]];
const LV=8;
function table(kind,t){const pb=t.pb,l=Math.min(LV,Math.max(1,t.lvl[kind]||1)),a=[P("breathe",120,"Breathe-up","relaxed, normal volume, long exhales")];
  if(kind==="co2"){const h=r5(pb*Math.min(.6,.45+.02*(l-1)));const rests=[105,90,75,60,45,30,15];for(let i=0;i<8;i++){a.push(Object.assign(P("hold",h,"Hold "+(i+1)+"/8","same hold, relax into it"),{c:i+1,n:8}));if(i<7)a.push(P("breathe",rests[i],"Breathe","recovery breaths, then calm"));}}
  else{const top=Math.min(.8,.62+.025*(l-1)),lo=.4;for(let i=0;i<8;i++){a.push(Object.assign(P("hold",r5(pb*(lo+(top-lo)*i/7)),"Hold "+(i+1)+"/8","a little longer each round"),{c:i+1,n:8}));if(i<7)a.push(P("breathe",120,"Breathe","full recovery"));}}
  a.push(P("rest",30,"Recovery breathing","you're done · stay lying down a moment"));return a;}
function phasesOf(id){const t=S(),x=EX[id];return x.table?table(id,t):x.ph(t);}
const totalOf=ph=>ph.reduce((s,p)=>s+(p.d||0),0);

/* ---------- stats ---------- */
function weekStart(){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getTime();}
function monthStart(){const d=new Date();return new Date(d.getFullYear(),d.getMonth(),1).getTime();}
const holdSum=(from)=>S().log.filter(x=>x.t>=from).reduce((a,x)=>a+(x.hold||0),0);
function streak(){const ds=new Set(S().log.map(x=>day(x.t)));let n=0;const d=new Date();if(!ds.has(day(d.getTime())))d.setDate(d.getDate()-1);while(ds.has(day(d.getTime()))){n++;d.setDate(d.getDate()-1);}return n;}
function bestStreak(){const ds=[...new Set(S().log.map(x=>day(x.t)))].sort();let b=0,c=0,prev=null;ds.forEach(s=>{const t=new Date(s+"T12:00").getTime();c=prev&&t-prev<36*3600e3?c+1:1;b=Math.max(b,c);prev=t;});return b;}
const count=k=>S().log.filter(x=>x.k===k&&x.full!==false).length;
const tableToday=()=>S().log.some(x=>(x.k==="co2"||x.k==="o2"||x.k==="max")&&day(x.t)===today());

/* ---------- trophies ---------- */
const TRO=[
 ["t_first",tr("First table"),tr("Finish your first CO₂ or O₂ table")],
 ["t_pb",tr("New PB"),tr("Beat your personal best")],
 ["t_sta2",tr("2-minute club"),tr("Static PB of 2:00")],
 ["t_sta3",tr("3-minute club"),tr("Static PB of 3:00")],
 ["t_sta4",tr("4-minute club"),tr("Static PB of 4:00")],
 ["t_sta5",tr("5:00 legend"),tr("Static PB of 5:00")],
 ["t_co2",tr("CO₂ tamer"),tr("Finish 5 CO₂ tables")],
 ["t_o2",tr("Cool under low O₂"),tr("Finish 5 O₂ tables")],
 ["t_s3",tr("3 days in a row"),tr("Train 3 days in a row")],
 ["t_s7",tr("Week of breath"),tr("Train 7 days in a row")],
 ["t_s30",tr("Month of breath"),tr("Train 30 days in a row")],
 ["t_wk3",tr("Consistent"),tr("3 sessions in one week")],
 ["t_10m",tr("10 minutes under"),tr("10 min of breath holds in a week")],
 ["t_60m",tr("Hour of silence"),tr("60 min of breath holds in a month")],
 ["t_zen",tr("Zen master"),tr("10 breathing or flexibility sessions")],
 ["t_surf",tr("Contraction surfer"),tr("Stay relaxed 30 s after the first contraction")]];
const TROI={};TRO.forEach((x,i)=>TROI[x[0]]=i);
function check(extra){const t=S(),got=[];const give=id=>{if(!t.tro[id]){t.tro[id]=Date.now();got.push(id);}};
  if(count("co2")+count("o2")>=1)give("t_first");
  [[120,"t_sta2"],[180,"t_sta3"],[240,"t_sta4"],[300,"t_sta5"]].forEach(([s,id])=>{if(t.pb>=s)give(id);});
  if(count("co2")>=5)give("t_co2");if(count("o2")>=5)give("t_o2");
  const st=streak();if(st>=3)give("t_s3");if(st>=7)give("t_s7");if(st>=30)give("t_s30");
  if(t.log.filter(x=>x.t>=weekStart()).length>=3)give("t_wk3");
  if(holdSum(weekStart())>=600)give("t_10m");if(holdSum(monthStart())>=3600)give("t_60m");
  if(t.log.filter(x=>EX[x.k]&&EX[x.k].g!=="hold").length>=10)give("t_zen");
  (extra||[]).forEach(give);
  return got;}
const troImg=id=>`img/tro/${id}.webp`;

/* ---------- plan ---------- */
function suggest(){const t=S();
  if(!t.pb)return["max",tr("Start with a max test"),tr("It sets your PB and builds your CO₂ and O₂ tables.")];
  const lastMax=Math.max(0,...t.log.filter(x=>x.k==="max").map(x=>x.t));
  if(tableToday())return[t.log.some(x=>x.k==="stretch"&&day(x.t)===today())?"calm":"stretch",tr("Table done today"),tr("One breath-hold session a day is enough. Stretch or relax instead.")];
  if(Date.now()-lastMax>14*864e5)return["max",tr("Time to re-test your max"),tr("Every 2 weeks: your tables follow your new PB.")];
  const last=t.log.filter(x=>x.k==="co2"||x.k==="o2").pop();
  const yest=last&&Date.now()-last.t<30*3600e3&&last.k==="o2";
  if(yest)return["uddi",tr("Easy day after an O₂ table"),tr("Give your body a day: flexibility or relaxation.")];
  const k=count("o2")*2>=count("co2")?"co2":"o2";
  return[k,k==="co2"?tr("CO₂ table today"):tr("O₂ table today"),k==="co2"?tr("Beginners progress fastest with CO₂ work."):tr("Alternate with your CO₂ tables, never on the same day.")];}

/* ---------- views ---------- */
const SAFE=[tr("Dry only. Never practise breath holds in water alone: not in the bath, the pool or the sea."),tr("Lie down or sit somewhere safe. Never standing near hard edges, and never while driving."),tr("No hyperventilation: normal volume, long relaxed exhales."),tr("Stop at any dizziness, tingling or unusual feeling. Blackouts can happen on land too."),tr("Tell someone nearby what you're doing. Apnea walks: only with a buddy at your side.")];
function home(){const t=S(),sg=suggest(),wk=holdSum(weekStart()),mo=holdSum(monthStart()),st=streak(),ns=t.log.filter(x=>x.t>=weekStart()).length,goal=3,ng=Object.keys(t.tro).length;
  const days=[];for(let i=34;i>=0;i--){const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-i);days.push(d);}
  const per={};t.log.forEach(x=>{const k=day(x.t);per[k]=(per[k]||0)+(x.hold||0)+1;});
  const bars=[];const ws=weekStart();for(let i=0;i<7;i++){const a=ws+i*864e5,b=a+864e5;bars.push(t.log.filter(x=>x.t>=a&&x.t<b).reduce((s,x)=>s+(x.hold||0),0));}const bm=Math.max(60,...bars);
  const C=2*Math.PI*30;
  return `<div class="ltop" style="margin-bottom:6px"><span class="t" style="font-size:15px">${tr("Train your breath")}</span><button class="tvoice g" data-tact="voice" aria-label="${tr("Voice coach")}">${t.voice?"🔊":"🔇"}</button></div>
  <h1 class="h1" style="margin-bottom:14px">${tr("Breath training")}</h1>
  <div class="thero g"><div class="tpb"><small>${tr("Static PB")}</small><b>${t.pb?fmt(t.pb):"–"}</b><span>${t.pbHist.length>1?tr("from {a} on {d}",{a:fmt(t.pbHist[0][1]),d:new Date(t.pbHist[0][0]).toLocaleDateString(LANG,{day:"numeric",month:"short"})}):tr("dry static")}</span></div>
    <div class="tring"><svg viewBox="0 0 72 72"><circle cx="36" cy="36" r="30" fill="none" stroke="rgba(15,42,68,.1)" stroke-width="7"/><circle cx="36" cy="36" r="30" fill="none" stroke="var(--cyan)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-Math.min(1,ns/goal))}" transform="rotate(-90 36 36)"/></svg><div><b>${ns}/${goal}</b><span>${tr("this week")}</span></div></div></div>
  <div class="tstats"><div class="g"><small>🔥 ${tr("Streak")}</small><b>${tp(st,"{n} day","{n} days")}</b></div><div class="g"><small>${tr("Holds this week")}</small><b>${fmt(wk)}</b></div><div class="g"><small>${tr("This month")}</small><b>${fmt(mo)}</b></div></div>
  <button class="tsug g press" data-tact="open" data-arg="${sg[0]}"><span class="e">${EX[sg[0]].e}</span><span class="tx"><small>${tr("TODAY")}</small><b>${sg[1]}</b><span>${sg[2]}</span></span><span class="go2">${tr("Go")} ›</span></button>
  ${window.Lib?Lib.section():""}
  ${GROUPS.map(([g,n,d])=>`<h2 class="sec">${n}</h2><p class="tgd">${d}</p><div class="tex">${Object.entries(EX).filter(([,x])=>x.g===g).map(([id,x])=>`<button class="tx1 g press" data-tact="open" data-arg="${id}"><span class="e">${x.e}</span><b>${x.n}</b><span>≈ ${x.min} min${x.table&&t.pb?` · ${tr("level {n}",{n:t.lvl[id]})}`:""}${x.buddy?" · "+tr("buddy"):""}</span></button>`).join("")}</div>`).join("")}
  <h2 class="sec">${tr("This week")}</h2>
  <div class="g tweek">${bars.map((v,i)=>`<div class="tb1"><i style="height:${Math.max(3,v/bm*100)}%"></i><span>${tr("MTWTFSS")[i]}</span></div>`).join("")}</div>
  <h2 class="sec">${tr("Last 5 weeks")}</h2>
  <div class="g tcal">${days.map(d=>{const v=per[day(d.getTime())]||0;return `<i class="${v?v>300?"l3":v>90?"l2":"l1":""} ${day(d.getTime())===today()?"td":""}" title="${day(d.getTime())}"></i>`;}).join("")}</div>
  ${t.pbHist.length>1?pbChart(t.pbHist):""}
  <h2 class="sec">${tr("Trophies")} · ${ng}/${TRO.length}</h2>
  <div class="badges">${TRO.map(([id,n,d])=>`<div class="bd g ${t.tro[id]?"":"lock"}"><img class="bimg" src="${troImg(id)}" alt="" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'e',textContent:'🏅'}))"><b>${n}</b><span>${d}</span></div>`).join("")}</div>
  <h2 class="sec">${tr("History")}</h2>
  ${t.log.length?`<div class="tlog">${t.log.slice(-12).reverse().map(x=>`<div class="g"><span class="e">${(EX[x.k]||{}).e||"•"}</span><span class="tx"><b>${e((EX[x.k]||{}).n||x.k)}${x.full===false?" · "+tr("stopped early"):""}</b><span>${new Date(x.t).toLocaleDateString(LANG,{weekday:"short",day:"numeric",month:"short"})} · ${fmt(x.dur||0)}${x.hold?` · ${tr("holds {t}",{t:fmt(x.hold)})}`:""}${x.max?` · ${tr("best {t}",{t:fmt(x.max)})}`:""}</span></span></div>`).join("")}</div>`:`<p class="tgd">${tr("Your sessions will show up here.")}</p>`}
  <p class="note">${tr("Training is saved on this device. Breath-hold training carries real risks: follow your instructor, never train in water alone.")}</p>`;}
function pbChart(h){const w=300,ht=90,mx=Math.max(...h.map(x=>x[1])),mn=Math.min(...h.map(x=>x[1]))*.9,x0=h[0][0],x1=Math.max(h[h.length-1][0],x0+1);
  const pts=h.map(([t,v])=>[(t-x0)/(x1-x0)*w,ht-(v-mn)/(mx-mn||1)*(ht-16)-6]);
  return `<h2 class="sec">${tr("PB progress")}</h2><div class="g" style="padding:14px"><svg viewBox="-6 -4 ${w+12} ${ht+8}" style="width:100%;height:auto;display:block"><path d="M${pts.map(p=>p.join(",")).join(" L")}" fill="none" stroke="var(--cyan)" stroke-width="2.5" stroke-linejoin="round"/>${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#fff" stroke="var(--cyan)" stroke-width="2"/>${i===pts.length-1?`<text x="${p[0]-4}" y="${p[1]-8}" text-anchor="end" font-size="11" font-weight="800" fill="var(--ink)">${fmt(h[i][1])}</text>`:""}`).join("")}</svg></div>`;}
function setup(id){const t=S(),x=EX[id];
  if(x.g==="hold"&&!t.safe)return safety(id);
  if(x.table&&!t.pb)return `${back()}<h1 class="h1">${x.e} ${x.n}</h1><div class="g tcard"><p>${tr("Your tables are built from your static PB. Do a max test first.")}</p><button class="btn y" data-tact="open" data-arg="max">⏱️ ${tr("Max test")}</button></div>`;
  const ph=phasesOf(id),tot=totalOf(ph);
  const rows=x.table?ph.filter(p=>p.k==="hold").map((p,i)=>{const r=ph[ph.indexOf(p)+1];return `<div class="tr"><span class="tn">${i+1}</span><span class="tb"><i class="hd" style="flex:${p.d}"><em>${fmt(p.d)}</em></i>${r&&r.k==="breathe"?`<i class="rs" style="flex:${r.d}"><em>${fmt(r.d)}</em></i>`:""}</span></div>`;}).join(""):"";
  const lvl=x.table?`<div class="g tlv"><button class="ibtn gl" data-tact="lvl" data-arg="${id}:-1" ${t.lvl[id]<=1?"disabled":""}>−</button><div><small>${tr("Level")}</small><b>${t.lvl[id]} / ${LV}</b><span>${id==="co2"?tr("hold {a} · rests 2:00 → 0:15",{a:fmt(ph[1].d)}):tr("holds {a} → {b} · rest 2:00",{a:fmt(ph[1].d),b:fmt(ph[ph.length-2].d)})}</span></div><button class="ibtn gl" data-tact="lvl" data-arg="${id}:1" ${t.lvl[id]>=LV?"disabled":""}>+</button></div><p class="tgd">${tr("Finish a table without stopping early and it levels up next time. PB {t}.",{t:fmt(t.pb)})}</p>`:"";
  return `${back()}<div class="lhd"><span class="lic">${x.e}</span><h1 class="h1">${x.n}</h1></div><p class="sub" style="margin:6px 0 14px">${x.d}</p>
  ${window.Lib?Lib.link(id):""}${lvl}${x.table?`<div class="tlight"><div class="tlegend"><span><i style="background:#f6ad2b"></i>${tr("hold")}</span><span><i style="background:#4C9BFF"></i>${tr("breathe")}</span></div><div class="tbars ttab">${rows}</div></div>`:`<div class="g tcard"><b>${tp(ph.length,"{n} step","{n} steps")} · ${tot?fmt(tot):tr("open")}${ph.some(p=>!p.d)?" + "+tr("your holds"):""}</b><ol class="tsteps">${[...new Map(ph.map(p=>[p.t,p])).values()].slice(0,7).map(p=>`<li><b>${e(tl(p.t))}</b>${p.d?` · ${p.d}s`:" · "+tr("until you stop")}${p.s?`<span>${e(tr(p.s))}</span>`:""}</li>`).join("")}</ol></div>`}
  ${x.max||x.table?`<div class="trap g"><small>⚠ ${tr("DRY ONLY")}</small>${tr("Lying down or seated, never in water, with someone nearby. Stop at any dizziness or tingling.")}</div>`:""}
  ${x.buddy?`<div class="trap g"><small>⚠ ${tr("BUDDY REQUIRED")}</small>${tr("Someone walks right beside you, ready to catch you. Soft ground only.")}</div>`:""}
  ${x.g==="hold"&&tableToday()&&!x.noApnea?`<div class="trap g"><small>⚠ ${tr("ALREADY DONE TODAY")}</small>${tr("You already did a breath-hold session today. Never do a CO₂ and an O₂ table on the same day.")}</div>`:""}
  <div class="endcta"><div><button class="btn y" data-tact="start" data-arg="${id}">▶ ${tr("Start")} · ${tot?"≈ "+Math.ceil(tot/60)+" min":tr("open")}</button></div></div>`;}
const back=()=>`<div class="ltop"><button class="x g" data-tab="train" aria-label="Back">‹</button><span class="t">${tr("Breath training")}</span></div>`;
function safety(id){return `${back()}<div class="lhd"><span class="lic">🛟</span><h1 class="h1">${tr("Before your first hold")}</h1></div><p class="sub" style="margin:6px 0 14px">${tr("Breath-hold training is safe when you respect a few rules. Read them once.")}</p>
  <div class="g tcard"><ol class="tsafe">${SAFE.map(s=>`<li>${s}</li>`).join("")}</ol></div>
  <div class="endcta"><div><button class="btn y" data-tact="agree" data-arg="${id}">${tr("I understand · continue")}</button></div></div>`;}

/* ---------- runner ---------- */
let R=null,tk=0,wl=null;
/* voice coach: pre-recorded clips (audio/voice/<slug>.mp3) */
const NUMW=["zero","one","two","three","four","five","six","seven","eight","nine","ten"];
/* other languages: the device voice reads the translated cue */
function phrase(p,first){if(LANG!=="en")return phraseL(p);return phraseEn(p);}
function phraseL(p){const x=p.t||"";let m;
  if((m=x.match(/^Hold (\d)\/(\d)$/)))return tr("Hold {i} of {n}",{i:m[1],n:m[2]});
  if((m=x.match(/^Warm-up hold (\d)$/)))return tr("Warm-up hold {i}",{i:m[1]})+". "+tr("Tap breathe when you stop");
  if(x==="Hold"&&p.k==="hold"&&!p.d)return tr("Hold")+". "+tr("Tap breathe when you stop");
  if(x==="Walk on a breath hold")return tr("Walk on a breath hold")+". "+tr("Tap breathe when you stop");
  if(x==="MAX")return tr("Max attempt. Relax, and stop while you still feel in control");
  if(x==="Recovery breathing")return tr("Recovery breathing. You're done");
  return tl(x);}
function phraseEn(p){const t=p.t||"";let m;
  if((m=t.match(/^Hold (\d)\/(\d)$/)))return `Hold ${NUMW[+m[1]]} of ${NUMW[+m[2]]}`;
  if((m=t.match(/^Hold (\d)$/)))return `Hold ${NUMW[+m[1]]}`;
  if((m=t.match(/^Warm-up hold (\d)$/)))return `Warm-up hold ${NUMW[+m[1]]}. Tap breathe when you stop`;
  if(t==="MAX")return "Max attempt. Relax, and stop while you still feel in control";
  if(t==="Walk on a breath hold")return "Walk on a breath hold. Tap breathe when you stop";
  if(t==="Breathe-up")return "Breathe up";
  if(t==="OK sign + smile")return "OK sign, and smile";
  if(t==="Pull the belly in & up")return "Pull the belly in and up";
  if(t==="Recovery breathing")return "Recovery breathing. You're done";
  if(t==="Hold"&&p.k==="hold"&&!p.d)return "Hold. Tap breathe when you stop";
  return t;}
const slug=x=>x.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const VA=new Audio();VA.preload="auto";
let SV=null;const svoice=()=>{if(SV!==null)return SV;try{const vs=speechSynthesis.getVoices().filter(v=>v.lang&&v.lang.slice(0,2).toLowerCase()===LANG);SV=vs.find(v=>/premium|enhanced|natural|neural/i.test(v.name))||vs.find(v=>v.localService)||vs[0]||null;}catch(err){SV=null;}return SV;};
const sayL=x=>{try{if(!("speechSynthesis" in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(x);u.lang=Lang.speech();const v=svoice();if(v)u.voice=v;u.rate=.95;speechSynthesis.speak(u);}catch(err){}};
const say=(x)=>{if(!S().voice||!x)return;if(LANG!=="en")return sayL(x);try{VA.pause();VA.src=`audio/voice/${slug(x)}.mp3`;VA.currentTime=0;VA.play().catch(()=>{});}catch(err){}};
function voiceList(){const t={pb:120,lvl:{co2:1,o2:1}},L=new Set(["Ten seconds","Ten seconds. Get ready to hold","Session complete. Well done"]);
  Object.keys(EX).forEach(id=>{const x=EX[id];const sets=x.table?[1,4,8].map(l=>table(id,{pb:120,lvl:{co2:l,o2:l}})):[x.ph(t)];sets.forEach(ph=>ph.forEach(p=>L.add(phraseEn(p))));});
  return [...L].map(x=>[slug(x),x]);}
let AC=null;const beep=(f,ms)=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;g.gain.value=.06;o.connect(g);g.connect(AC.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+ms/1000);o.stop(AC.currentTime+ms/1000);}catch(err){}};
const COL={breathe:"#14a9c9",in:"#14a9c9",out:"#3cc9e0",hold:"#f6ad2b",empty:"#a98bff",rest:"#1aa86b",move:"#f6ad2b",stretch:"#1aa86b"};
const isHold=p=>p.k==="hold"||p.k==="move";
const PILL={breathe:tr("Breathe-up"),in:tr("Inhale"),out:tr("Exhale"),hold:tr("Hold"),empty:tr("Empty hold"),rest:tr("Recovery breaths"),move:tr("Hold · walk"),stretch:tr("Stretch")};
const pill=p=>EX[R.id].g==="hold"&&p.k==="breathe"?tr("Pre-breathe"):(PILL[p.k]||p.k);
const SQ=["in","hold","out","empty"],isSq=()=>R&&R.id==="box";
const hUI=p=>R&&isHold(p)&&!EX[R.id].noApnea;
function start(id){const ph=phasesOf(id);R={id,ph,i:0,t0:Date.now(),off:0,paused:false,holds:[],contr:[],start:Date.now(),early:false,surf:false,lv:.25,lv0:.25};loop();
  awake(true);
  if(NA()){Native.notifState(true);Native.live.start(Object.assign({exercise:EX[id].n,emoji:EX[id].e},natState()));}
  H.go("trun");enter();}
/* at = exact time the step started (carried over from the previous step's end), quiet = silent catch-up */
function enter(at,quiet){const p=R.ph[R.i];R.t0=at||Date.now();R.off=0;R.c1=null;R.cue={};R.lv0=R.lv;
  if(!quiet){H.haptic(isHold(p)?[60,40,60]:40);if(!S().voice)beep(isHold(p)?660:440,160);
    const pv=R.ph[R.i-1];if(!(pv&&pv.t===p.t&&p.d&&p.d<=4&&p.k==="stretch"))say(phrase(p));}
  patch();if(!quiet)nat();}
const el=()=>(Date.now()-R.t0)/1000+R.off;
/* ---------- native iOS: screen on, Live Activity, step notifications (native.js) ---------- */
const NA=()=>!!(window.Native&&Native.ok);
function awake(on){if(NA()){Native.keepAwake(on);return;}
  try{if(on){if(!wl&&navigator.wakeLock)navigator.wakeLock.request("screen").then(w=>{wl=w;w.addEventListener&&w.addEventListener("release",()=>{if(wl===w)wl=null;});}).catch(()=>{});}else{wl&&wl.release();wl=null;}}catch(err){}}
const plain=x=>String(x).replace(/<[^>]*>/g,"").trim();
function natState(){const p=R.ph[R.i],x=EX[R.id],t=R.paused?R.off:el(),nx=R.ph[R.i+1],st=Date.now()-t*1000;
  return {title:tl(p.t),subtitle:tr(p.s||""),kind:p.k,start:Math.round(st),end:p.d?Math.round(st+p.d*1000):null,step:plain(meta()).replace(x.e,"").trim(),
    next:nx?tl(nx.t)+(nx.d?" · "+fmt(nx.d):""):tr("Done"),paused:!!R.paused,shown:p.d?Math.max(0,p.d-t):t};}
/* every step still to come, as notifications: they ring even if the phone is locked and the app asleep */
function natNotifs(){if(!R||R.done||R.paused){Native.cancel("sess");return;}
  const p=R.ph[R.i],x=EX[R.id];if(!p.d){Native.cancel("sess");return;}
  let at=Math.round(R.t0+(p.d-R.off)*1000);const items=[];
  for(let k=R.i+1;k<R.ph.length&&items.length<58;k++){const q=R.ph[k];
    items.push({id:"s"+k,title:`${x.e} ${tl(q.t)}${q.d?" · "+fmt(q.d):""}`,body:q.d?(tr(q.s)||x.n):`${q.s?tr(q.s)+". ":""}${tr("Open the app and tap Breathe when you stop.")}`,at});
    if(!q.d)return Native.schedule("sess",items);
    at+=q.d*1000;}
  items.push({id:"end",title:`${x.e} ${tr("Session complete")}`,body:tr("Well done! Open Ducky Dive to save it."),at});
  Native.schedule("sess",items);}
function nat(){if(!NA()||!R||R.done)return;Native.live.update(natState());natNotifs();}
function natEnd(){if(!NA())return;Native.live.end();Native.cancel("sess");}
/* back from the Lock Screen: replay the steps that ended while the app was asleep */
function catchUp(){if(!R||R.done||R.paused)return;let n=0;
  while(R&&!R.done){const p=R.ph[R.i];if(!p.d)break;const end=R.t0+(p.d-R.off)*1000;if(Date.now()<end)break;
    if(isHold(p)&&!EX[R.id].noApnea)R.holds.push(p.d);if(isHold(p)&&R.c1!=null&&p.d-R.c1>=30)R.surf=true;
    if(R.i+1>=R.ph.length){finish(!R.early);return;}
    R.i++;enter(end,true);n++;}
  if(n){say(phrase(R.ph[R.i]));nat();}}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&R&&!R.done){catchUp();if(R&&!R.done)awake(true);}});
/* lung level 0..1 for the gauge */
function level(p,t){const f=p.d?Math.min(1,t/p.d):0,a=R.lv0;
  switch(p.k){case "in":return a+(.92-a)*ease(f);case "out":return a+(.18-a)*ease(f);case "hold":case "move":return p.d||R.ph[R.i-1]?Math.max(a,.82):.82;case "empty":return Math.min(a,.22);
    default:return .5+.07*Math.sin(t*2*Math.PI/5);}}
const ease=f=>f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2;
function segW(p){return p.d?Math.max(88,Math.min(170,p.d*4.5+48)):120;}
function track(){return R.ph.map((p,k)=>`<div class="seg ${k<R.i?"past":k===R.i?"on":""}" style="--c:${COL[p.k]};width:${segW(p)}px"><i class="sf"></i><em>${k===R.i?tr("Now"):k===R.i+1?tr("Next"):tr("Then")}</em><b>${e(tl(p.t))}</b><span>${p.d?(isSq()?p.d+"s":fmt(p.d)):tr("open")}</span></div>`).join("");}
function ctl(){const p=R.ph[R.i];return hUI(p)?`<button class="btn gl" data-tc="contr" id="tcb">${R.c1!=null?tr("Contraction ✓")+" "+fmt(R.c1):tr("First contraction")}</button><button class="btn y stack2" data-tc="breath"><span>${tr("End hold")}</span><small>${tr("start recovery breaths")}</small></button>`:`<button class="btn gl" data-tc="pause">${R.paused?"▶ "+tr("Resume"):"❚❚ "+tr("Pause")}</button><button class="btn gl" data-tc="skip">${tr("Skip")} ›</button>`;}
document.addEventListener("click",ev=>{const b=ev.target.closest("#tctl [data-tc]");if(b&&R&&!R.done)act(b.dataset.tc,b.dataset.arg);});
function meta(){const x=EX[R.id],holdsN=R.ph.filter(isHold).length,hi=R.ph.slice(0,R.i+1).filter(isHold).length;return `${x.e} ${holdsN&&!x.noApnea?`${tr("hold")} ${Math.min(hi,holdsN)}/${holdsN}`:`${R.i+1}/${R.ph.length}`}`;}
function runView(){if(!R)return home();const x=EX[R.id],p=R.ph[R.i];
  if(isSq())return boxView(p);
  return `<div class="fh"><button class="x g" data-tact="quit" aria-label="Stop">✕</button><div class="prog"><i id="tpg" style="width:${R.i/R.ph.length*100}%"></i></div><span class="meta" id="tmeta">${meta()}</span></div>
  <div class="trun2" id="trun" style="--c:${COL[p.k]}">
   <div class="tph"><span class="tpill" id="tpill">${e(pill(p))}</span><h2 id="tph">${e(tl(p.t))}</h2><p id="ths">${e(tr(p.s||""))}</p></div>
   ${isSq()?sqView(p):`<div class="ttank g"><div class="tliq" id="tliq"><svg class="twv" viewBox="0 0 400 20" preserveAspectRatio="none"><path d="M0 10 Q 50 0 100 10 T 200 10 T 300 10 T 400 10 V 20 H 0 Z"/></svg></div><b id="ttm">${p.d?fmt(p.d):"0:00"}</b><div class="ttime"><i id="tbar"></i></div></div>`}
   <div class="ttl"><small>${tr("Up next")}</small><div class="ttrack" id="ttrack">${track()}</div></div>
   <div class="row tctl" id="tctl">${ctl()}</div>
   ${x.g==="hold"&&!x.noApnea?`<div class="tsafe2">⚠ ${tr("Dry land training only • Never train in water")}</div><p class="tgd" style="text-align:center;margin-top:4px">${tr("Stop at any unusual feeling. Recovery breaths after every hold.")}</p>`:""}</div>`;}
/* square breathing (mockup 05): an orb travels a glass square, one side per phase */
const SQL={in:["↑",tr("Inhale")],hold:["↓",tr("Hold")],out:["↓",tr("Exhale")],empty:["↑",tr("Hold")]};
function boxView(p){const lab=(k,c)=>`<span class="sql ${c}" data-k="${k}">${SQL[k][0]} ${SQL[k][1]} • 4s</span>`,n=Math.round(R.ph.length/4);
  return `<div class="bxh"><button class="x g" data-tact="quit" aria-label="Stop">‹</button><b>${tr("Breath Training • Box 4:4:4:4")}</b><span class="meta" id="tmeta">${meta()}</span></div>
  <div class="trun2 bx" id="trun" style="--c:${COL[p.k]}">
   <span id="tph" hidden></span><span id="ths" hidden></span><i id="tpg" hidden></i>
   <div class="tsq"><img class="sqimg" src="img/hd/square.webp" alt=""><svg viewBox="0 0 300 300" aria-hidden="true"><rect class="sqt" x="34" y="34" width="232" height="232" rx="50"/><rect class="sqt2" x="34" y="34" width="232" height="232" rx="50"/><path id="sqp" class="sqa" d="M84 34 H216 A50 50 0 0 1 266 84 V216 A50 50 0 0 1 216 266 H84 A50 50 0 0 1 34 216 V84 A50 50 0 0 1 84 34 Z"/><image id="sqo" class="sqoi" href="img/hd/orb-dot.webp" width="44" height="44" x="62" y="12"/></svg>
    ${lab("in","t")}${lab("hold","r")}${lab("out","b")}${lab("empty","l")}
    <div class="sqc"><b id="ttm">04s</b><span class="of">${tr("of 4s")}</span><em id="tpill">${SQL[p.k][0]} ${e(SQL[p.k][1])} ${SQL[p.k][0]}</em><img src="img/hd/duck.webp" alt=""></div></div>
   <div class="ttl"><small>${tr("Upcoming timeline • What’s coming next")}</small><div class="ttrack" id="ttrack">${track()}</div></div>
   <div class="bxpace">${tr("Pacing: 4s Inhale → 4s Hold → 4s Exhale → 4s Hold")}</div>
   <div class="bxcy g"><div><b id="bxc">${tr("Cycle {i} of {n}",{i:Math.floor(R.i/4)+1,n})}</b><span id="bxt">${tr("{a} of {b}",{a:"00:00",b:mmss(totalOf(R.ph))})}</span></div><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="14" class="r0"/><circle id="bxr" cx="18" cy="18" r="14" class="r1" stroke-dasharray="88" stroke-dashoffset="88" transform="rotate(-90 18 18)"/></svg></div>
   <div class="tsafe2">⚠ ${tr("Dry land training only • Lie down or sit safely")}</div>
   <div class="row tctl" id="tctl">${ctl()}</div></div>`;}
const mmss=t=>{t=Math.max(0,Math.round(t));return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0");};
function patch(){const root=document.getElementById("trun");if(!root)return;const p=R.ph[R.i];root.style.setProperty("--c",COL[p.k]);
  const q=id=>document.getElementById(id);q("tph").textContent=tl(p.t);if(q("tpill"))q("tpill").textContent=isSq()?`${SQL[p.k][0]} ${SQL[p.k][1]} ${SQL[p.k][0]}`:pill(p);if(q("bxc"))q("bxc").textContent=tr("Cycle {i} of {n}",{i:Math.floor(R.i/4)+1,n:Math.round(R.ph.length/4)});document.querySelectorAll(".sql").forEach(l=>l.classList.toggle("on",l.dataset.k===p.k));q("ths").textContent=tr(p.s||"");q("tmeta").innerHTML=meta();q("tpg").style.width=(R.i/R.ph.length*100)+"%";q("tctl").innerHTML=ctl();
  root.classList.remove("swap");void root.offsetWidth;root.classList.add("swap");
  const trk=q("ttrack");[...trk.children].forEach((c,k)=>{c.className="seg"+(k<R.i?" past":k===R.i?" on":"");const em=c.querySelector("em");if(em)em.textContent=k===R.i?tr("Now"):k===R.i+1?tr("Next"):tr("Then");c.querySelector(".sf").style.transform="";});
  const cur=trk.children[R.i];if(cur)trk.style.transform=`translateX(${-cur.offsetLeft}px)`;}
function tick(){if(!R||R.done||R.paused)return;const p=R.ph[R.i],t=el();
  if(p.d){const left=p.d-t,L=Math.ceil(left),nx=R.ph[R.i+1];
    if(p.d>=20&&L===10&&!R.cue[10]){R.cue[10]=1;say(LANG==="en"?(nx&&isHold(nx)&&!EX[R.id].noApnea?"Ten seconds. Get ready to hold":"Ten seconds"):(nx&&isHold(nx)&&!EX[R.id].noApnea?tr("Ten seconds. Get ready to hold"):tr("Ten seconds")));}
    if(L<=3&&L>=1&&!R.cue[L]&&p.d>=6){R.cue[L]=1;beep(880,70);}
    if(left<-1.5){catchUp();return;}
    if(left<=0){if(isHold(p)&&!EX[R.id].noApnea)R.holds.push(p.d);if(isHold(p)&&R.c1!=null&&p.d-R.c1>=30)R.surf=true;next(R.t0+(p.d-R.off)*1000);return;}}
  else if(isHold(p)){const m=Math.floor(t/30);if(m>0&&!R.cue["m"+m]){R.cue["m"+m]=1;beep(520,70);}}}
let rafOn=false,loopId=null;
function loop(){if(loopId)return;loopId=setInterval(()=>{if(!R||R.done){clearInterval(loopId);loopId=null;return;}tick();},100);if(!rafOn){rafOn=true;requestAnimationFrame(frame);}}
function frame(){if(!R||R.done||document.hidden){rafOn=false;return;}requestAnimationFrame(frame);
  const sq=document.getElementById("sqp");if(sq){const p=R.ph[R.i],t=R.paused?R.off:el(),side=Math.max(0,SQ.indexOf(p.k)),f=p.d?Math.min(1,t/p.d):0,L=sq.getTotalLength(),pt=sq.getPointAtLength(L*((side+f)/4)),o=document.getElementById("sqo");
    o.setAttribute("x",pt.x-22);o.setAttribute("y",pt.y-22);sq.style.strokeDashoffset=L*(1-(side+f)/4);sq.style.strokeDasharray=L;document.getElementById("ttm").textContent=String(Math.max(0,Math.ceil(p.d-t))).padStart(2,"0")+"s";
    const done=totalOf(R.ph.slice(0,R.i))+Math.min(t,p.d||0),tot=totalOf(R.ph),bt=document.getElementById("bxt"),br=document.getElementById("bxr");if(bt)bt.textContent=tr("{a} of {b}",{a:mmss(done),b:mmss(tot)});if(br)br.setAttribute("stroke-dashoffset",88*(1-done/tot));
    const segs=document.querySelectorAll("#ttrack .seg");const sp=(k,txt)=>{const c=segs[k]&&segs[k].querySelector("span");if(c)c.textContent=txt;};sp(R.i,tr("{s}s remaining",{s:Math.max(0,Math.ceil(p.d-t))}));sp(R.i+1,tr("Starts in {s}s",{s:Math.max(0,Math.ceil(p.d-t))}));
    const cur=document.querySelector("#ttrack .seg.on .sf");if(cur)cur.style.transform=`scaleX(${f})`;return;}
  const liq=document.getElementById("tliq");if(!liq)return;const p=R.ph[R.i],t=R.paused?R.off:el();
  const lv=level(p,t);if(!R.paused)R.lv=lv;liq.style.transform=`translateY(${(1-lv)*100}%)`;
  const tm=document.getElementById("ttm"),bar=document.getElementById("tbar");
  if(p.d){tm.textContent=fmt(Math.ceil(p.d-t));bar.style.transform=`scaleX(${Math.min(1,t/p.d)})`;}else{tm.textContent=fmt(t);bar.style.transform=`scaleX(${(t%60)/60})`;}
  const cur=document.querySelector("#ttrack .seg.on .sf");if(cur)cur.style.transform=`scaleX(${p.d?Math.min(1,t/p.d):Math.min(1,t/120)})`;}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&R&&!R.done&&!rafOn){rafOn=true;requestAnimationFrame(frame);}});
function next(at){if(R.i+1>=R.ph.length)return finish(!R.early);R.i++;enter(at);}
function finish(full){const t=S(),x=EX[R.id],dur=Math.round((Date.now()-R.start)/1000),hold=x.noApnea?0:Math.round(R.holds.reduce((a,b)=>a+b,0)),mx=R.holds.length?Math.round(Math.max(...R.holds)):0;
  awake(false);natEnd();
  if(!full&&dur<20){R=null;H.go("train");return;}
  const rec={t:Date.now(),k:R.id,dur,hold,max:x.noApnea?0:mx,full,contr:R.contr.length?Math.round(R.contr[0]):null};t.log.push(rec);if(t.log.length>800)t.log.splice(0,t.log.length-800);
  const extra=[];let newPB=false;const cand=R.id==="max"?(R.holds[R.holds.length-1]||0):0;
  if(R.id==="max"&&cand>t.pb&&R.holds.length>=3){newPB=!!t.pb;t.pb=Math.round(cand);t.pbHist.push([Date.now(),t.pb]);if(newPB)extra.push("t_pb");}
  if(x.table&&full){t.lvl[R.id]=Math.min(LV,(t.lvl[R.id]||1)+1);}
  if(R.surf)extra.push("t_surf");
  const got=check(extra);H.save();
  R={done:true,rec,got,newPB,firstPB:R.id==="max"&&t.pbHist.length===1&&R.holds.length>=3,id:R.id};H.go("tdone");
  if(full)say(LANG==="en"?"Session complete. Well done":tr("Session complete. Well done"));if(got.length||newPB)setTimeout(()=>H.confetti(),200);}
function doneView(){if(!R||!R.done)return home();const t=S(),x=EX[R.id],r=R.rec;
  return `<div class="g res"><div style="font-size:48px">${R.newPB||R.firstPB?"🏆":r.full?"🫧":"👍"}</div>
  <div class="verdict">${R.newPB?tr("New personal best!"):R.firstPB?tr("PB saved"):r.full?tr("Session complete"):tr("Stopped early: that's fine")}</div>
  ${R.id==="max"&&r.max?`<div class="big">${fmt(R.newPB||R.firstPB?t.pb:r.max)}</div><p class="sub">${R.newPB||R.firstPB?tr("Your tables now follow this PB."):tr("PB stays {t}. Holds vary day to day: totally normal.",{t:fmt(t.pb)})}</p>`:""}
  <div class="grid4" style="margin-top:14px"><div class="st g"><small>${tr("Time")}</small><b>${fmt(r.dur)}</b></div><div class="st g"><small>${x.noApnea?tr("Streak"):tr("Breath holds")}</small><b>${x.noApnea?"🔥 "+streak():fmt(r.hold)}</b></div>${r.contr!=null?`<div class="st g"><small>${tr("1st contraction")}</small><b>${fmt(r.contr)}</b></div>`:""}${x.table&&r.full?`<div class="st g"><small>${tr("Next time")}</small><b>${tr("Level")} ${t.lvl[R.id]}</b></div>`:""}</div>
  ${R.got.length?`<h2 class="sec" style="text-align:left">${tr("New trophies")}</h2><div class="badges">${R.got.map(id=>{const z=TRO[TROI[id]];return `<div class="bd g"><img class="bimg" src="${troImg(id)}" alt="" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'e',textContent:'🏅'}))"><b>${z[1]}</b><span>${z[2]}</span></div>`;}).join("")}</div>`:""}
  <div class="endcta"><div><button class="btn y" data-tab="train">${tr("Back to training")}</button></div></div></div>`;}
function act(a,arg){const t=S();switch(a){
  case "open":H.go("tsetup",arg);break;
  case "agree":t.safe=Date.now();H.save();H.go("tsetup",arg);break;
  case "lvl":{const [id,d]=arg.split(":");t.lvl[id]=Math.min(LV,Math.max(1,(t.lvl[id]||1)+(+d)));H.save();H.go("tsetup",id);break;}
  case "voice":t.voice=!t.voice;H.save();H.toast(t.voice?"🔊 "+tr("Voice coach on"):"🔇 "+tr("Voice coach off"));H.go("train");break;
  case "start":start(arg);break;
  case "contr":if(R&&R.c1==null){R.c1=el();R.contr.push(R.c1);H.haptic(30);const b=document.getElementById("tcb");if(b)b.textContent=tr("Contraction ✓")+" "+fmt(R.c1);}break;
  case "breath":{const p=R.ph[R.i],tt=el();R.holds.push(tt);if(R.c1!=null&&tt-R.c1>=30)R.surf=true;if(p.d&&tt<p.d-1)R.early=true;
    next();break;}
  case "pause":if(R.paused){R.t0=Date.now();R.paused=false;}else{R.off=el();R.paused=true;}{const c=document.getElementById("tctl");if(c)c.innerHTML=ctl();}nat();break;
  case "skip":next();break;
  case "quit":if(R&&!R.done){const p=R.ph[R.i];if(isHold(p))R.holds.push(el());finish(false);}else H.go("train");break;}}

window.Train={voiceList,init(h){H=h;},home,setup,runView,doneView,act,trophies:TRO,running:()=>!!(R&&!R.done),stats:()=>({pb:S().pb,streak:streak(),week:holdSum(weekStart()),trainedToday:S().log.some(x=>day(x.t)===today())})};
})();
