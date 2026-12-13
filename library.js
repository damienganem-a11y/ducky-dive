// Library: short, sourced articles about breath-hold training, shown in the Train tab.
// Text is original (never copied from other apps or manuals). Every claim that comes from
// research carries a {n} marker that points to SRC entry n of the same article.
// Translators: translate T (interface words) and, per article, t, tl, sum, s[].h, s[].p.
// Keep {n} markers, **bold** and the source titles/links as they are.
(function(){
const T={lib:"Library",libSub:"Short reads, with the research behind them.",read:"min read",
  tldr:"In short",tryit:"Try it",src:"Sources",srcNote:"Numbers in brackets point to these sources. Links open online; the article itself works offline.",
  disc:"This is general education, not medical advice. If you have a heart, lung or blood-pressure condition, or you are pregnant, ask a doctor before breath-hold training.",
  all:"All articles",back:"Train",kind:{study:"Study",review:"Paper",safety:"Safety body",coach:"Coaching"}};

const A=[
{id:"tables",e:"🟡",tag:"Tables",min:4,t:"CO₂ and O₂ tables, explained",
 sum:"Two ways to train dry: same hold with shorter rests, or same rest with longer holds.",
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
 ]}
];
const BY={};A.forEach(a=>BY[a.id]=a);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// **bold** and {n} → superscript link to source n
const fmt=(s,id)=>esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/\s?\{(\d+)\}/g,(m,n)=>`<sup class="lref"><a href="#src-${id}-${n}" data-lref="${id}-${n}">${n}</a></sup>`);
const back=()=>`<div class="ltop"><button class="x g" data-tab="train" aria-label="Back">‹</button><span class="t">${T.back}</span></div>`;
const card=a=>`<button class="lcard g press" data-go="art" data-arg="${a.id}"><span class="e">${a.e}</span><small>${esc(a.tag)}</small><b>${esc(a.t)}</b><span>${a.min} ${T.read}</span></button>`;
function section(){return `<h2 class="sec">${T.lib}</h2><p class="tgd">${T.libSub}</p><div class="lrow">${A.map(card).join("")}</div>`;}
function list(){return `${back()}<h1 class="h1">${T.lib}</h1><p class="sub" style="margin:6px 0 14px">${T.libSub}</p><div class="tex">${A.map(card).join("")}</div>`;}
function view(id){const a=BY[id];if(!a)return list();
  return `${back()}<div class="lhd"><span class="lic">${a.e}</span><h1 class="h1">${esc(a.t)}</h1></div>
  <p class="sub" style="margin:6px 0 0">${esc(a.tag)} · ${a.min} ${T.read}</p>
  <div class="tldr g"><small>${T.tldr.toUpperCase()}</small>${fmt(a.tl,a.id)}</div>
  ${a.s.map(x=>`<div class="expl2 g lart"><b class="t">${esc(x.h)}</b>${x.p.map(p=>`<p>${fmt(p,a.id)}</p>`).join("")}</div>`).join("")}
  ${a.tr&&a.tr.length?`<h2 class="sec">${T.tryit}</h2><div class="ltry">${a.tr.map(([ex,l])=>`<button class="btn y" data-tact="open" data-arg="${ex}">${esc(l)} ›</button>`).join("")}</div>`:""}
  <h2 class="sec">${T.src}</h2><ol class="lsrc g">${a.src.map((s,i)=>`<li id="src-${a.id}-${i+1}"><span class="lk">${T.kind[s.k]||""}</span>${esc(s.t)} <a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.u.replace(/^https?:\/\//,"").replace(/\/$/,""))}</a></li>`).join("")}</ol>
  <p class="note" style="margin-top:12px">${T.srcNote}</p><p class="note" style="margin-top:6px">${T.disc}</p>`;}
// tap on [n] scrolls to the source without changing the route
document.addEventListener("click",ev=>{const a=ev.target.closest("[data-lref]");if(!a)return;ev.preventDefault();const el=document.getElementById("src-"+a.dataset.lref);if(el){el.scrollIntoView({behavior:"smooth",block:"center"});el.classList.remove("hl");void el.offsetWidth;el.classList.add("hl");}});
const forEx=ex=>A.find(a=>(a.tr||[]).some(r=>r[0]===ex));
window.Lib={T,articles:A,section,list,view,forEx,link:ex=>{const a=forEx(ex);return a?`<button class="llink g press" data-go="art" data-arg="${a.id}"><span class="e">📖</span><span><small>${T.lib.toUpperCase()}</small><b>${esc(a.t)}</b></span><span class="go2">›</span></button>`:"";}};
})();
