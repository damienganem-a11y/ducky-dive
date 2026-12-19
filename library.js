// Library: short, sourced articles about breath-hold training, shown in the Train tab.
// Text is original (never copied from other apps or manuals). Every claim that comes from
// research carries a {n} marker that points to source n of the same article.
// Interface words go through t() (l10n/<lang>.js). Article text is translated in
// l10n/<lang>/library.js: Lib.tr(id, {h, v}) where h = Lib.hash(id), the hash of the English,
// so an English article that changes later shows in English until it is translated again.
// Keep {n} markers and **bold** in translations; source titles and links stay as published.
(function(){
const t=window.t||(s=>s);
const KIND={study:"Study",review:"Paper",safety:"Safety body",coach:"Coaching"};

const A=[
{id:"tables",e:"🟡",tag:"Tables",min:4,t:"CO₂ and O₂ tables, explained",
 tl:"A **CO₂ table** keeps the hold the same and shortens the rest, so you practise staying calm while the urge to breathe grows. An **O₂ table** keeps the rest the same and lengthens the hold, so you get used to longer holds. Both are done **dry, lying down, never in water**.",
 s:[
 {h:"Why you want to breathe",p:["Here's a surprise for most ducklings: the urge to breathe is driven mainly by **rising CO₂**, not by running out of oxygen. In apnea studies, the moment people feel they must breathe (the “physiological breaking point”) depends mostly on the CO₂ level in the blood {1}.",
   "That's why the urge (and later the contractions of the diaphragm) can feel scary while you still have plenty of oxygen, and why oxygen can run low **without much warning**. Both tables work on this alarm from different sides."]},
 {h:"CO₂ table: same hold, shorter rests",p:["Every round has the **same hold**. The rest between holds gets **shorter** each time, so CO₂ has less time to clear and the urge to breathe arrives earlier and earlier.",
   "The goal isn't to suffer, it's to **stay soft and relaxed** while the urge builds. Some coaching programmes start the hold as high as three quarters of your max {6}. Ducky Dive starts gentler, near half your personal best, with rests from 1:45 down to 0:15, and nudges the hold up as you level."]},
 {h:"O₂ table: same rest, longer holds",p:["Here the **rest stays fixed** (2:00 in Ducky Dive) and each **hold gets longer**. The last rounds take you closer to your max, so oxygen gets lower than in a CO₂ table.",
   "Ducky Dive caps the longest hold at **80% of your PB**: the extra few seconds are not worth the risk of a blackout."]},
 {h:"What the research says",p:["Dry breath-hold training works, and fast. Novices doing five dry max holds a day for 14 days held their breath about **46% longer**, yet their sensitivity to CO₂ did **not** change {2}. In other words, much of the gain is learning to tolerate the discomfort, not switching the alarm off.",
   "An eight-week home programme built like an O₂ table (holds growing by 30 s, short rests) raised max holds by about **16%** {3}. Training breath-holds also delayed the breaking point and strengthened the dive response in an earlier study {1}.",
   "Honest caveat: these studies are **small** (10 to 15 people each). No study shows that one table design is the best one."]},
 {h:"How often?",p:["There's no research consensus on frequency. Some coaching programmes use 3 to 4 table sessions a week and put CO₂ tables first {6}.",
   "Ducky Dive plays it safe: **one breath-hold session a day**, never a CO₂ and an O₂ table on the same day, and a max re-test every two weeks so your tables follow your progress."]},
 {h:"Safety first, always",p:["The real danger of breath-holding is **blackout**: when oxygen gets too low you can lose consciousness, sometimes with no warning. In water that means drowning {4}.",
   "**Don't hyperventilate** before a hold. Fast deep breathing lowers CO₂, which delays the urge to breathe while oxygen keeps dropping: exactly the recipe for blackout {4}.",
   "So: tables are **dry only**, lying down or seated, with someone nearby. Never in the bath, the pool or the sea on your own. In water, always freedive with a trained buddy who watches you the whole time {5}. Stop at any dizziness or tingling."]}
 ],
 tr:[["co2","🟡 CO₂ table"],["o2","🔵 O₂ table"]],
 src:[
 {k:"study",t:"Schagatay E, van Kampen M, Emanuelsson S, Holm B. Effects of physical and apnea training on apneic time and the diving response in humans. Eur J Appl Physiol. 2000;82:161–169.",u:"https://doi.org/10.1007/s004210050668"},
 {k:"study",t:"Bourdas DI, Tsakiris TS, Pavlakis KI, Triantafillou DV, Geladas ND. Repeated apneas and hypercapnic ventilatory response before and after apnea training. Aerosp Med Hum Perform. 2015;86(1):27–33.",u:"https://doi.org/10.3357/AMHP.3932.2015"},
 {k:"study",t:"Bezruk D, Bahenský P, Marko D, et al. The effect of static apnea diving training on the physiological parameters of people with a sports orientation and sedentary participants: a pilot study. Sports. 2024;12(6):140.",u:"https://doi.org/10.3390/sports12060140"},
 {k:"review",t:"Pearn JH, Franklin RC, Peden AE. Hypoxic blackout: diagnosis, risks, and prevention. Int J Aquatic Res Educ. 2015;9(3):342–347.",u:"https://doi.org/10.25035/ijare.09.03.09"},
 {k:"safety",t:"Valdivia-Valdivia JM, Chimiak JM. Freediving safety awareness. Alert Diver, Divers Alert Network, 2023.",u:"https://dan.org/alert-diver/article/freediving-safety-awareness"},
 {k:"coach",t:"Cortes G. How to build an effective dry routine for freedivers: part II. Molchanovs, 2026.",u:"https://us.molchanovs.com/blogs/latest/how-to-build-an-effective-dry-routine-for-freedivers-part-ii"}
 ]},

{id:"breatheup",e:"🫁",tag:"Breathing",min:4,t:"Breathe-up and recovery breathing",
 tl:"Before a hold, a **breathe-up** is a few minutes of slow, relaxed, normal-sized breaths with long exhales: it calms you, it does not “load” oxygen. After a hold, **recovery breathing** (short exhale, quick big inhale, brief hold with gentle pressure) helps oxygen come back faster, because the blackout risk lasts a little after you breathe again.",
 s:[
 {h:"The breathe-up: calm, not big",p:["A good breathe-up looks boring, and that's the point. Breathe **slowly, at normal volume**, through the nose if you like, with an exhale about twice as long as the inhale. Ducky Dive's Calm breathing uses 4 seconds in, 8 seconds out.",
   "Slow breathing (around six breaths a minute) makes the heart's natural rhythm swing more: it speeds up a little on each inhale and slows on each exhale. Researchers link this to a calmer, more “rest and digest” state, though the exact mechanisms are still debated {1}."]},
 {h:"Why breathing harder doesn't help",p:["Breathing faster or deeper doesn't raise the oxygen in your blood, but it does **blow off CO₂**, the gas that tells you it's time to breathe {2}.",
   "With less CO₂, the alarm rings late, and you can lose consciousness before you feel the urge to breathe {2}. That's why a breathe-up should never turn into hyperventilation (see the article on it)."]},
 {h:"The last breath",p:["End the breathe-up with one **full but comfortable** breath: belly, then ribs, then chest, without straining. Forcing that last breath only adds tension. The Full breath practice teaches this in three stages."]},
 {h:"Recovery breathing after the hold",p:["When you start breathing again, oxygen doesn't jump back up instantly. Freediving researchers note that the risk of blackout can last **up to about a minute** after surfacing {3}.",
   "Recovery (or “hook”) breathing goes like this: a short passive exhale, a **quick full inhale**, then hold it for a moment with gentle pressure, as if saying “hook” and closing the throat on the k. Exhale and repeat 3 to 5 times, then breathe normally.",
   "In a study of 22 freedivers after 30 m dives, those who recovered slowly got back to 95% oxygen saturation in about **60 seconds with hook breathing versus 120 seconds** with normal breathing. Divers who already recovered fast saw no difference {3}. It was one small study of men, so take it as promising, not proven."]},
 {h:"Practise it dry",p:["Recovery breathing should become automatic, because after a hard hold you won't want to think. The Recovery breathing drill repeats it in short, easy sets, so your body knows the moves when it counts."]},
 {h:"In the water",p:["Your buddy keeps watching you after you surface, while you do your recovery breaths and give the OK sign. After a blackout, DAN's advice is to stay out of the water for at least **24 hours** {4}."]}
 ],
 tr:[["calm","🌊 Calm breathing 1:2"],["recov","👌 Recovery breathing drill"],["full","🫁 Full breath practice"]],
 src:[
 {k:"review",t:"Russo MA, Santarelli DM, O'Rourke D. The physiological effects of slow breathing in the healthy human. Breathe. 2017;13(4):298–309.",u:"https://doi.org/10.1183/20734735.009817"},
 {k:"safety",t:"American Red Cross Scientific Advisory Council. Voluntary hyperventilation preceding underwater swimming: advisory. 2018, reaffirmed 2021.",u:"https://www.redcross.org/content/dam/redcross/training-services/scientific-advisory-council/2021%20Voluntary%20Hyperventilation%20Preceding%20Underwater%20Swim%E2%80%94ADVISORY.pdf"},
 {k:"study",t:"Fernández FA, Rodríguez-Zamora L, Schagatay E. Hook breathing facilitates SaO₂ recovery after deep dives in freedivers with slow recovery. Front Physiol. 2019;10:1076.",u:"https://doi.org/10.3389/fphys.2019.01076"},
 {k:"safety",t:"Capps A. Shallow-water blackout. Alert Diver, Divers Alert Network, 2023.",u:"https://dan.org/alert-diver/article/shallow-water-blackout/"}
 ]},

{id:"calm",e:"🟦",tag:"Breathing",min:3,t:"Box, triangle, 4-7-8: calm-down breathing",
 tl:"These patterns all do the same thing: **slow your breathing down** and stretch the breath out. Slow breathing is linked to a calmer body and mind, but the research on each named pattern is small. Pick the one that feels easy and never strain.",
 s:[
 {h:"Four patterns, one idea",p:["**Box**: inhale 4, hold 4, exhale 4, hold 4. **Triangle**: inhale, hold, exhale, same count each (for example 4-4-4). **4-7-8**: inhale 4, hold 7, exhale 8. **Equal breathing**: same count in and out, for example 5 and 5.",
   "Count slowly in your head. If a pause feels stressful, shorten it: the pattern is a guide, not a test."]},
 {h:"What slow breathing does",p:["A systematic review of 15 studies found that slow breathing (under 10 breaths a minute) goes with higher heart-rate variability, more relaxed brain activity, and less anxiety and arousal {2}. The authors also warn that the evidence is limited and the studies very different from each other {2}.",
   "Around six breaths a minute, the heart's natural speed-up on the inhale and slow-down on the exhale is at its largest {1}."]},
 {h:"Box breathing, tested",p:["In a month-long trial, 108 people practised 5 minutes a day: box breathing, cyclic sighing (two inhales, long exhale), cyclic hyperventilation, or mindfulness meditation {3}.",
   "Every group felt less anxious. **Cyclic sighing**, with its long exhale, improved mood more than meditation did; box breathing was not significantly different from meditation {3}. Most participants were students, and the groups were small."]},
 {h:"4-7-8 and triangle",p:["One small study (43 young adults) found that three sets of 4-7-8 breathing lowered heart rate and systolic blood pressure right after the practice {4}. That's a short-term effect in one group, not proof of long-term benefits.",
   "We found no studies on triangle breathing as such. It works on the same idea: slow down, lengthen the breath."]},
 {h:"Where it fits in freediving",p:["Use these to **settle before a session** or to unwind after one. They are not breath-hold training: the pauses are only a few seconds.",
   "And keep them gentle: slow breathing is never a reason to breathe extra hard before a hold."]}
 ],
 tr:[["box","🟦 Box breathing"],["calm","🌊 Calm breathing 1:2"]],
 src:[
 {k:"review",t:"Russo MA, Santarelli DM, O'Rourke D. The physiological effects of slow breathing in the healthy human. Breathe. 2017;13(4):298–309.",u:"https://doi.org/10.1183/20734735.009817"},
 {k:"review",t:"Zaccaro A, Piarulli A, Laurino M, et al. How breath-control can change your life: a systematic review on psycho-physiological correlates of slow breathing. Front Hum Neurosci. 2018;12:353.",u:"https://doi.org/10.3389/fnhum.2018.00353"},
 {k:"study",t:"Balban MY, Neri E, Kogon MM, et al. Brief structured respiration practices enhance mood and reduce physiological arousal. Cell Rep Med. 2023;4(1):100895.",u:"https://doi.org/10.1016/j.xcrm.2022.100895"},
 {k:"study",t:"Vierra J, Boonla O, Prasertsri P. Effects of sleep deprivation and 4-7-8 breathing control on heart rate variability, blood pressure, blood glucose, and endothelial function in healthy young adults. Physiol Rep. 2022;10(13):e15389.",u:"https://doi.org/10.14814/phy2.15389"}
 ]},

{id:"hypervent",e:"🚫",tag:"Safety",min:3,t:"Why you never hyperventilate",
 tl:"Hyperventilating before a hold **does not add oxygen**. It removes CO₂, which switches off your early warning, so you can black out **before you feel the urge to breathe**. In water, that is how strong swimmers drown.",
 s:[
 {h:"What hyperventilation is",p:["Breathing **faster or deeper than your body needs**: a series of big, quick breaths, often to “get ready” for a long hold. It can feel like it helps, because the urge to breathe comes later."]},
 {h:"Why it's a trap",p:["It lowers the CO₂ in your blood without raising the oxygen. Because CO₂, not low oxygen, is the main trigger for the urge to breathe, you can lose consciousness **before** that urge arrives {1}.",
   "It also reduces blood flow to the brain and can cause light-headedness and double vision {1}. Researchers who study blackout say pre-dive hyperventilation carries “definite risks”, even if they can't say exactly how big {2}."]},
 {h:"Real cases",p:["A review of New York State drowning reports from 1988 to 2011 found 16 people harmed by dangerous breath-holding. **All four who died** were strong swimmers aged 17 to 22 who had hyperventilated before going under {3}.",
   "This is why the Red Cross advises pools and lifeguards to **forbid hyperventilation** before underwater swimming {1}."]},
 {h:"What to do instead",p:["A **calm breathe-up**: slow, normal-sized breaths with long exhales, then one comfortable full breath. If your fingers or lips tingle or you feel dizzy, you're over-breathing: stop, breathe normally and wait.",
   "And in water, the rule that makes all the others safe: **never alone**, with a buddy watching you every second {4}."]}
 ],
 tr:[["calm","🌊 Calm breathing 1:2"]],
 src:[
 {k:"safety",t:"American Red Cross Scientific Advisory Council. Voluntary hyperventilation preceding underwater swimming: advisory. 2018, reaffirmed 2021.",u:"https://www.redcross.org/content/dam/redcross/training-services/scientific-advisory-council/2021%20Voluntary%20Hyperventilation%20Preceding%20Underwater%20Swim%E2%80%94ADVISORY.pdf"},
 {k:"review",t:"Pearn JH, Franklin RC, Peden AE. Hypoxic blackout: diagnosis, risks, and prevention. Int J Aquatic Res Educ. 2015;9(3):342–347.",u:"https://doi.org/10.25035/ijare.09.03.09"},
 {k:"study",t:"Boyd C, Levy A, McProud T, et al. Fatal and nonfatal drowning outcomes related to dangerous underwater breath-holding behaviors, New York State, 1988–2011. MMWR. 2015;64(19):518–521.",u:"https://www.cdc.gov/mmwr/preview/mmwrhtml/mm6419a3.htm"},
 {k:"safety",t:"Valdivia-Valdivia JM, Chimiak JM. Freediving safety awareness. Alert Diver, Divers Alert Network, 2023.",u:"https://dan.org/alert-diver/article/freediving-safety-awareness"}
 ]},

{id:"mdr",e:"🐬",tag:"Body",min:3,t:"The mammalian dive reflex",
 tl:"When you hold your breath with your face in water, your body switches to **oxygen-saving mode**: the heart slows, blood vessels in the arms and legs narrow, and after a few holds the spleen releases extra red blood cells. Cold water on the face makes it stronger, and training seems to help too.",
 s:[
 {h:"Your built-in seal mode",p:["Seals, dolphins and humans all have it (and yes, ducks have their own version). In humans it has three main parts {1}{2}:",
   "**Slower heart** (bradycardia), so less oxygen is used. **Narrower blood vessels** in the arms, legs and skin, so blood is kept for the heart and brain. And after several holds, the **spleen contracts** and pushes stored red blood cells into the blood {2}."]},
 {h:"What switches it on",p:["Holding your breath alone starts it. Adding **water on the face** makes it clearly stronger, through the trigeminal nerve that senses your face {1}{2}.",
   "Temperature matters: in a classic experiment, **colder water on the face** gave a stronger slowdown of the heart {3}."]},
 {h:"Can you train it?",p:["Experienced freedivers show an earlier and stronger dive response than non-divers {2}. In one study, a period of apnea training made the response stronger, while general fitness training alone didn't {4}.",
   "How much is training and how much is genes is still unclear {2}."]},
 {h:"Why we warm up",p:["The reflex builds over a few holds (the spleen effect appears after about 3 to 5 maximal holds {2}), which is one reason freedivers start a session with a few **easy, progressive holds**. Ducky Dive's dive-day warm-up does exactly that."]},
 {h:"Not a safety net",p:["The dive reflex saves oxygen; it does **not** stop a blackout. Every rule still applies: no hyperventilation, dry holds on land, and a buddy in water."]}
 ],
 tr:[["wu","🌅 Dive-day warm-up"]],
 src:[
 {k:"review",t:"Godek D, Freeman AM. Physiology, diving reflex. StatPearls. StatPearls Publishing; 2022.",u:"https://www.ncbi.nlm.nih.gov/books/NBK538245/"},
 {k:"review",t:"Elia A, Gennser M, Harlow PS, Lees MJ. Physiology, pathophysiology and (mal)adaptations to chronic apnoeic training: a state-of-the-art review. Eur J Appl Physiol. 2021;121(6):1543–1566.",u:"https://doi.org/10.1007/s00421-021-04664-x"},
 {k:"study",t:"Schagatay E, Holm B. Effects of water and ambient air temperatures on human diving bradycardia. Eur J Appl Physiol. 1996;73:1–6.",u:"https://doi.org/10.1007/BF00262802"},
 {k:"study",t:"Schagatay E, van Kampen M, Emanuelsson S, Holm B. Effects of physical and apnea training on apneic time and the diving response in humans. Eur J Appl Physiol. 2000;82:161–169.",u:"https://doi.org/10.1007/s004210050668"}
 ]},

{id:"flex",e:"🧘",tag:"Body",min:3,t:"Flexibility and fitness for freedivers",
 tl:"General fitness can lengthen your breath-holds, and research backs that up. Ribcage and diaphragm stretches are widely used by coaches for a fuller, more comfortable breath, but we found **no controlled studies** proving they improve holds or depth. Do them gently.",
 s:[
 {h:"Fitness: yes, it helps",p:["In a study comparing training types, people who did **general physical training** (without breath-holds) also held their breath longer afterwards. Their extra time came from staying longer past the first urge to breathe, not from a stronger dive response {1}.",
   "Coaches add that cardio helps your body use oxygen more efficiently, and warn not to overtrain or get dehydrated {2}."]},
 {h:"Flexibility: why coaches love it",p:["A more mobile ribcage and diaphragm can make the full breath feel easier and roomier, and helps you stay at ease when the chest is squeezed at depth. Freediving coaches include **stretching** and **uddiyana bandha** (pulling the belly in and up after a full exhale) in dry training {2}.",
   "Honest note: this is **coaching experience**, not tested science. We didn't find controlled trials showing that stretching improves breath-hold time or depth."]},
 {h:"Do it safely",p:["Stretch **gently**, never into pain. Do uddiyana on an empty stomach and stop if you feel dizzy.",
   "Stretches on empty lungs (after a full exhale) are an advanced technique that coaches say must be practised with care {2}: learn them with an instructor, not from an app."]},
 {h:"A simple week",p:["Mix your breath-hold sessions with **easy days**: a stretch session, a walk or swim, a calm-breathing session. Rest is part of training too."]}
 ],
 tr:[["stretch","🧘 Rib & chest stretch"],["uddi","🌀 Uddiyana bandha"]],
 src:[
 {k:"study",t:"Schagatay E, van Kampen M, Emanuelsson S, Holm B. Effects of physical and apnea training on apneic time and the diving response in humans. Eur J Appl Physiol. 2000;82:161–169.",u:"https://doi.org/10.1007/s004210050668"},
 {k:"coach",t:"Zvaritch K. Freediving dry training: 5 key areas to work on. Molchanovs, 2022.",u:"https://us.molchanovs.com/blogs/latest/freediving-dry-training-5-key-areas-to-work-on"}
 ]}
];
const BY={};A.forEach(a=>BY[a.id]=a);
const TRL={};
const enOf=a=>({t:a.t,tag:a.tag,tl:a.tl,s:a.s,tr:a.tr.map(r=>r[1])});
const hash=x=>window.L10N?L10N.hash(JSON.stringify(x)):"";
// the article in the current language: the English one, with the translation laid over it when it matches
function loc(a){const x=TRL[a.id];if(!x||x.h!==hash(enOf(a)))return a;const v=x.v;
  return Object.assign({},a,{t:v.t||a.t,tag:v.tag||a.tag,tl:v.tl||a.tl,s:v.s||a.s,tr:a.tr.map((r,i)=>[r[0],(v.tr||[])[i]||r[1]])});}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// **bold** and {n} → superscript link to source n
const fmt=(s,id)=>esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/\s?\{(\d+)\}/g,(m,n)=>`<sup class="lref"><a href="#src-${id}-${n}" data-lref="${id}-${n}">${n}</a></sup>`);
const back=()=>`<div class="ltop"><button class="x g" data-tab="train" aria-label="${t("Back")}">‹</button><span class="t">${t("Breath training")}</span></div>`;
const card=a=>{a=loc(a);return `<button class="lcard g press" data-go="art" data-arg="${a.id}"><span class="e">${a.e}</span><small>${esc(a.tag)}</small><b>${esc(a.t)}</b><span>${t("{n} min read",{n:a.min})}</span></button>`;};
function section(){return `<h2 class="sec lsec"><span>${t("Library")}</span><button class="lall" data-go="lib">${t("See all")} ›</button></h2><p class="tgd">${t("Short reads, with the research behind them.")}</p><div class="lrow">${A.map(card).join("")}</div>`;}
function list(){return `${back()}<h1 class="h1">${t("Library")}</h1><p class="sub" style="margin:6px 0 14px">${t("Short reads, with the research behind them.")}</p><div class="tex">${A.map(card).join("")}</div>`;}
function view(id){let a=BY[id];if(!a)return list();a=loc(a);const i=A.findIndex(x=>x.id===id),nx=A[(i+1)%A.length];
  return `${back()}<div class="lhd"><span class="lic">${a.e}</span><h1 class="h1">${esc(a.t)}</h1></div>
  <p class="sub" style="margin:6px 0 0">${esc(a.tag)} · ${t("{n} min read",{n:a.min})}</p>
  <div class="tldr g"><small>${t("IN SHORT")}</small>${fmt(a.tl,a.id)}</div>
  ${a.s.map(x=>`<div class="expl2 g lart"><b class="t">${esc(x.h)}</b>${x.p.map(p=>`<p>${fmt(p,a.id)}</p>`).join("")}</div>`).join("")}
  ${a.tr&&a.tr.length?`<h2 class="sec">${t("Try it")}</h2><div class="ltry">${a.tr.map(([ex,l])=>`<button class="btn y" data-tact="open" data-arg="${ex}">${esc(l)} ›</button>`).join("")}</div>`:""}
  <h2 class="sec">${t("Sources")}</h2><ol class="lsrc g">${a.src.map((s,k)=>`<li id="src-${a.id}-${k+1}"><span class="lk">${t(KIND[s.k]||"")}</span>${esc(s.t)} <a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.u.replace(/^https?:\/\/(www\.)?/,"").replace(/\/$/,"").replace(/%20/g," ").replace(/%E2%80%94/g,"—"))}</a></li>`).join("")}</ol>
  <p class="note" style="margin-top:12px">${t("Numbers in brackets point to these sources. Links open online; the article itself works offline.")}</p>
  <p class="note" style="margin-top:6px">${t("This is general education, not medical advice. If you have a heart, lung or blood-pressure condition, or you are pregnant, ask a doctor before breath-hold training.")}</p>
  ${nx&&nx.id!==id?`<h2 class="sec">${t("Next read")}</h2><div class="lnext">${card(nx)}</div>`:""}`;}
// tap on [n] scrolls to the source without changing the route
document.addEventListener("click",ev=>{const a=ev.target.closest("[data-lref]");if(!a)return;ev.preventDefault();const el=document.getElementById("src-"+a.dataset.lref);if(el){el.scrollIntoView({behavior:"smooth",block:"center"});el.classList.remove("hl");void el.offsetWidth;el.classList.add("hl");}});
const forEx=ex=>A.find(a=>(a.tr||[]).some(r=>r[0]===ex));
const link=ex=>{let a=forEx(ex);if(!a)return "";a=loc(a);return `<button class="llink g press" data-go="art" data-arg="${a.id}"><span class="e">📖</span><span><small>${t("LIBRARY")}</small><b>${esc(a.t)}</b></span><span class="go2">›</span></button>`;};
window.Lib={articles:A,section,list,view,forEx,link,get:id=>BY[id]&&loc(BY[id]),
  en:id=>enOf(BY[id]),hash:id=>hash(enOf(BY[id])),
  tr:(id,x)=>{TRL[id]=x;}};
if(window.LANG&&LANG!=="en")document.write('<script src="l10n/'+LANG+'/library.js"><\/script>');
})();
