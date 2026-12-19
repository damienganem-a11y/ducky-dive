// AIDA Speedrun · interactive diagrams + extra static diagrams + where each diagram appears.
// window.IFIGS[id] = {t, c, init(el, course)}: an interactive diagram that builds itself inside el.
(function(){
const K=window.FIGKIT, C=K.C, esc=K.esc;
const {T,TL,R,L,P,Ci,def}=K;
const I={};
const fmt=s=>Math.floor(s/60)+":"+String(Math.round(s%60)).padStart(2,"0");
const live=el=>el&&el.isConnected;
const seg=(opts,on,cls)=>`<div class="iseg ${cls||""}">${opts.map(([k,l])=>`<button type="button" data-k="${k}" class="${k===on?"on":""}">${l}</button>`).join("")}</div>`;
const bindSeg=(root,sel,fn)=>root.querySelectorAll(sel+" button").forEach(b=>b.onclick=()=>{root.querySelectorAll(sel+" button").forEach(x=>x.classList.toggle("on",x===b));fn(b.dataset.k);});
const MK="<defs>"+[["w",C.mu],["c",C.cy],["y",C.ye],["r",C.re],["g",C.gr]].map(([k,c])=>`<marker id="a${k}-ix" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${c}"/></marker>`).join("")+"</defs>";
const fx=s=>MK+s.replace(/url\(#a([a-z])-[^)]*\)/g,"url(#a$1-ix)");
const STG=(bg,extra)=>`<div class="istage"><img class="ibg" src="img/lab/${bg}.webp" alt="">${extra||""}<svg viewBox="0 0 340 191.25" class="isvg"></svg></div>`;
const BAN=f=>`<div class="ibanw"><img class="iban" src="img/lab/${f}.webp" alt=""></div>`;
const msg=(cls,title,txt)=>`<div class="imsg ${cls}"><b>${title}</b>${txt}</div>`;

/* ===== 1. Depth lab (Boyle) ===== */
I.boylei={t:"Depth lab: what pressure does to your air",c:"Drag the depth. Example: 6 L of air in your lungs at the surface.",init(el,course){
  const a3=course==="aida3", max=a3?40:30, V0=6, RV=1.5;
  el.innerHTML=STG("boylei")+`
  <div class="irow"><label>Depth</label><input type="range" class="irange" min="0" max="${max}" step="1" value="0" aria-label="Depth in metres"><output></output></div>
  <div class="ictl">${[0,10,20,30].concat(a3?[40]:[]).map(d=>`<button type="button" class="ichip" data-d="${d}">${d} m</button>`).join("")}</div><div class="ibox"></div>`;
  const sv=el.querySelector("svg"), r=el.querySelector("input"), out=el.querySelector("output"), box=el.querySelector(".ibox");
  el.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{r.value=b.dataset.d;upd();});
  const upd=()=>{const d=+r.value, Pa=1+d/10, V=V0/Pa, pct=100/Pa, next=(1-Pa/(Pa+0.1))*100, y=14+d/max*168;
    out.textContent=d+" m";
    const sc=Math.sqrt(V/V0);let s="";
    for(let k=0;k<=max;k+=10){const yy=14+k/max*168;s+=L(50,yy,58,yy,{st:"#fff",sw:1.2})+T(46,yy+3.5,k+" m",{a:"end",s:9,w:700,f:"#d6ecff"});}
    s+=Ci(54,y,6.5,{f:C.ye,st:"#fff",sw:1.5});
    const lx=85,rx=123,cy=134,RX=17,RY=31;
    s+=`<ellipse cx="${lx}" cy="${cy}" rx="${RX}" ry="${RY}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-dasharray="3 3"/><ellipse cx="${rx}" cy="${cy}" rx="${RX}" ry="${RY}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-dasharray="3 3"/>`;
    if(a3){const rs=Math.sqrt(RV/V0);s+=`<ellipse cx="${lx}" cy="${cy}" rx="${RX*rs}" ry="${RY*rs}" fill="none" stroke="${C.pu}" stroke-dasharray="2 2"/><ellipse cx="${rx}" cy="${cy}" rx="${RX*rs}" ry="${RY*rs}" fill="none" stroke="${C.pu}" stroke-dasharray="2 2"/>`+T(104,cy+3,"RV",{a:"middle",s:9,w:800,f:C.pu});}
    const col=a3&&V<=RV+0.01?C.pu:C.cy;
    s+=`<ellipse cx="${lx}" cy="${cy}" rx="${RX*sc}" ry="${RY*sc}" fill="${col}66" stroke="${col}" stroke-width="2"/><ellipse cx="${rx}" cy="${cy}" rx="${RX*sc}" ry="${RY*sc}" fill="${col}66" stroke="${col}" stroke-width="2"/>`;
    s+=T(142,187,"dashed = lungs at the surface",{a:"middle",s:8.5,w:600,f:"#d6ecff"});
    s+=R(222,8,112,174,{f:"rgba(4,23,44,.6)",r:12});
    const st=[["Pressure",Pa.toFixed(1)+" bar",C.cy],["Air volume",V.toFixed(V<2?2:1)+" L",C.ye],["vs surface",Math.round(pct)+"%",C.ye],["Next metre",d<max?"−"+next.toFixed(1)+"%":"·",C.or]];
    st.forEach(([a,b,c2],k)=>{s+=T(234,26+k*40,a,{s:10.5,f:"#cfe3f5"})+T(234,44+k*40,b,{s:17,w:800,f:c2});});
    sv.innerHTML=fx(s);
    let m;
    if(d===0)m=msg("","At the surface: 1 bar","Your air is at full size. Every 10 m adds 1 bar.");
    else if(d<=10)m=msg("warn","The first 10 m: the biggest change","Pressure doubles and the air halves. Each metre here shrinks the air more than anywhere deeper, so <b>equalize early and often</b>, gently.");
    else if(a3&&V<=RV+0.01)m=msg("bad","Around your RV: the elephant on your chest","Air is down to about your residual volume. The <b>blood shift</b> fills the space. Go slowly, turn gracefully, and abort at the first chest discomfort. Never more than 3 m past your PB.");
    else if(!a3&&d>20)m=msg("bad","Beyond the AIDA2 limit","AIDA2 dives stop at 20 m. The air keeps shrinking, but more gently with every metre.");
    else m=msg("ok","Deeper: still shrinking, but more gently",`At ${d} m the air is at ${Math.round(pct)}% of its surface size. Each extra metre changes it less and less.`);
    box.innerHTML=m;};
  r.oninput=upd;upd();}};

/* ===== 2. Inside a breath hold ===== */
const HOLD={normal:{co2:t=>.12+.8*t,o2:t=>t<.55?98:98-(t-.55)/.45*53,end:1},
  hyper:{co2:t=>.02+.5*t,o2:t=>t<.35?98:98-(t-.35)/.45*53,end:.8}};
function holdPhase(m,t,o2,co2){
  if(m==="normal"){
    if(o2<=45.5)return["bad","Blackout (≈45%)","Only because the plan was ignored. Every warning had been there for a long time."];
    if(o2<62)return["bad","Red zone: LMC risk","You pushed far past the plan. O₂ is now low. Late hypoxia signs (warmth, tunnel vision, ringing) come extremely close to blackout. Never use them to time a dive."];
    if(co2>=.6&&o2>=80)return["warn","Contractions","Still a CO₂ signal, not low O₂. Use them as checkpoints: this is where your plan says “stop” or “a few more seconds”."];
    if(co2>=.6)return["warn","Past your planned stop","O₂ starts to fall faster now. A recreational freediver ends the hold here."];
    if(co2>=.45)return["","Urge to breathe","CO₂ is talking. You still have plenty of O₂. Don't fight it: observe it with curiosity and relax deeper."];
    return["ok","Easy phase","Calm, a small smile, scan your body for hidden tension. O₂ is high, CO₂ is low."];}
  if(o2<=45.5)return["bad","Blackout, with no warning ✕","CO₂ never reached the urge level. Hyperventilation switched off the alarm while O₂ ran out."];
  if(o2<62)return["bad","Red zone, and you feel… fine","LMC risk, still no urge to breathe. This is exactly how hyperventilation catches people."];
  if(t>=.35)return["warn","No urge yet, but O₂ is already falling","And faster than normal: low CO₂ weakens the dive response and the Bohr effect holds O₂ back from your tissues."];
  return["warn","Feels amazing…","CO₂ was washed out, so no signal at all. Saturation barely changed: you didn't gain any oxygen."];}
I.holdsim={t:"Inside a breath hold",c:"Press play or drag the timeline. Then try it after hyperventilating. Illustrative model, not a real dive.",init(el){
  let mode="normal",t=0,raf=0,playing=false;
  el.innerHTML=BAN("holdsim")+seg([["normal","Normal breathe-up"],["hyper","After hyperventilating"]],"normal","hm")+`<svg viewBox="0 0 340 158" class="isvg"></svg>
  <div class="irow"><button type="button" class="ibtn play">▶ Play</button><input type="range" class="irange" min="0" max="1000" value="0" aria-label="Time in the breath hold"></div><div class="ibox"></div>`;
  const sv=el.querySelector("svg"), r=el.querySelector("input"), box=el.querySelector(".ibox"), pb=el.querySelector(".play");
  const X=v=>78+v*252, Yc=(v)=>150-v*40;
  const draw=()=>{const M=HOLD[mode], tt=Math.min(t,M.end), o2=M.o2(tt), co2=M.co2(tt);
    let s=T(8,22,"O₂ in blood",{s:11,w:700,f:C.cy})+R(78,10,252,18,{f:"rgba(255,255,255,.08)",r:9})+R(78,10,Math.max(4,(o2-40)/60*252),18,{f:o2<62?C.re:C.cy,r:9})+L(78+(45-40)/60*252,6,78+(45-40)/60*252,32,{st:C.re,sw:2})+T(78+(45-40)/60*252+4,42,"blackout ≈45%",{s:9,f:C.re})+T(326,23,Math.round(o2)+"%",{a:"end",s:11,w:800,f:o2>88?"#04172c":"#fff"});
    s+=T(8,66,"CO₂",{s:11,w:700,f:C.ye})+R(78,54,252,18,{f:"rgba(255,255,255,.08)",r:9})+R(78,54,Math.max(4,Math.min(1,co2)*252),18,{f:C.ye,r:9});
    s+=L(X(.45),48,X(.45),76,{st:"#fff",sw:1.5,da:"2 2"})+T(X(.45)-4,86,"urge",{a:"end",s:9,f:C.mu})+L(X(.6),48,X(.6),76,{st:C.or,sw:1.5,da:"2 2"})+T(X(.6)+4,86,"contractions",{s:9,f:C.or});
    // timeline curves
    s+=L(78,150,330,150,{st:C.ln,sw:1})+T(8,120,"over time",{s:10,f:C.mu})+T(330,148,"time →",{a:"end",s:9,f:C.mu});
    let po="",pc="";for(let k=0;k<=60;k++){const u=k/60*M.end;po+=(k?"L":"M")+(78+u*252)+","+Yc((M.o2(u)-40)/60);pc+=(k?"L":"M")+(78+u*252)+","+Yc(Math.min(1,M.co2(u)));}
    s+=P(po,{st:C.cy,sw:2})+P(pc,{st:C.ye,sw:2})+L(78+tt*252,104,78+tt*252,150,{st:"#fff",sw:1.5});
    sv.innerHTML=fx(s);const bw=el.querySelector(".ibanw");if(bw){bw.style.setProperty("--red",Math.max(0,Math.min(1,(66-o2)/20)).toFixed(2));bw.classList.toggle("bo",o2<=45.5);}const [cl,ti,tx]=holdPhase(mode,tt,o2,co2);box.innerHTML=msg(cl,ti,tx);r.value=Math.round(tt/M.end*1000);};
  const stop=()=>{playing=false;cancelAnimationFrame(raf);pb.textContent="▶ Play";};
  const step=(ts0,t0)=>ts=>{if(!live(el)||!playing)return;const M=HOLD[mode];t=Math.min(M.end,t0+(ts-ts0)/11000);draw();if(t>=M.end){stop();pb.textContent="↺ Replay";return;}raf=requestAnimationFrame(step(ts0,t0));};
  pb.onclick=()=>{if(playing){stop();return;}const M=HOLD[mode];if(t>=M.end)t=0;playing=true;pb.textContent="❚❚ Pause";const ts=performance.now();raf=requestAnimationFrame(step(ts,t));};
  r.oninput=()=>{stop();t=+r.value/1000*HOLD[mode].end;draw();};
  bindSeg(el,".hm",k=>{stop();mode=k;t=0;draw();});draw();}};

/* ===== 3. Table lab ===== */
I.tablelab={t:"Table lab: warm-up vs CO₂ vs O₂",c:"Pick a table type and set your max static. Watch what changes: the hold or the rest.",init(el){
  let type="co2", max=200;
  el.innerHTML=BAN("tablelab")+seg([["wu","Warm-up"],["co2","CO₂ table"],["o2","O₂ table"]],"co2","tt")+`<div class="irow"><label>Your max STA</label><input type="range" class="irange" min="90" max="300" step="5" value="200" aria-label="Your maximum static time"><output></output></div>
  <div class="tlegend"><span><i style="background:${C.bl}"></i>rest (breathing)</span><span><i style="background:${C.ye}"></i>breath hold</span></div><div class="tbars"></div><div class="ibox"></div>`;
  const r=el.querySelector("input"), out=el.querySelector("output"), bars=el.querySelector(".tbars"), box=el.querySelector(".ibox");
  const r5=x=>Math.round(x/5)*5;
  const upd=()=>{max=+r.value;out.textContent=fmt(max);let rows,info;
    if(type==="wu"){rows=[[180,max*.4,"to 1st contraction"],[180,max*.4,"to 1st contraction"],[180,max*.4,"to 1st contraction"],[360,max,"MAXIMUM"]];
      info=msg("ok","Goal: relax into one max","Holds end at your <b>first contraction</b>, not at a time: it adapts to how you feel today. Then a long rest and your max. Share the plan with your buddy.");}
    else if(type==="co2"){const h=r5(max*.5);rows=[120,105,90,75,60,45,30,15].map(x=>[x,h,fmt(h)]);
      info=msg("warn","Hold fixed, rest shrinks",`Hold = about 50% of your max (${fmt(h)}). Each rest is 15 s shorter, so <b>CO₂ climbs</b> round after round while O₂ stays fine. No hypoxia. Alone = dry only.`);}
    else{rows=[.40,.45,.50,.55,.60,.65].map(f=>[120,r5(max*f),fmt(r5(max*f))]);
      info=msg("","Rest stays complete, hold grows","Example table: the goal is getting used to longer holds, <b>never</b> chasing low O₂. Stay well below your max and stop before any hypoxic sign. Low-O₂ training is not recreational.");}
    const big=Math.max(...rows.map(x=>x[0]+x[1]));
    bars.innerHTML=rows.map((x,k)=>`<div class="tr"><span class="tn">${k+1}</span><span class="tb"><i class="rs" style="width:${x[0]/big*100}%"><em>${fmt(x[0])}</em></i><i class="hd ${type==="wu"&&k<3?"var":""}" style="width:${Math.max(x[1]/big,type==="wu"&&k<3?.3:0)*100}%"><em>${type==="wu"&&k<3?"1st contr.":x[2]}</em></i></span></div>`).join("");
    const tot=rows.reduce((a,x)=>a+x[0]+x[1],0);box.innerHTML=info+`<p class="inote">Session ≈ ${Math.round(tot/60)} min${type==="wu"?" (holds to 1st contraction estimated)":""}.</p>`;};
  r.oninput=upd;bindSeg(el,".tt",k=>{type=k;upd();});upd();}};

/* ===== 4. Buoyancy lab ===== */
I.buoylab={t:"Buoyancy lab",c:"Set your neutral buoyancy (your weighting), then move the diver. Arrows: buoyancy up, weight down.",init(el){
  el.innerHTML=STG("buoybg")+`
  <div class="irow"><label>Neutral at</label><input type="range" class="irange nb" min="3" max="25" step="1" value="10" aria-label="Neutral buoyancy depth"><output class="o1"></output></div>
  <div class="irow"><label>Diver at</label><input type="range" class="irange dp" min="0" max="30" step="1" value="0" aria-label="Diver depth"><output class="o2"></output></div><div class="ibox"></div>`;
  const sv=el.querySelector("svg"), nbI=el.querySelector(".nb"), dI=el.querySelector(".dp"), box=el.querySelector(".ibox");
  const Y=d=>17+d*5.5;
  const upd=()=>{const nb=+nbI.value, d=+dI.value, Pd=1+d/10, Pn=1+nb/10, up=1/Pd, dn=1/Pn, net=up-dn;
    el.querySelector(".o1").textContent=nb+" m";el.querySelector(".o2").textContent=d+" m";
    let s="";
    [0,10,20,30].forEach(k=>s+=T(34,Y(k)+(k?3.5:-3),k+" m",{a:"end",s:9.5,w:700,f:k?"#e2f2ff":"#0d2f4c"})+L(40,Y(k),336,Y(k),{st:"#fff",sw:.6,da:"2 5"}));
    s+=L(40,Y(nb),336,Y(nb),{st:C.ye,sw:1.8,da:"6 3"})+T(332,Y(nb)-4,"neutral",{a:"end",s:10,w:800,f:C.ye});
    const x=118,y=Y(d);s+=`<image href="img/lab/diver.webp" x="${x-4.3}" y="${y-24}" width="8.6" height="50"/>`;
    const ul=Math.max(6,up*58), dl=Math.max(6,dn*58);
    s+=L(x+16,y,x+16,y-ul,{st:C.cy,sw:4,ar:"c"})+L(x+28,y,x+28,y+dl,{st:C.re,sw:4,ar:"r"});
    s+=T(x+38,y-ul+12,"buoyancy",{s:10,f:C.cy,w:800})+T(x+38,y+dl,"weight",{s:10,f:"#ff8a80",w:800});
    sv.innerHTML=fx(s);
    let m;const target=Math.max(nb*3,0);
    if(Math.abs(net)<0.012)m=msg("ok","Neutral: you stay put","This is what the <b>10 → 1 test</b> finds: hold the rope with an OK ring, relax, count. No drift = neutral.");
    else if(net>0)m=msg("warn","Positive: you drift up",d===0?"At the surface you float. You should still float after a full exhale, or you're seriously overweighted.":"Above your neutral depth: buoyancy wins. In the 10 → 1 test you'd rise, so go a bit deeper and test again.");
    else m=msg("bad","Negative: freefall zone","Deeper than neutral: your air and wetsuit are compressed, weight wins and you sink without kicking. Stay streamlined and relaxed.");
    let w=nb<10?"<b>Neutral shallower than 10 m:</b> the ascent gets harder. ":nb>20?"<b>Neutral deeper than 20 m:</b> the descent gets harder. ":"";
    box.innerHTML=m+`<p class="inote">${w}Rule of thumb: neutral at about ⅓ of your target depth (so ≈${target} m dives here), and around 10 m minimum for dives shallower than 30 m.</p>`;};
  nbI.oninput=upd;dI.oninput=upd;upd();}};

/* ===== 5. Reverse block or vertigo? ===== */
I.revblock={t:"Trouble on the way up: what do you do?",c:"Pick what you feel and where you are. Mini scenario trainer.",init(el){
  let a=null,b=null;
  const R2={"pain-shallow":["bad","Reverse block, shallow","<b>Grab the rope</b> to stop. <b>Don't equalize</b>: there's already too much air trapped. Signal your buddy. Tilt your head <b>away</b> from the painful ear and move your jaw; pinch your nose and inhale or swallow. Then ascend <b>as slowly as you can</b> along the rope."],
    "pain-deep":["bad","Reverse block, deep","<b>Don't equalize.</b> Keep going up <b>as slowly as you reasonably can</b> along the rope, calm, buddy informed. Tilt your head away from the painful side, move the jaw, pinch and inhale or swallow. The air should release on the way."],
    "dizzy-shallow":["warn","Alternobaric vertigo, shallow","<b>Stop by grabbing the rope</b> and wait for it to pass. Then surface calmly. Afterwards: stop diving and see a doctor."],
    "dizzy-deep":["warn","Alternobaric vertigo, deep","<b>Don't stop</b>: keep moving up slowly so the dive doesn't get longer. Use the rope as a guide. Afterwards: stop diving and see a doctor."]};
  const draw=()=>{el.innerHTML=BAN("revblock")+`<p class="iq">1 · On the ascent, you feel…</p>${seg([["pain","Growing pain in ear or sinus"],["dizzy","Spinning, dizziness, nausea"]],a,"q1")}
    ${a?`<p class="iq">2 · Where are you?</p>${seg([["shallow","Shallow"],["deep","Still deep"]],b,"q2")}`:""}
    <div class="ibox">${a&&b?msg(...R2[a+"-"+b])+`<p class="inote">${a==="pain"?"Cause: a cold not fully gone, or decongestants wearing off under pressure. Prevention: never dive congested.":"Cause: one ear releases pressure slower than the other. A temperature difference or water in one ear can do it too."}</p><button type="button" class="ibtn gl again">↺ Another scenario</button>`:""}</div>`;
    bindSeg(el,".q1",k=>{a=k;b=null;draw();});if(a)bindSeg(el,".q2",k=>{b=k;draw();});const ag=el.querySelector(".again");if(ag)ag.onclick=()=>{a=b=null;draw();};};
  draw();}};

/* ===== 6. Dive response lab ===== */
I.mdrlab={t:"Dive response lab",c:"Choose a diver and the water on the face, then hold. Illustrative values from the manual's ranges.",init(el){
  let tr="untrained", cold=false, raf=0;
  el.innerHTML=seg([["untrained","Untrained"],["trained","Trained freediver"]],"untrained","m1")+seg([["warm","Warm water"],["cold","Cold on the face"]],"warm","m2")+STG("mdr0",'<img class="ibg b2" src="img/lab/mdr1.webp" alt="" style="opacity:0">')+`<div class="irow"><button type="button" class="ibtn ibgo">Hold your breath</button><output class="bpm"></output></div><div class="ibox"></div>`;
  const sv=el.querySelector("svg"), box=el.querySelector(".ibox"), bo=el.querySelector(".bpm");
  const drop=()=>tr==="untrained"?(cold?.25:.10):(cold?.50:.35);
  const draw=(f)=>{const hr=Math.round(72*(1-drop()*f)), lim=1-.75*f*(drop()/.5);
    const b2=el.querySelector(".b2");if(b2)b2.style.opacity=(f*Math.min(1,drop()/.5)).toFixed(3);
    let s=R(170,10,162,172,{f:"rgba(4,23,44,.5)",r:12});
    s+=T(182,32,"Heart rate",{s:11,f:"#cfe3f5"})+T(182,60,hr+" bpm",{s:26,w:800,f:"#ff8a80"})+T(182,78,f>0?"−"+Math.round(drop()*f*100)+"% (bradycardia)":"at rest",{s:11,w:700});
    s+=T(182,108,"Arms & legs",{s:11,f:"#cfe3f5"})+T(182,125,f>.5?"vasoconstricted":"normal blood flow",{s:11.5,w:700,f:f>.5?C.or:C.tx});
    s+=T(182,152,"Brain, heart, lungs",{s:11,f:"#cfe3f5"})+T(182,169,f>.5?"blood prioritised here":"normal",{s:11.5,w:700,f:f>.5?C.gr:C.tx});
    sv.innerHTML=fx(s);bo.textContent="";};
  const run=()=>{cancelAnimationFrame(raf);const t0=performance.now();const tick=ts=>{if(!live(el))return;const f=Math.min(1,(ts-t0)/3500);draw(f);if(f<1)raf=requestAnimationFrame(tick);else box.innerHTML=msg(tr==="trained"?"ok":"",`Heart rate −${Math.round(drop()*100)}%`,tr==="untrained"?"Untrained people drop about <b>10–25%</b>. Cold on the forehead and around the eyes gives the strongest response.":"Trained freedivers can drop <b>up to 50%</b>. The stronger the vasoconstriction, the steeper the drop. The spleen also releases extra red cells.");};raf=requestAnimationFrame(tick);};
  el.querySelector(".ibgo").onclick=run;
  const reset=()=>{cancelAnimationFrame(raf);draw(0);box.innerHTML=msg("","Ready","The response grows with <b>training and warm-ups</b>. A cold splash on the face already slows the heart.");};
  bindSeg(el,".m1",k=>{tr=k;reset();});bindSeg(el,".m2",k=>{cold=k==="cold";reset();});reset();}};

/* ===== 7. Recovery breathing pacer ===== */
I.recovery={t:"Practise recovery breathing",c:"Three recovery breaths, then the OK sign. Once is enough on land: many in a row turns into hyperventilation.",init(el){
  let raf=0;
  el.innerHTML=STG("recovery")+`<div class="irow"><button type="button" class="ibtn ibgo">▶ Start</button><span class="inote" style="margin:0">Follow the circle</span></div><div class="ibox"></div>`;
  const sv=el.querySelector("svg"), box=el.querySelector(".ibox"), go=el.querySelector(".ibgo");
  const seq=[];for(let i=0;i<3;i++)seq.push(["ex",1600,i],["in",1000,i],["hold",1400,i]);seq.push(["ok",2200,3]);
  const lab={ex:["Passive exhale","open your airways, let some air flow out",C.cy],in:["Quick, full inhale","strong, into the belly, “hope”",C.ye],hold:["Brief hold","a second or two",C.gr],ok:["OK sign + smile","👌 thumb and index circle (not thumbs up)",C.gr]};
  const draw=(k,f)=>{const [st,,i]=seq[k], [a,b,col]=lab[st];let rr=st==="ex"?52-12*f:st==="in"?40+26*f:st==="hold"?66:52;
    const r2=rr*.72;let s=R(150,8,184,176,{f:"rgba(4,23,44,.6)",r:14});
    s+=Ci(242,82,50,{st:"rgba(255,255,255,.35)",sw:1,da:"3 4"})+Ci(242,82,r2,{f:col+"40",st:col,sw:3});
    s+=T(242,90,st==="ok"?"👌":"",{a:"middle",s:26,raw:1});
    const sub=b.length>30?[b.slice(0,b.lastIndexOf(" ",30)),b.slice(b.lastIndexOf(" ",30)+1)]:[b];
    s+=T(242,150,a,{a:"middle",s:14,w:800,f:col})+TL(242,164,sub,{a:"middle",s:10,f:"#cfe3f5"});
    [0,1,2].forEach(n=>s+=Ci(166+n*14,22,5,{f:n<i||(n===i&&st==="hold"&&f>.9)?C.gr:"none",st:C.gr,sw:1.5}));s+=T(206,26,"breaths",{s:9.5,f:"#cfe3f5"});
    sv.innerHTML=fx(s);};
  const run=()=>{cancelAnimationFrame(raf);let k=0,t0=performance.now();go.disabled=true;box.innerHTML="";
    const tick=ts=>{if(!live(el))return;let f=(ts-t0)/seq[k][1];if(f>=1){k++;t0=ts;f=0;if(k>=seq.length){go.disabled=false;go.textContent="↺ Again";box.innerHTML=msg("ok","Done: don't talk until recovered","Hold the buoy or the edge, no snorkel, mask off only after the OK. Do this after <b>every</b> dive, even easy ones, so it becomes autopilot.");draw(seq.length-1,1);return;}}draw(k,f);raf=requestAnimationFrame(tick);};raf=requestAnimationFrame(tick);};
  go.onclick=run;draw(0,0);box.innerHTML=msg("","Why it matters","The end of the dive is the most delicate moment. A breath hold ends when you breathe properly again, not when your head breaks the surface.");}};

/* ===== 8. Static safety checks (step-through) ===== */
I.safecheck={t:"Static safety check, step by step",c:"Request, answer, confirmation. Tap through both methods.",init(el){
  let mode="verbal",k=0;
  const S={verbal:[["Buddy","“Raise your index finger”","request",C.ye],["Diver","lifts the index finger, hand stays in the water","answer",C.cy],["Buddy","“Seen it, you look great”","confirmation",C.gr]],
    touch:[["Buddy","squeezes the right shoulder","request",C.ye],["Diver","lifts the right index finger","answer",C.cy],["Buddy","double squeeze","confirmation",C.gr]]};
  el.innerHTML=seg([["verbal","Verbal"],["touch","Touch"]],"verbal","sc")+STG("safecheck")+`<div class="irow"><button type="button" class="ibtn gl prev">‹</button><button type="button" class="ibtn nx" style="flex:1">Next step ›</button></div><div class="ibox"></div>`;
  const sv=el.querySelector("svg"), box=el.querySelector(".ibox");
  const bub=(t,c)=>R(98,30,150,22,{f:"rgba(4,23,44,.85)",st:c,r:11})+P("M104,46 L90,50 L104,40",{f:"rgba(4,23,44,.85)",st:c})+T(173,45,t,{a:"middle",s:11.5,w:800,f:c});
  const ring=c=>Ci(126,93,6,{f:"none",st:c,sw:2.5})+Ci(126,93,12,{f:"none",st:c,sw:1.5});
  const draw=()=>{const st=S[mode];let s="";
    if(k===0)s+=mode==="verbal"?bub("“Raise your finger”",C.ye):ring(C.ye);
    if(k>=1)s+=Ci(200,137,11,{f:"rgba(67,217,232,.25)",st:C.cy,sw:2})+T(212,134,"☝",{s:16,raw:1});
    if(k===2)s+=mode==="verbal"?bub("“Seen it, all good”",C.gr):ring(C.gr)+T(142,86,"× 2",{s:13,w:800,f:C.gr});
    st.forEach(([who,,step,col],i)=>s+=R(8+i*112,4,104,20,{f:i===k?"rgba(4,23,44,.9)":"rgba(4,23,44,.6)",st:i===k?col:"none",r:10})+T(60+i*112,18,(i+1)+". "+step,{a:"middle",s:10.5,w:800,f:i===k?col:"#cfe3f5"}));
    sv.innerHTML=fx(s);
    const [who,what,step,col]=st[k];box.innerHTML=msg(k===2?"ok":"",`${k+1}. ${step[0].toUpperCase()+step.slice(1)} · ${who}`,what+(k===1?". <b>Not the OK sign</b>: a relaxed hand sinking can look just like it.":k===2?". Confirm clearly so it isn't mistaken for a new request.":"."));
    el.querySelector(".nx").textContent=k<2?"Next step ›":"↺ Start again";};
  el.querySelector(".nx").onclick=()=>{k=k<2?k+1:0;draw();};el.querySelector(".prev").onclick=()=>{k=Math.max(0,k-1);draw();};
  bindSeg(el,".sc",m=>{mode=m;k=0;draw();});draw();}};

/* ===== 9. Lung volumes on one spirogram (tap a volume, step through them) ===== */
I.lungvolx={t:"Spirogram lab: every lung volume on one graph",c:"Tap a band, a name or Next. A volume is one band; a capacity adds two or more volumes. Tap ⤢ for full screen.",init(el){
  const LG=(window.Lang&&window.Lang.cur)||"en";
  const S={
   en:{ab:{tv:"TV",irv:"IRV",erv:"ERV",vc:"VC",rv:"RV",frc:"FRC",tlc:"TLC"},fs:"Full screen",cl:"Close",nx:"Next ›",all:"See all",vol:"volume",cap:"capacity",ill:"illustrative",lin:"max in",lout:"max out",time:"time →",
     n:{tv:"Tidal volume",irv:"Inspiratory reserve volume",erv:"Expiratory reserve volume",vc:"Vital capacity",rv:"Residual volume",frc:"Functional residual capacity",tlc:"Total lung capacity"},
     d:{tv:"The air you breathe in and out in one <b>relaxed</b> breath. Inhale with the diaphragm, let the exhale happen <b>passively</b>.",
        irv:"The <b>extra</b> air you can still breathe in <b>after a normal, relaxed inhale</b>.",
        erv:"The <b>extra</b> air you can still push out <b>after a passive, relaxed exhale</b>.",
        vc:"The most air you can move in <b>one breath</b>: from a full exhale to a full inhale. It is not all the air in your lungs.",
        rv:"The air that <b>stays</b> in your lungs and airways (trachea included) even after a <b>maximal</b> exhale. You can never blow it out, so it is only measured indirectly.",
        frc:"The air left in your lungs after a <b>relaxed, passive</b> exhale: where every calm breath starts. Feel it with a soft “haaa” sigh until the air stops.",
        tlc:"<b>All</b> the air your lungs can hold, after a maximal inhale."},
     f:{tv:"≈ 0.5 L, 10–20 breaths a minute at rest.",irv:"The biggest volume: the top of a full breath.",erv:"Only reachable by actively blowing out.",vc:"On average about 3 L for women and 4.5 L for men (3–5 L).",rv:"≈ 25% of TLC in an untrained person, roughly 1–1.5 L. As your lungs shrink toward it at depth, instinctive equalization stops working.",frc:"≈ 50% of TLC: “FRC diving” (AIDA4) is not empty-lung diving.",tlc:"About 5–7 L in most adults."},
     sumt:"Volumes vs capacities",sum:"<b>4 volumes</b> stack without overlapping: IRV, TV, ERV, RV. <b>Capacities</b> add them up: VC = IRV + TV + ERV · FRC = ERV + RV · TLC = VC + RV."},
   fr:{ab:{tv:"VC",irv:"VRI",erv:"VRE",vc:"CV",rv:"VR",frc:"CRF",tlc:"CPT"},fs:"Plein écran",cl:"Fermer",nx:"Suivant ›",all:"Tout voir",vol:"volume",cap:"capacité",ill:"illustratif",lin:"inspi max",lout:"expi max",time:"temps →",
     n:{tv:"Volume courant",irv:"Volume de réserve inspiratoire",erv:"Volume de réserve expiratoire",vc:"Capacité vitale",rv:"Volume résiduel",frc:"Capacité résiduelle fonctionnelle",tlc:"Capacité pulmonaire totale"},
     d:{tv:"L'air que tu inspires et expires en une respiration <b>détendue</b>. Inspire avec le diaphragme, laisse l'expiration se faire <b>passivement</b>.",
        irv:"L'air <b>supplémentaire</b> que tu peux encore inspirer <b>après une inspiration normale et détendue</b>.",
        erv:"L'air <b>supplémentaire</b> que tu peux encore expirer <b>après une expiration passive et détendue</b>.",
        vc:"Le maximum d'air que tu peux déplacer en <b>une respiration</b> : d'une expiration complète à une inspiration complète. Ce n'est pas tout l'air de tes poumons.",
        rv:"L'air qui <b>reste</b> dans tes poumons et tes voies aériennes (trachée comprise) même après une expiration <b>maximale</b>. Impossible à expirer, il ne se mesure qu'indirectement.",
        frc:"L'air qui reste dans tes poumons après une expiration <b>détendue et passive</b> : le point de départ de chaque respiration calme. Ressens-la avec un doux soupir « haaa » jusqu'à ce que l'air s'arrête.",
        tlc:"<b>Tout</b> l'air que tes poumons peuvent contenir, après une inspiration maximale."},
     f:{tv:"≈ 0,5 L, 10–20 respirations par minute au repos.",irv:"Le plus grand volume : le haut d'une respiration complète.",erv:"Accessible seulement en soufflant activement.",vc:"En moyenne environ 3 L chez la femme et 4,5 L chez l'homme (3–5 L).",rv:"≈ 25 % de la CPT chez une personne non entraînée, environ 1–1,5 L. Quand tes poumons s'en approchent en profondeur, la compensation instinctive ne marche plus.",frc:"≈ 50 % de la CPT : la « plongée à la CRF » (AIDA4) n'est pas une plongée poumons vides.",tlc:"Environ 5–7 L chez la plupart des adultes."},
     sumt:"Volumes ou capacités",sum:"<b>4 volumes</b> s'empilent sans se chevaucher : VRI, VC, VRE, VR. Les <b>capacités</b> les additionnent : CV = VRI + VC + VRE · CRF = VRE + VR · CPT = CV + VR. Attention : en français, VC = volume courant et CV = capacité vitale."},
   es:{ab:{tv:"VC",irv:"VRI",erv:"VRE",vc:"CV",rv:"VR",frc:"CRF",tlc:"CPT"},fs:"Pantalla completa",cl:"Cerrar",nx:"Siguiente ›",all:"Ver todo",vol:"volumen",cap:"capacidad",ill:"ilustrativo",lin:"insp. máx.",lout:"esp. máx.",time:"tiempo →",
     n:{tv:"Volumen corriente",irv:"Volumen de reserva inspiratoria",erv:"Volumen de reserva espiratoria",vc:"Capacidad vital",rv:"Volumen residual",frc:"Capacidad residual funcional",tlc:"Capacidad pulmonar total"},
     d:{tv:"El aire que inspiras y espiras en una respiración <b>relajada</b>. Inspira con el diafragma y deja que la espiración sea <b>pasiva</b>.",
        irv:"El aire <b>extra</b> que aún puedes inspirar <b>tras una inspiración normal y relajada</b>.",
        erv:"El aire <b>extra</b> que aún puedes expulsar <b>tras una espiración pasiva y relajada</b>.",
        vc:"El máximo de aire que puedes mover en <b>una respiración</b>: de una espiración completa a una inspiración completa. No es todo el aire de tus pulmones.",
        rv:"El aire que <b>queda</b> en tus pulmones y vías respiratorias (tráquea incluida) incluso tras una espiración <b>máxima</b>. Nunca puedes expulsarlo, así que solo se mide de forma indirecta.",
        frc:"El aire que queda en tus pulmones tras una espiración <b>relajada y pasiva</b>: el punto de partida de cada respiración tranquila. Siéntela con un suave suspiro «haaa» hasta que el aire se detenga.",
        tlc:"<b>Todo</b> el aire que cabe en tus pulmones, tras una inspiración máxima."},
     f:{tv:"≈ 0,5 L, 10–20 respiraciones por minuto en reposo.",irv:"El volumen más grande: la parte alta de una respiración completa.",erv:"Solo se alcanza soplando activamente.",vc:"De media unos 3 L en mujeres y 4,5 L en hombres (3–5 L).",rv:"≈ 25 % de la CPT en una persona no entrenada, aproximadamente 1–1,5 L. Cuando en profundidad tus pulmones se acercan a él, la compensación instintiva deja de funcionar.",frc:"≈ 50 % de la CPT: el «buceo a CRF» (AIDA4) no es bucear con los pulmones vacíos.",tlc:"Unos 5–7 L en la mayoría de adultos."},
     sumt:"Volúmenes y capacidades",sum:"<b>4 volúmenes</b> se apilan sin solaparse: VRI, VC, VRE, VR. Las <b>capacidades</b> los suman: CV = VRI + VC + VRE · CRF = VRE + VR · CPT = CV + VR. Ojo: VC = volumen corriente y CV = capacidad vital."},
   it:{ab:{tv:"VC",irv:"VRI",erv:"VRE",vc:"CV",rv:"VR",frc:"CFR",tlc:"CPT"},fs:"Schermo intero",cl:"Chiudi",nx:"Avanti ›",all:"Vedi tutto",vol:"volume",cap:"capacità",ill:"illustrativo",lin:"insp. max",lout:"esp. max",time:"tempo →",
     n:{tv:"Volume corrente",irv:"Volume di riserva inspiratoria",erv:"Volume di riserva espiratoria",vc:"Capacità vitale",rv:"Volume residuo",frc:"Capacità funzionale residua",tlc:"Capacità polmonare totale"},
     d:{tv:"L'aria che inspiri ed espiri in un respiro <b>rilassato</b>. Inspira con il diaframma, lascia che l'espirazione avvenga <b>passivamente</b>.",
        irv:"L'aria <b>in più</b> che puoi ancora inspirare <b>dopo un'inspirazione normale e rilassata</b>.",
        erv:"L'aria <b>in più</b> che puoi ancora espirare <b>dopo un'espirazione passiva e rilassata</b>.",
        vc:"Il massimo di aria che puoi muovere in <b>un respiro</b>: da un'espirazione completa a un'inspirazione completa. Non è tutta l'aria dei tuoi polmoni.",
        rv:"L'aria che <b>resta</b> nei polmoni e nelle vie aeree (trachea compresa) anche dopo un'espirazione <b>massimale</b>. Non puoi mai espirarla, quindi si misura solo indirettamente.",
        frc:"L'aria che resta nei polmoni dopo un'espirazione <b>rilassata e passiva</b>: il punto di partenza di ogni respiro tranquillo. Sentila con un morbido sospiro «haaa» finché l'aria si ferma.",
        tlc:"<b>Tutta</b> l'aria che i tuoi polmoni possono contenere, dopo un'inspirazione massimale."},
     f:{tv:"≈ 0,5 L, 10–20 respiri al minuto a riposo.",irv:"Il volume più grande: la parte alta di un respiro completo.",erv:"Raggiungibile solo soffiando attivamente.",vc:"In media circa 3 L per le donne e 4,5 L per gli uomini (3–5 L).",rv:"≈ 25 % della CPT in una persona non allenata, circa 1–1,5 L. Quando in profondità i polmoni si avvicinano a questo volume, la compensazione istintiva smette di funzionare.",frc:"≈ 50 % della CPT: i «tuffi a CFR» (AIDA4) non sono tuffi a polmoni vuoti.",tlc:"Circa 5–7 L nella maggior parte degli adulti."},
     sumt:"Volumi e capacità",sum:"<b>4 volumi</b> si impilano senza sovrapporsi: VRI, VC, VRE, VR. Le <b>capacità</b> li sommano: CV = VRI + VC + VRE · CFR = VRE + VR · CPT = CV + VR. Attenzione: VC = volume corrente e CV = capacità vitale."}
  };
  const s0=S[LG]||S.en, A=s0.ab;
  // generic adult proportions (TV ≈ 0.5 L, RV ≈ 25% of TLC); no litre axis: the figures for women and men are in the text
  const v={irv:2.2,tv:.5,erv:1,rv:1.25};
  const COL={irv:C.cy,tv:C.gr,erv:C.or,rv:C.pu};
  const PARTS={tv:["tv"],irv:["irv"],erv:["erv"],rv:["rv"],vc:["irv","tv","erv"],frc:["erv","rv"],tlc:["irv","tv","erv","rv"]};
  const FORM={vc:A.vc+" = "+A.irv+" + "+A.tv+" + "+A.erv,frc:A.frc+" = "+A.erv+" + "+A.rv,tlc:A.tlc+" = "+A.vc+" + "+A.rv};
  const ORD=["tv","irv","erv","vc","rv","frc","tlc"];
  let k="tv";
  if(!document.getElementById("lvfx-css")){const st=document.createElement("style");st.id="lvfx-css";st.textContent=`.ifig.lvfull{position:fixed!important;inset:0;z-index:95;margin:0!important;border-radius:0!important;overflow:auto;-webkit-overflow-scrolling:touch;padding:calc(env(safe-area-inset-top) + 14px) 14px calc(env(safe-area-inset-bottom) + 24px)!important}
.ifig.lvfull{display:flex;flex-direction:column;padding:calc(env(safe-area-inset-top) + 8px) 10px calc(env(safe-area-inset-bottom) + 10px)!important}
.ifig.lvfull .ifb{flex:1 1 auto;min-height:0;width:100%;max-width:760px;margin:0 auto;display:flex;flex-direction:column}.ifig.lvfull>figcaption,.ifig.lvfull>.itag{display:none}
.ifig.lvfull .istage{aspect-ratio:auto!important;flex:1 1 auto;min-height:240px;margin:0 0 6px}
.ifig.lvfull .lvk{gap:5px;margin:0 0 6px}.ifig.lvfull .lvk .ichip{min-height:38px;padding:0 11px;font-size:15px}
.ifig.lvfull .irow{margin:0}.ifig.lvfull .irow .ibtn{min-height:42px}
.ifig.lvfull .ibox{flex:none;height:clamp(150px,25vh,250px);overflow:auto;margin-top:6px}
.lvfs{position:absolute;top:8px;right:8px;width:38px;height:38px;border-radius:12px;background:rgba(4,23,44,.7)!important;color:#fff;font-size:18px;font-weight:800;z-index:2}
.lvtop{display:none;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px}.ifig.lvfull .lvtop{display:flex}.ifig .lvtop b{font-size:15px;line-height:1.25;color:#fff!important}
@media (min-aspect-ratio:4/3){.ifig.lvfull .ifb{display:grid;flex:none;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);column-gap:14px;max-width:1200px;align-content:start}
.ifig.lvfull .lvtop{grid-column:1/-1}.ifig.lvfull .istage{grid-column:1;grid-row:2/6;height:calc(100vh - 90px - env(safe-area-inset-top) - env(safe-area-inset-bottom));margin:0}
.ifig.lvfull .ictl,.ifig.lvfull .irow,.ifig.lvfull .ibox{grid-column:2}.ifig.lvfull .ibox{height:auto;overflow:visible}}
.lvtop button{width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.16)!important;color:#fff;font-size:20px;flex:none}`;document.head.appendChild(st);}
  el.innerHTML=`<div class="lvtop"><b></b><button type="button" class="lvx" aria-label="${s0.cl}">✕</button></div><div class="istage" style="aspect-ratio:340/236;background:#0b2a45;cursor:pointer"><svg viewBox="0 0 340 236" class="isvg" preserveAspectRatio="xMidYMid meet"></svg><button type="button" class="lvfs" aria-label="${s0.fs}" title="${s0.fs}">⤢</button></div><div class="ictl lvk">${ORD.map(x=>`<button type="button" class="ichip" data-k="${x}">${A[x]}</button>`).join("")}<button type="button" class="ichip" data-k="all">${s0.all}</button></div><div class="irow"><button type="button" class="ibtn gl prev">‹</button><button type="button" class="ibtn nx" style="flex:1">${s0.nx}</button></div><div class="ibox"></div>`;
  const fig=el.closest("figure")||el;el.querySelector(".lvtop b").textContent=I.lungvolx.t;
  const full=on=>{fig.classList.toggle("lvfull",on);el.querySelector(".lvfs").style.display=on?"none":"";document.body.style.overflow=on?"hidden":"";draw();};
  addEventListener("resize",()=>{if(live(el)&&fig.classList.contains("lvfull"))draw();});
  el.querySelector(".lvfs").onclick=e=>{e.stopPropagation();full(true);};
  el.querySelector(".lvx").onclick=()=>full(false);
  const sv=el.querySelector("svg"), box=el.querySelector(".ibox");
  const draw=()=>{
    // full screen: stretch the graph to the height it gets (width stays 340 units, so text keeps its size)
    const st=el.querySelector(".istage"), rr=st.getBoundingClientRect(), H=fig.classList.contains("lvfull")&&rr.width>0?Math.max(236,Math.round(340*rr.height/rr.width)):236;
    sv.setAttribute("viewBox","0 0 340 "+H);
    const tot=v.irv+v.tv+v.erv+v.rv, top=16, bot=H-30, x0=14, x1=232;
    const Y=l=>bot-l/tot*(bot-top);
    const lv={rv:[0,v.rv],erv:[v.rv,v.rv+v.erv],tv:[v.rv+v.erv,v.rv+v.erv+v.tv],irv:[v.rv+v.erv+v.tv,tot]};
    const on=k==="all"?["irv","tv","erv","rv"]:PARTS[k];
    let s="";
    // bands across the graph
    Object.entries(lv).forEach(([b,[a,c]])=>{const hi=on.includes(b);s+=R(x0,Y(c),x1-x0,Y(a)-Y(c),{f:COL[b]+(hi?"40":"0d"),r:0});});
    // level lines + litre axis
    [0,v.rv,v.rv+v.erv,v.rv+v.erv+v.tv,tot].forEach(l=>s+=L(x0,Y(l),x1,Y(l),{st:"rgba(234,246,255,.3)",sw:.8,da:"3 3"}));
    s+=T(x1,bot+13,s0.time,{a:"end",s:9,f:C.mu});
    // trace: tidal breaths, max in, max out, back to tidal
    const fr=v.rv+v.erv, pts=[];
    const tidal=(xa,xb,n)=>{for(let i=0;i<=60;i++){const t=i/60;pts.push([xa+(xb-xa)*t,Y(fr+v.tv*(1-Math.cos(t*n*2*Math.PI))/2)]);}};
    tidal(x0+2,x0+84,3);
    const ease=(xa,xb,la,lb)=>{for(let i=1;i<=20;i++){const t=i/20;pts.push([xa+(xb-xa)*t,Y(la+(lb-la)*(1-Math.cos(t*Math.PI))/2)]);}};
    ease(x0+84,x0+104,fr,tot);ease(x0+104,x0+128,tot,v.rv);ease(x0+128,x0+146,v.rv,fr);tidal(x0+146,x1-2,2);
    s+=P("M"+pts.map(p=>p[0].toFixed(1)+","+p[1].toFixed(1)).join(" L"),{st:"#fff",sw:2.2});
    s+=T(x0+104,Y(tot)-4,s0.lin,{a:"middle",s:9,f:C.mu})+T(x0+128,Y(v.rv)+13,s0.lout,{a:"middle",s:9,f:C.mu});
    // arrow showing the selected span on the trace
    const AX={tv:x0+42,irv:x0+104,erv:x0+152,rv:x0+152,vc:x0+116,frc:x0+158,tlc:x1-14};
    const span=k==="all"?null:[lv[on[on.length-1]][0],lv[on[0]][1]];
    if(span){const ax=AX[k], ya=Y(span[0]), yb=Y(span[1]);
      s+=`<line x1="${ax}" y1="${ya-2}" x2="${ax}" y2="${yb+2}" stroke="${C.ye}" stroke-width="2.2" marker-start="url(#ay-ix)" marker-end="url(#ay-ix)"/>`;
      const lf=ax>x1-20, lx=lf?ax-6:ax+6;s+=R(lx-(lf?40:0),(ya+yb)/2-9,40,18,{f:"rgba(4,23,44,.85)",st:C.ye,r:9})+T(lx+(lf?-20:20),(ya+yb)/2+4,A[k],{a:"middle",s:10.5,w:800,f:C.ye});}
    // stacked bar with the four volumes
    const bx=248,bw=26;
    Object.entries(lv).forEach(([b,[a,c]])=>{const hi=on.includes(b);
      s+=R(bx,Y(c)+.5,bw,Y(a)-Y(c)-1,{f:COL[b]+(hi?"cc":"30"),r:3});
      const h=Y(a)-Y(c);s+=T(bx+bw+5,(Y(a)+Y(c))/2+3.5,A[b],{s:10,w:800,f:hi?COL[b]:C.mu});});
    if(span&&on.length>1){const ya=Y(span[0]),yb=Y(span[1]);s+=P(`M${bx-4},${yb+1} l-4,0 l0,${ya-yb-2} l4,0`,{st:C.ye,sw:1.8});}
    Object.entries(lv).forEach(([b,[a,c]])=>s+=`<rect data-k="${b}" x="${x0}" y="${Y(c)}" width="${336-x0}" height="${Y(a)-Y(c)}" fill="transparent" style="cursor:pointer"/>`);
    sv.innerHTML=fx(s);
    el.querySelectorAll(".lvk .ichip").forEach(b=>{const a=b.dataset.k===k;b.style.background=a?"#FFD23F":"";b.style.color=a?"#04172c":"";});
    if(k==="all"){box.innerHTML=msg("",s0.sumt,s0.sum);return;}
    const isCap=on.length>1;
    box.innerHTML=msg(isCap?"ok":"",`${A[k]} · ${s0.n[k]} <span style="font-weight:600;opacity:.75">(${isCap?s0.cap:s0.vol})</span>`,
      s0.d[k]+(FORM[k]?`<br><b style="color:${C.ye}!important">${FORM[k]}</b>`:"")+`<br>${s0.f[k]}`);};
  el.querySelectorAll(".lvk .ichip").forEach(b=>b.onclick=()=>{k=b.dataset.k;draw();});
  el.querySelector(".nx").onclick=()=>{const i=ORD.indexOf(k);k=ORD[(i+1)%ORD.length];draw();};
  el.querySelector(".prev").onclick=()=>{const i=ORD.indexOf(k);k=ORD[(i<0?0:i+ORD.length-1)%ORD.length];draw();};
  sv.addEventListener("click",e=>{const r=e.target.closest&&e.target.closest("rect[data-k]");if(r){k=r.dataset.k;draw();}if(!fig.classList.contains("lvfull"))full(true);});
  draw();}};

window.IFIGS=I;

/* ===== static: LMC vs blackout ===== */
def("lmcbo","LMC vs blackout","Both come from low oxygen, near the end of a dive or just after. Both mean a mistake was made.",300,()=>{
  let s="";const col=(x,t,c,rows)=>{let r=R(x,4,162,292,{f:c+"14",st:c,r:16})+T(x+81,26,t,{a:"middle",s:14,w:800,f:c});
    rows.forEach(([h,txt],i)=>{r+=T(x+10,50+i*60,h,{s:10,w:800,f:C.mu})+TL(x+10,64+i*60,txt,{s:11,w:600});});return r;};
  s+=col(4,"LMC · “samba”",C.or,[["WHAT",["Hypoxic fit, still conscious","but less responsive"]],["SIGNS",["Jerky eyes, head, limbs;","mild = a few twitches"]],["DANGER",["Can turn into a blackout,","airways may dip"]],["RESCUE",["Airways out, blow on face,","coach recovery breathing"]]]);
  s+=col(174,"Blackout (BO)",C.re,[["WHAT",["Loss of consciousness:","the brain saves O₂"]],["LATE SIGNS",["Ringing, warmth, tunnel","vision, “feels easier”"]],["DANGER",["Water in the airways","can be fatal"]],["RESCUE",["SAFE, then BTT,","rescue breaths if needed"]]]);
  return s;});
def("warnsigns","Spot a diver in trouble","Hypoxia builds gradually: an attentive buddy can see it coming. If you think you should act, act.",236,()=>{
  const t=[["🦵","Finning changes","uncoordinated, slowing"],["⏩","Speeding up","rush near the end"],["👀","Unfocused eyes","looks through you"],["🪢","Agitated on the rope","can't make it alone"],["🫧","Escaping air","a visible exhale"],["🌊","Struggling at surface","twitches, airways dip"]];
  let s="";t.forEach(([e,a,b],i)=>{const x=4+(i%2)*168, y=4+Math.floor(i/2)*72;s+=R(x,y,164,66,{f:C.re+"14",st:C.re+"aa",r:14})+T(x+12,y+38,e,{s:22,raw:1})+T(x+46,y+29,a,{s:11.5,w:800})+T(x+46,y+45,b,{s:10,f:C.mu});});
  s+=T(170,230,"Anything unusual in a buddy you know well? Trust your gut.",{a:"middle",s:10.5,w:700,f:C.ye});
  return s;});
def("squeezeflow","Suspected lung squeeze: what to do","A serious injury, never treat it like a pulled muscle. Signs after surfacing: chest tightness, wheezing, lasting breathlessness, cough, pink foamy fluid. Back in the water: at least 1 week, and only with medical clearance.",312,()=>{
  let s=R(4,4,332,62,{f:C.or+"18",st:C.or,r:14})+T(16,24,"SIGNS AFTER SURFACING",{s:10,w:800,f:C.or})+TL(16,42,["Chest tightness that stays · wheezing · breathless","Cough · pink, foamy fluid · lasting fatigue"],{s:11,w:600});
  s+=L(170,66,170,80,{st:C.mu,ar:"w"});
  const steps=[["1","Stop diving now","including buddying, no pulling ropes or carrying weights"],["2","Gentle cough only","spit into your palm, look for blood or pink foam"],["3","Calm, shallow breaths","tell your buddy, move slowly"],["4","Oxygen if available","it helps the lungs exchange gas"],["5","See a doctor","every time"]];
  steps.forEach(([n,a,b],i)=>{const y=84+i*38;s+=R(4,y,332,32,{f:C.re+"14",st:C.re+"88",r:12})+T(18,y+21,n,{s:14,w:800,f:C.re})+T(38,y+15,a,{s:11.5,w:800})+T(38,y+27,b,{s:9.5,f:C.mu});});
  s+=R(4,276,332,32,{f:C.gr+"22",st:C.gr,r:12})+T(170,296,"Back in the water: ≥ 1 week + medical clearance",{a:"middle",s:11.5,w:800,f:C.gr});
  return s;});

/* ===== where each diagram appears ===== */
window.FIGMAP={
 aida2:{intro:{1:["ladder"]},physio:{0:["airway","alveolus","circulation"],1:["diaphragm"],3:["hypervent"]},breath:{0:["cycle"],2:["fullbreath"],3:["holdsim"],4:["recovery"]},
   equal:{0:["boylei"],1:["ear","middleear","sinuses"],2:["valfren"]},tech:{0:["duckdive"],2:["tumble"]},hypoxia:{1:["lmcbo"]},buddy:{1:["safecheck"],2:["safety"],3:["warnsigns"]},rescue:{0:["safebtt"]},gear:{3:["line"]},disc:{0:["disciplines"]}},
 aida3:{intro:{4:["ladder"]},physio:{0:["blood"],2:["alveolus"],3:["circulation"],4:["holdsim","hypervent"]},mdr:{0:["mdrmap"],2:["mdrlab"],3:["orange"]},lungs:{0:["lungvolx"],2:["boylei"],3:["squeezeflow"]},
   buoy:{1:["buoylab"],3:["steer"],4:["freefall","wetsuit"]},equal:{0:["ear"],1:["sinuses"],2:["valfren"]},baro:{1:["eardrum"],2:["revblock"]},hypoxia:{0:["lmcbo"],2:["swb"],3:["safety"],4:["surfint"]},
   train:{0:["tablelab"],1:["wu_sta"],2:["wu_more"],4:["co2_sta","co2_dyn"],6:["contractions"]},green:{1:["toxins"],4:["foodweb"]}}
};
// Speedrun shows only these "hero" diagrams (1-2 per chapter); Standard and Full show them all.
window.FIGHERO={
 aida2:{intro:["ladder"],physio:["alveolus","hypervent"],breath:["holdsim","recovery"],equal:["boylei","valfren"],tech:["duckdive"],hypoxia:["lmcbo"],buddy:["safecheck","warnsigns"],rescue:["safebtt"],gear:["line"],disc:["disciplines"]},
 aida3:{intro:["ladder"],physio:["holdsim"],mdr:["mdrmap","mdrlab"],lungs:["lungvolx","boylei"],buoy:["buoylab","freefall"],equal:["ear","valfren"],baro:["revblock"],hypoxia:["swb","safety"],train:["tablelab","contractions"],green:["foodweb"]}
};
})();
