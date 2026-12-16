// AIDA2 Speedrun — content. Every question: a[0] is the correct answer (shuffled at runtime).
// n:true marks "numbers" questions used in the Numbers Blitz.
window.CHAPTERS = [
{
  id: "intro", icon: "🌊", title: "Freediving & AIDA basics", src: "Manual ch. 1–2",
  tldr: "Freediving starts the second you hold your breath in water, pool and bathtub included. That's when every safety rule kicks in. Number one rule, forever: never dive alone.",
  numbers: [
    ["1992", "AIDA founded (born in France, legally based in Switzerland)"],
    ["200 m / 300 m", "Swim prerequisite: 200 m non-stop without fins OR 300 m with mask, fins & snorkel"],
    ["1 year", "Max gap to finish a course with a different instructor"],
    ["20 m", "Max depth AIDA recommends for an AIDA2 diver"],
    ["75%", "Theory exam pass mark (plus 2:00 STA, 40 m DYNB, 12 m CWTB in water)"]
  ],
  points: [
    "<b>AIDA</b> = Association Internationale pour le Développement de l'Apnée. Non-profit, runs world championships and records.",
    "<b>Apnea</b> comes from Greek and means \"without breathing\". Same thing as freediving.",
    "<b>The 4 golden rules:</b> never dive alone (qualified buddy) · relax before the hold · be correctly weighted · never push past your limits.",
    "AIDA1 is <b>not</b> required: AIDA2 already contains it.",
    "Medical statement: all \"NO\" = good to go (depending on country). Any \"YES\" = written clearance from a doctor <b>before</b> the course.",
    "<b>Relaxation</b> is probably the most important word in freediving.",
    "Want to meet your local freediving community? <b>Volunteer at AIDA events and competitions</b>.",
    "Numbers are a <b>consequence</b> of good diving, not the goal. Obsessing over performance breeds unsafe behaviour."
  ],
  traps: [
    "\"A lifeguard watching the pool counts as a buddy.\" Wrong. You need a dedicated, qualified buddy.",
    "\"You must finish with the same instructor.\" Wrong. Any instructor, within one year."
  ],
  qs: [
    {q:"Technically, when does freediving begin?", a:["As soon as you hold your breath in water","When you go deeper than 5 m","When you start finning below the surface","After your first contraction"], e:"Any breath hold in water is freediving, including pools and bathtubs. That's why all the safety rules apply from that moment."},
    {q:"What is the number one rule of safe freediving?", a:["Never dive alone: always with a qualified buddy","Always hyperventilate lightly before a dive","Never dive deeper than 10 m","Always wear a weight belt"], e:"Diving alone is the single biggest cause of freediving deaths. Every breath hold needs two people: the diver and the buddy."},
    {q:"What does the acronym AIDA stand for?", a:["Association Internationale pour le Développement de l'Apnée","American Institute of Diving and Apnea","Apnea International Diving Academy","Association of International Deep Athletes"], e:"French name, English version: International Association for the Development of Apnea."},
    {q:"In what year was AIDA founded, and where is it legally based today?", a:["1992, Switzerland","1992, France","2002, Switzerland","1985, Italy"], e:"Born in France in 1992, now legally based in Switzerland.", n:true},
    {q:"What is the swim prerequisite for AIDA2?", a:["200 m non-stop without fins, or 300 m with mask, fins and snorkel","100 m without fins, or 200 m with fins","400 m with mask, fins and snorkel only","No swimming test, only a breath hold"], e:"200 m without fins or 300 m with mask, fins and snorkel, both non-stop.", n:true},
    {q:"Do you need AIDA1 before taking AIDA2?", a:["No, AIDA2 already contains AIDA1","Yes, always","Only for the depth version of AIDA2","Only if you have no scuba experience"], e:"AIDA1 exists but isn't mandatory: its content is included in AIDA2."},
    {q:"You start AIDA2 with one instructor. Can you finish it with another?", a:["Yes, as long as you continue within one year","No, it must be the same instructor","Yes, but you must restart the course from zero","Only if both instructors are Master Instructors"], e:"Switching is allowed. The only constraint: continue your education within one year.", n:true},
    {q:"Which of these is NOT one of the four basic safety rules?", a:["Take a few big breaths to load oxygen before diving","Relax before you hold your breath","Be correctly weighted","Never push beyond your limits"], e:"The four rules: never dive alone, relax first, correct weighting, don't push your limits. Big 'oxygen-loading' breaths are hyperventilation, which is dangerous."},
    {q:"You answer YES to a question on the AIDA medical statement. What happens?", a:["You need written medical clearance from a doctor before starting","You can start but must tell your buddy","You do the pool part only","Nothing, it's just a self-declaration"], e:"Any YES means a physician must clear you in writing before the course starts."},
    {q:"Which word does the manual call probably the most important in freediving?", a:["Relaxation","Depth","Oxygen","Performance"], e:"Less physical and mental activity = less O2 used and less CO2 produced. Everything is built on relaxation."},
    {q:"What does 'apnea' mean?", a:["Without breathing","Deep water","Holding still","Under pressure"], e:"From the Greek 'apnoia', without breathing."},
    {q:"What is a good way to connect with your local freediving community?", a:["Volunteer at AIDA events and competitions","Dive alone at local spots to meet people","Only follow athletes on social media","Join scuba clubs exclusively"], e:"National AIDA organisations run on volunteers: helping at events is the manual's suggested route in."}
  ]
},
{
  id: "physio", icon: "🫁", title: "Physiology: CO₂ is the boss", src: "Manual ch. 3",
  tldr: "Your urge to breathe comes from rising CO₂, not falling O₂. CO₂ is your early-warning fuel gauge. Hyperventilating switches the gauge off without adding fuel, and that's how people black out without warning.",
  numbers: [
    ["96–99%", "Normal blood O₂ saturation at rest: already full"],
    ["~30,000", "Bronchioles per lung"],
    ["0 extra O₂", "What hyperventilation adds to your stores"]
  ],
  points: [
    "<b>Air path:</b> nose/mouth → trachea → 2 bronchi → bronchioles → <b>alveoli</b> (where gas exchange happens).",
    "<b>O₂</b> travels bound to <b>haemoglobin</b> (red blood cells). <b>CO₂</b> travels mostly <b>dissolved in plasma</b> (like soda).",
    "<b>Diaphragm</b> = main breathing muscle (belly breathing). Intercostals + accessory muscles help for big breaths.",
    "<b>Inhale = active. Exhale = passive</b> when relaxed (just let go).",
    "CO₂ makes blood more acidic (lower pH) → chemoreceptors in brain stem, aortic & carotid bodies → you breathe more.",
    "<b>Contractions</b> = respiratory muscles trying to dump CO₂. Information, not an emergency, not low O₂.",
    "<b>Analogy:</b> O₂ = fuel in the tank, CO₂ = the fuel gauge.",
    "<b>Hyperventilation</b> = breathing more than your activity needs. #1 cause of recreational freediving accidents. Raises heart rate, cuts blood flow to the brain, sends blood to the extremities.",
    "Hyperventilation signs: tingling, dizziness, light-headedness, euphoria, numb lips, metallic taste, semi-paralysed hands → abort, relax until gone.",
    "Can you <b>hear your buddy breathing</b> at the tip of their snorkel before a dive? That's over-breathing: remind them to relax and extend the relaxation until the sound disappears.",
    "Safe ways to dive longer: <b>CO₂ tolerance, relaxation, technique</b>.",
    "<b>Dry breath holds alone</b> are OK only lying down on a bed or mat, nothing near your face (no pillows or blankets), and <b>no nose clip</b>. Any breath hold in water needs a buddy, bathtub included."
  ],
  traps: [
    "\"Hyperventilation loads extra oxygen.\" FALSE. You can't fill a glass that's already full. It only lowers CO₂.",
    "\"Contractions mean you're running out of oxygen.\" FALSE. They're a CO₂ signal."
  ],
  qs: [
    {q:"What mainly triggers the urge to breathe?", a:["Rising CO₂ levels in the blood","Falling O₂ levels in the blood","Lung volume getting smaller","Rising nitrogen levels"], e:"Breathing is regulated mainly by CO₂. O₂ sensors exist but fire much later, close to your limit."},
    {q:"Where does gas exchange take place in the lungs?", a:["In the alveoli","In the trachea","In the bronchi","In the diaphragm"], e:"The alveoli (the 'leaves' of the bronchial tree) swap CO₂ out and O₂ in with the capillaries."},
    {q:"In what order does air travel through the airways when you inhale?", a:["Mouth/nose → trachea → bronchi → bronchioles → alveoli","Mouth/nose → bronchi → trachea → alveoli → bronchioles","Mouth/nose → alveoli → bronchioles → bronchi","Trachea → mouth → bronchioles → bronchi → alveoli"], e:"Big tube to tiny sacs: trachea, two primary bronchi, branching bronchioles, then alveoli."},
    {q:"How is most oxygen carried in the blood?", a:["Bound to haemoglobin in red blood cells","Dissolved in plasma","Stored in the alveoli","Attached to CO₂ molecules"], e:"O₂ rides on haemoglobin. CO₂ is the one mostly dissolved in plasma."},
    {q:"How is most CO₂ carried around the body?", a:["Dissolved in the blood plasma","Bound to haemoglobin","Stored in the muscles","Carried by white blood cells"], e:"Like gas dissolved in a can of soda. It makes the blood more acidic, which your brain detects."},
    {q:"Which is the primary breathing muscle?", a:["The diaphragm","The intercostal muscles","The abdominal muscles","The trapezius"], e:"The diaphragm flattens when it contracts, pulling air in and pushing the belly out (belly breathing)."},
    {q:"In relaxed breathing, exhalation should be…", a:["Passive: you just release the breathing muscles","Active: you push the air out strongly","Done through the nose only","As long as the inhalation"], e:"Inhale is active, exhale is just letting go."},
    {q:"What is the typical blood oxygen saturation of a healthy person at rest?", a:["96–99%","80–85%","70–75%","Exactly 100% only after a breath-up"], e:"You're already basically full. That's why a special 'breath-up' to load O₂ makes no sense.", n:true},
    {q:"Hyperventilation before a dive…", a:["Lowers CO₂ without adding meaningful O₂, so you lose your warning signals","Significantly increases stored oxygen","Lowers your heart rate and relaxes you","Increases blood flow to the brain"], e:"You remove the CO₂ 'fuel gauge' and can black out with no warning. Plus higher heart rate and less blood to the brain."},
    {q:"Which is NOT an effect of hyperventilation?", a:["More oxygen stored for the dive","Increased heart rate","Reduced blood flow to the brain","More blood flow to the extremities"], e:"It adds no useful oxygen. The other three are real downsides and make you burn O₂ faster."},
    {q:"What does the manual call the most common cause of accidents in recreational freediving?", a:["Over-breathing (hyperventilation)","Equalization failure","Cold water","Bad weighting"], e:"Over-breathing kills the CO₂ warnings and leads straight to unannounced blackouts."},
    {q:"Which is a symptom of hyperventilation?", a:["Tingling in the fingers and numbness around the mouth","Strong diaphragm contractions","Blue lips and slow pulse","A strong urge to breathe"], e:"Also: dizziness, light-headedness, euphoria, metallic taste, semi-paralysed hands. If you notice them, abort and relax."},
    {q:"You can clearly hear your buddy breathing through their snorkel before a dive. You should…", a:["Remind them to relax and extend their relaxation until the sound disappears","Let them go, it means they're well oxygenated","Tell them to breathe faster to finish the breath-up","Give them the OK sign"], e:"Audible breathing is a red flag for over-breathing."},
    {q:"What are contractions during a breath hold?", a:["Involuntary movements of breathing muscles trying to expel CO₂","A sign of dangerously low oxygen","Cramps from cold water","A sign you must surface immediately"], e:"They're information from your brain's respiratory centre, not an alarm. Relax into them."},
    {q:"In the car analogy, CO₂ is…", a:["The fuel gauge","The fuel in the tank","The engine","The brakes"], e:"O₂ = the fuel you can't see. CO₂ = the gauge you read to know when to stop."},
    {q:"Which three things safely extend your dives?", a:["CO₂ tolerance, relaxation, technique","Hyperventilation, big breath, speed","Heavier weights, longer fins, more breaths","Pushing past contractions, pure willpower, speed"], e:"Get comfortable with CO₂, use less O₂ through relaxation and efficient technique."},
    {q:"Practising dry breath holds alone at home is acceptable if…", a:["You lie down on a bed or mat, clear of pillows, and don't use a nose clip","You sit in a chair with a nose clip","You do it in the bathtub with someone in the next room","You time it with a timer by the bath"], e:"Dry and lying down with clear airways is fine alone. Any breath hold in water needs a buddy, bathtub included."}
  ]
},
{
  id: "breath", icon: "🧘", title: "The breathing cycle", src: "Manual ch. 4",
  tldr: "Four phases, every single dive: Relax → One full breath → Hold → Recovery breathing. No special 'breath-up'. One slow two-stage breath. Never exhale underwater. Finish with 3+ recovery breaths and an OK sign.",
  numbers: [
    ["4", "Phases of the breathing cycle"],
    ["10–15 min", "Dry stretching/breathing before getting in"],
    ["1–2 min", "Relaxation at the surface before every dive"],
    ["1", "Full breath: just one"],
    ["≥ 3", "Recovery breaths, then the OK sign"]
  ],
  points: [
    "<b>Relaxation phase:</b> belly breathing at your natural rhythm. Don't change depth or speed of breathing. Body scan, happy place, etc.",
    "<b>One full breath:</b> exhale a little more than usual → <b>stage 1 belly</b> → <b>stage 2 chest</b> (ribs), shoulders soft. Relaxation beats capacity. Slow, through pursed lips like a straw.",
    "Then <b>close the glottis</b> and release all tension.",
    "<b>Never exhale underwater.</b> Escaping air = classic sign of blackout. Keep it in until you surface.",
    "<b>The hold:</b> enjoy the start, then the urge to breathe arrives (CO₂). Observe it with curiosity. Plan contractions step by step (\"first contraction + count to 10\").",
    "Recreational freediving is <b>not about finding your limit</b>. Stop while you still feel positive and in control.",
    "A breath hold ends when you've <b>recovered</b>, not when you surface.",
    "<b>Recovery breathing:</b> passive exhale (just open, let air out) → quick, full, strong inhale (think \"hope\") → brief hold → repeat <b>at least 3×</b> → <b>OK sign</b>.",
    "Why passive? Blowing out hard wastes effort and throws away oxygen still in your lungs.",
    "During recovery: hold the buoy/edge, don't talk, no snorkel, mask off only after the OK.",
    "Do recovery breathing on <b>every</b> dive, easy ones too: if you ever get close to hypoxia you can't think clearly, and your body will run on autopilot.",
    "Careful practising lots of recovery breaths on land without a hold first: at rest they turn into <b>hyperventilation</b> and you get dizzy."
  ],
  traps: [
    "\"Take 3 big breaths before diving to top up.\" No: one full breath only, the glass is already full.",
    "\"Blow out hard on surfacing to clear CO₂.\" No: passive exhale, a strong one dumps useful O₂."
  ],
  qs: [
    {q:"What are the four phases of the freedive breathing cycle, in order?", a:["Relaxation → one full breath → breath hold → recovery breathing","Breath-up → full breath → hold → exhale","Hyperventilation → hold → recovery → relaxation","One full breath → relaxation → hold → recovery breathing"], e:"Relax, one full breath, hold, recovery. Every dive."},
    {q:"Is a special 'breath-up' needed to oxygenate the body before a dive?", a:["No, you're already near full saturation; the aim is relaxation","Yes, at least 2 minutes of deep breathing","Yes, but only for depth dives","Only for static apnea"], e:"At rest you're already at 96–99%. Prep is about physical and mental relaxation and focus."},
    {q:"How should you breathe during the in-water relaxation phase?", a:["Belly breathing at your natural rhythm, without changing depth or speed","Deep chest breaths to stretch the lungs","Fast, shallow breaths to stay alert","Long forced exhales to dump CO₂"], e:"Trust your body. Changing amplitude or frequency on purpose easily slides into over-breathing."},
    {q:"How long should you relax at the surface before each dive?", a:["About 1–2 minutes","About 10 seconds","At least 10 minutes","Exactly 5 minutes"], e:"1–2 minutes in water before every dive. The 10–15 minutes is the dry stretch-and-breathe before the session.", n:true},
    {q:"What is the correct order of the two stages of the full breath?", a:["Belly first, then chest","Chest first, then belly","Shoulders first, then belly","Belly and chest at the exact same time"], e:"Fill the bottom of the lungs with the diaphragm, then expand the ribs. Start with a slightly deeper exhale to make room."},
    {q:"What's the priority when taking your full breath?", a:["Relaxation over capacity","Maximum possible volume, whatever it costs","Speed: inhale in under a second","Lifting the shoulders to get the top of the lungs"], e:"Don't cram in the last bit of air if it costs tension. You don't need every drop for recreational dives."},
    {q:"How many full breaths do you take before the hold?", a:["One","Three","As many as you feel like","Five, to saturate"], e:"Just one. More big breaths don't store more oxygen and lead to hyperventilation.", n:true},
    {q:"After your full breath, what do you close to keep the air in?", a:["The glottis","The lips","The nose","The Eustachian tubes"], e:"Close the glottis (vocal fold area), then let go of all tension in the breathing muscles."},
    {q:"Why should you never exhale during a breath hold?", a:["Losing air is a classic sign of blackout, so your buddy will read it as danger","It makes equalization harder","It increases your buoyancy","It's only a competition rule"], e:"Keep the air in until you surface. Exceptions are specific drills agreed beforehand with instructor and buddy."},
    {q:"When does a breath hold actually end?", a:["When you have resumed breathing (recovery done)","When your head breaks the surface","When you grab the buoy","When you remove your mask"], e:"The end of the dive is the riskiest moment. It's over once you've recovered, not when you surface."},
    {q:"What's the correct recovery breathing technique?", a:["Passive exhale, then a quick, strong, full inhale, repeated at least 3 times","Strong forced exhale, then slow inhale, 3 times","Breathe normally through the snorkel","One big exhale, then hold your breath"], e:"Open and let air out passively, then a full fast inhale (think 'hope'), brief pause, repeat at least 3x, then the OK sign."},
    {q:"Why is the recovery exhale passive rather than forceful?", a:["A strong exhale wastes effort and throws out oxygen still in your lungs","It's faster","It helps equalize the ears","It stops water entering the snorkel"], e:"You only need to make room for fresh air, not empty the lungs."},
    {q:"Minimum number of recovery breaths before the OK sign?", a:["3","1","5","10"], e:"At least three, and as many as you need.", n:true},
    {q:"Right after surfacing, you should…", a:["Hold the buoy, do recovery breathing, OK sign, then talk or remove the mask","Remove your mask first, then breathe","Tell your buddy how the dive felt straight away","Put your snorkel back in and rest face down"], e:"Recovery first. No unnecessary effort (hold the float), no talking, no snorkel. Mask off only after the OK."},
    {q:"Why make recovery breathing a habit on every easy dive?", a:["If you ever approach hypoxia, your body will do it automatically even when you can't think clearly","It impresses the instructor","It's required for competition only","It warms you up"], e:"In a near-hypoxic state you act on autopilot. Train the autopilot."},
    {q:"Why be careful practising many recovery breaths on land without a hold first?", a:["You can easily hyperventilate and feel dizzy","It damages the diaphragm","It reduces CO₂ tolerance permanently","It's not allowed by AIDA"], e:"At rest your body doesn't need those big breaths, so they become over-breathing."},
    {q:"The goal of recreational breath holding is…", a:["Enjoying the sensations and gradually expanding your comfort zone","Finding your absolute limit each session","Reaching the first sign of hypoxia","Beating your personal best every dive"], e:"Push the limit further away without ever getting close to it. Numbers come as a by-product."},
    {q:"A good way to progress with contractions is…", a:["Plan small steps (e.g. first contraction + count to 10) and stop at the plan","Hold until you can't anymore","Ignore them completely and focus on time","Exhale a bit at each contraction"], e:"Prove to yourself you're fine at each step, then add a little. Never let it become a fight."}
  ]
},
{
  id: "equal", icon: "👂", title: "Equalization", src: "Manual ch. 5",
  tldr: "+1 bar every 10 m. Air spaces shrink (Boyle). Equalize ears/sinuses/mask early, often and gently, never through pain. Valsalva tops out around 8–10 m, so learn Frenzel. Lungs: just relax and let them compress.",
  numbers: [
    ["+1 bar / 10 m", "Pressure increase in water"],
    ["2 bar @ 10 m", "3 bar @ 20 m, 4 bar @ 30 m"],
    ["½ volume", "Air volume at 10 m vs surface"],
    ["8–10 m", "Practical limit of Valsalva"],
    ["24 h", "See an ENT within 24 h if something felt wrong in the ears"]
  ],
  points: [
    "<b>Boyle's law:</b> at constant temperature, gas volume is inversely proportional to absolute pressure.",
    "<b>Equalizing</b> = adding air to air spaces (ears, sinuses, mask) to keep their volume steady.",
    "Worked example: a 6 L balloon at the surface → 3 L at 10 m (2 bar) → <b>2 L at 20 m</b> (3 bar).",
    "Pressure feeling = equalize. <b>Pain = stop</b>, your eardrum is over-stretched.",
    "Discomfort in the <b>forehead, cheeks or around the nose</b> = a sinus not equalizing (rigid bone cavities). <b>Stop the descent.</b>",
    "<b>Mask:</b> breathe a little air out through the nose. <b>Ears + sinuses</b> normally equalize together.",
    "<b>Lungs:</b> no active equalization, just keep chest and belly relaxed and let them shrink. Never push through chest discomfort.",
    "On the way <b>up</b> you normally don't need to do anything: air vents by itself.",
    "<b>Valsalva:</b> pinch nose, push with lungs (belly/chest tense). Fine for scuba, poor beyond ~8–10 m freediving.",
    "<b>Frenzel:</b> glottis closed, <b>tongue = piston</b>. Works even on empty lungs with a soft belly. The \"Swiss army knife\".",
    "<b>Hands-free</b> = BTV (Béance Tubaire Volontaire) / VTO (Voluntary Tubal Opening). Comfy but less reliable.",
    "<b>Make it easier:</b> stay healthy (no diving congested), no unprescribed decongestants, avoid dairy/alcohol/caffeine/sugar/fatty/spicy food, neutral neck (slight chin up OK), stretch neck & jaw, <b>flood your hood</b> (air trapped between eardrum and a tight hood blocks equalization and can injure you), slow down, hold the line.",
    "Congested? Wait until equalizing feels easy again <b>on dry land</b> before diving.",
    "<b>Relaxation is necessary but not sufficient.</b> Relaxed and still stuck? It's usually technique (muscle coordination) or your health.",
    "Fails? Stop, wait, retry. <b>Never go deeper without a successful equalization.</b>",
    "After: dry ears, beanie on the boat, <b>no cotton swabs</b>."
  ],
  traps: [
    "\"Equalize when it starts to hurt.\" No: at the first hint of pressure, even before.",
    "\"You need to equalize your lungs.\" No: you let them compress."
  ],
  qs: [
    {q:"What is the absolute pressure at 10 m depth?", a:["2 bar","1 bar","3 bar","10 bar"], e:"1 bar of atmosphere + 1 bar of water per 10 m.", n:true},
    {q:"What is the absolute pressure at 20 m?", a:["3 bar","2 bar","4 bar","20 bar"], e:"1 (surface) + 2 (20 m of water) = 3 bar.", n:true},
    {q:"Boyle's law says that at constant temperature, gas volume is…", a:["Inversely proportional to absolute pressure","Directly proportional to absolute pressure","Independent of pressure","Proportional to depth squared"], e:"Pressure doubles → volume halves."},
    {q:"A balloon holds 6 L at the surface. What's its volume at 20 m?", a:["2 L","3 L","4 L","1.5 L"], e:"3 bar at 20 m → 6 ÷ 3 = 2 L.", n:true},
    {q:"Compared to the surface, your lungs' air volume at 10 m is about…", a:["Half","The same","Double","A quarter"], e:"2 bar → volume divided by 2. The biggest relative change happens in the first 10 m.", n:true},
    {q:"What does it mean to equalize?", a:["Adding air to air spaces to keep their volume steady as pressure rises","Exhaling to reduce lung volume","Matching your descent speed to your buddy's","Releasing air from the mask to sink faster"], e:"You push a bit of extra air into the ears, sinuses and mask so they don't get squeezed."},
    {q:"When should you equalize your ears?", a:["At the first sensation of pressure, or even before","When you feel slight pain","Every 5 m on a fixed schedule only","Only at the bottom"], e:"Early, often and gently. Pain means the eardrum is already over-stretched."},
    {q:"How do you equalize your lungs during descent?", a:["You don't actively: you relax chest and belly and let them compress","With a Valsalva manoeuvre","By sipping extra air at 10 m","By exhaling slowly"], e:"Lungs 'equalize' by shrinking. Avoid tension, exertion and forced moves at depth."},
    {q:"How do you equalize your mask?", a:["Breathe a small amount of air out through your nose into the mask","Lift the skirt to let water in","Pinch your nose and blow hard","Push the mask tighter onto your face"], e:"Just enough air to keep its volume steady, without bubbles escaping."},
    {q:"Valsalva is generally not recommended for freediving beyond about…", a:["8–10 m","3 m","20 m","30 m"], e:"Fine for scuba, horizontal with a tank. Upside down on one breath it struggles. Learn Frenzel.", n:true},
    {q:"In the Frenzel technique, pressure is generated by…", a:["The tongue, acting like a piston","The diaphragm","The abdominal muscles","Swallowing repeatedly"], e:"Glottis closed, nose pinched, tongue pushes the air in the mouth up into the nasal cavity."},
    {q:"How do you know you're doing Frenzel and not Valsalva?", a:["You can equalize with a soft belly, even after a full exhale","Your chest and belly tighten as you push","You need to blow hard","You can only do it with full lungs"], e:"Valsalva uses breathing muscles (you feel belly/chest tension). Frenzel doesn't."},
    {q:"Which technique is nicknamed the 'Swiss army knife' of freediving equalization?", a:["Frenzel","Valsalva","Hands-free / BTV","Mouthfill"], e:"Safe, effective, and without Valsalva's depth limitation."},
    {q:"BTV / VTO refers to…", a:["Hands-free equalization (voluntary opening of the Eustachian tubes)","A type of nose clip","A Valsalva variant","An ear injury"], e:"Béance Tubaire Volontaire / Voluntary Tubal Opening: muscles open the tubes without building pressure."},
    {q:"During ascent, what do you usually need to do for your ears?", a:["Nothing: the expanding air vents by itself","Equalize as often as on the way down","Valsalva every 5 m","Swallow to close the tubes"], e:"Under normal conditions the air finds its way out on its own."},
    {q:"You feel discomfort in your forehead or cheeks while descending. You should…", a:["Stop the descent: a sinus may not be equalizing","Equalize harder","Speed up to get past it","Ignore it, it's normal"], e:"Sinuses are rigid bony cavities. Pushing through risks barotrauma."},
    {q:"Your equalization isn't working at 8 m. Best move?", a:["Stop, hold the line, relax and retry; if it still fails, turn and go up","Keep going, it'll pop deeper","Equalize as hard as you can","Switch to a fast Valsalva and continue"], e:"Never go deeper without a successful equalization. It only gets harder deeper down."},
    {q:"You're congested with a cold. What should you do?", a:["Don't dive; wait until you can equalize easily on dry land","Take a decongestant and dive","Dive but stay above 10 m","Use Valsalva instead of Frenzel"], e:"Air can get trapped and cause injury. No medication unless your doctor prescribed it."},
    {q:"Which foods does the manual suggest avoiding before diving to help equalization?", a:["Dairy, alcohol, caffeine, sugar, very fatty or spicy food","Fruit and vegetables","Water and electrolytes","Rice and pasta"], e:"They can increase mucus and inflammation or dry out your airways."},
    {q:"Best head position for equalization during descent?", a:["Neutral, possibly with the chin slightly up","Looking down toward the bottom","Chin tucked tight to the chest","Head tilted way back"], e:"A slight neck extension often needs less pressure. Freedivers don't look where they're going."},
    {q:"Why flood your hood / outer ear with water before descending?", a:["Air trapped between the eardrum and a tight hood makes equalization hard and can cause injury","It keeps your ears warm","It improves hydrodynamics","It's needed for the dive computer"], e:"Let water in around the ears before you go down."},
    {q:"Something felt wrong in your ear after a dive (pain, ringing, fullness). The manual suggests…", a:["Talk to your instructor and consider seeing an ENT within 24 h","Dive again to 'reset' the ear","Clean it with a cotton swab","Wait a week, then decide"], e:"Timing matters for ear injuries. Don't brush off pain, tinnitus or a 'full' feeling.", n:true},
    {q:"Which statement about relaxation and equalization is true?", a:["Relaxation is necessary but not sufficient: technique matters too","Relaxation alone always fixes equalization","Tension helps you equalize harder","They're unrelated"], e:"If you're relaxed and still struggling, it's usually technique or a health issue."}
  ]
},
{
  id: "tech", icon: "🐬", title: "Duck dive, finning, turn", src: "Manual ch. 6",
  tldr: "Relax → full breath → snorkel out → pre-equalize → duck dive (stretch, bend, pull, equalize, kick). Fin from the hips, legs straight. Head neutral. Forward tumble turn. Once you turn, go all the way up. Glide the last metres.",
  numbers: [
    ["~5 m", "How deep a good duck dive can take you before finning"],
    ["5 + 5", "5 prep steps, 5 duck dive steps"],
    ["1 pull", "Firm-but-gentle pull on the line after the turn"]
  ],
  points: [
    "<b>Prep:</b> relaxation → one full breath → <b>snorkel out</b> → <b>pre-equalize</b> → duck dive.",
    "<b>Duck dive:</b> 1) stretch out on the surface 2) bend at the waist (90°) 3) breaststroke arm pull to the thighs 4) equalize 5) kick (once fins are under water).",
    "Why pre-equalize: a good duck dive takes you to <b>~5 m</b> before you fin, and your hands are busy with the arm pull, so you can't equalize mid-move.",
    "Head <b>aligned</b> with the body, look down/along the line, never toward where you're going.",
    "<b>Finning</b> starts at the <b>hips</b> (hip flexors forward, glutes back), legs mostly straight. Common mistake: the <b>bicycle kick</b> (from the knee). Keep it symmetrical.",
    "Build hip-flexor strength & flexibility with <b>gym work + pool training (dynamic apnea)</b>.",
    "<b>Descent focus:</b> streamlining, equalization, relaxation. Pinching-hand elbow close to the chest.",
    "<b>Turn:</b> grab the line <b>thumb up</b>, <b>forward tumble</b> (no back/chest arching), let your body pass, <b>one pull</b>, then fin up.",
    "Turned early and your ear suddenly pops? <b>Don't go back down.</b> Finish the ascent.",
    "<b>Buoyancy (Archimedes):</b> buoyant at the top, heavier as suit and body compress. Kick hard to break the surface and off the bottom, relax in the middle, <b>glide</b> the last metres up. Don't tilt your head back to look up: it adds a lot of drag.",
    "Surface: grab the float, ≥3 recovery breaths, <b>OK sign</b> (thumb + index circle). <b>Thumbs up</b> in diving = \"I want to go up\"."
  ],
  traps: [
    "\"Start kicking right after bending.\" No: arm pull, equalize, then kick once the fins are under.",
    "\"Thumbs up means I'm fine.\" No: it means 'going up'. Use the OK sign."
  ],
  qs: [
    {q:"What's the correct preparation sequence before a duck dive?", a:["Relaxation → full breath → snorkel out → pre-equalize → duck dive","Full breath → relaxation → pre-equalize → snorkel out → duck dive","Snorkel out → relaxation → duck dive → full breath","Pre-equalize → hyperventilate → full breath → duck dive"], e:"Relax, breathe, snorkel out, equalize once at the surface, go."},
    {q:"Why pre-equalize at the surface?", a:["A good duck dive can take you ~5 m before finning, and your hands are busy","It replaces equalizing during the descent","It pushes extra O₂ into the blood","It's only needed with a hood"], e:"It gives you a buffer so the first metres don't hurt."},
    {q:"What is the correct duck dive sequence?", a:["Stretch out → bend at the waist → arm pull → equalize → kick","Bend → kick → arm pull → equalize","Arm pull → stretch → kick → bend","Kick → bend → equalize → arm pull"], e:"Do it in one flowing sequence without pausing."},
    {q:"When should you start kicking in a duck dive?", a:["After the arm pull and equalizing, once you're vertical with fins under water","Immediately after bending at the waist","Before bending, at full speed","Only after 5 m"], e:"Kicking with fins in the air does nothing."},
    {q:"Where should good finning start?", a:["From the hips","From the knees","From the ankles","From the lower back"], e:"Hip flexors bring the leg forward, glutes push it back. The rest of the leg transmits the movement."},
    {q:"What is the 'bicycle kick'?", a:["A common mistake: kicking from the knee instead of the hip","An advanced monofin technique","The correct kick for short fins","A rescue technique"], e:"Legs, knees, ankles and feet should stay mostly straight."},
    {q:"What are the three things to focus on during the descent?", a:["Streamlining, equalization, relaxation","Speed, depth, time","Looking at the bottom, kicking hard, counting","Exhaling, pulling the line, breathing"], e:"Think of the descent as a static hold plus finning and equalizing."},
    {q:"During descent, where should you look?", a:["Straight ahead along the line, head aligned with the body","Down toward the bottom you're heading to","Up at the surface","Side to side for fish"], e:"Freedivers never look where they're going. Looking down or up adds drag and neck tension."},
    {q:"How should you grab the line for the bottom turn?", a:["Thumb pointing up to the sky","Thumb pointing down","Both hands, palms together","Wrap the rope around the wrist"], e:"Thumb up lets you tumble forward without twisting your arm."},
    {q:"Why a forward tumble turn?", a:["It avoids arching the back or overextending the chest, which can cause injury at depth","It's faster","It's a competition requirement","It helps equalize"], e:"Protect your lungs and back at depth."},
    {q:"After the turn, how do you start the ascent?", a:["Let your body pass the grab point, give one firm-but-gentle pull, then fin up","Pull hand over hand for 5 m","Kick immediately without pulling","Pull hard several times"], e:"One pull, let go, then fin."},
    {q:"You turned early because of your ears. On the way up one ear suddenly equalizes. Should you go back down?", a:["No, once you've turned, continue all the way to the surface","Yes, take advantage of it","Yes, but only 2–3 m","Only if your buddy agrees by signal"], e:"Abrupt direction changes risk injury, lengthen the dive, break focus and confuse your buddy."},
    {q:"Why do you feel heavier as you descend?", a:["Body and wetsuit compress, displace less water, so you're less buoyant","Water gets denser","The weight belt gets heavier","Your lungs fill with water vapour"], e:"Archimedes: less displaced volume = less buoyancy."},
    {q:"Where in the dive should you kick hardest?", a:["Breaking the surface and leaving the bottom","In the middle of the descent","The last 5 m before surfacing","Evenly the whole time"], e:"Most buoyant at the top, heaviest at the bottom. Relax in between and glide the last metres up."},
    {q:"Tilting your head back to look up during the ascent…", a:["Significantly increases drag","Helps you surface faster","Is required to check your buddy","Helps equalize"], e:"Keep the head aligned. You know where the surface is."},
    {q:"What does the OK sign look like and mean?", a:["Thumb and index forming a circle, other fingers straight: 'I feel fine'","Thumbs up: 'I feel fine'","Flat hand waving: 'I feel fine'","Index pointing up: 'I'm going up'"], e:"Thumbs up in diving means 'I want to go up' or 'let's ascend'."},
    {q:"How can you build hip-flexor strength and flexibility for finning?", a:["Gym work plus pool training (dynamic apnea)","Only open-water depth dives","Running long distances","Static apnea tables"], e:"Dynamic apnea in the pool is the go-to technique trainer."}
  ]
},
{
  id: "hypoxia", icon: "⚠️", title: "Hypoxia: LMC & blackout", src: "Manual ch. 7.1–7.3",
  tldr: "Hypoxia = not enough O₂. LMC: jerky 'samba', still conscious. Blackout: lights out. Both most often at or near the surface at the end of a dive. Hypoxia warning signs come way too late to rely on. Any LMC/BO = done for the day + find out why.",
  numbers: [
    ["Rest of day", "No more diving after an LMC or BO (rest ~24 h, consider a doctor)"],
    ["0", "Training benefit of blacking out"]
  ],
  points: [
    "<b>Hypoxia</b> = O₂ too low to sustain normal mental and physical function. The main risk in freediving, and it shouldn't exist in recreational diving.",
    "<b>LMC (Loss of Motor Control)</b>, aka <b>'samba'</b>: jerky, uncoordinated movements of eyes, head, limbs. Reduced responsiveness, <b>not unconscious</b>. Often at the surface at the end of a dive. Severe → can't keep airways out.",
    "<b>Blackout (BO)</b>: loss of consciousness from low O₂, near the end of the hold or just after. Brain shuts off non-essentials to save O₂ for vital organs. Can happen in <b>any</b> discipline, pool too.",
    "<b>Warning signs before a BO:</b> ear ringing, warmth (\"warm blanket\"), dive suddenly feels easier, tunnel vision, fuzzy thoughts, tingling (\"ants\").",
    "These come <b>very close</b> to blacking out and are subtle. <b>Never</b> use them to time a dive. If you notice them: abort and alert your buddy.",
    "Causes: hyperventilation, stress, feeling unwell, bad technique (often a mix).",
    "After any LMC/BO: <b>stop for the day</b>, rest (~24 h), consider a doctor, <b>analyse why</b> with an instructor.",
    "Blacking out has <b>no training benefit</b>. Records have been set by athletes who never blacked out."
  ],
  traps: [
    "\"Strong contractions are a sign of hypoxia.\" No, that's CO₂. Hypoxia signs are ringing, warmth, tunnel vision…",
    "\"A diver in LMC is unconscious.\" No: that's a BO. LMC = conscious but losing control."
  ],
  qs: [
    {q:"What is hypoxia?", a:["Not enough oxygen to sustain normal mental and physical functions","Too much CO₂ in the blood","Water entering the lungs","Nitrogen bubbles in the blood"], e:"The main risk in freediving. It can lead to LMC or blackout."},
    {q:"An LMC is characterised by…", a:["Jerky, uncoordinated movements with reduced responsiveness, but no full loss of consciousness","Complete loss of consciousness","Strong diaphragm contractions","Ear pain at depth"], e:"Nicknamed 'samba'. It can resolve in seconds or progress to a blackout."},
    {q:"What do freedivers nickname an LMC?", a:["Samba","Tango","Shallow water","The wobble"], e:"Because the jerky movements look like an uncoordinated dance."},
    {q:"What is a blackout (BO)?", a:["Loss of consciousness from low oxygen, near the end of a breath hold or just after","Fainting from cold water","A panic attack underwater","Loss of vision from mask squeeze"], e:"The brain switches off consciousness and movement to save O₂ for vital organs."},
    {q:"Where can a blackout happen?", a:["In any discipline, pool or sea","Only in deep dives below 20 m","Only in static apnea","Only in open water"], e:"Which is why any breath hold in water needs a qualified buddy."},
    {q:"Which is a possible warning sign of an incoming blackout?", a:["Tunnel vision or ringing in the ears","The first contraction","A strong urge to breathe","Feeling heavier at depth"], e:"Also: warmth, the dive suddenly feeling easier, fuzzy thoughts, tingling."},
    {q:"Which is NOT a typical warning sign of an incoming blackout?", a:["Strong diaphragm contractions","A feeling of warmth spreading from the neck","The dive suddenly feeling easier","Fuzzy thoughts, repeating the same count"], e:"Contractions are a CO₂ signal and come much earlier."},
    {q:"Can you rely on hypoxia sensations to decide when to end a dive?", a:["No: they're subtle and appear extremely close to blackout","Yes, that's their purpose","Yes, once you're AIDA2 certified","Only in static apnea"], e:"Use CO₂ sensations to gauge dives. If you notice hypoxia signs, abort immediately."},
    {q:"Your buddy had an LMC. What's next for them today?", a:["Stop diving for the rest of the day and figure out why","Rest 15 minutes, then do an easy dive","Continue but stay shallower","Do a deep dive to rebuild confidence"], e:"Same rule after a blackout: done for the day, rest (~24 h), consider a doctor."},
    {q:"Does experiencing blackouts improve your training?", a:["No, there's no benefit, only risk","Yes, it raises your hypoxia tolerance","Yes, if supervised","Only for competition athletes"], e:"An old myth. Records have been set without a single blackout."},
    {q:"Which can be a cause of LMC?", a:["Hyperventilation, stress, feeling unwell or bad technique","Equalizing too often","Diving with a buddy","Wearing a wetsuit"], e:"Often a combination. Analyse it with your instructor."},
    {q:"Where do the first signs of hypoxia often appear?", a:["At the surface, at the end of a dive","At the very start of the descent","During the relaxation phase","At the bottom turn only"], e:"That's why the buddy watches the exit so closely."}
  ]
},
{
  id: "buddy", icon: "🤝", title: "The buddy system", src: "Manual ch. 7.4–7.8",
  tldr: "Safety level 1 is you, level 2 is your buddy. One up, one down. Buddy always on snorkel. Static: check → answer → confirm. Depth: watch line tension, meet the diver, escort the last 10 m, face them ~1 m below. The exit is the most dangerous moment. If you think you should act, act.",
  numbers: [
    ["Last 10 m", "Minimum escort on the ascent (⅓ of depth beyond 30 m)"],
    ["~1 m below", "Safety diver's position, face to face"],
    ["1 hand span", "Static diver's head distance from the pool edge"],
    ["3 steps", "Static check: request → answer → confirmation"]
  ],
  points: [
    "<b>Level 1 of safety = you</b> (healthy, conservative, good gear & technique). <b>Level 2 = your buddy.</b>",
    "Most accidents happen in <b>recreational</b> settings (spearfishing especially), mostly by divers who were <b>alone</b>.",
    "A <b>lifeguard is not a buddy</b>.",
    "Buddy <b>always uses a snorkel</b>, stays close, takes it as seriously as their own dive.",
    "<b>One up, one down</b>, always with a float. Tell your buddy your plan before every dive: time, depth, any hang.",
    "<b>Static checks:</b> request (buddy) → answer (diver) → confirmation (buddy). Verbal (raise index finger, simple maths) or non-verbal (squeeze right shoulder → right index up). Confirm non-verbally by <b>repeating the signal twice</b>. Avoid the OK sign as a check answer: a relaxed sinking hand looks like it.",
    "Static plan: <b>Check, Touch, Time, Talk, Sequence</b>. Keep one role for a whole table.",
    "<b>Dynamic:</b> ideally in the water with a snorkel, slightly behind, short fins. Watch the exit.",
    "<b>Depth:</b> buddy rotation, watch line tension from the surface, give a head start, descend to <b>escort the last 10 m</b>. Recreational tip: start down when you feel the turn and you'll meet them about halfway up. Position <b>in front, ~1 m below</b>. Your safety dive must be <b>easy</b> for you.",
    "<b>Trouble signs:</b> altered finning, <b>speeding up</b> near the end, <b>unfocused eyes</b>, <b>exhaling</b>, struggling at the surface. Rope grab: calm and coordinated = maybe a cramp, controlled ascent, watch closely; agitated/uncoordinated = take them up now. (Tiny bubbles from the head on the ascent = residual equalization air, normal.)",
    "<b>If you think you should act, act.</b> Better once too often than once too few."
  ],
  traps: [
    "\"Diver speeding up at the end = feeling strong.\" No, it's a distress sign.",
    "\"Answer a static check with the OK sign.\" Better not, it's ambiguous. Use the index finger."
  ],
  qs: [
    {q:"What is the first level of freediving safety?", a:["You: your own responsible behaviour","Your buddy","The instructor","The lifeguard"], e:"Diving healthy and conservative, good gear and technique. The buddy is level two."},
    {q:"Where do most freediving accidents and fatalities happen?", a:["In recreational settings like spearfishing, mostly divers alone","In competitions chasing records","In pools with lifeguards","During AIDA courses"], e:"Most could be avoided by not diving alone."},
    {q:"Can a pool lifeguard act as your freediving buddy?", a:["No, they watch many people and may not recognise a freediving accident","Yes, if they're told you're freediving","Yes, in shallow pools","Only for static apnea"], e:"You need dedicated attention from a qualified person."},
    {q:"What should a buddy always use while supervising from the surface?", a:["A snorkel","A nose clip","Long carbon fins","A dive computer only"], e:"So they can breathe calmly face-down, watch and prepare their safety dive."},
    {q:"The 'one up, one down' rule means…", a:["Only one diver dives at a time while the other watches from the surface","One diver goes deep, one stays shallow","Both dive together, one slightly above","Alternate pool and sea sessions"], e:"Swap roles after the diver is back at the float and OK."},
    {q:"Before each dive on the line, you should tell your buddy…", a:["Your planned depth, estimated time and any hang","Nothing, they'll watch anyway","Only your target depth","Your personal best"], e:"Clear plans let your buddy time their safety dive correctly."},
    {q:"What are the three steps of a static apnea safety check?", a:["Request (buddy) → answer (diver) → confirmation (buddy)","Request (diver) → answer (buddy) → stop","Tap → talk → time","Squeeze → OK sign → surface"], e:"The confirmation reassures the diver so they can stay relaxed."},
    {q:"How should a buddy confirm a non-verbal check?", a:["Repeat the agreed signal twice (e.g. double squeeze)","Say 'OK' loudly","Give a thumbs up","Tap the head once"], e:"Doubling avoids confusing a confirmation with a new check request."},
    {q:"Why avoid the OK sign as an answer to a static check?", a:["A relaxed hand sinking toward the bottom can look like an OK sign","It's reserved for competitions","It takes too long to form","Judges don't accept it"], e:"Pick something unambiguous like raising the index finger."},
    {q:"In static apnea, how far from the pool edge should the diver's head ideally be?", a:["About one hand span","About 1 m","Touching the edge","About 2 m"], e:"The buddy keeps them in place, firm hand or light grip on the suit as the diver prefers.", n:true},
    {q:"In a static session, the buddy-diver roles should…", a:["Stay the same for a whole table before switching","Switch after every breath hold","Be decided by coin flip each time","Not matter, both can dive together"], e:"Easier to stay focused in each role."},
    {q:"What is the most delicate moment of any dive?", a:["The exit / end of the dive","The duck dive","The relaxation phase","The bottom turn"], e:"Hypoxia shows up at the end. Stay close and watch."},
    {q:"Buddying a dynamic apnea personal best: the best setup is…", a:["In the water with a snorkel, following slightly behind","Walking along the pool on land","Swimming right above the diver, fins touching","Waiting at the end wall"], e:"Stay slightly behind, out of the way, especially at the turns. Short fins help."},
    {q:"For depth buddying, how far should you escort the diver on the ascent?", a:["At least the last 10 m (or ⅓ of the depth beyond 30 m)","Only the last 2 m","The whole dive from the surface","From the bottom plate"], e:"During courses the instructor may adjust distances.", n:true},
    {q:"Recreational depth tip: when can you start your safety dive?", a:["When you feel the diver's turn on the line, so you meet them about halfway up","When they leave the surface","When they surface","When you can no longer see them"], e:"Works for shallow recreational depths, not deep competitive dives."},
    {q:"Where should the safety diver be when meeting the diver?", a:["In front of them, about 1 m below","Directly behind them","Above them","Beside them, 2 m away"], e:"Clear view of their eyes and easy to intervene.", n:true},
    {q:"Your buddy asks for a safety dive deeper than you're comfortable with. You should…", a:["Decline: a safety dive must be easy for you","Accept and push yourself","Accept but go without a full breath","Ask a stranger to do it"], e:"You need a large margin to be able to intervene."},
    {q:"A diver speeds up near the end of the ascent. What does it suggest?", a:["Possible distress: an urge to reach the surface fast","They're feeling great","Normal technique, it saves oxygen","They want to impress you"], e:"Speeding up burns O₂ and adds CO₂. An experienced diver slows down."},
    {q:"You meet your buddy on the ascent and their eyes look unfocused. You should…", a:["Treat it as a strong sign of trouble and be ready to intervene","Wave to get their attention, then leave","Ignore it, it's the mask","Tap their fins"], e:"Face to face, watch the eyes. Looking 'through you' is a red flag."},
    {q:"A diver grabs the rope on a CWT ascent, calm and coordinated. What is most likely happening?", a:["Maybe a cramp and a controlled ascent: not necessarily an emergency, but watch closely","Certain blackout","They broke a competition rule, ignore it","They're equalizing"], e:"If they look agitated or uncoordinated, assist them to the surface immediately."},
    {q:"You see small bubbles around your buddy's head on a deep ascent. This is…", a:["Usually residual equalization air expanding, not a concern","A sure sign of blackout","A mask leak to fix at depth","Them exhaling on purpose"], e:"A visible exhale is different: that's a serious warning sign."},
    {q:"Your gut says a snorkeler nearby might be in trouble, but nobody else is reacting. You should…", a:["Act: better to help one time too many than one too few","Wait for the lifeguard","Wait to see if it gets worse","Film it to show the instructor"], e:"Trained freedivers are rare. Others not reacting is not a reason to hold back."}
  ]
},
{
  id: "rescue", icon: "🛟", title: "Rescue, risk reduction & DCI", src: "Manual ch. 7.9–7.11",
  tldr: "Blackout rescue = SAFE (Surface, Airways, Facial Equipment off) then BTT (Blow, Tap, Talk) for 10–15 s, then up to 5 rescue breaths, and if no breathing by ~30 s: call for help + CPR + emergency services. Surface interval ≥ 3× dive time. 12 h / 24 h rules around scuba. Never take air from a scuba diver at depth.",
  numbers: [
    ["10–15 s", "Max BTT cycle before rescue breaths"],
    ["2", "Rescue breaths on surfacing if the BO happened underwater"],
    ["Up to 5", "Rescue breaths after BTT"],
    ["~30 s", "No breathing after BTT + breaths → help, CPR, emergency services"],
    ["3×", "Minimum surface interval vs dive time (dives < 30 m)"],
    ["12 h / 24 h", "Freedive after 1 scuba dive / after several or deco dives"],
    ["12 h", "Before scuba after freediving"],
    ["20 m", "Max depth for AIDA2 · lanyard strongly advised deeper than 20 m or viz < 10 m"],
    ["Last 10 m", "Be positively buoyant on the ascent"]
  ],
  points: [
    "<b>LMC rescue:</b> hold airways out → remove facial gear if needed + blow on face → coach recovery breathing → check for injuries → no more diving today.",
    "<b>BO rescue, SAFE:</b> <b>S</b>urface (approach from behind; if deeper than a few metres drop <b>both</b> weight belts; <b>sandwich hold</b>: dominant hand pinches nose + palm seals mouth, other hand behind the head; ascend calmly) → <b>A</b>irways out of water → remove <b>F</b>acial <b>E</b>quipment.",
    "BO happened underwater? <b>2 rescue breaths</b> as soon as you surface.",
    "<b>BTT:</b> <b>Blow</b> firmly at eyes & nose (most effective, not on the cheek) → <b>Tap</b> cheeks gently (not near ears) → <b>Talk</b>: \"Peter, breathe!\". 10–15 s max.",
    "Then <b>up to 5 rescue breaths</b>: mouth-to-nose preferred (palm over mouth). No breathing after ~30 s → <b>call for help, CPR, emergency services</b>.",
    "<b>Risk reduction:</b> buddy · conservative & gradual · relaxation · recovery breathing every dive · technique · <b>hydration</b> (immersion kills thirst) · correct weighting · <b>snorkel out</b> · float · lanyard · practise rescues.",
    "<b>Weighting check:</b> after a full exhale at the surface you shouldn't sink (head can dip). Positively buoyant for the last 10 m.",
    "<b>Snorkel out</b> before descending: no direct path for water into the airways if you black out.",
    "<b>DCI</b> (decompression illness, DCS is a subtype): freedivers aren't immune. Risk goes up with frequency, depth, duration of dives.",
    "Surface interval example: a <b>1:20</b> dive → at least <b>4:00</b> at the surface (3 × 80 s). Applies before a safety dive too.",
    "AIDA strongly recommends a <b>first aid course</b>. Instructors must refresh theirs <b>at least every 2 years</b>.",
    "<b>Never accept air from a scuba diver at depth</b>: lung over-expansion risk. \"No, t(h)anks!\""
  ],
  traps: [
    "\"Slap hard to wake them.\" No: tap gently. Blowing is the most effective part.",
    "\"After one scuba dive you can freedive straight away.\" No: 12 h (24 h after several dives or deco)."
  ],
  qs: [
    {q:"What does SAFE stand for in a blackout rescue?", a:["Surface, Airways, Facial Equipment (remove)","Stop, Assess, Float, Evacuate","Secure, Alert, Free airways, Exhale","Surface, Assist, Flag, Emergency"], e:"Then follow up with Blow–Tap–Talk."},
    {q:"What does BTT stand for?", a:["Blow, Tap, Talk","Breathe, Turn, Tow","Buoy, Tow, Talk","Blow, Tow, Tap"], e:"Blow on the face, tap the cheeks, talk to them by name."},
    {q:"Which part of BTT is the most effective?", a:["Blowing on the eyes and nose","Tapping the cheeks","Talking to the diver","They're equally effective"], e:"That's why removing facial equipment first matters."},
    {q:"Where should you blow during BTT?", a:["Firmly and directly around the eyes and nose","Sideways on the cheek","Into the ear","On the back of the neck"], e:"Blowing on the cheek has little to no effect."},
    {q:"How should you tap during BTT?", a:["Gently on both cheeks, away from the ears","A strong slap on one cheek","On the forehead","On the chest"], e:"Decisive but gentle. Near the ears it can disorient, especially with a hood."},
    {q:"How long should you continue the BTT cycle at most before rescue breaths?", a:["10–15 seconds","1 minute","2 minutes","5 seconds"], e:"Then up to five rescue breaths.", n:true},
    {q:"The blackout happened underwater. Once you reach the surface and remove facial equipment, you should…", a:["Give two rescue breaths","Start CPR immediately","Wait 30 s and observe","Remove their wetsuit"], e:"Two rescue breaths, then BTT.", n:true},
    {q:"Which rescue breath method is generally more effective with hypoxic divers?", a:["Mouth-to-nose (palm sealing the mouth)","Mouth-to-mouth","Mouth-to-snorkel","Through the mask"], e:"Preferred in competitive rescues."},
    {q:"No autonomous breathing after BTT + rescue breaths (~30 s). Next steps?", a:["Call for help, start CPR, contact emergency services","Repeat BTT for 5 more minutes","Put them in the recovery position in the water and wait","Give them oxygen-rich air from a scuba tank"], e:"Send someone else to call if you can while you look after the diver.", n:true},
    {q:"Rescuing a blacked-out diver from several metres deep, you should first…", a:["Approach from behind, drop both weight belts, then secure the airways (sandwich hold)","Grab their fins and pull up fast","Remove their mask at depth","Wait for them to float up on their own"], e:"Ditching weight makes the ascent easier. Ascend calmly: you're holding your breath too."},
    {q:"In the 'sandwich' position, your dominant hand…", a:["Pinches the nose and seals the mouth with the palm","Holds the back of the head","Holds the weight belt","Pulls the line"], e:"The other hand supports the back of the head. A slight forward tilt helps the seal."},
    {q:"Rescuing an LMC: which is NOT a correct step?", a:["Let them do one more easy dive to recover","Hold them so their airways stay out of the water","Coach them through recovery breathing","Check for injuries"], e:"No more diving that day."},
    {q:"Maximum depth AIDA advises for an AIDA2-certified diver?", a:["20 m","12 m","30 m","40 m"], e:"Don't dive beyond the depth of your certification.", n:true},
    {q:"What is the weighting rule of thumb at the surface?", a:["After a full exhale you shouldn't sink (head may dip slightly)","After a full inhale you should sink slowly","You should be neutral at 1 m","You should sink with half lungs"], e:"Do this 'exhale check' before every session."},
    {q:"On the ascent, over at least how many metres should you be positively buoyant?", a:["The last 10 m","The last 2 m","The last 30 m","Only at the surface"], e:"The last part of the ascent is the riskiest for blackout.", n:true},
    {q:"Why remove the snorkel from your mouth before descending?", a:["So water has no direct path into your airways if you black out","To equalize more easily","Because it creates drag","It's only a competition rule"], e:"It also stops the habit of blasting out the snorkel at the surface, which raises blackout risk."},
    {q:"Why does hydration need special attention in freediving?", a:["Immersion increases fluid loss and suppresses thirst","Water makes you heavier","Thirst triggers contractions","Dehydration improves equalization"], e:"Immersion diuresis. Drink even if you don't feel thirsty."},
    {q:"When is a lanyard strongly recommended?", a:["Deeper than 20 m, visibility under 10 m, or out of your buddy's sight","Only in competitions","Only in pools","Only below 40 m"], e:"Recommended on the line in general, strongly in those cases.", n:true},
    {q:"What is the minimum surface interval for AIDA2-type dives (shallower than 30 m)?", a:["At least 3× the previous dive time","At least 1× the dive time","At least 10 minutes regardless","Equal to the depth in minutes"], e:"1-minute dive → at least 3 minutes, even before a shallow safety dive.", n:true},
    {q:"Your last dive lasted 1 min 20 s. Minimum surface time before the next one?", a:["4 minutes","2 minutes","1 min 20 s","10 minutes"], e:"3 × 80 s = 240 s = 4 minutes.", n:true},
    {q:"How long should you wait to freedive after a single scuba dive?", a:["At least 12 hours","At least 1 hour","At least 48 hours","No wait needed"], e:"24 h after several scuba dives or deco dives. And wait for any no-fly sign to clear.", n:true},
    {q:"How long should you wait to freedive after multiple scuba dives or decompression dives?", a:["At least 24 hours","At least 12 hours","At least 6 hours","At least 72 hours"], e:"The conservative rule of thumb.", n:true},
    {q:"How long should you wait before scuba diving after freediving?", a:["At least 12 hours","No wait","At least 1 hour","At least 48 hours"], e:"Your scuba computer doesn't know about the nitrogen from your freedives.", n:true},
    {q:"A friend scuba diving at your buoy offers you their regulator at 10 m. You…", a:["Refuse: risk of lung over-expansion","Take two breaths, then continue","Take it only if you're out of air","Accept, it's safe if you exhale on the way up"], e:"Never accept air at depth while freediving. 'No, t(h)anks!'"},
    {q:"What are the main risk factors for DCI in freediving?", a:["Frequency, depth and duration of dives","Water temperature only","Using a monofin","Equalizing too often"], e:"Short intervals, deep and long dives raise the risk."},
    {q:"How often must AIDA instructors refresh their first aid certification?", a:["At least every 2 years","Every 5 years","Every year","Never, once is enough"], e:"AIDA also strongly recommends a first aid course for students.", n:true}
  ]
},
{
  id: "gear", icon: "🤿", title: "Equipment", src: "Manual ch. 8",
  tldr: "Low-volume mask covering the nose, clear lenses, worn loose. Start with short fins. Snorkel out before diving. Rubber belt on the hips, small weights, quick release. Lanyard + buoy + bottom weight for line training. Rinse everything in fresh water, keep it out of the sun.",
  numbers: [
    ["1–3 mm", "Wetsuit for tropical water"],
    ["5–7 mm", "Wetsuit for cold water / lakes"],
    ["8–12 mm", "Dive line diameter (static, non-stretch)"],
    ["4–5 mm", "Floating tether line"],
    ["7–10 kg", "Standard bottom weight"],
    ["1.5–2 m", "Lanyard stopper above the bottom weight"],
    ["2 years", "Replace your lanyard at the latest"]
  ],
  points: [
    "<b>Mask:</b> must <b>enclose the nose</b> (goggles = eye injury risk), good fit (strap off, gentle sniff, it stays on), <b>low volume</b> (less air needed to equalize it), <b>clear lenses</b> (eye contact with your buddy), soft skirt. Wear it <b>as loose as possible</b>. Anti-fog: burn residue off new lenses, toothpaste/dish soap, saliva.",
    "<b>Fins:</b> <b>short for technique</b>, long for performance. Full foot pockets. Plastic = tough, carbon = efficient but fragile, fibreglass in between. Store flat-ish/horizontal, keep the plastic inserts, padded bag.",
    "<b>Monofin:</b> one blade, dolphin kick. Most efficient, needs its own technique (AIDA Monofin course).",
    "<b>Snorkel:</b> simple, no valves, not too stiff/soft. <b>Remove before diving.</b> Better not attached to the mask; if attached, at the back of the head.",
    "<b>Weight belt:</b> flexible rubber/silicone, worn on the <b>hips</b> (not waist: frees belly breathing & duck dive), <b>many small weights</b>, <b>quick-release</b> buckle (marseillaise), loose end tucked so it doesn't block release.",
    "<b>Wetsuit:</b> full body preferred, hood keeps heat, avoid zippers. Open-cell suits need lube (soapy water/talc).",
    "<b>Lanyard:</b> clips you to the dive line so you stay close in current or poor viz, and as a last resort you can be <b>pulled up with the line</b>. Velcro cuff + carabiner, quick release. Wrist = most streamlined (opposite wrist from your computer). A waist lanyard goes <b>below</b> the weight belt.",
    "<b>Buoy:</b> bright colour + flag so <b>boats can see you</b>, flat top, D-ring, two carabiners, handles. Stay in contact with the buoy or tether between dives.",
    "<b>Pulley</b> lets you pull the line up fast. <b>Bottom plate</b> holds tags in competition."
  ],
  traps: [
    "\"Tighten the mask hard to stop leaks.\" No: as loose as possible while sealing.",
    "\"Weight belt on the waist like scuba.\" No: on the hips."
  ],
  qs: [
    {q:"Why can't you freedive with swimming goggles?", a:["They don't cover the nose, so you can't equalize them: risk of eye injury","They fog too much","They're not allowed in pools","They're too heavy"], e:"A freediving mask must enclose the nose."},
    {q:"Which mask characteristics do freedivers look for?", a:["Encloses the nose, good fit, low volume, clear lenses, soft skirt","Large volume, mirrored lenses, rigid frame","Tinted lenses, purge valve, big volume","Goggle style, no nose pocket"], e:"Low volume = less air needed to equalize it."},
    {q:"Why are mirrored or tinted lenses unsuitable?", a:["Your buddy needs to see your eyes for safety","They distort depth","They fog more","They're heavier"], e:"Eye contact matters a lot when spotting trouble."},
    {q:"How tight should you wear your mask?", a:["As loose as possible while still sealing","As tight as possible to prevent leaks","Tight on the forehead, loose on the nose","It doesn't matter"], e:"Overtightening can actually cause leaks and makes mask equalization harder."},
    {q:"How do you test mask fit in the shop?", a:["Strap off, place it on, inhale gently through the nose: it should stay on","Put it on tightly and shake your head","Look through it at a light","Blow out through the nose"], e:"If a gentle sniff holds it without help, it fits."},
    {q:"Why do freedivers prefer low-volume masks?", a:["Less air is needed to equalize them","They're cheaper","Better peripheral vision","They float"], e:"Boyle again: in the first 10 m the mask volume halves, and half of a small volume is less air to replace."},
    {q:"Which fins are best for a beginner to learn proper technique?", a:["Short fins (e.g. snorkelling fins)","Long carbon fins","A monofin","Scuba fins with booties"], e:"Move to long fins once technique, strength and flexibility are there."},
    {q:"How do carbon and plastic fin blades compare?", a:["Carbon is more efficient but fragile; plastic is tough and fine for recreational use","Plastic is more efficient but fragile","Carbon is unbreakable","They perform identically"], e:"Fibreglass sits in between."},
    {q:"How should you store fins?", a:["Horizontally with the foot-pocket inserts, out of the sun","Standing on their tips","Lying on the boat deck","In the sun to dry fast"], e:"Prevents blade deformation and people stepping on them."},
    {q:"When should you remove the snorkel from your mouth?", a:["Before descending, right after the full breath","At the bottom","Only for dives deeper than 10 m","Never, keep it in"], e:"Hold it, give it to your buddy, or slip it under your belt."},
    {q:"Where should a freediving weight belt be worn?", a:["On the hips","On the waist","Across the chest","On the ankles"], e:"It doesn't restrict belly breathing or the duck dive."},
    {q:"Which features make a good freediving weight belt?", a:["Flexible rubber/silicone, quick-release buckle, several small weights","Nylon webbing, a few big weights, no buckle","Leather, chest position","Velcro closure, single 5 kg weight"], e:"Small weights = finer adjustment and even distribution."},
    {q:"Which wetsuit thickness suits tropical water?", a:["1–3 mm","5–7 mm","8–10 mm","No suit ever"], e:"5–7 mm for cold water like most lakes.", n:true},
    {q:"How should you put on an open-cell competition suit?", a:["With a lubricant like soapy water or talc","Dry, pulling hard","Inside out first","With body oil"], e:"It can tear instantly otherwise."},
    {q:"What's a safety lanyard for?", a:["Connects you to the line so you stay close and can be pulled up in an emergency","Holds your weight belt","Attaches your snorkel","Measures depth"], e:"A last-resort rescue option and helps you keep your bearings in poor viz or current."},
    {q:"If you wear both a weight belt and a waist lanyard, the lanyard goes…", a:["Below the weight belt","Above the weight belt","It must be the weight belt itself","On the same buckle"], e:"So the weight belt can be dropped without detaching you from the line."},
    {q:"What is the most streamlined place to wear a lanyard?", a:["The wrist (the one without your dive computer)","The neck","The weight belt","The fin strap"], e:"Some use ankle or waist for certain disciplines."},
    {q:"What is the standard bottom weight for a dive line?", a:["7–10 kg","1–2 kg","20–25 kg","50 kg"], e:"Heavy enough to keep the line vertical, light enough to pull up fast.", n:true},
    {q:"Where is the lanyard stopper placed?", a:["1.5–2 m above the bottom weight","At the surface","Right on the bottom plate","10 m above the bottom"], e:"So the carabiner stops on a smooth surface with no tangle risk.", n:true},
    {q:"What diameter is a typical dive line?", a:["8–12 mm","2–3 mm","20–25 mm","4–5 mm"], e:"Static, non-stretch rope. The 4–5 mm floating line is for tethering the buoy.", n:true},
    {q:"Replace your lanyard at the latest every…", a:["2 years","5 years","6 months","Never"], e:"Or sooner at any sign of wear or oxidation.", n:true},
    {q:"Why should a freediving buoy be bright with a flag?", a:["To be visible to boats","To attract fish","It's decorative","To float better"], e:"Some countries make the flag mandatory and set distances for divers and boats."}
  ]
},
{
  id: "disc", icon: "🏊", title: "Disciplines", src: "Manual ch. 9",
  tldr: "Pool: STA (time), DYN (monofin), DYNB (bifins), DNF (no fins). Depth: FIM (pull the rope), CWT (monofin), CWTB (bifins), CNF (no fins). Non-competition: VWT (sled down, own power up) and NLT (sled down, lift bag up, now dropped by AIDA).",
  numbers: [
    ["1 pull", "Allowed on the line in constant weight (at the turn)"],
    ["≤ 5 m", "Max water depth to do dynamic in open water (plus no waves/current)"]
  ],
  points: [
    "<b>STA</b> (static apnea): face down, still, at the surface. Measured in <b>time</b>. Easiest to train, even dry.",
    "<b>DYN</b> = dynamic with <b>monofin</b>. <b>DYNB</b> = dynamic with <b>bifins</b>. <b>DNF</b> = dynamic <b>no fins</b> (breaststroke). Horizontal distance on one breath.",
    "Dynamic is usually introduced in AIDA2. Great for posture, finning, CO₂ tolerance.",
    "<b>FIM</b> (free immersion): pull yourself down and up the rope. No fins in competition (fins allowed in courses for safety). Great warm-up, relaxation, fine control for equalization.",
    "<b>CWT</b> = constant weight with <b>monofin</b>. <b>CWTB</b> = <b>bifins</b>. <b>CNF</b> = <b>no fins</b> (the 'purest').",
    "<b>Constant weight</b> = whatever weight you go down with, you bring back up. Only <b>one pull</b> on the rope at the turn.",
    "<b>VWT</b> (variable weight): weighted sled down, own power up (swim or pull). Records recognised, <b>no competitions</b>.",
    "<b>NLT</b> (no limits): sled down, lift bag/device up. Le Grand Bleu. AIDA has <b>abandoned</b> it for safety."
  ],
  traps: [
    "\"DYN = bifins.\" No: DYN is monofin now. Bifins = DYNB.",
    "\"Constant weight means wearing no weights.\" No: it means bringing back up what you took down."
  ],
  qs: [
    {q:"What is static apnea (STA)?", a:["Holding your breath face down at the surface, without moving","Diving down a line without fins","Swimming underwater horizontally","Holding your breath at the bottom of a pool"], e:"Performance is measured in time."},
    {q:"DYNB stands for…", a:["Dynamic apnea with bifins","Dynamic apnea, no buoyancy","Dynamic with a monofin","Depth dive with bifins"], e:"DYN is now monofin. DNF is no fins."},
    {q:"What's the difference between DYN and DYNB today?", a:["DYN is monofin, DYNB is bifins","DYN is pool, DYNB is open water","DYN is no fins, DYNB is bifins","No difference"], e:"AIDA split them when bifin dynamic got popular."},
    {q:"DNF is…", a:["Dynamic no fins: horizontal swim using arms and legs (breaststroke)","Depth no fins","Did not finish","Dynamic with a nose clip"], e:"Technically demanding, usually not a course focus."},
    {q:"In free immersion (FIM), the diver…", a:["Pulls themselves down and up along the rope","Swims down with bifins","Rides a weighted sled","Holds their breath at the surface"], e:"No fins in competition, though you may wear them in courses for safety."},
    {q:"Why is FIM a great way to start a depth session?", a:["Slow, relaxed pulling with fine control of speed, ideal for equalization and switching into 'freedive mode'","It's the fastest way down","It needs no buddy","It burns the most CO₂"], e:"Minimal effort, lots of control."},
    {q:"CWTB is…", a:["Constant weight with bifins","Constant weight with a monofin","Constant weight without fins","Constant weight with a ballast"], e:"CWT = monofin, CNF = no fins."},
    {q:"What does 'constant weight' mean?", a:["Any weight you descend with must come back up with you","You wear no weight at all","You wear the same weight every dive","A sled carries constant weight"], e:"Historically opposed to 'variable weight', where weight is left at the bottom."},
    {q:"How many pulls on the rope are allowed in constant weight disciplines?", a:["One, at the turn","None","Three","Unlimited if needed"], e:"You may touch it for orientation without propulsion. Grabbing it otherwise is allowed for safety but disqualifies you in competition.", n:true},
    {q:"Which is considered by many the 'purest' form of freediving?", a:["CNF (constant weight no fins)","NLT (no limits)","DYN","VWT"], e:"Only your own body takes you down and back."},
    {q:"In variable weight (VWT), the diver…", a:["Descends with a weighted sled and returns using their own power","Descends and ascends with a sled and lift bag","Swims down with fins only","Pulls down and up the rope"], e:"AIDA recognises individual records but doesn't include VWT in competitions."},
    {q:"What is AIDA's current position on No Limits (NLT)?", a:["Abandoned altogether for safety reasons","Main world championship discipline","Only allowed in pools","Recognised in competitions"], e:"Sled down, lift bag up. Famous from Le Grand Bleu, but extreme risk."},
    {q:"Dynamic apnea in open water is possible if the water is…", a:["Shallow (≤ ~5 m), with no waves or currents and reasonable visibility","Deeper than 10 m","Rough but clear","Any condition with a lanyard"], e:"A sheltered beach or lagoon works."},
    {q:"Which discipline is the most accessible to train anywhere, even dry?", a:["Static apnea","CNF","FIM","VWT"], e:"Pools allow it more often, and you can train it dry on land."}
  ]
},
{
  id: "green", icon: "🐢", title: "AIDA Green & Code of Conduct", src: "Manual ch. 10–11",
  tldr: "Be an ocean ambassador. Don't touch, feed or chase. Take nothing, leave nothing. Reef-safe sunscreen only (non-nano zinc oxide / titanium dioxide). Six-line Code of Conduct.",
  numbers: [
    ["71%", "Of Earth's surface covered by ocean"],
    ["97%", "Of the planet's water"],
    ["70%", "Of the oxygen we breathe comes from the ocean"],
    ["⅓", "Of global CO₂ emissions absorbed by the ocean"]
  ],
  points: [
    "<b>Daily:</b> refuse single-use plastic, refillable bottle, save fresh water (rinse gear in the shower), buy less, dive local, travel greener, eat local/more plant-based.",
    "<b>Plan ahead:</b> respect protected areas, share rides, enter the water carefully, limit group size, no soap to put on your suit (do it in the water or use biodegradable).",
    "<b>Sunscreen:</b> only non-nano <b>zinc oxide</b>, <b>titanium dioxide</b>, plant oils. Better: rash guard / Lycra.",
    "<b>Wildlife:</b> don't chase, <b>don't feed</b> (they can't digest our food), <b>don't touch</b> (you damage their protective mucus; touching coral kills polyps), don't stir sediment, avoid operators that chase animals.",
    "Spearfishing: no endangered species, respect size, quantity and season rules.",
    "<b>Take nothing</b> (empty shells house hermit crabs) · <b>Leave nothing</b> (make every dive a clean-up dive) · support local communities, pay local fees.",
    "<b>Code of Conduct:</b> respect the environment · respect marine life · don't remove anything from the sea · don't leave anything in the sea · respect yourself, be responsible · dive safe and be a role model."
  ],
  traps: [
    "\"Empty shells are fine to take.\" No: they're reused by animals or recycled into the reef."
  ],
  qs: [
    {q:"Roughly how much of the oxygen we breathe comes from the ocean, according to the manual?", a:["70%","10%","30%","95%"], e:"It also absorbs about a third of global CO₂ emissions.", n:true},
    {q:"What percentage of Earth's surface does the ocean cover?", a:["71%","50%","85%","97%"], e:"And it holds 97% of the planet's water.", n:true},
    {q:"Which sunscreen ingredients are considered safe for marine life?", a:["Non-nano zinc oxide and titanium dioxide","Oxybenzone and octinoxate","Any 'waterproof' sunscreen","Spray sunscreens only"], e:"Even better: cover up with a rash guard or Lycra."},
    {q:"Why shouldn't you touch marine animals?", a:["You damage their protective mucus layer, exposing them to disease","They're always venomous","It scares other divers","It's only illegal in marine parks"], e:"Touching coral also kills the polyps that build it."},
    {q:"Why shouldn't you feed marine animals?", a:["It changes their behaviour, disrupts the food web, and they often can't digest our food","They might bite","It attracts sharks only","It's fine if it's bread"], e:"Feeding can cause severe inflammation and even death."},
    {q:"You find a beautiful empty shell on the reef. You should…", a:["Leave it: shells get reused (hermit crabs) or recycled by the reef","Take it, it's empty","Take it only if it's small","Give it to the instructor"], e:"Take nothing, leave nothing."},
    {q:"What is the most environmentally friendly way to put on your wetsuit?", a:["Directly in the water, or with biodegradable soap if needed","With lots of shampoo","With sunscreen as lube","With dish soap on the beach"], e:"Avoid soap in the ocean where you can."},
    {q:"Which is part of the AIDA Freediver Code of Conduct?", a:["Dive safe and be a role model","Always dive deeper than last time","Collect one souvenir per dive","Feed fish to attract them for photos"], e:"Plus: respect the environment and marine life, remove nothing, leave nothing, respect yourself."},
    {q:"'Make every dive a clean-up dive' means…", a:["Collect rubbish you find, as long as it doesn't compromise your safety","Clean your mask on every dive","Rinse your gear in the sea","Clean the dive line"], e:"And bring your own trash back with you."},
    {q:"As a spearfisher following AIDA Green guidance, you should…", a:["Avoid endangered species and respect size, quantity and season rules","Target the biggest fish for photos","Ignore local rules if diving from a boat","Fish only in protected areas"], e:"Catch only what you need."}
  ]
}
];
