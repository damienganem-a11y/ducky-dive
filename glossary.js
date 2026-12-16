// Glossary: acronyms and key concepts that show in bold with a dotted underline in lesson text.
// Tap one and a small sheet reminds you what it means (index.html: hlGloss + glossSheet). Works offline (precached).
// m = the words to look for in the text: ALL-CAPS ones match with exact case, the others ignore case; a plural "s" is allowed.
// t = the sheet's title, d = the reminder (plain text).
// Each language has its own copy in l10n/<lang>/glossary.js, with the same ids: the words to match there are the ones
// the translated course actually uses (for example LMC = PCM in French, SM in Spanish), so check them with
// python3 scripts/gloss-check.py after editing either file.
window.GLOSS = {
 aida:{m:["AIDA"],t:"AIDA",d:"Association Internationale pour le Développement de l'Apnée. The non-profit, founded in France in 1992, that sets freediving education and safety standards and runs competitions and world records."},
 // disciplines
 sta:{m:["STA","static apnea"],t:"STA · Static apnea",d:"A breath hold face down at the surface, without moving. Measured in time. The easiest discipline to train, even dry."},
 dyn:{m:["DYN"],t:"DYN · Dynamic with monofin",d:"Swimming horizontally underwater on one breath, with a monofin. Measured in distance."},
 dynb:{m:["DYNB"],t:"DYNB · Dynamic with bifins",d:"Swimming horizontally underwater on one breath, with two fins (bifins). Measured in distance."},
 dnf:{m:["DNF"],t:"DNF · Dynamic no fins",d:"Swimming horizontally underwater on one breath without fins, using an optimised breaststroke."},
 cwt:{m:["CWT","constant weight"],t:"CWT · Constant weight",d:"Diving down and back up along the line under your own power, with a monofin. The weight you take down comes back up, and only one pull on the rope is allowed at the turn."},
 cwtb:{m:["CWTB"],t:"CWTB · Constant weight with bifins",d:"Constant weight (down and up under your own power) with two fins instead of a monofin."},
 cnf:{m:["CNF"],t:"CNF · Constant weight no fins",d:"Constant weight without fins, using breaststroke. Very technical, and often called the purest form of freediving."},
 fim:{m:["FIM","free immersion"],t:"FIM · Free immersion",d:"Pulling yourself down and back up the rope with your arms. No fins in competition (fins are allowed in courses for safety). Slow and relaxed: good for learning to equalize."},
 vwt:{m:["VWT","variable weight"],t:"VWT · Variable weight",d:"A weighted sled takes you down and you come back up on your own power. AIDA recognises records but holds no competitions."},
 nlt:{m:["NLT","No Limits"],t:"NLT · No Limits",d:"A sled takes you down and the ascent is assisted too, usually by a lift bag. AIDA has abandoned it for safety reasons."},
 // lungs
 tv:{m:["TV","tidal volume"],t:"TV · Tidal volume",d:"The air you move in one relaxed breath: about 500 ml, 10 to 20 times a minute at rest."},
 irv:{m:["IRV","inspiratory reserve volume"],t:"IRV · Inspiratory reserve volume",d:"The extra air you can still breathe in after a relaxed inhale."},
 erv:{m:["ERV","expiratory reserve volume"],t:"ERV · Expiratory reserve volume",d:"The extra air you can still breathe out after a relaxed exhale."},
 vc:{m:["VC","vital capacity"],t:"VC · Vital capacity",d:"The most air you can move in one breath: VC = IRV + TV + ERV, about 3 to 5 L."},
 rv:{m:["RV","residual volume"],t:"RV · Residual volume",d:"The air that stays in your lungs after a forced exhale, about 25% of TLC. You can never breathe it out."},
 frc:{m:["FRC","functional residual capacity"],t:"FRC · Functional residual capacity",d:"The air left after a relaxed exhale: FRC = ERV + RV, about half of TLC. An FRC dive is not an empty-lung dive."},
 tlc:{m:["TLC","total lung capacity"],t:"TLC · Total lung capacity",d:"All the air your lungs hold after a full inhale: TLC = VC + RV, about 5 to 7 L."},
 // physics & buoyancy
 nb:{m:["NB","neutral buoyancy"],t:"NB · Neutral buoyancy",d:"The depth where your weight equals the buoyant force: you neither sink nor float, and stay there without effort. Above it you float up, below it you sink."},
 freefall:{m:["freefall","free fall"],t:"Freefall",d:"The part of the descent below neutral buoyancy where you sink without finning or pulling. Stay streamlined and relaxed, and focus on equalizing."},
 boyle:{m:["Boyle's law"],t:"Boyle's law",d:"At constant temperature, a gas's volume is inversely proportional to the absolute pressure. Pressure goes up 1 bar every 10 m, so air spaces halve by 10 m: the biggest change is near the surface."},
 pp:{m:["partial pressure"],t:"Partial pressure",d:"The part of the total pressure that comes from one gas in a mix (Dalton's law). Oxygen's partial pressure rises with depth and drops on the way up, which is why blackouts happen near the surface."},
 bohr:{m:["Bohr effect","Bohr"],t:"Bohr effect",d:"More CO₂ (more acidic blood) helps haemoglobin release oxygen to the tissues. Hyperventilating removes CO₂, so oxygen is released less easily."},
 // physiology & safety
 hypoxia:{m:["hypoxia"],t:"Hypoxia",d:"Too little oxygen in the body or the brain. It is what causes LMC and blackout."},
 hypocapnia:{m:["hypocapnia"],t:"Hypocapnia",d:"Too little CO₂ in the blood, usually after hyperventilation. It delays the urge to breathe, so the warning signs come late."},
 hypervent:{m:["hyperventilation","hyperventilate","hyperventilating"],t:"Hyperventilation",d:"Breathing more than your body needs before a hold. It adds no useful oxygen but flushes out CO₂: the urge to breathe comes later, the MDR is weaker and blackout gets more likely. Don't do it."},
 urge:{m:["urge to breathe"],t:"Urge to breathe",d:"The feeling that you need to breathe. It is driven by rising CO₂, not by low oxygen, so it is information, not an emergency."},
 contraction:{m:["first contraction","contraction"],t:"Contractions",d:"Involuntary movements of the diaphragm as CO₂ rises during a breath hold. They are normal. The first contraction comes at a fairly steady CO₂ level, so it is a good personal reference."},
 recovery:{m:["recovery breathing","recovery breath"],t:"Recovery breathing",d:"How you breathe right after surfacing: passive exhale, quick full inhale, short hold, at least 3 times, then the OK sign. It brings oxygen back fast and helps prevent LMC and blackout."},
 lmc:{m:["LMC","loss of motor control","samba"],t:"LMC · Loss of motor control",d:"A hypoxic fit, nicknamed the “samba”: jerky, uncoordinated movements of eyes, head and limbs, without full loss of consciousness. It can pass in seconds or turn into a blackout. No more diving that day."},
 bo:{m:["BO","blackout"],t:"BO · Blackout",d:"A loss of consciousness caused by lack of oxygen, near the end of a breath hold or just after surfacing. The buddy runs SAFE, then BTT."},
 safe:{m:["SAFE"],t:"SAFE",d:"The first steps of a blackout rescue: Surface the diver, keep the Airways out of the water, take the Facial Equipment off (mask, nose clip)."},
 btt:{m:["BTT"],t:"BTT · Blow, Tap, Talk",d:"After SAFE: blow on the diver's eyes and nose, tap their cheek, and talk to them by name, for 10 to 15 s at most. Blowing works best. Still not breathing? Up to 5 rescue breaths."},
 cpr:{m:["CPR"],t:"CPR · Cardiopulmonary resuscitation",d:"Chest compressions and rescue breaths. If a diver still isn't breathing about 30 s after BTT and rescue breaths: call for help, start CPR, contact emergency services."},
 // the mammalian dive response
 mdr:{m:["MDR","mammalian dive response","dive response"],t:"MDR · Mammalian dive response",d:"How your body adapts to a breath hold. 4 triggers (apnea/CO₂, water immersion, pressure, cold) cause 5 adaptations: peripheral vasoconstriction, bradycardia, spleen effect, blood shift and hypometabolism. It saves oxygen and protects the lungs."},
 brady:{m:["bradycardia"],t:"Bradycardia",d:"A slower heart rate, below 60 beats per minute. Part of the MDR: it saves oxygen. Cold water on the face strengthens it."},
 vaso:{m:["peripheral vasoconstriction","vasoconstriction"],t:"Peripheral vasoconstriction",d:"Blood vessels in the arms and legs narrow, keeping more oxygen-rich blood for the brain, heart and lungs. Part of the MDR."},
 spleen:{m:["spleen effect"],t:"Spleen effect",d:"The spleen stores red blood cells. During apnea it can contract and release them, so your blood carries more oxygen. Part of the MDR."},
 bshift:{m:["blood shift","haemocompensation"],t:"Blood shift",d:"At depth, blood moves into the chest and the vessels around the alveoli fill up, making up for the shrinking air volume. It protects the lungs. Warm-up dives help trigger it."},
 diuresis:{m:["immersion diuresis","diuresis"],t:"Immersion diuresis",d:"In water, the extra blood in your chest is read as too much fluid, so your kidneys make more urine and thirst is suppressed. Drink before, during and after diving."},
 hypometab:{m:["hypometabolism"],t:"Hypometabolism",d:"Body processes slow down below their resting level to save oxygen. Digestion can stop (nausea on a full stomach) and you make less heat, so you get cold faster."},
 // ears & equalization
 equal:{m:["equalization","equalisation","equalize","equalise","equalizing","equalising"],t:"Equalization",d:"Sending air into your middle ears (and mask) to match the water pressure as you go down. Do it early and often, gently, and never force it: pain means stop."},
 valsalva:{m:["Valsalva"],t:"Valsalva",d:"Equalizing by pinching the nose and pushing air from the lungs, with belly and chest tense. Fine for scuba, but not recommended beyond about 8 to 10 m in freediving."},
 frenzel:{m:["Frenzel"],t:"Frenzel",d:"Equalizing with the glottis closed and the tongue used as a piston to push mouth air into the nose and ears. Works even on almost empty lungs: the freediver's “Swiss army knife”."},
 handsfree:{m:["BTV","VTO","hands-free"],t:"Hands-free (BTV / VTO)",d:"Opening the Eustachian tubes with the muscles around them only, without pinching the nose or adding pressure. BTV = Béance Tubaire Volontaire, VTO = Voluntary Tubal Opening."},
 eustachian:{m:["Eustachian tubes","Eustachian tube","Eustachian"],t:"Eustachian tubes",d:"The small tubes linking your throat (nasopharynx) to the middle ears. They are closed by default; equalizing opens them to let air in."},
 glottis:{m:["glottis"],t:"Glottis",d:"The opening between your vocal folds. Closing it locks the air in your lungs: it's what you do after the last breath, and during Frenzel."},
 baro:{m:["barotrauma"],t:"Barotrauma",d:"An injury caused by a pressure difference, when an air space (ear, sinus, mask, lungs) isn't equalized. Avoidable: if you can't equalize, stop and go back up."},
 av:{m:["AV","alternobaric vertigo"],t:"AV · Alternobaric vertigo",d:"Dizziness, mostly on the ascent, when one ear releases pressure more slowly than the other. Stop if you can, hold the line, and ascend slowly."},
 ent:{m:["ENT"],t:"ENT · Ear, nose and throat doctor",d:"The specialist to see for ear or sinus problems. After pain, noises or a “full” ear following a dive, see one within 24 h."},
 // decompression
 dci:{m:["DCI","decompression illness"],t:"DCI · Decompression illness",d:"Gas bubbles that block or disturb blood flow. It covers DCS and AGE. Freedivers aren't immune: risk grows with the number, depth and length of dives, so rest at the surface at least 3× your dive time."},
 dcs:{m:["DCS","decompression sickness"],t:"DCS · Decompression sickness",d:"The type of DCI caused by nitrogen building up in the body and forming bubbles. Long thought to be a scuba-only problem."},
 age:{m:["AGE","arterial gas embolism"],t:"AGE · Arterial gas embolism",d:"Gas bubbles reaching the arteries and blocking blood flow, for example after a lung injury. Part of DCI."},
 // training & gear
 pb:{m:["PB"],t:"PB · Personal best",d:"Your best result so far, in depth, time or distance. Never dive more than 3 m deeper than your current PB."},
 lanyard:{m:["lanyard"],t:"Lanyard",d:"A cuff (wrist or ankle) with a carabiner that slides along the line. It keeps you close to the rope and lets the team pull you up in an emergency."},
 duckdive:{m:["duck dive"],t:"Duck dive",d:"The move from the surface to head-down: stretch out on the surface, bend at the waist to 90°, pull with your arms to the thighs, equalize, then kick once your fins are under water."},
 packing:{m:["packing"],t:"Packing",d:"Gulping extra air into the lungs after a full breath. Not needed for recreational diving (taught in AIDA4); mixed with lung stretches it is linked to lung damage."},
 // environment
 fao:{m:["FAO"],t:"FAO",d:"The Food and Agriculture Organization of the United Nations. It tracks the state of the world's fish stocks."},
 mpa:{m:["MPA","marine protected area"],t:"MPA · Marine protected area",d:"A zone of sea where human activities like fishing are limited, so marine life can recover."}
};

/* The matcher for one language's entries: M.re finds candidate words (group 2 = the word), M.id(word) says which entry
   it belongs to, or null (an ALL-CAPS form only counts with exact case: French "va" is not VA). Shared with scripts/gloss-check.mjs. */
window.glossMatcher = function (G) {
  const by = {}, forms = [];
  Object.keys(G).forEach(id => G[id].m.forEach(f => {
    const k = f.toLowerCase();
    (by[k] = by[k] || []).push({ id, f, cs: /^[A-Z0-9]+$/.test(f) });
    forms.push(f);
  }));
  if (!forms.length) return null;
  forms.sort((a, b) => b.length - a.length);
  const rx = f => f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/'/g, "['’]").replace(/ /g, "[\\s\\u00a0]+");
  const re = new RegExp("(^|[^\\p{L}\\p{N}_])(" + forms.map(rx).join("|") + ")(s?)(?![\\p{L}\\p{N}_])", "giu");
  const id = w => {
    const c = by[w.toLowerCase().replace(/’/g, "'").replace(/[\s\u00a0]+/g, " ")] || [];
    const e = c.find(x => !x.cs || x.f === w);
    return e ? e.id : null;
  };
  return { re, id };
};
