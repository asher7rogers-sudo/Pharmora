/* Unit 3 lessons. Replace this whole file when its lessons change. */

Object.assign(GLOSSARY,{
  "ligand":"Any molecule that binds to a receptor. The body's own transmitters and hormones are ligands, and so are drugs.",
  "binding site":"The specific pocket on a receptor that a ligand fits into.",
  "affinity":"How tightly a ligand binds to a receptor. High affinity means it binds well at low concentrations.",
  "efficacy":"How much effect a ligand produces once it is bound. A ligand can bind tightly and still do nothing.",
  "potency":"How much of a substance is needed to produce a given effect. Mostly a function of affinity.",
  "partial agonist":"A ligand that activates a receptor only part way, producing a weaker effect than a full agonist even at full occupancy.",
  "inverse agonist":"A ligand that binds a receptor and pushes its activity below baseline, the opposite direction from an agonist.",
  "competitive antagonist":"A blocker that competes for the same site as the natural ligand. Enough of the natural ligand can out-compete it.",
  "ionotropic":"A receptor that is itself an ion channel. Binding opens the pore directly, producing a fast effect.",
  "metabotropic":"A receptor that works indirectly, triggering a chemical cascade inside the cell rather than opening a channel itself.",
  "G protein":"A switch protein inside the cell that a metabotropic receptor activates, which then turns on other machinery.",
  "GPCR":"G protein-coupled receptor: the largest family of metabotropic receptors, and the target of a large share of all medicines.",
  "second messenger":"A signal molecule made inside a cell in response to a receptor being activated, which spreads the message internally.",
  "cAMP":"A common second messenger. Its levels rise or fall when certain receptors are activated, switching on internal machinery.",
  "receptor subtype":"One of several related versions of a receptor for the same transmitter, often with different effects and locations.",
  "orthosteric site":"The receptor's main binding site, the one the body's own messenger uses.",
  "allosteric site":"A separate site on a receptor, away from the main one, where a molecule can bind and change how the receptor behaves.",
  "positive allosteric modulator":"A molecule that binds an allosteric site and strengthens the receptor's response to its natural messenger, without activating it alone.",
  "desensitization":"A receptor becoming less responsive after heavy or prolonged stimulation.",
  "downregulation":"A cell reducing its number of receptors in response to too much stimulation.",
  "upregulation":"A cell increasing its number of receptors in response to too little stimulation.",
  "tolerance":"Needing more of a substance over time to get the same effect, often from desensitization or downregulation.",
  "SNARE proteins":"The machinery that pulls a vesicle against the cell membrane so it can fuse and release its contents.",
  "autoreceptor":"A receptor on the sending neuron that detects its own released transmitter and dials release up or down.",
  "SSRI":"A drug class that blocks the serotonin transporter, leaving serotonin in the synapse longer.",
  "MAOI":"A drug class that blocks monoamine oxidase, so dopamine, norepinephrine, and serotonin are broken down more slowly.",
  "long-term depression":"A lasting weakening of a synapse after a pattern of low-level activation. The counterpart to long-term potentiation.",
  "NMDA receptor":"A glutamate receptor that only opens when the cell is already active and glutamate is present, making it a key player in learning."
});

LESSONS.push(
{id:19,unit:3,title:"What a receptor is",
body:`
<p>A ${T("receptor")} is a protein that reads a chemical message. Something binds to it, the protein changes shape, and that shape change sets off an effect inside the cell. That is the whole concept, and almost everything in pharmacology is an elaboration on it.</p>
<p>Receptors sit in two places. Most are embedded in the cell membrane, facing outward, which is where water-soluble messengers like ${T("neurotransmitter","neurotransmitters")} and peptide hormones are read. Others sit inside the cell, waiting for messengers that can cross the membrane — steroid hormones such as testosterone work this way, which is why they act slowly and change gene activity rather than flipping a switch.</p>
<p>Receptors are specific, but not perfectly so. A receptor has a shape that fits certain molecules well and others poorly, and anything that fits well enough can bind. This is why drugs work at all, and also why side effects exist: a compound designed for one receptor often has enough fit for a few others.</p>
<p>The crucial point, and the one people most often get backwards: the receptor determines the effect, not the messenger. The same molecule binding different receptors produces different, sometimes opposite results. When you read that a compound is "selective for the beta-2 receptor," that selectivity is the whole story of what it does and what it does not do.</p>`,
key:"A receptor reads a chemical message and the receptor, not the messenger, determines what effect follows.",
q:{q:"Why do steroid hormones act differently from neurotransmitters?",opts:["They bind receptors inside the cell and change gene activity","They do not use receptors at all","They act faster because they open ion channels"],a:0,
why:"Steroids cross the membrane and bind intracellular receptors, altering gene expression — a slower process than opening a channel."}},

{id:20,unit:3,title:"The lock and key idea",
body:`
<p>The classic picture is a key fitting a lock. The receptor is the lock, the messenger is the key, and only a key of the right shape turns it. The picture is useful as a starting point and wrong in a few ways worth knowing.</p>
<p>First, the fit is not rigid. Both the receptor and the molecule flex, and binding often involves both adjusting to each other. A better image is a handshake than a key in a lock.</p>
<p>Second, fitting and turning are separate things. A molecule can slot into the ${T("binding site")} perfectly and produce no effect whatsoever, simply occupying the space. That distinction between binding and activating is the foundation of the next several lessons.</p>
<p>Third, there is more than one keyhole. Many receptors have additional sites away from the main one where other molecules can bind and change how the receptor responds. The main site is the ${T("orthosteric site")} and the others are ${T("allosteric site","allosteric sites")}, which you will meet in lesson 30.</p>`,
key:"The lock-and-key idea is a starting point: binding is flexible, binding is not the same as activating, and there is more than one site.",
q:{q:"What is the most important limitation of the lock-and-key picture?",opts:["Receptors do not actually bind anything","A molecule can bind without activating the receptor","Only one molecule in the body can fit each receptor"],a:1,
why:"Binding and activating are separate properties. A molecule that binds without activating is a blocker, which is how a large share of medicines work."}},

{id:21,unit:3,title:"Ligands",
body:`
<p>${T("ligand","Ligand")} is the general word for anything that binds a receptor. Your own transmitters and hormones are ligands. So is every drug in this library. The word is useful precisely because it does not say what happens next.</p>
<p>A ligand that the body makes itself is called endogenous; one that comes from outside is exogenous. The distinction matters more than it sounds, because the two compete for the same sites. Introduce an exogenous ligand in quantity and it does not simply add its effect — it displaces the body's own and triggers the feedback responses that come with that.</p>
<p>Two properties describe any ligand. ${T("affinity")} is how tightly it binds. ${T("efficacy")} is how much effect it produces once bound. These vary independently, which is the single most useful idea in this unit.</p>
<p>Think of it as two separate questions: does it stick, and does it do anything? High affinity with high efficacy is a strong activator. High affinity with zero efficacy is a strong blocker — it holds the site and does nothing, keeping everything else out. Every category in the next five lessons is just a different answer to those two questions.</p>`,
key:"A ligand is anything that binds a receptor, described by two independent properties: how tightly it binds, and how much it does once bound.",
q:{q:"A compound binds a receptor very tightly but produces no effect. What does it do?",opts:["Nothing at all, biologically speaking","It acts as a blocker, occupying the site and keeping other ligands out","It activates the receptor slowly"],a:1,
why:"High affinity with zero efficacy is the definition of a blocker. Occupying the site prevents the natural ligand from acting there."}},

{id:22,unit:3,title:"Agonists",
body:`
<p>An ${T("agonist")} binds a receptor and activates it, producing the same kind of effect the body's own messenger would. A full agonist produces the maximum effect that receptor can give.</p>
<p>An agonist does not have to resemble the natural messenger closely. It only has to fit the ${T("binding site")} well enough to trigger the shape change. Morphine looks nothing like the body's endorphins, but it fits the same receptors and activates them harder.</p>
<p>That "harder" part deserves attention. Drug agonists frequently exceed what the body produces, in both intensity and duration — natural signaling is brief and tightly regulated, while a drug can hold receptors activated for hours. That mismatch is what drives the ${T("desensitization")} and ${T("downregulation")} from lesson 18.</p>
<p>${T("potency")} is a separate question from strength of effect. Potency is about how much you need; efficacy is about the ceiling. A very potent drug works at tiny amounts but may have a low ceiling, and a less potent one may reach a far higher maximum. Research papers mix these up constantly, so reading "more potent" as "stronger" will mislead you.</p>`,
key:"An agonist activates a receptor, and potency (how much you need) is a different question from efficacy (how much it can do).",
q:{q:"Drug A is more potent than Drug B. What does that tell you?",opts:["Drug A produces a larger maximum effect","Drug A produces its effect at a lower amount","Drug A lasts longer in the body"],a:1,
why:"Potency is about the amount needed. The maximum achievable effect is efficacy, and the two are independent."}},

{id:23,unit:3,title:"Antagonists",
body:`
<p>An ${T("antagonist")} binds a receptor and does not activate it. Its effect comes entirely from what it prevents: with the site occupied, the body's own ligand cannot act there.</p>
<p>So an antagonist has no effect of its own in the usual sense. What it does depends on what was happening before. Block a receptor that was heavily stimulated and the change is dramatic; block one that was quiet and little happens.</p>
<p>Most are ${T("competitive antagonist","competitive")}, meaning they compete for the same site as the natural ligand. Competition can be won from either side, so enough natural ligand can out-compete the blocker. Non-competitive antagonists act elsewhere on the receptor and cannot be outcompeted this way, which makes their block harder to reverse.</p>
<p>Blockers are everywhere in medicine and in this library. Beta blockers occupy receptors that ${T("norepinephrine")} would use, lowering heart rate. Naloxone displaces opioids from their receptors within minutes, which is why it reverses an overdose. Antiestrogens block estrogen receptors. In every case, the mechanism is the same: hold the site, do nothing.</p>`,
key:"An antagonist works purely by blocking, so its effect depends entirely on what was being signaled before.",
q:{q:"Why can a competitive antagonist's block be overcome?",opts:["It breaks down very quickly","Enough natural ligand can out-compete it for the same site","It only binds inactive receptors"],a:1,
why:"Competitive antagonists share the binding site with the natural ligand, so the two compete and a high enough concentration of ligand wins."}},

{id:24,unit:3,title:"Partial agonists",
body:`
<p>A ${T("partial agonist")} sits between the two. It binds and activates, but only part way. Even with every receptor occupied, it cannot produce the maximum effect that a full agonist would.</p>
<p>This produces a result that confuses people at first: the same compound can increase or decrease signaling depending on what else is around. When the receptor is quiet, a partial agonist raises activity. When a full agonist is already present, the partial agonist displaces it and activity falls — because it replaces a strong signal with a weaker one.</p>
<p>That ceiling is clinically useful. Buprenorphine is a partial agonist at opioid receptors, so it relieves withdrawal while producing far less respiratory suppression at high amounts than a full agonist would.</p>
<p>The same idea appears in hormone pharmacology under a different name. Compounds that activate a receptor in some tissues and block it in others — the SERMs you will meet later, like tamoxifen — are a close relative of this concept. The effect is not a property of the drug alone; it is a property of the drug, the receptor, and the tissue together.</p>`,
key:"A partial agonist has a built-in ceiling, so it can either raise or lower signaling depending on what is already present.",
q:{q:"Why might a partial agonist reduce signaling?",opts:["It blocks the receptor completely","It displaces a full agonist and replaces strong activation with weaker activation","It destroys the receptor"],a:1,
why:"By competing with and displacing a full agonist, it substitutes a weaker signal, which lowers overall activity."}},

{id:25,unit:3,title:"Inverse agonists",
body:`
<p>This one requires an adjustment to the mental model. Many receptors are not fully off when nothing is bound. They have constitutive activity: a low level of signaling that continues on its own.</p>
<p>Once you accept that baseline, three directions become possible. An ${T("agonist")} raises activity above baseline. An ${T("antagonist")} holds it at baseline by preventing change. An ${T("inverse agonist")} pushes activity below baseline.</p>
<p>So an inverse agonist is not just a blocker. It actively suppresses signaling that would have been happening anyway. Several antihistamines work this way rather than merely blocking histamine.</p>
<p>The practical consequence is that a true antagonist and an inverse agonist can look identical when a strong natural signal is present — both reduce it — but behave quite differently when the system is quiet, because only one of them pushes below the resting level.</p>`,
key:"Receptors have a baseline activity, and an inverse agonist pushes below it rather than just blocking.",
q:{q:"What distinguishes an inverse agonist from an antagonist?",opts:["It binds more tightly","It pushes receptor activity below its resting baseline","It activates the receptor fully"],a:1,
why:"An antagonist holds activity at baseline by blocking change. An inverse agonist reduces the receptor's own constitutive activity."}},

{id:26,unit:3,title:"Affinity and efficacy",
body:`
<p>Everything in the last five lessons reduces to two numbers. ${T("affinity")} is how tightly a ligand binds. ${T("efficacy")} is how much it does once bound. Full agonist, partial agonist, antagonist, inverse agonist — those are just names for points on the efficacy scale.</p>
<p>Affinity decides who wins the receptor. When several ligands compete, the one with higher affinity occupies more sites at a given concentration. This is why a high-affinity blocker can shut down a system even with plenty of natural ligand around.</p>
<p>Efficacy decides what happens next. Maximum effect at the top, partial in the middle, nothing at zero, suppression below. Two compounds with identical affinity can have opposite effects if their efficacies differ.</p>
<p>In research you will see affinity as a Ki or Kd value, where lower numbers mean tighter binding — which trips people up, since a smaller number means a stronger binder. You will also see EC50 and IC50, the concentrations producing half the maximum effect or half-maximal inhibition. You do not need to calculate any of it. You need to recognize what kind of claim is being made: how tightly it binds, or how much it does.</p>`,
key:"Affinity decides which ligand occupies the receptor, and efficacy decides what that occupancy produces.",
q:{q:"A paper reports that Compound X has a very low Ki at a receptor. What does that indicate?",opts:["It binds very tightly to that receptor","It produces a very small effect","It is cleared from the body very slowly"],a:0,
why:"Ki measures affinity, and lower values mean tighter binding. It says nothing about what the compound does once bound."}},

{id:27,unit:3,title:"Ionotropic receptors",
body:`
<p>${T("ionotropic","Ionotropic")} receptors are receptor and ${T("ion channel")} in a single protein. A ligand binds, the pore opens, ions flow, and the cell's charge changes immediately. No intermediate steps.</p>
<p>That makes them fast — effects in under a millisecond. They handle signaling that must be precise in time: the ${T("glutamate")} receptors that carry excitation, the GABA-A receptors that carry inhibition, the acetylcholine receptors that fire your muscles.</p>
<p>Which ion passes decides the direction. Sodium or calcium entering means ${T("depolarization")} and excitation. Chloride entering means ${T("hyperpolarization")} and inhibition. The receptor's job is to be selective about which.</p>
<p>These receptors are a major drug target precisely because the effect is direct. Benzodiazepines and alcohol both increase chloride flow through GABA-A receptors, which is why both are sedating and why combining them is dangerous — two compounds pushing the same channel in the same direction, on top of a system that has limited room to compensate in the moment.</p>`,
key:"Ionotropic receptors are channels that open on binding, producing fast effects whose direction depends on which ion flows.",
q:{q:"Why are ionotropic receptor effects fast?",opts:["Their ligands travel faster","The receptor is itself the channel, so binding opens the pore directly","They are located closer to the cell body"],a:1,
why:"There is no intermediate signaling step. Binding changes the protein's shape and the pore opens immediately."}},

{id:28,unit:3,title:"Metabotropic receptors",
body:`
<p>${T("metabotropic","Metabotropic")} receptors do not contain a channel. Binding activates a ${T("G protein")} inside the cell, which then switches on other machinery. These are the ${T("GPCR","GPCRs")}, and they are the target of a large share of all medicines in existence.</p>
<p>Because the message passes through several steps, the effect is slower — hundreds of milliseconds to seconds, rather than under one. The tradeoff is amplification: one activated receptor can switch on many G proteins, each activating many downstream molecules. A faint signal outside becomes a large response inside.</p>
<p>The internal relay runs on ${T("second messenger","second messengers")} such as ${T("cAMP")}, which spread the signal through the cell. This is also why metabotropic effects last longer and reach further, including into the nucleus to change which genes are active.</p>
<p>Different G proteins do different things, which is why the same transmitter at different receptor subtypes can produce opposite results. Dopamine raises cAMP at D1 receptors and lowers it at D2 receptors. Same molecule, opposite internal consequence — one more reminder that the receptor, not the messenger, carries the meaning.</p>`,
key:"Metabotropic receptors work through G proteins and second messengers: slower than channels, but amplified and longer lasting.",
q:{q:"Why can one transmitter produce opposite effects at different metabotropic receptors?",opts:["Different subtypes couple to different G proteins with different internal effects","The transmitter changes shape between receptors","Only one of the receptors actually binds it"],a:0,
why:"The downstream G protein determines the internal consequence, so different subtypes can move second messengers in opposite directions."}},

{id:29,unit:3,title:"Receptor subtypes",
body:`
<p>There is rarely just one receptor per messenger. Serotonin has at least fourteen ${T("receptor subtype","subtypes")}. Dopamine has five. Adrenergic receptors come in alpha and beta families with subtypes inside each. Androgen signaling is unusual in running mostly through a single receptor, which is part of why anabolic compounds are hard to separate by tissue.</p>
<p>Subtypes differ in three ways that matter: where in the body they are found, which ${T("G protein")} or channel they connect to, and how strongly various ligands bind them. Those differences are what make selective drugs possible at all.</p>
<p>Selectivity is the goal of most drug design. A compound that activates beta-2 receptors in the lungs while mostly leaving beta-1 receptors in the heart alone opens airways without driving heart rate. Perfect selectivity is rare; most drugs are selective by degree, and at higher exposure the selectivity erodes.</p>
<p>This is the honest explanation of most side effects. They are not usually the drug malfunctioning. They are the same mechanism acting at related subtypes, or at the same subtype in a tissue where you did not want the effect. When a compound page in this library lists an effect you would not have predicted, the receptor distribution is usually where the answer is.</p>`,
key:"Most messengers have several receptor subtypes, and selectivity between them is partial — which is where most side effects come from.",
q:{q:"Why do side effects often come from the drug's intended mechanism?",opts:["Because the drug stops working over time","Because the same receptor type exists in tissues where the effect is unwanted","Because side effects are unrelated to receptors"],a:1,
why:"Selectivity is imperfect and receptors are distributed widely, so the intended mechanism acts in unintended places."}},

{id:30,unit:3,title:"Allosteric modulators",
body:`
<p>Not every molecule competes for the main site. An ${T("allosteric site")} is a separate pocket on the receptor, and binding there changes how the receptor responds to its natural messenger without activating anything directly.</p>
<p>A ${T("positive allosteric modulator")} makes the receptor respond more strongly to the messenger. It does little on its own; it amplifies what is already happening. Benzodiazepines are the standard example — they do not open GABA-A channels themselves, they make ${T("GABA")} more effective when GABA shows up.</p>
<p>This has a safety consequence worth understanding. Because a modulator only amplifies existing signaling, its effect has a natural ceiling set by how much transmitter is around. That is a large part of why benzodiazepines alone are harder to overdose on than barbiturates, which open the channel directly. It also explains why the combination with alcohol is so much more dangerous than either alone.</p>
<p>Negative allosteric modulators do the reverse, dampening the response. Allosteric sites are attractive drug targets because they tend to be less conserved across ${T("receptor subtype","subtypes")} than the main site, which offers a route to selectivity that competing for the ${T("orthosteric site")} cannot easily achieve.</p>`,
key:"Allosteric modulators tune a receptor's response to its own messenger rather than activating it, which caps their effect and aids selectivity.",
q:{q:"Why does a positive allosteric modulator have a natural ceiling?",opts:["It can only amplify signaling that is already occurring","It binds the receptor only briefly","It blocks the receptor once activity gets too high"],a:0,
why:"It does not activate the receptor itself, so its effect is limited by how much natural transmitter is present."}}
);
