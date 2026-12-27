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
const S=()=>{const t=H.store();t.pb=t.pb||0;t.pbHist=t.pbHist||[];t.log=t.log||[];t.tro=t.tro||{};t.lvl=t.lvl||{co2:1,o2:1};t.prog=t.prog||{st:0,done:[],tough:0,cyc:1};t.rem=t.rem||{on:false,h:18,m:0,days:[1,3,5]};if(t.voice===undefined)t.voice=true;return t;};
const fmt=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");};
const r5=x=>Math.max(5,Math.round(x/5)*5);
const day=ts=>{const d=new Date(ts);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");};
const today=()=>day(Date.now());
const e=s=>H.esc(String(s));

/* ---------- catalogue ---------- */
// phase: {k:"breathe"|"in"|"out"|"hold"|"empty"|"rest"|"move"|"stretch", d:seconds or 0 = open (tap to end), t:title, s:subtitle}
const P=(k,d,t,s)=>({k,d,t,s});
function cyc(n,parts){const a=[];for(let i=0;i<n;i++)parts.forEach(p=>a.push(Object.assign({},p,{c:i+1,n})));return a;}
/* levels 1..8 for the breathing and flexibility drills too: they grow with the rating given at the end of each session */
const boxS=l=>4+Math.floor((l-1)/2),calmR=l=>[4+Math.floor((l-1)/3),Math.min(12,7+l)],recN=l=>3+Math.floor((l-1)/3);
const EX={
 box:{g:"relax",e:"🟦",n:tr("Box breathing"),d:tr("Inhale 4 · hold 4 · exhale 4 · hold 4. Calms the mind before training or a dive day."),min:5,
   ph:(t,l)=>{const s=boxS(l);return cyc(Math.round((288+30*(l-1))/(4*s)),[P("in",s,"Inhale","through the nose, belly first"),P("hold",s,"Hold","soft, no tension"),P("out",s,"Exhale","slow and passive"),P("empty",s,"Pause","lungs relaxed")]);},noApnea:true,lv:l=>{const s=boxS(l);return tr("{s} s per side · {n} cycles",{s,n:Math.round((288+30*(l-1))/(4*s))});}},
 calm:{g:"relax",e:"🌊",n:tr("Calm breathing 1:2"),d:tr("Inhale 4, exhale 8. The long exhale slows the heart: the classic relaxation breathe-up."),min:5,
   ph:(t,l)=>{const [a,b]=calmR(l);return cyc(Math.round((300+30*(l-1))/(a+b)),[P("in",a,"Inhale","belly, then ribs"),P("out",b,"Exhale","long, passive, let it go")]);},lv:l=>{const [a,b]=calmR(l);return tr("inhale {a} s · exhale {b} s",{a,b});}},
 full:{g:"relax",e:"🫁",n:tr("Full breath practice"),d:tr("Learn the 3-stage full breath: belly, ribs, chest. Short comfortable holds only."),min:4,
   ph:(t,l)=>cyc(Math.min(12,5+l),[P("out",6,"Exhale","passive, a bit more than usual"),P("in",3,"Belly","fill the belly"),P("in",3,"Ribs","expand the sides"),P("in",3,"Chest","top up, shoulders soft"),P("hold",4+2*(l-1),"Hold","relax everything"),P("out",8,"Exhale","slow"),P("rest",14,"Breathe normally","")]),noApnea:true,lv:l=>tr("{n} rounds · holds {s} s",{n:Math.min(12,5+l),s:4+2*(l-1)})},
 recov:{g:"relax",e:"👌",n:tr("Recovery breathing drill"),d:tr("Make the post-dive hook breaths automatic: passive exhale, quick full inhale, short hold. 3 sets with normal breathing between."),min:3,
   ph:(t,l)=>{const a=[],n=recN(l);for(let s=0;s<n;s++){for(let i=0;i<3;i++)a.push(P("out",2,"Passive exhale","open airways"),P("in",1,"Quick full inhale","“hope”"),P("hold",2,"Brief hold",""));a.push(P("rest",s<n-1?50:5,s<n-1?"Breathe normally":"OK sign + smile",s<n-1?"no extra breaths":"👌"));}return a;},noApnea:true,lv:l=>tp(recN(l),"{n} set","{n} sets")},
 max:{g:"hold",e:"⏱️",n:tr("Max test (dry)"),d:tr("Two easy warm-up holds, then your maximum. Sets your PB and builds your tables. Every 2 weeks is enough."),min:12,
   ph:t=>[P("breathe",120,"Breathe-up","relaxed, normal volume, long exhales"),P("hold",0,"Warm-up hold 1","easy · stop at the first contraction"),P("rest",120,"Recover","recovery breaths, then calm breathing"),P("hold",0,"Warm-up hold 2","a little longer, still easy"),P("rest",150,"Breathe-up","longer rest before the max"),P("hold",0,"MAX","relax, observe, stop while you still feel in control")],max:true},
 co2:{g:"hold",e:"🟡",n:tr("CO₂ table"),d:tr("Same hold every round, rest shrinks by 15 s. Builds tolerance to the urge to breathe. No low O₂."),min:20,table:true},
 co2b:{g:"hold",e:"🟡",hide:true,n:tr("CO₂ table · breath count"),d:tr("Same hold every round, but you rest by breaths, not seconds: 8 breaths, then 7… down to 1. The coach counts them; after your final inhale, tap to start the hold."),min:16,table:true},
 o2:{g:"hold",e:"🔵",n:tr("O₂ table"),d:tr("Full 2:00 rest each round, hold grows. Gets you used to longer holds. Never past 80% of your PB."),min:22,table:true},
 wu:{g:"hold",e:"🌅",n:tr("Dive-day warm-up"),d:tr("Three progressive holds to wake up the dive response before a pool or sea session."),min:8,
   ph:t=>[P("breathe",90,"Breathe-up","relaxed, normal volume"),P("hold",r5(t.pb*.3)||30,"Hold 1","easy"),P("rest",90,"Recover",""),P("hold",r5(t.pb*.4)||40,"Hold 2","relax the face and shoulders"),P("rest",120,"Recover",""),P("hold",r5(t.pb*.5)||50,"Hold 3","you're ready")],needPB:false},
 walk:{g:"hold",e:"🚶",n:tr("Apnea walk"),d:tr("Hold and walk slowly. Advanced, with a buddy at your side, on soft ground, far from roads, stairs and water."),min:12,buddy:true,
   ph:t=>cyc(5,[P("breathe",90,"Breathe-up","standing, relaxed"),P("move",0,"Walk on a breath hold","slow steps · stop at strong contractions")])},
 uddi:{g:"flex",e:"🌀",n:tr("Uddiyana bandha"),d:tr("Diaphragm flexibility for depth. Empty stomach, seated or standing. Gentle: never force it."),min:4,
   ph:(t,l)=>cyc(Math.min(12,4+l),[P("breathe",12,"Breathe calmly",""),P("out",4,"Exhale fully","relaxed"),P("empty",7+l,"Pull the belly in & up","fake inhale, glottis closed"),P("in",4,"Release, then inhale","soft"),P("rest",15,"Recover","normal breathing")]),noApnea:true,lv:l=>tr("{n} reps · {s} s belly lock",{n:Math.min(12,4+l),s:7+l})},
 stretch:{g:"flex",e:"🧘",n:tr("Rib & chest stretch"),d:tr("Open the ribcage for a fuller breath: side bends and twists, breathing slowly."),min:4,
   ph:(t,l)=>{const z=d=>Math.round(d*(1+.12*(l-1)));return [P("stretch",z(25),"Side bend left","arms overhead, breathe into the right ribs"),P("stretch",z(25),"Side bend right","breathe into the left ribs"),P("stretch",z(25),"Twist left","lengthen the spine"),P("stretch",z(25),"Twist right",""),P("stretch",z(30),"Chest opener","hands behind, lift the chest"),P("stretch",z(30),"Child's pose","breathe into the back"),P("stretch",z(30),"Side bend left","deeper"),P("stretch",z(30),"Side bend right","deeper")];},noApnea:true,lv:l=>tr("poses {a} to {b} s",{a:Math.round(25*(1+.12*(l-1))),b:Math.round(30*(1+.12*(l-1)))})}
};
const GROUPS=[["relax",tr("Breathe & relax"),tr("No breath holds beyond a few seconds. Do them any day.")],["hold",tr("Breath-hold training"),tr("Dry only, lying down or seated, with someone nearby.")],["flex",tr("Flexibility"),tr("Diaphragm and ribcage. Great on rest days.")]];
const LV=8;
/* CO₂ tables (by time or by breath count) share one level and go to 20: holds grow from 40% to 65% of your best hold
   (levels 1-11), then the recovery shrinks (12-20). Since holds are a share of your PB, a new PB rebuilds every table. */
const lvKey=id=>id==="co2b"?"co2":id,lvMax=id=>lvKey(id)==="co2"?20:LV;
const hasLv=id=>!!(EX[id]&&(EX[id].table||EX[id].lv));
const lvOf=id=>Math.min(lvMax(id),Math.max(1,S().lvl[lvKey(id)]||1));
const setLv=(id,v)=>{S().lvl[lvKey(id)]=Math.min(lvMax(id),Math.max(1,v));};
const co2Pct=l=>Math.min(.65,.40+.025*(l-1)),co2Cut=l=>Math.max(0,l-11)*5;
const co2Id=()=>S().co2mode==="breaths"?"co2b":"co2";
function table(kind,t){const pb=t.pb,l=Math.min(lvMax(kind),Math.max(1,t.lvl[lvKey(kind)]||1)),a=[P("breathe",120,"Breathe-up","relaxed, normal volume, long exhales")];
  if(kind==="co2"){const h=r5(pb*co2Pct(l));const rests=[120,105,90,75,60,45,30].map(r=>Math.max(10,r-co2Cut(l)));for(let i=0;i<8;i++){a.push(Object.assign(P("hold",h,"Hold "+(i+1)+"/8","same hold, relax into it"),{c:i+1,n:8}));if(i<7)a.push(P("breathe",rests[i],"Breathe","recovery breaths, then calm"));}}
  else if(kind==="co2b"){const h=r5(pb*co2Pct(l)),cut=Math.floor(Math.max(0,l-11)/2);for(let i=0;i<8;i++){a.push(Object.assign(P("count",0,"Count your breaths","slow and relaxed, the coach counts"),{b:Math.max(1,8-i-cut)}));a.push(Object.assign(P("hold",h,"Hold "+(i+1)+"/8","same hold, relax into it"),{c:i+1,n:8}));}}
  else{const top=Math.min(.8,.62+.025*(l-1)),lo=.4;for(let i=0;i<8;i++){a.push(Object.assign(P("hold",r5(pb*(lo+(top-lo)*i/7)),"Hold "+(i+1)+"/8","a little longer each round"),{c:i+1,n:8}));if(i<7)a.push(P("breathe",120,"Breathe","full recovery"));}}
  a.push(P("rest",30,"Recovery breathing","you're done · stay lying down a moment"));return a;}
function phasesOf(id){const t=S(),x=EX[id];return x.table?table(id,t):x.ph(t,lvOf(id));}
const minsOf=id=>{const x=EX[id];if(x.table&&!S().pb||!hasLv(id))return x.min;return Math.max(1,Math.round(totalOf(phasesOf(id))/60));};
const BR=6;/* seconds per counted breath */
const totalOf=ph=>ph.reduce((s,p)=>s+(p.d||(p.k==="count"?p.b*BR+4:0)),0);

/* ---------- stats ---------- */
function weekStart(){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getTime();}
function monthStart(){const d=new Date();return new Date(d.getFullYear(),d.getMonth(),1).getTime();}
const holdSum=(from)=>S().log.filter(x=>x.t>=from).reduce((a,x)=>a+(x.hold||0),0);
function streak(){const ds=new Set(S().log.map(x=>day(x.t)));let n=0;const d=new Date();if(!ds.has(day(d.getTime())))d.setDate(d.getDate()-1);while(ds.has(day(d.getTime()))){n++;d.setDate(d.getDate()-1);}return n;}
function bestStreak(){const ds=[...new Set(S().log.map(x=>day(x.t)))].sort();let b=0,c=0,prev=null;ds.forEach(s=>{const t=new Date(s+"T12:00").getTime();c=prev&&t-prev<36*3600e3?c+1:1;b=Math.max(b,c);prev=t;});return b;}
const count=k=>S().log.filter(x=>x.k===k&&x.full!==false).length;
const tableToday=()=>S().log.some(x=>(x.k==="co2"||x.k==="co2b"||x.k==="o2"||x.k==="max")&&day(x.t)===today());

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
  if(count("co2")+count("co2b")+count("o2")>=1)give("t_first");
  [[120,"t_sta2"],[180,"t_sta3"],[240,"t_sta4"],[300,"t_sta5"]].forEach(([s,id])=>{if(t.pb>=s)give(id);});
  if(count("co2")+count("co2b")>=5)give("t_co2");if(count("o2")>=5)give("t_o2");
  const st=streak();if(st>=3)give("t_s3");if(st>=7)give("t_s7");if(st>=30)give("t_s30");
  if(t.log.filter(x=>x.t>=weekStart()).length>=3)give("t_wk3");
  if(holdSum(weekStart())>=600)give("t_10m");if(holdSum(monthStart())>=3600)give("t_60m");
  if(t.log.filter(x=>EX[x.k]&&EX[x.k].g!=="hold").length>=10)give("t_zen");
  (extra||[]).forEach(give);
  return got;}
const troImg=id=>`img/tro/${id}.webp`;

/* ---------- programme: stages of sessions that change as you go; each session's rating sets its next level ---------- */
const STAGES=[
 {n:tr("Foundations"),d:tr("Learn to relax, breathe fully and find your PB."),s:["max","calm","full","co2","stretch","box"]},
 {n:tr("CO₂ tolerance"),d:tr("Get comfortable with the urge to breathe."),s:["co2","calm","uddi","co2","recov","co2","stretch","box"]},
 {n:tr("Longer holds"),d:tr("O₂ tables join in. One table a day, never two."),s:["max","co2","stretch","o2","calm","co2","uddi","o2"]},
 {n:tr("Peak"),d:tr("Your hardest week of tables, then a new max test."),s:["co2","stretch","o2","calm","co2","uddi","o2","max"]}];
const RATE=[["😴",tr("Too easy")],["🙂",tr("Easy")],["👌",tr("Just right")],["😤",tr("Hard")],["🥵",tr("Too hard")]];
const stg=()=>{const p=S().prog;return STAGES[Math.min(STAGES.length-1,p.st)];};
/* a finished stage moves on, unless two of its sessions felt too hard: then it runs once more */
function progAdvance(){const p=S().prog,st=stg();if(p.done.length<st.s.length)return null;
  if(p.tough>=2){p.done=[];p.tough=0;p.rep=(p.rep||0)+1;return "rep";}
  p.rep=0;p.done=[];p.tough=0;if(p.st+1>=STAGES.length){p.st=2;p.cyc=(p.cyc||1)+1;}else p.st++;return "next";}
function progMark(id){const p=S().prog,st=stg();const k=st.s.findIndex((x,i)=>(x===id||x==="co2"&&id==="co2b")&&!p.done.includes(i));if(k<0)return -1;p.done.push(k);return k;}
const isHoldEx=id=>EX[id]&&EX[id].g==="hold";
function easyDay(){const t=S();if(tableToday())return tr("Table done today");
  const last=t.log.filter(x=>isHoldEx(x.k)).pop();if(!last||Date.now()-last.t>30*3600e3)return null;
  if(last.rpe===5)return tr("Easy day after a tough session");
  if(last.k==="o2")return tr("Easy day after an O₂ table");return null;}
function suggest(adv){const t=S();if(adv&&progAdvance())H.save();
  if(!t.pb)return["max",tr("Start with a max test"),tr("It sets your PB and builds your CO₂ and O₂ tables.")];
  const lastMax=Math.max(t.pbSet||0,...t.log.filter(x=>x.k==="max").map(x=>x.t));
  const p=t.prog,st=stg(),left=st.s.map((id,i)=>[id,i]).filter(([,i])=>!p.done.includes(i)),n=p.done.length+1,of=st.s.length;
  const head=()=>tr("{stage} · session {i} of {n}",{stage:st.n,i:Math.min(of,p.done.length+1),n:of});
  const ez=easyDay();
  if(!ez&&lvOf("co2")>=12&&Date.now()-lastMax>7*864e5&&Date.now()-(t.pbSet||0)>7*864e5)return["max",tr("Your CO₂ holds are at 65% of your PB"),tr("Re-test your max: a new PB makes every table longer.")];
  if(!ez&&Date.now()-lastMax>14*864e5)return["max",tr("Time to re-test your max"),tr("Every 2 weeks: your tables follow your new PB.")];
  /* a max test done in the last week already fills the programme's max slot */
  if(adv&&left.length&&left[0][0]==="max"&&Date.now()-lastMax<7*864e5){p.done.push(left.shift()[1]);H.save();}
  let nx=left.length?left[0][0]:(STAGES[p.st+1]||STAGES[2]).s[0];
  if(nx==="co2")nx=co2Id();
  if(EX[nx].table&&!tabOk()&&!ez)return[nx,tr("Unlock your tables"),tr("A short mini training first: how tables work, the do's and the don'ts.")];
  if(ez&&isHoldEx(nx)){const soft=left.find(([id])=>!isHoldEx(id));
    if(!soft)return[t.log.some(x=>x.k==="stretch"&&day(x.t)===today())?"calm":"stretch",ez,tr("One breath-hold session a day is enough. Stretch or relax instead.")];
    return[soft[0],ez,tr("{stage}: this session moves up, your next breath-hold session waits a day.",{stage:st.n})];}
  return[nx,head(),hasLv(nx)?tr("Level {n} · {d}",{n:lvOf(nx),d:EX[nx].table?tr("{m} min",{m:minsOf(nx)}):EX[nx].lv(lvOf(nx))}):st.d];}
function progCard(){const t=S(),p=t.prog,st=stg();
  return `<div class="g tprog"><div class="tph1"><small>${tr("Programme")}${p.cyc>1?" · "+tr("round {n}",{n:p.cyc}):""}</small><b>${st.n}</b><span>${st.d}</span></div>
  <div class="tchips">${st.s.map((id,i)=>`<i class="${p.done.includes(i)?"on":""}" title="${e(EX[id].n)}">${p.done.includes(i)?"✓":EX[id].e}</i>`).join("")}</div>
  <div class="tstg">${STAGES.map((x,i)=>`<span class="${i<p.st?"ok":i===p.st?"on":""}">${i+1}</span>`).join("")}<button data-tact="progreset">${tr("Restart")}</button></div></div>`;}

/* ---------- favourite training time: notifications in the iOS app, a repeating calendar event elsewhere ---------- */
const DOW=[1,2,3,4,5,6,0];
const NA0=()=>!!(window.Native&&Native.ok);
function remRefresh(){if(!NA0())return;const r=S().rem;if(!r.on||!r.days.length){Native.cancel("trem");return;}
  const now=new Date(),done=S().log.some(x=>day(x.t)===today()),sg=suggest(),items=[];
  for(let i=0;i<14&&items.length<10;i++){const d=new Date();d.setDate(d.getDate()+i);d.setHours(r.h,r.m,0,0);
    if(d<=now||!r.days.includes(d.getDay())||(i===0&&done))continue;
    items.push({id:"t"+i,title:`${EX[sg[0]].e} ${tr("Breath training time")}`,body:i===0||(i===1&&!done)?tr("Up next: {x}. Tap to start.",{x:EX[sg[0]].n}):tr("Your session is waiting in Train."),at:d.getTime()});}
  Native.schedule("trem",items);}
const hm=r=>String(r.h).padStart(2,"0")+":"+String(r.m).padStart(2,"0");
function remCard(){const r=S().rem,na=NA0();
  return `<div class="g trem"><div class="tr1"><span class="e">⏰</span><span class="tx"><b>${tr("My training time")}</b><span>${na?(r.on?tr("Reminder on, skipped on days you've trained"):tr("Pick a time and days, get a reminder")):tr("Pick a time and days, then add it to your calendar")}</span></span>${na?`<button class="tsw ${r.on?"on":""}" data-tact="remon" aria-label="${tr("Reminder")}"><i></i></button>`:""}</div>
  <div class="tr2"><input type="time" id="tremtime" value="${hm(r)}"><div class="tdays">${DOW.map(d=>`<button class="${r.days.includes(d)?"on":""}" data-tact="remday" data-arg="${d}">${tr("MTWTFSS")[(d+6)%7]}</button>`).join("")}</div></div>
  ${na?"":`<button class="btn gl tcal2" data-tact="remics">📅 ${tr("Add to my calendar")}</button>`}</div>`;}
function ics(){const r=S().rem,d=new Date();d.setHours(r.h,r.m,0,0);if(d<new Date())d.setDate(d.getDate()+1);for(let i=0;i<7&&!r.days.includes(d.getDay());i++)d.setDate(d.getDate()+1);
  const p=n=>String(n).padStart(2,"0"),loc=`${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}T${p(r.h)}${p(r.m)}00`,u=new Date().toISOString().replace(/[-:]|\.\d+/g,"");
  const by=r.days.map(x=>["SU","MO","TU","WE","TH","FR","SA"][x]).join(",");
  return ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Ducky Dive//Breath training//EN","BEGIN:VEVENT",`UID:ducky-breath-${u}@duckydive`,`DTSTAMP:${u}`,`DTSTART:${loc}`,"DURATION:PT20M",`RRULE:FREQ=WEEKLY;BYDAY=${by}`,
    `SUMMARY:🫁 ${tr("Breath training")}`,`DESCRIPTION:${tr("Open Ducky Dive › Train for your next programme session.")}`,"BEGIN:VALARM","TRIGGER:PT0M","ACTION:DISPLAY",`DESCRIPTION:${tr("Breath training time")}`,"END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");}
function remIcs(){if(!S().rem.days.length){H.toast(tr("Pick at least one day"));return;}
  const a=document.createElement("a");a.href="data:text/calendar;charset=utf-8,"+encodeURIComponent(ics());a.download="breath-training.ics";document.body.appendChild(a);a.click();a.remove();}
document.addEventListener("change",ev=>{if(ev.target&&ev.target.id==="tremtime"&&ev.target.value){const r=S().rem,[h,m]=ev.target.value.split(":").map(Number);r.h=h;r.m=m;H.save();remRefresh();H.toast("⏰ "+tr("Training time {t}",{t:ev.target.value}));}});
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&H)setTimeout(remRefresh,1600);});

/* ---------- views ---------- */
const SAFE=[tr("Dry only. Never practise breath holds in water alone: not in the bath, the pool or the sea."),tr("Lie down or sit somewhere safe. Never standing near hard edges, and never while driving."),tr("No hyperventilation: normal volume, long relaxed exhales."),tr("Stop at any dizziness, tingling or unusual feeling. Blackouts can happen on land too."),tr("Tell someone nearby what you're doing. Apnea walks: only with a buddy at your side."),
  tr("Ask a doctor first if you are pregnant, take regular medication, have ever fainted, or have a heart, lung, ear, sinus or neurological condition (epilepsy included), high blood pressure or diabetes."),tr("Under 18: only with the agreement of a parent and an instructor.")];
/* asked again (safe2) since the medical line was added; the belly vacuum needs it too */
const needSafe=id=>(EX[id].g==="hold"||id==="uddi")&&!S().safe2;
let pbEd=false;
function pbForm(){const t=S();return `<div class="g tpbf"><b>${tr("Your static PB")}</b><span>${tr("Already know your best dry static? Enter it and your tables are built from it. You can still re-test with a max test.")}</span>
  <div><input id="pbm" type="number" inputmode="numeric" min="0" max="12" value="${Math.floor((t.pb||0)/60)}" aria-label="min"><em>:</em><input id="pbs" type="number" inputmode="numeric" min="0" max="59" value="${(t.pb||0)%60}" aria-label="s"><button class="btn y" data-tact="pbsave">${tr("Save")}</button></div></div>`;}
function home(){const t=S(),sg=suggest(true),wk=holdSum(weekStart()),mo=holdSum(monthStart()),st=streak(),ns=t.log.filter(x=>x.t>=weekStart()).length,goal=3,ng=Object.keys(t.tro).length;
  const days=[];for(let i=34;i>=0;i--){const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-i);days.push(d);}
  const per={};t.log.forEach(x=>{const k=day(x.t);per[k]=(per[k]||0)+(x.hold||0)+1;});
  const bars=[];const ws=weekStart();for(let i=0;i<7;i++){const a=ws+i*864e5,b=a+864e5;bars.push(t.log.filter(x=>x.t>=a&&x.t<b).reduce((s,x)=>s+(x.hold||0),0));}const bm=Math.max(60,...bars);
  const C=2*Math.PI*30;
  return `<div class="ltop" style="margin-bottom:6px"><span class="t" style="font-size:15px">${tr("Train your breath")}</span><button class="tvoice g" data-tact="voice" aria-label="${tr("Voice coach")}">${t.voice?"🔊":"🔇"}</button></div>
  <h1 class="h1" style="margin-bottom:14px">${tr("Breath training")}</h1>
  <div class="thero g"><div class="tpb"><small>${tr("Static PB")} <button class="tpbe" data-tact="pbedit" aria-label="${tr("Edit")}">✎</button></small><b>${t.pb?fmt(t.pb):"–"}</b><span>${t.pbHist.length>1?tr("from {a} on {d}",{a:fmt(t.pbHist[0][1]),d:new Date(t.pbHist[0][0]).toLocaleDateString(LANG,{day:"numeric",month:"short"})}):tr("dry static")}</span></div>
    <div class="tring"><svg viewBox="0 0 72 72"><circle cx="36" cy="36" r="30" fill="none" stroke="rgba(15,42,68,.1)" stroke-width="7"/><circle cx="36" cy="36" r="30" fill="none" stroke="var(--cyan)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-Math.min(1,ns/goal))}" transform="rotate(-90 36 36)"/></svg><div><b>${ns}/${goal}</b><span>${tr("this week")}</span></div></div></div>
  ${pbEd?pbForm():""}
  <div class="tstats"><div class="g"><small>🔥 ${tr("Streak")}</small><b>${tp(st,"{n} day","{n} days")}</b></div><div class="g"><small>${tr("Holds this week")}</small><b>${fmt(wk)}</b></div><div class="g"><small>${tr("This month")}</small><b>${fmt(mo)}</b></div></div>
  <button class="tsug g press" data-tact="open" data-arg="${sg[0]}"><span class="e">${EX[sg[0]].e}</span><span class="tx"><small>${tr("TODAY")}</small><b>${sg[1]}</b><span>${sg[2]}</span></span><span class="go2">${tr("Go")} ›</span></button>
  ${progCard()}${remCard()}
  ${window.Lib?Lib.section():""}
  ${GROUPS.map(([g,n,d])=>`<h2 class="sec">${n}</h2><p class="tgd">${d}</p><div class="tex">${Object.entries(EX).filter(([,x])=>x.g===g&&!x.hide).map(([id,x])=>`<button class="tx1 g press" data-tact="open" data-arg="${id==="co2"?co2Id():id}"><span class="e">${x.e}</span><b>${x.n}</b><span>${x.table&&!tabOk()?"🔒 "+tr("mini training first"):`≈ ${minsOf(id)} min`}${hasLv(id)&&(t.pb||!x.table)&&(!x.table||tabOk())?` · ${tr("level {n}",{n:lvOf(id)})}`:""}${x.buddy?" · "+tr("buddy"):""}</span></button>`).join("")}</div>`).join("")}
  <h2 class="sec">${tr("This week")}</h2>
  <div class="g tweek">${bars.map((v,i)=>`<div class="tb1"><i style="height:${Math.max(3,v/bm*100)}%"></i><span>${tr("MTWTFSS")[i]}</span></div>`).join("")}</div>
  <h2 class="sec">${tr("Last 5 weeks")}</h2>
  <div class="g tcal">${days.map(d=>{const v=per[day(d.getTime())]||0;return `<i class="${v?v>300?"l3":v>90?"l2":"l1":""} ${day(d.getTime())===today()?"td":""}" title="${day(d.getTime())}"></i>`;}).join("")}</div>
  ${t.pbHist.length>1?pbChart(t.pbHist):""}
  <h2 class="sec">${tr("Trophies")} · ${ng}/${TRO.length}</h2>
  <div class="badges">${TRO.map(([id,n,d])=>`<div class="bd g ${t.tro[id]?"":"lock"}"><img class="bimg" src="${troImg(id)}" alt="" loading="lazy" data-fb="e"><b>${n}</b><span>${d}</span></div>`).join("")}</div>
  <h2 class="sec">${tr("History")}</h2>
  ${t.log.length?`<div class="tlog">${t.log.slice(-12).reverse().map(x=>`<div class="g"><span class="e">${(EX[x.k]||{}).e||"•"}</span><span class="tx"><b>${e((EX[x.k]||{}).n||x.k)}${x.full===false?" · "+tr("stopped early"):""}</b><span>${new Date(x.t).toLocaleDateString(LANG,{weekday:"short",day:"numeric",month:"short"})} · ${fmt(x.dur||0)}${x.hold?` · ${tr("holds {t}",{t:fmt(x.hold)})}`:""}${x.max?` · ${tr("best {t}",{t:fmt(x.max)})}`:""}</span></span></div>`).join("")}</div>`:`<p class="tgd">${tr("Your sessions will show up here.")}</p>`}
  <p class="note">${tr("Training is saved on this device. Breath-hold training carries real risks: follow your instructor, never train in water alone.")}</p>`;}
function pbChart(h){const w=300,ht=90,mx=Math.max(...h.map(x=>x[1])),mn=Math.min(...h.map(x=>x[1]))*.9,x0=h[0][0],x1=Math.max(h[h.length-1][0],x0+1);
  const pts=h.map(([t,v])=>[(t-x0)/(x1-x0)*w,ht-(v-mn)/(mx-mn||1)*(ht-16)-6]);
  return `<h2 class="sec">${tr("PB progress")}</h2><div class="g" style="padding:14px"><svg viewBox="-6 -4 ${w+12} ${ht+8}" style="width:100%;height:auto;display:block"><path d="M${pts.map(p=>p.join(",")).join(" L")}" fill="none" stroke="var(--cyan)" stroke-width="2.5" stroke-linejoin="round"/>${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#fff" stroke="var(--cyan)" stroke-width="2"/>${i===pts.length-1?`<text x="${p[0]-4}" y="${p[1]-8}" text-anchor="end" font-size="11" font-weight="800" fill="var(--ink)">${fmt(h[i][1])}</text>`:""}`).join("")}</svg></div>`;}
function setup(id){if(String(id).startsWith("mrev:"))return mini(id.slice(5));const t=S(),x=EX[id];
  if(x.table&&!tabOk())return mini(id);
  if(needSafe(id))return safety(id);
  if(x.table&&!t.pb)return `${back()}<h1 class="h1">${x.e} ${x.n}</h1><div class="g tcard"><p>${tr("Your tables are built from your static PB. Do a max test first.")}</p><button class="btn y" data-tact="open" data-arg="max">⏱️ ${tr("Max test")}</button></div>${pbForm()}`;
  const ph=phasesOf(id),tot=totalOf(ph);
  const rows=x.table?ph.filter(p=>p.k==="hold").map((p,i)=>{const r=ph[ph.indexOf(p)+1],c=ph[ph.indexOf(p)-1];return `<div class="tr"><span class="tn">${i+1}</span><span class="tb">${c&&c.k==="count"?`<i class="rs" style="flex:${Math.max((c.b+4)*BR,p.d*.45)}"><em>${tp(c.b,"{n} breath","{n} breaths")}</em></i>`:""}<i class="hd" style="flex:${p.d}"><em>${fmt(p.d)}</em></i>${r&&r.k==="breathe"?`<i class="rs" style="flex:${r.d}"><em>${fmt(r.d)}</em></i>`:""}</span></div>`;}).join(""):"";
  const L=lvOf(id),rs=ph.slice(1).filter(p=>p.k==="breathe"),cs=ph.filter(p=>p.k==="count");
  const mode=lvKey(id)==="co2"?`<div class="tmode g">${[["co2","⏱️ "+tr("By time")],["co2b","🫁 "+tr("By breath count")]].map(([k,n])=>`<button class="${k===id?"on":""}" data-tact="co2mode" data-arg="${k}">${n}</button>`).join("")}</div>`:"";
  const lvl=hasLv(id)?`${mode}<div class="g tlv"><button class="ibtn gl" data-tact="lvl" data-arg="${id}:-1" ${L<=1?"disabled":""}>−</button><div><small>${tr("Level")}</small><b>${L} / ${lvMax(id)}</b><span>${x.lv?x.lv(L):id==="co2b"?tr("hold {a} · breaths {b} → {c}",{a:fmt(ph[2].d),b:cs[0].b,c:cs[cs.length-1].b}):id==="co2"?tr("hold {a} · rests {b} → {c}",{a:fmt(ph[1].d),b:fmt(rs[0].d),c:fmt(rs[rs.length-1].d)}):tr("holds {a} → {b} · rest 2:00",{a:fmt(ph[1].d),b:fmt(ph[ph.length-2].d)})}</span></div><button class="ibtn gl" data-tact="lvl" data-arg="${id}:1" ${L>=lvMax(id)?"disabled":""}>+</button></div><p class="tgd">${tr("Rate each session at the end: the level adjusts to how hard it felt.")}${x.table?" "+tr("Holds are a share of your PB ({t}): a new PB makes every table longer.",{t:fmt(t.pb)}):""}</p>`:"";
  return `${back()}<div class="lhd"><span class="lic">${x.e}</span><h1 class="h1">${id==="co2b"?EX.co2.n:x.n}</h1></div><p class="sub" style="margin:6px 0 14px">${x.d}</p>
  ${window.Lib?Lib.link(id):""}${x.table?`<button class="mrev" data-tact="mreview" data-arg="${id}">🎓 ${tr("Mini training: tables")} ›</button>`:""}${lvl}${x.table?`<div class="tlight"><div class="tlegend"><span><i style="background:#f6ad2b"></i>${tr("hold")}</span><span><i style="background:#4C9BFF"></i>${tr("breathe")}</span></div><div class="tbars ttab">${rows}</div></div>`:`<div class="g tcard"><b>${tp(ph.length,"{n} step","{n} steps")} · ${tot?fmt(tot):tr("open")}${ph.some(p=>!p.d)?" + "+tr("your holds"):""}</b><ol class="tsteps">${[...new Map(ph.map(p=>[p.t,p])).values()].slice(0,7).map(p=>`<li><b>${e(tl(p.t))}</b>${p.d?` · ${p.d}s`:" · "+tr("until you stop")}${p.s?`<span>${e(tr(p.s))}</span>`:""}</li>`).join("")}</ol></div>`}
  ${x.max||x.table?`<div class="trap g"><small>⚠ ${tr("DRY ONLY")}</small>${tr("Lying down or seated, never in water, with someone nearby. Stop at any dizziness or tingling.")}</div>`:""}
  ${x.buddy?`<div class="trap g"><small>⚠ ${tr("BUDDY REQUIRED")}</small>${tr("Someone walks right beside you, ready to catch you. Soft ground only.")}</div>`:""}
  ${x.g==="hold"&&tableToday()&&!x.noApnea?`<div class="trap g"><small>⚠ ${tr("ALREADY DONE TODAY")}</small>${tr("You already did a breath-hold session today. Never do a CO₂ and an O₂ table on the same day.")}</div>`:""}
  <div class="endcta"><div><button class="btn y" data-tact="start" data-arg="${id}">▶ ${tr("Start")} · ${tot?"≈ "+Math.ceil(tot/60)+" min":tr("open")}</button></div></div>`;}
const back=()=>`<div class="ltop"><button class="x g" data-tab="train" aria-label="Back">‹</button><span class="t">${tr("Breath training")}</span></div>`;
function safety(id){return `${back()}<div class="lhd"><span class="lic">🛟</span><h1 class="h1">${tr("Before your first hold")}</h1></div><p class="sub" style="margin:6px 0 14px">${tr("Breath-hold training carries real risks. Read these rules before you start.")}</p>
  <div class="g tcard"><ol class="tsafe">${SAFE.map(s=>`<li>${s}</li>`).join("")}</ol></div>
  <div class="endcta"><div><button class="btn y" data-tact="agree" data-arg="${id}">${tr("I understand · continue")}</button></div></div>`;}

/* ---------- mini training: the CO₂/O₂ tables unlock once it's done (how a table works, do's and don'ts, a 4-question check) ---------- */
const tabOk=()=>!!S().tmini;
let MI={s:0,a:{}};
const MDO=[tr("Train dry, lying down or seated, with someone nearby who knows what you're doing."),tr("Breathe up calmly: normal volume, slow and long exhales."),tr("Take a full final inhale without forcing it, then relax your face, jaw and shoulders."),tr("Do recovery breaths after every hold, even an easy one."),tr("Stick to one table a day, and rate it at the end: the app adjusts the next level."),tr("Stop early when it doesn't feel right. Stopping is part of training, not a failure.")];
const MDONT=[tr("Never do a table in water: not in the bath, the pool or the sea. A blackout in water can kill."),tr("Don't hyperventilate before a hold. Fast deep breathing hides the warning signs and makes a blackout more likely."),tr("Don't push a table into a max attempt. Table holds should feel controlled from start to end."),tr("Don't do a CO₂ and an O₂ table on the same day, or two tables back to back."),tr("Don't train standing up, near hard edges, while driving or right after a big meal."),tr("Don't carry on after dizziness, tingling, blurred vision or confusion: recovery breaths, then end the session.")];
const MQ=[
 {q:tr("Where can you do a table?"),o:[tr("In the bath, to feel the water"),tr("Lying on a bed or a mat, dry, with someone nearby"),tr("Walking to work")],c:1,w:tr("Dry only, lying down or seated, with someone nearby. In water, a blackout can kill.")},
 {q:tr("How do you breathe before a hold?"),o:[tr("Fast and deep for a minute, to load up on oxygen"),tr("Hold your breath a few times to warm up"),tr("Calmly, normal volume, with long exhales")],c:2,w:tr("Fast deep breathing is hyperventilation: it hides the urge to breathe and makes a blackout more likely.")},
 {q:tr("What do you do right after every hold?"),o:[tr("Recovery breaths: passive exhale, quick full inhale, short hold"),tr("One big exhale, then straight into the next hold"),tr("Nothing special, the rest is optional")],c:0,w:tr("Recovery breaths after every hold bring oxygen back fast, when you need it most.")},
 {q:tr("Halfway through a table you feel dizzy and your fingers tingle."),o:[tr("Push through, it's part of the training"),tr("Stop, do recovery breaths and end the session"),tr("Skip one rest to finish sooner")],c:1,w:tr("Dizziness or tingling are warning signs. Stop, recover and end the session.")}];
function exBars(kind){const ph=table(kind,{pb:120,lvl:{co2:1,o2:1}});return `<div class="tbars ttab mbar">${ph.filter(p=>p.k==="hold").map((p,i)=>{const r=ph[ph.indexOf(p)+1];return `<div class="tr"><span class="tn">${i+1}</span><span class="tb"><i class="hd" style="flex:${p.d}"><em>${fmt(p.d)}</em></i>${r&&r.k==="breathe"?`<i class="rs" style="flex:${r.d}"><em>${fmt(r.d)}</em></i>`:""}</span></div>`;}).join("")}</div>`;}
function mini(id){MI.id=id;const s=MI.s,N=5,ok=MQ.every((q,i)=>MI.a[i]===q.c);
  const dots=`<div class="mdots">${Array.from({length:N},(_,i)=>`<i class="${i<s?"ok":i===s?"on":""}"></i>`).join("")}</div>`;
  let body="";
  if(s===0)body=`<h2 class="mh">${tr("What is a table?")}</h2><p class="mp">${tr("A table is 8 dry breath holds with breathing in between. It's built from your static PB, so it grows with you.")}</p>
   <div class="g mcard"><b>🟡 ${tr("CO₂ table")}</b><span>${tr("The hold stays the same, the rest gets shorter. You learn to stay calm with the urge to breathe.")}</span>${exBars("co2")}</div>
   <div class="g mcard"><b>🔵 ${tr("O₂ table")}</b><span>${tr("The rest stays at 2:00, the hold gets longer, never past 80% of your PB. Your body gets used to longer holds.")}</span>${exBars("o2")}</div>
   <p class="tgd">${tr("Example for a PB of 2:00. Yellow: hold · blue: breathe.")}</p>`;
  else if(s===1)body=`<h2 class="mh">${tr("One round, step by step")}</h2><div class="g mcard"><ol class="msteps">
   <li><b>${tr("Breathe-up")}</b><span>${tr("Relaxed, normal volume, long slow exhales. The coach tells you when to hold.")}</span></li>
   <li><b>${tr("Final inhale")}</b><span>${tr("Full but not forced: belly, ribs, chest.")}</span></li>
   <li><b>${tr("Hold")}</b><span>${tr("Relax your face, jaw and shoulders. Contractions will come: observe them, don't fight them. Tap when the first one comes.")}</span></li>
   <li><b>${tr("Recovery breaths")}</b><span>${tr("Passive exhale, quick full inhale, short hold. 2 or 3 times.")}</span></li>
   <li><b>${tr("Breathe calmly")}</b><span>${tr("Until the next hold. The app counts the rest for you.")}</span></li></ol></div>
   <p class="tgd">${tr("At the end, rate how hard it felt: that sets the level of your next table.")}</p>`;
  else if(s===2)body=`<h2 class="mh">✅ ${tr("Do")}</h2><div class="g mcard mdo"><ul>${MDO.map(x=>`<li>${x}</li>`).join("")}</ul></div>`;
  else if(s===3)body=`<h2 class="mh">⛔ ${tr("Don't")}</h2><div class="g mcard mdont"><ul>${MDONT.map(x=>`<li>${x}</li>`).join("")}</ul></div>`;
  else body=`<h2 class="mh">${tr("Quick check")}</h2><p class="mp">${tr("Answer the 4 questions to unlock your tables.")}</p>${MQ.map((q,i)=>{const a=MI.a[i];return `<div class="g mcard mq"><b>${i+1}. ${q.q}</b>${q.o.map((o,k)=>`<button class="${a===k?(k===q.c?"ok":"no"):""}" data-tact="mans" data-arg="${i}:${k}" ${a===q.c?"disabled":""}>${o}</button>`).join("")}${a!=null&&a!==q.c?`<p class="mw">✗ ${q.w}</p>`:a===q.c?`<p class="mr">✓ ${q.w}</p>`:""}</div>`;}).join("")}`;
  const nav=s<N-1?`<button class="btn y" data-tact="mstep" data-arg="${s+1}">${tr("Next")} ›</button>`:`<button class="btn y" data-tact="munlock" data-arg="${id}" ${ok?"":"disabled"}>🔓 ${tr("Unlock my tables")}</button>`;
  return `${back()}<div class="lhd"><span class="lic">🎓</span><h1 class="h1">${tr("Mini training: tables")}</h1></div><p class="sub" style="margin:6px 0 10px">${tabOk()?tr("Read it again any time."):tr("5 short steps before your first CO₂ or O₂ table: how they work, the do's and the don'ts.")}</p>${dots}
  ${body}<div class="endcta"><div>${s>0?`<button class="btn gl" data-tact="mstep" data-arg="${s-1}">‹ ${tr("Back")}</button>`:""}${tabOk()&&s===N-1?`<button class="btn y" data-tact="open" data-arg="${id}">${tr("Done")}</button>`:nav}</div></div>`;}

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
  Object.keys(EX).forEach(id=>{const x=EX[id];const sets=x.table?[1,4,8].map(l=>table(id,{pb:120,lvl:{co2:l,o2:l}})):x.lv?[1,8].map(l=>x.ph(t,l)):[x.ph(t)];sets.forEach(ph=>ph.forEach(p=>L.add(phraseEn(p))));});
  return [...L].map(x=>[slug(x),x]);}
let AC=null;const beep=(f,ms)=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;g.gain.value=.06;o.connect(g);g.connect(AC.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+ms/1000);o.stop(AC.currentTime+ms/1000);}catch(err){}};
const COL={count:"#14a9c9",breathe:"#14a9c9",in:"#14a9c9",out:"#3cc9e0",hold:"#f6ad2b",empty:"#a98bff",rest:"#1aa86b",move:"#f6ad2b",stretch:"#1aa86b"};
const isHold=p=>p.k==="hold"||p.k==="move";
const PILL={count:tr("Breath count"),breathe:tr("Breathe-up"),in:tr("Inhale"),out:tr("Exhale"),hold:tr("Hold"),empty:tr("Empty hold"),rest:tr("Recovery breaths"),move:tr("Hold · walk"),stretch:tr("Stretch")};
const pill=p=>EX[R.id].g==="hold"&&p.k==="breathe"?tr("Pre-breathe"):(PILL[p.k]||p.k);
const SQ=["in","hold","out","empty"],isSq=()=>R&&R.id==="box";
const hUI=p=>R&&isHold(p)&&!EX[R.id].noApnea;
function start(id){const ph=phasesOf(id);R={id,ph,i:0,t0:Date.now(),off:0,paused:false,holds:[],contr:[],start:Date.now(),early:false,surf:false,lv:.25,lv0:.25};loop();
  awake(true);
  if(NA()){Native.notifState(true);Native.live.start(Object.assign({exercise:EX[id].n,emoji:EX[id].e},natState()));}
  H.go("trun");enter();}
/* at = exact time the step started (carried over from the previous step's end), quiet = silent catch-up */
function enter(at,quiet){const p=R.ph[R.i];R.t0=at||Date.now();R.off=0;R.c1=null;R.cue={};R.lv0=R.lv;R.ready=false;
  if(!quiet){H.haptic(isHold(p)?[60,40,60]:40);if(!S().voice)beep(isHold(p)?660:440,160);
    const pv=R.ph[R.i-1];if(p.k!=="count"&&!(pv&&pv.t===p.t&&p.d&&p.d<=4&&p.k==="stretch"))say(phrase(p));}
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
  if(p.k==="count"){if(R.ready)return Math.min(.92,R.lvR+(t-R.tR)*.25);const u=(t%BR)/BR;return u<.42?.3+.45*ease(u/.42):.75-.45*ease((u-.42)/.58);}
  switch(p.k){case "in":return a+(.92-a)*ease(f);case "out":return a+(.18-a)*ease(f);case "hold":case "move":return p.d||R.ph[R.i-1]?Math.max(a,.82):.82;case "empty":return Math.min(a,.22);
    default:return .5+.07*Math.sin(t*2*Math.PI/5);}}
const ease=f=>f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2;
function segW(p){return p.d?Math.max(88,Math.min(170,p.d*4.5+48)):120;}
function track(){return R.ph.map((p,k)=>`<div class="seg ${k<R.i?"past":k===R.i?"on":""}" style="--c:${COL[p.k]};width:${segW(p)}px"><i class="sf"></i><em>${k===R.i?tr("Now"):k===R.i+1?tr("Next"):tr("Then")}</em><b>${e(tl(p.t))}</b><span>${p.k==="count"?tp(p.b,"{n} breath","{n} breaths"):p.d?(isSq()?p.d+"s":fmt(p.d)):tr("open")}</span></div>`).join("");}
function ctl(){const p=R.ph[R.i];if(p.k==="count")return R.ready?`<button class="btn y stack2 tgo" data-tc="go"><span>${tr("Tap to hold")}</span><small>${tr("after your final inhale")}</small></button>`:`<button class="btn gl" data-tc="pause">${R.paused?"▶ "+tr("Resume"):"❚❚ "+tr("Pause")}</button><button class="btn gl" data-tc="ready">${tr("Last breath")} ›</button>`;
  return hUI(p)?`<button class="btn gl" data-tc="contr" id="tcb">${R.c1!=null?tr("Contraction ✓")+" "+fmt(R.c1):tr("First contraction")}</button><button class="btn y stack2" data-tc="breath"><span>${tr("End hold")}</span><small>${tr("start recovery breaths")}</small></button>`:`<button class="btn gl" data-tc="pause">${R.paused?"▶ "+tr("Resume"):"❚❚ "+tr("Pause")}</button><button class="btn gl" data-tc="skip">${tr("Skip")} ›</button>`;}
document.addEventListener("click",ev=>{const b=ev.target.closest("#tctl [data-tc]");if(b&&R&&!R.done){act(b.dataset.tc,b.dataset.arg);return;}
  if(R&&!R.done&&R.ready&&R.ph[R.i].k==="count"&&ev.target.closest("#trun")&&!ev.target.closest("button"))act("go");});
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
function boxView(p){const s=R.ph[0].d,lab=(k,c)=>`<span class="sql ${c}" data-k="${k}">${SQL[k][0]} ${SQL[k][1]} • ${s}s</span>`,n=Math.round(R.ph.length/4);
  return `<div class="bxh"><button class="x g" data-tact="quit" aria-label="Stop">‹</button><b>${tr("Breath Training • Box {p}",{p:[s,s,s,s].join(":")})}</b><span class="meta" id="tmeta">${meta()}</span></div>
  <div class="trun2 bx" id="trun" style="--c:${COL[p.k]}">
   <span id="tph" hidden></span><span id="ths" hidden></span><i id="tpg" hidden></i>
   <div class="tsq"><img class="sqimg" src="img/hd/square.webp" alt=""><svg viewBox="0 0 300 300" aria-hidden="true"><rect class="sqt" x="34" y="34" width="232" height="232" rx="50"/><rect class="sqt2" x="34" y="34" width="232" height="232" rx="50"/><path id="sqp" class="sqa" d="M84 34 H216 A50 50 0 0 1 266 84 V216 A50 50 0 0 1 216 266 H84 A50 50 0 0 1 34 216 V84 A50 50 0 0 1 84 34 Z"/><image id="sqo" class="sqoi" href="img/hd/orb-dot.webp" width="44" height="44" x="62" y="12"/></svg>
    ${lab("in","t")}${lab("hold","r")}${lab("out","b")}${lab("empty","l")}
    <div class="sqc"><b id="ttm">${String(s).padStart(2,"0")}s</b><span class="of">${tr("of {s}s",{s})}</span><em id="tpill">${SQL[p.k][0]} ${e(SQL[p.k][1])} ${SQL[p.k][0]}</em><img src="img/hd/duck.webp" alt=""></div></div>
   <div class="ttl"><small>${tr("Upcoming timeline • What’s coming next")}</small><div class="ttrack" id="ttrack">${track()}</div></div>
   <div class="bxpace">${tr("Pacing: {s}s Inhale → {s}s Hold → {s}s Exhale → {s}s Hold",{s})}</div>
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
  else if(p.k==="count")countTick(p,t);
  else if(isHold(p)){const m=Math.floor(t/30);if(m>0&&!R.cue["m"+m]){R.cue["m"+m]=1;beep(520,70);}}}
/* breath count: one breath every BR s, the coach says how many are left; after the last one, wait for a tap */
const sayN=x=>{if(S().voice)sayL(x);else beep(440,90);};
function countTick(p,t){const bi=Math.floor(t/BR);
  if(bi<p.b){if(!R.cue["b"+bi]){R.cue["b"+bi]=1;const left=p.b-bi;H.haptic(20);sayN(bi===0?tp(left,"{n} breath","{n} breaths"):left===1?tr("Last breath"):String(left));}return;}
  if(!R.ready)setReady();}
function setReady(){const p=R.ph[R.i];R.ready=true;R.lvR=R.lv;R.tR=R.paused?R.off:el();H.haptic([40,30,40]);sayN(tr("Final inhale, then tap to hold"));
  const c=document.getElementById("tctl");if(c)c.innerHTML=ctl();const h=document.getElementById("ths");if(h)h.textContent=tr("Full inhale, then tap anywhere to start the hold");}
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
  if(p.k==="count"){const bi=Math.min(p.b,Math.floor(t/BR));tm.textContent=R.ready?tr("Tap"):String(p.b-bi);bar.style.transform=`scaleX(${Math.min(1,t/(p.b*BR))})`;
    const ths=document.getElementById("ths"),u=(t%BR)/BR,w=R.ready?tr("Full inhale, then tap anywhere to start the hold"):u<.42?tr("Inhale"):tr("Exhale");if(ths&&ths.textContent!==w)ths.textContent=w;}
  else if(p.d){tm.textContent=fmt(Math.ceil(p.d-t));bar.style.transform=`scaleX(${Math.min(1,t/p.d)})`;}else{tm.textContent=fmt(t);bar.style.transform=`scaleX(${(t%60)/60})`;}
  const cur=document.querySelector("#ttrack .seg.on .sf");if(cur)cur.style.transform=`scaleX(${p.d?Math.min(1,t/p.d):Math.min(1,t/120)})`;}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&R&&!R.done&&!rafOn){rafOn=true;requestAnimationFrame(frame);}});
function next(at){if(R.i+1>=R.ph.length)return finish(!R.early);R.i++;enter(at);}
/* level change from the rating: 1 too easy … 5 too hard; no rating yet counts as "just right" */
function lvDelta(id,r,full){if(!hasLv(id))return 0;const prev=S().log.filter(x=>lvKey(x.k)===lvKey(id)&&x.rpe).pop();r=r||3;
  if(!full)return r>=4?-1:0;
  if(r===1)return 2;if(r===2)return 1;if(r===3)return EX[id].table||!prev||prev.rpe<=3?1:0;if(r===4)return 0;return -1;}
function rate(n){if(!R||!R.done)return;const t=S(),r=R.rec,id=R.id;if(r.rpe===n)return;
  const was=r.rpe;delete r.rpe;
  if(r.lv)setLv(id,r.lv+lvDelta(id,n,r.full));
  r.rpe=n;if(r.pg>=0&&t.prog.done.includes(r.pg)){if(was===5)t.prog.tough--;if(n===5)t.prog.tough++;}
  H.save();remRefresh();H.go("tdone");}
const rateMsg=(r,L,id)=>{if(!r.lv)return r.rpe===5?tr("Noted. Take an easy day next: breathing or stretching."):tr("Noted, thanks.");
  return L>r.lv?tr("Next time: level {n}, a step harder.",{n:L}):L<r.lv?tr("Next time: level {n}, a bit easier.",{n:L}):tr("Next time: level {n} again, until it feels easier.",{n:L});};
function finish(full){const t=S(),x=EX[R.id],dur=Math.round((Date.now()-R.start)/1000),hold=x.noApnea?0:Math.round(R.holds.reduce((a,b)=>a+b,0)),mx=R.holds.length?Math.round(Math.max(...R.holds)):0;
  awake(false);natEnd();
  if(!full&&dur<20){R=null;H.go("train");return;}
  const rec={t:Date.now(),k:R.id,dur,hold,max:x.noApnea?0:mx,full,contr:R.contr.length?Math.round(R.contr[0]):null};t.log.push(rec);if(t.log.length>800)t.log.splice(0,t.log.length-800);
  const extra=[];let newPB=false;const cand=R.id==="max"?(R.holds[R.holds.length-1]||0):0;
  if(R.id==="max"&&cand>t.pb&&R.holds.length>=3){newPB=!!t.pb;t.pb=Math.round(cand);t.pbHist.push([Date.now(),t.pb]);if(newPB)extra.push("t_pb");}
  rec.lv=hasLv(R.id)?lvOf(R.id):null;if(rec.lv)setLv(R.id,rec.lv+lvDelta(R.id,null,full));
  const pg=progMark(R.id);rec.pg=pg;
  if(R.surf)extra.push("t_surf");
  const got=check(extra);H.save();
  R={done:true,rec,got,newPB,firstPB:R.id==="max"&&t.pbHist.length===1&&R.holds.length>=3,id:R.id};H.go("tdone");remRefresh();
  if(full)say(LANG==="en"?"Session complete. Well done":tr("Session complete. Well done"));if(got.length||newPB)setTimeout(()=>H.confetti(),200);}
function doneView(){if(!R||!R.done)return home();const t=S(),x=EX[R.id],r=R.rec;
  return `<div class="g res"><div style="font-size:48px">${R.newPB||R.firstPB?"🏆":r.full?"🫧":"👍"}</div>
  <div class="verdict">${R.newPB?tr("New personal best!"):R.firstPB?tr("PB saved"):r.full?tr("Session complete"):tr("Stopped early: that's fine")}</div>
  ${R.id==="max"&&r.max?`<div class="big">${fmt(R.newPB||R.firstPB?t.pb:r.max)}</div><p class="sub">${R.newPB||R.firstPB?tr("Your tables now follow this PB."):tr("PB stays {t}. Holds vary day to day: totally normal.",{t:fmt(t.pb)})}</p>`:""}
  <div class="grid4" style="margin-top:14px"><div class="st g"><small>${tr("Time")}</small><b>${fmt(r.dur)}</b></div><div class="st g"><small>${x.noApnea?tr("Streak"):tr("Breath holds")}</small><b>${x.noApnea?"🔥 "+streak():fmt(r.hold)}</b></div>${r.contr!=null?`<div class="st g"><small>${tr("1st contraction")}</small><b>${fmt(r.contr)}</b></div>`:""}${r.lv?`<div class="st g"><small>${tr("Next time")}</small><b>${tr("Level")} ${lvOf(R.id)}</b></div>`:""}</div>
  <div class="g trate"><b>${tr("How hard did it feel?")}</b><div>${RATE.map(([em,lb],i)=>`<button class="${r.rpe===i+1?"on":""}" data-tact="rate" data-arg="${i+1}"><span>${em}</span><small>${lb}</small></button>`).join("")}</div>
  <p>${r.rpe?rateMsg(r,lvOf(R.id),R.id):r.lv?tr("Your answer sets the level of your next {x}.",{x:x.n}):tr("Your answer shapes what the programme suggests next.")}</p></div>
  ${r.pg>=0?(()=>{const p=t.prog,st=stg();return `<p class="tgd" style="margin-top:10px">📋 ${p.done.length>=st.s.length?(p.tough>=2?tr("{stage} complete. Two sessions felt too hard, so it runs once more before moving on.",{stage:st.n}):tr("{stage} complete! The next stage starts with your next session.",{stage:st.n})):tr("{stage}: {i} of {n} sessions done.",{stage:st.n,i:p.done.length,n:st.s.length})}</p>`;})():""}
  ${R.got.length?`<h2 class="sec" style="text-align:left">${tr("New trophies")}</h2><div class="badges">${R.got.map(id=>{const z=TRO[TROI[id]];return `<div class="bd g"><img class="bimg" src="${troImg(id)}" alt="" data-fb="e"><b>${z[1]}</b><span>${z[2]}</span></div>`;}).join("")}</div>`:""}
  <div class="endcta"><div><button class="btn y" data-tab="train">${tr("Back to training")}</button></div></div></div>`;}
function act(a,arg){const t=S();switch(a){
  case "open":H.go("tsetup",arg);break;
  case "mstep":MI.s=Math.max(0,Math.min(4,+arg));H.go("tsetup",S().tmini?"mrev:"+(MI.id||"co2"):MI.id||"co2");break;
  case "mreview":MI={s:0,a:{},id:arg};H.go("tsetup","mrev:"+arg);break;
  case "mans":{const [q,o]=arg.split(":").map(Number);MI.a[q]=o;const y=window.scrollY;H.haptic(o===MQ[q].c?[20,30,20]:60);H.go("tsetup",S().tmini?"mrev:"+(MI.id||"co2"):MI.id||"co2");window.scrollTo(0,y);break;}
  case "munlock":if(!MQ.every((q,i)=>MI.a[i]===q.c))break;t.tmini=Date.now();MI={s:0,a:{}};H.save();H.confetti();H.toast("🔓 "+tr("Tables unlocked"));H.go("tsetup",arg);break;
  case "agree":t.safe2=Date.now();H.save();H.go("tsetup",arg);break;
  case "lvl":{const [id,d]=arg.split(":");setLv(id,lvOf(id)+(+d));H.save();H.go("tsetup",id);break;}
  case "co2mode":t.co2mode=arg==="co2b"?"breaths":"time";H.save();H.go("tsetup",arg);break;
  case "pbedit":pbEd=!pbEd;H.go("train");break;
  case "pbsave":{const m=+(document.getElementById("pbm")||{}).value||0,sc=+(document.getElementById("pbs")||{}).value||0,v=m*60+sc;
    if(v<30||v>720){H.toast(tr("Enter a PB between 0:30 and 12:00"));break;}
    t.pb=v;t.pbHist.push([Date.now(),v]);t.pbSet=Date.now();pbEd=false;check();H.save();H.toast("⏱️ "+tr("PB set to {t}: your tables follow it",{t:fmt(v)}));H.go("train");break;}
  case "voice":t.voice=!t.voice;H.save();H.toast(t.voice?"🔊 "+tr("Voice coach on"):"🔇 "+tr("Voice coach off"));H.go("train");break;
  case "start":if(EX[arg].table&&!tabOk()||needSafe(arg)){H.go("tsetup",arg);break;}start(arg);break;
  case "rate":rate(+arg);break;
  case "progreset":t.prog={st:0,done:[],tough:0,cyc:1};H.save();H.toast("📋 "+tr("Programme restarted"));H.go("train");break;
  case "remon":if(t.rem.on){t.rem.on=false;H.save();remRefresh();H.go("train");}
    else Native.notifState(true).then(s=>{if(s==="granted"){t.rem.on=true;H.save();remRefresh();H.toast("⏰ "+tr("Training reminder on"));}else H.toast(tr("Notifications are off for Ducky Dive: turn them on in iOS Settings › Ducky Dive"));H.go("train");});break;
  case "remday":{const d=+arg,a=t.rem.days;t.rem.days=a.includes(d)?a.filter(x=>x!==d):a.concat(d);H.save();remRefresh();H.go("train");break;}
  case "remics":remIcs();break;
  case "contr":if(R&&R.c1==null){R.c1=el();R.contr.push(R.c1);H.haptic(30);const b=document.getElementById("tcb");if(b)b.textContent=tr("Contraction ✓")+" "+fmt(R.c1);}break;
  case "breath":{const p=R.ph[R.i],tt=el();R.holds.push(tt);if(R.c1!=null&&tt-R.c1>=30)R.surf=true;if(p.d&&tt<p.d-1)R.early=true;
    next();break;}
  case "pause":if(R.paused){R.t0=Date.now();R.paused=false;}else{R.off=el();R.paused=true;}{const c=document.getElementById("tctl");if(c)c.innerHTML=ctl();}nat();break;
  case "skip":next();break;
  case "ready":if(R.ph[R.i].k==="count"&&!R.ready)setReady();break;
  case "go":if(R.ph[R.i].k==="count"){if(R.paused){R.paused=false;}next();}break;
  case "quit":if(R&&!R.done){const p=R.ph[R.i];if(isHold(p))R.holds.push(el());finish(false);}else H.go("train");break;}}

window.Train={voiceList,remRefresh,init(h){H=h;},home,setup,runView,doneView,act,trophies:TRO,running:()=>!!(R&&!R.done),stats:()=>({pb:S().pb,streak:streak(),week:holdSum(weekStart()),trainedToday:S().log.some(x=>day(x.t)===today())})};
})();
