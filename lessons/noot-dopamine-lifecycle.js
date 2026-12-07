/* Nootropics — Dopamine lifecycle branch.
   Build, package, release, clear. Every dopaminergic drug in the course acts
   at one of these four steps, so this branch is the map the rest refer back to. */

Object.assign(GLOSSARY,{
  "tyrosine":"An amino acid from food that is the starting material for dopamine, norepinephrine, and epinephrine.",
  "tyrosine hydroxylase":"The enzyme that converts tyrosine to L-DOPA. It is the slowest step in dopamine synthesis, so it sets the overall rate.",
  "rate-limiting step":"The slowest step in a pathway, which determines how fast the whole pathway can run. Speeding up any other step changes nothing.",
  "L-DOPA":"The intermediate between tyrosine and dopamine. Unlike dopamine it crosses the blood-brain barrier, which is why it is used to treat Parkinson's disease.",
  "DOPA decarboxylase":"The enzyme that converts L-DOPA to dopamine. It is fast and abundant, so it is never the bottleneck.",
  "VMAT2":"The transporter that pumps dopamine from the cell interior into vesicles for storage. Blocking it leaves dopamine loose in the cell, where it is broken down.",
  "DAT":"The dopamine transporter. It pulls released dopamine back into the neuron and is the main way a dopamine signal is ended.",
  "tonic firing":"The slow, steady background rate of a dopamine neuron, which sets a baseline level of signaling.",
  "phasic firing":"A brief high-frequency burst from a dopamine neuron, producing a large short spike of dopamine. This is the signal that carries information about outcomes.",
  "autoreceptor":"A receptor on the neuron that released the transmitter, sensing its own output and reducing further release. A built-in brake.",
  "substrate":"The molecule an enzyme or transporter acts on. A drug that is a substrate gets carried or converted; one that is only an inhibitor blocks without being moved.",
  "reverse transport":"When a transporter runs backwards, pushing transmitter out of the cell instead of pulling it in. This is how amphetamine releases dopamine."
});

/* ---- Build ---- */
LESSONS.push({
id:109, branch:"dopa-life", title:"Building dopamine",
body:`
<p>${T("dopamine")} is built in three steps from an amino acid you eat. ${T("tyrosine")} comes from protein in the diet, is carried into the brain, and inside the neuron is converted first to ${T("L-DOPA")} and then to dopamine.</p>
<p>The first conversion is done by ${T("tyrosine hydroxylase")}, and it is the ${T("rate-limiting step")}. It is far slower than the step after it, so it alone sets how fast dopamine can be made. ${T("DOPA decarboxylase")}, which handles the second conversion, is fast and plentiful — L-DOPA almost never accumulates, because it is converted as quickly as it appears.</p>
<p>This is why supplementing tyrosine does less than its marketing suggests. Under ordinary conditions tyrosine hydroxylase is not short of substrate; it is running at the rate its regulation allows. Adding more raw material to a step that is not the bottleneck does not speed up the pathway. Tyrosine shows measurable effects mainly under acute stress or cold, when demand runs high enough that supply starts to matter.</p>
<p>It also explains why Parkinson's is treated with L-DOPA. The disease destroys dopamine neurons, so there is less tyrosine hydroxylase left to run the slow step. Supplying L-DOPA skips past the bottleneck entirely, handing the surviving cells a substrate for the fast step they can still perform.</p>`,
key:"Tyrosine hydroxylase is the rate-limiting step, so supplying more tyrosine rarely helps. L-DOPA works because it bypasses that step.",
q:{q:"Why does supplementing tyrosine usually do little for dopamine levels?",
opts:["Tyrosine hydroxylase is the rate-limiting step and is not normally short of substrate","Tyrosine cannot cross the blood-brain barrier","Tyrosine is destroyed by stomach acid before absorption","Dopamine is not actually made from tyrosine"],
a:0,
why:"Adding substrate only helps if supply is the constraint. The bottleneck is the enzyme's rate, not how much tyrosine is available, except under heavy demand such as acute stress."}
});

/* ---- Package and release ---- */
LESSONS.push({
id:110, branch:"dopa-life", title:"Packaging and release",
body:`
<p>Dopamine made in the cell is not left floating. ${T("VMAT2")} pumps it into ${T("vesicle","vesicles")}, where it is stored, protected from enzymes, and ready for release. Dopamine loose in the cytoplasm is quickly broken down, so storage is what preserves it.</p>
<p>Release happens when an ${T("action potential")} arrives, ${T("calcium")} enters the terminal, and vesicles fuse with the membrane. But dopamine neurons fire in two distinct modes, and the difference matters more than almost anything else in this branch.</p>
<p>${T("tonic firing","Tonic firing")} is a slow steady background, a few spikes per second, which maintains a baseline concentration. ${T("phasic firing","Phasic firing")} is a brief burst at high frequency, producing a large short spike. The tonic level sets the general readiness to expend effort; the phasic burst is the actual information-carrying signal, and it is what encodes ${T("reward prediction error")}.</p>
<p>This distinction is why drugs that raise dopamine do not all feel the same. Something that lifts the tonic background changes motivation broadly. Something that amplifies phasic bursts sharpens the signal attached to specific events. And a drug that raises the baseline a great deal actually flattens the contrast, because a burst standing on top of a high floor is less distinguishable than one standing on a low floor. Raising dopamine can reduce the signal that dopamine carries.</p>`,
key:"VMAT2 stores dopamine in vesicles; loose dopamine is destroyed. Tonic firing sets the baseline and phasic bursts carry the information, so raising the baseline too far flattens the signal.",
q:{q:"Why can raising baseline dopamine reduce the information the system carries?",
opts:["Phasic bursts stand out less against a raised floor, flattening the contrast that carries the signal","Vesicles stop forming when baseline dopamine is high","Tonic firing stops entirely above a threshold","Dopamine receptors are destroyed by high baseline levels"],
a:0,
why:"The phasic burst signals by contrast with the tonic background. Lifting the background compresses that contrast even though total dopamine is higher."}
});

/* ---- Clear it ---- */
LESSONS.push({
id:111, branch:"dopa-life", title:"Clearing it away",
body:`
<p>A signal has to end. Dopamine is cleared from the synapse three ways, and which one dominates depends on where in the brain you are — a fact that explains several otherwise puzzling drug effects.</p>
<p>${T("DAT")}, the dopamine transporter, does most of the work by ${T("reuptake","pulling dopamine back")} into the neuron that released it. Recovered dopamine is repackaged by VMAT2 and used again, which makes reuptake both the fastest termination mechanism and the most economical.</p>
<p>${T("monoamine oxidase")} breaks dopamine down inside the cell, mostly loose dopamine that has not been packed into a vesicle. ${T("COMT")} breaks it down outside the cell, in the space around the synapse.</p>
<p>The regional split is the interesting part. The striatum is dense with DAT, so dopamine there is cleared very fast by reuptake and COMT barely matters. The prefrontal cortex has little DAT, so clearance there leans on COMT instead. This is why a common variant in the COMT gene affects working memory and prefrontal function noticeably while leaving motor function alone — it changes clearance only where COMT was doing the work. It is also why drugs that block DAT have their biggest effect on striatal, motivational circuits rather than on cortical ones.</p>`,
key:"DAT reuptake dominates in the striatum, COMT breakdown dominates in the prefrontal cortex. Where a clearance mechanism matters determines where a drug blocking it acts.",
q:{q:"Why does a COMT variant affect prefrontal working memory but not motor function?",
opts:["The prefrontal cortex has little DAT and relies on COMT for clearance, while the striatum clears dopamine by reuptake","COMT is only expressed during cognitive tasks","Motor circuits do not use dopamine","COMT variants only affect people with Parkinson's disease"],
a:0,
why:"Clearance mechanisms differ by region. Changing COMT activity matters where COMT was doing the clearing, which is the cortex, not the DAT-rich striatum."}
});

/* ---- Drugs on the lifecycle ---- */
LESSONS.push({
id:112, branch:"dopa-life", title:"What drugs do to the lifecycle",
body:`
<p>Every dopaminergic drug in this course acts at one of the steps just covered. Laid against that map, their differences stop being a list to memorize.</p>
<p><b>Blocking reuptake.</b> Methylphenidate blocks DAT, so released dopamine lingers. It amplifies whatever the neuron was already doing, which keeps the tonic and phasic structure intact. That preserved structure is the main reason it feels less forceful than amphetamine.</p>
<p><b>Forcing release.</b> Amphetamine is a ${T("substrate")} for DAT rather than just a blocker. It is carried into the cell, disrupts VMAT2 so vesicles leak dopamine into the cytoplasm, then causes DAT to run in ${T("reverse transport","reverse")}, pumping dopamine out. The result is release decoupled from firing: dopamine floods out whether or not the neuron signalled anything. That is why the effect is larger, and why it does more to flatten the phasic contrast.</p>
<p><b>Blocking breakdown.</b> MAO inhibitors such as selegiline raise dopamine by preventing its destruction inside the cell. COMT inhibitors such as tolcapone raise it outside the cell, and because of the regional split in the previous lesson, they act preferentially on the prefrontal cortex.</p>
<p><b>Supplying substrate.</b> L-DOPA bypasses the rate-limiting step. It is powerful in a brain short of dopamine neurons and does much less in one that is not, which is the general pattern for substrate-supplying drugs.</p>
<p>Notice what is missing: nothing here increases the number of dopamine neurons or permanently raises capacity. Every one of these borrows against the existing system, which is the setup for ${T("downregulation","tolerance")} covered in the Foundations branch.</p>`,
key:"Reuptake blockers amplify existing signaling; releasers decouple release from firing; breakdown inhibitors act where that enzyme does the clearing. None of them add capacity.",
q:{q:"What makes amphetamine's mechanism different in kind from methylphenidate's?",
opts:["It reverses the transporter so dopamine is released independently of whether the neuron fires","It blocks the transporter more completely","It acts on serotonin rather than dopamine","It increases the number of dopamine neurons"],
a:0,
why:"Methylphenidate extends signals the neuron chose to send. Amphetamine is carried in, empties vesicles, and reverses DAT, producing release that is decoupled from firing."}
});
