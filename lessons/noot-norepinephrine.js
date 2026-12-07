/* Nootropics — Norepinephrine and arousal branch.
   Attention is not one knob. This branch covers where norepinephrine comes
   from, the single nucleus that supplies the whole cortex, the receptors it
   reaches, and why arousal has an optimum rather than a maximum. */

Object.assign(GLOSSARY,{
  "dopamine beta-hydroxylase":"The enzyme that converts dopamine to norepinephrine. It sits inside the vesicle, so dopamine must be packaged before it can be converted.",
  "NET":"The norepinephrine transporter, which clears norepinephrine from the synapse by reuptake. In the prefrontal cortex it also clears much of the dopamine.",
  "alpha-2A receptor":"An adrenergic receptor concentrated in the prefrontal cortex. Activating it strengthens working memory by reducing noise, which is the opposite of what its presynaptic cousins do.",
  "alpha-1 receptor":"An adrenergic receptor that is excitatory in most tissues. In the prefrontal cortex, heavy alpha-1 activation during stress impairs function.",
  "beta receptor":"An adrenergic receptor family (beta-1, beta-2, beta-3) responsible for most of norepinephrine's effects on the heart, airways, and fat tissue.",
  "signal-to-noise":"How far a wanted signal stands above background activity. Norepinephrine improves attention largely by raising this ratio rather than by amplifying everything.",
  "Yerkes-Dodson":"The classic finding that performance improves with arousal up to a point and then declines, and that the peak comes earlier for difficult tasks than for simple ones.",
  "noradrenergic":"Relating to norepinephrine, which is also called noradrenaline.",
  "tryptophan":"An amino acid from food that is the starting material for serotonin. It competes with other large amino acids for transport into the brain.",
  "tryptophan hydroxylase":"The enzyme converting tryptophan to 5-HTP. It is the rate-limiting step in serotonin synthesis and is not normally saturated.",
  "5-HTP":"The intermediate between tryptophan and serotonin. It bypasses the rate-limiting step, which is why it raises serotonin more reliably than tryptophan does.",
  "SERT":"The serotonin transporter, which clears serotonin from the synapse. It is the target of SSRIs.",
  "enterochromaffin cells":"Cells in the gut lining that produce the large majority of the body's serotonin, none of which reaches the brain.",
  "large neutral amino acid transporter":"The carrier that brings tryptophan, tyrosine, and several other amino acids across the blood-brain barrier. They compete with each other for it."
});

/* ---- 1 ---- */
LESSONS.push({
id:119, branch:"ne-arousal", title:"Norepinephrine is made from dopamine",
body:`
<p>${T("norepinephrine")} is one step further down the pathway from the previous branch. ${T("tyrosine")} becomes ${T("L-DOPA")}, which becomes ${T("dopamine")}, which becomes norepinephrine. The same chain, one enzyme longer.</p>
<p>That conversion is done by ${T("dopamine beta-hydroxylase")}, and it has an unusual location: the enzyme sits <em>inside</em> the vesicle. Dopamine therefore has to be packaged by ${T("VMAT2")} before it can be converted at all. A noradrenergic neuron is a dopamine neuron that performs one extra step after storage.</p>
<p>The shared pathway has consequences that catch people out. Anything affecting an early step affects both transmitters. ${T("tyrosine hydroxylase")} is still the ${T("rate-limiting step")}, so it constrains norepinephrine exactly as it constrains dopamine. ${T("monoamine oxidase")} and ${T("COMT")} break both down. A drug described as dopaminergic is almost always ${T("noradrenergic")} too, and the reverse.</p>
<p>This is why stimulant benefits and stimulant side effects arrive together rather than separately. The motivational effect is largely dopamine and the raised heart rate and blood pressure are largely norepinephrine, but they come from one pathway, and nothing acting upstream can separate them. Selectivity, when it exists, comes from acting at the receptor or the transporter, not at synthesis.</p>`,
key:"Norepinephrine is made from dopamine inside the vesicle, so the two share a synthesis pathway. Drugs acting upstream cannot separate their effects.",
q:{q:"Why must dopamine be packaged into a vesicle before becoming norepinephrine?",
opts:["Dopamine beta-hydroxylase, the enzyme that converts it, is located inside the vesicle","Norepinephrine cannot exist outside a vesicle","The conversion requires an action potential","Dopamine is destroyed in the cytoplasm before it can be converted"],
a:0,
why:"The converting enzyme sits inside the vesicle, so packaging by VMAT2 has to happen before conversion can."}
});

/* ---- 2 ---- */
LESSONS.push({
id:120, branch:"ne-arousal", title:"One small nucleus, the whole cortex",
body:`
<p>Nearly all the norepinephrine in your cortex comes from the ${T("locus coeruleus")}, a nucleus of roughly fifteen thousand neurons per side. That is tiny. Those few cells project to almost the entire brain, which makes this the most broadly connected system in the course.</p>
<p>Such wide projection means norepinephrine cannot be a precise, targeted signal. It is a global broadcast: a state change applied to everything at once. Where dopamine says <em>this particular thing mattered</em>, norepinephrine says <em>pay attention now, everywhere</em>.</p>
<p>Like dopamine neurons, locus coeruleus cells have ${T("tonic firing","tonic")} and ${T("phasic firing","phasic")} modes, and the relationship between them is the useful part. Moderate tonic firing with strong phasic bursts produces focused, task-engaged attention. High tonic firing with weak phasic bursts produces distractibility — scanning, restless, responsive to everything and committed to nothing. That second state is what over-stimulation actually looks like mechanistically.</p>
<p>Note that this is the same tonic-versus-phasic structure from the dopamine branch, with the same consequence: raising the baseline too far destroys the contrast the system signals with. Two different transmitters, one organizing principle, which is why it is worth learning once properly.</p>`,
key:"The locus coeruleus broadcasts norepinephrine brain-wide, so it sets a global state. High tonic firing with weak phasic bursts is distractibility, not focus.",
q:{q:"What firing pattern in the locus coeruleus corresponds to distractibility?",
opts:["High tonic firing with weak phasic bursts","Low tonic firing with no phasic bursts","Moderate tonic firing with strong phasic bursts","Phasic bursts with no tonic activity at all"],
a:0,
why:"A raised baseline with flattened bursts produces scanning, restless attention. Moderate tonic with strong phasic is the focused, task-engaged state."}
});

/* ---- 3 ---- */
LESSONS.push({
id:121, branch:"ne-arousal", title:"The adrenergic receptors",
body:`
<p>Norepinephrine acts at ${T("adrenergic receptor","adrenergic receptors")}, which split into alpha and beta families. All are ${T("metabotropic")}, and as with dopamine, the effect depends entirely on which one is reached.</p>
<p><b>Alpha-1</b> is excitatory in most tissues, constricting blood vessels and raising blood pressure. In the ${T("prefrontal cortex")} its role is less welcome: heavy ${T("alpha-1 receptor","alpha-1")} activation during stress actively impairs prefrontal function. This is a large part of why acute stress makes you worse at exactly the kind of thinking you need under stress.</p>
<p><b>Alpha-2</b> is mostly inhibitory and appears both presynaptically and postsynaptically. Presynaptic alpha-2 receptors are ${T("autoreceptor","autoreceptors")} that reduce further release. Postsynaptic ${T("alpha-2A receptor","alpha-2A")} receptors in the prefrontal cortex do something different and important: they strengthen working memory by suppressing noise, closing off the inputs that are not relevant to the task.</p>
<p><b>Beta</b> receptors handle the peripheral effects. ${T("beta receptor","Beta-1")} raises heart rate and contractility, beta-2 relaxes airways and is what clenbuterol and asthma inhalers target, beta-3 sits on fat tissue. Beta-1 is the one responsible for the cardiovascular load that comes with any stimulant.</p>
<p>The practical lesson is that alpha-2A and alpha-1 pull in opposite directions in the same region. A drug raising norepinephrine everywhere hits both, so its net cognitive effect depends on which receptors it reaches at the concentration present — which is the mechanism behind the next lesson.</p>`,
key:"Alpha-1 impairs prefrontal function under stress, alpha-2A improves working memory by cutting noise, and beta receptors carry the cardiovascular effects. One transmitter, opposing actions in one region.",
q:{q:"What does activating alpha-2A receptors in the prefrontal cortex do?",
opts:["Strengthens working memory by suppressing task-irrelevant inputs","Raises heart rate and blood pressure","Impairs prefrontal function during acute stress","Constricts blood vessels in the cortex"],
a:0,
why:"Postsynaptic alpha-2A receptors improve the signal-to-noise ratio in prefrontal circuits by closing off irrelevant inputs. Alpha-1 does the impairing under stress."}
});

/* ---- 4 ---- */
LESSONS.push({
id:122, branch:"ne-arousal", title:"The arousal curve",
body:`
<p>Norepinephrine and performance follow an ${T("inverted U")} like dopamine, but the curve has been studied long enough to have a name: ${T("Yerkes-Dodson")}, from work published in 1908.</p>
<p>Too little arousal and you are drowsy, unfocused, and slow. Optimal arousal gives alert, engaged attention. Too much gives anxiety, narrowed attention, and impaired performance on anything requiring flexibility. The reason is ${T("signal-to-noise")}: moderate norepinephrine sharpens the contrast between relevant and irrelevant inputs, while excessive norepinephrine recruits alpha-1 receptors and degrades the prefrontal processing doing the discriminating.</p>
<p>The part people miss is the second half of the original finding. The optimum depends on task difficulty, and it arrives much earlier for hard tasks. Simple, well-learned, repetitive work benefits from high arousal — the state produced by a large dose of caffeine is genuinely good for grinding through a known procedure. Complex work requiring flexible thinking peaks at much lower arousal and degrades quickly past it.</p>
<p>This resolves a common confusion. People notice that a stimulant made them productive on some days and useless on others, and look for a difference in the drug, the sleep, or the food. Often the difference is the task. The same arousal level that was ideal for clearing a backlog of simple work is well past the peak for writing something difficult.</p>`,
key:"Arousal has an optimum that depends on the task: high arousal suits simple well-learned work and impairs complex flexible work. The same state can be ideal and counterproductive on different tasks.",
q:{q:"Why might a stimulant help on one task and hurt on another the same day?",
opts:["The optimal arousal level is lower for complex tasks, so one state can be ideal for simple work and past the peak for difficult work","The drug is absorbed differently depending on the task","Arousal has no relationship to task difficulty","The second task was attempted after the drug had fully cleared"],
a:0,
why:"Yerkes-Dodson: the peak of the curve shifts with difficulty. High arousal suits simple repetitive work and degrades complex flexible work."}
});

/* ---- 5 ---- */
LESSONS.push({
id:123, branch:"ne-arousal", title:"Clearing norepinephrine",
body:`
<p>Norepinephrine is cleared much like dopamine, with one detail that explains an entire drug class.</p>
<p>${T("NET")}, the norepinephrine transporter, does most of the reuptake. ${T("monoamine oxidase")} and ${T("COMT")} break down what reuptake does not recover. So far this mirrors the dopamine branch.</p>
<p>The detail is regional. The ${T("prefrontal cortex")} has very little ${T("DAT")}, as covered earlier — but it has plenty of NET, and NET is not fussy. It clears dopamine as readily as norepinephrine. In the prefrontal cortex, a large share of dopamine clearance is actually performed by the norepinephrine transporter.</p>
<p>That has a direct consequence. A drug that blocks NET raises <em>both</em> norepinephrine and dopamine in the prefrontal cortex, while leaving dopamine in the ${T("striatum")} largely untouched, because striatal clearance runs through DAT. Atomoxetine works exactly this way, which is why it improves prefrontal function with far less abuse potential than a stimulant: the striatal, motivational circuit where dependence risk concentrates is not getting the same lift.</p>
<p>This is one of the cleanest examples in the course of regional transporter distribution producing selectivity that the receptor pharmacology alone would never predict. The same blockade does different things in different places because the local clearance machinery differs.</p>`,
key:"NET clears dopamine as well as norepinephrine in the prefrontal cortex. Blocking NET therefore raises prefrontal dopamine without raising striatal dopamine, which is why atomoxetine lacks a stimulant's abuse potential.",
q:{q:"Why does blocking NET raise prefrontal dopamine but not striatal dopamine?",
opts:["NET clears dopamine in the prefrontal cortex, which has little DAT, while the striatum clears dopamine through DAT","NET is only expressed in the prefrontal cortex","Striatal dopamine is not cleared at all","Dopamine is not present in the striatum"],
a:0,
why:"Transporter distribution differs by region. NET handles much of the prefrontal dopamine clearance, so blocking it lifts dopamine there while DAT-driven striatal clearance continues unaffected."}
});

/* ---- 6 ---- */
LESSONS.push({
id:124, branch:"ne-arousal", title:"What acts on it",
body:`
<p>The noradrenergic drugs sort cleanly into the categories this branch has built.</p>
<p><b>Reuptake blockers.</b> Atomoxetine blocks NET, raising norepinephrine throughout and dopamine in the prefrontal cortex specifically. It builds over weeks rather than working in an hour, which is both its main drawback and the reason it carries little abuse potential.</p>
<p><b>Alpha-2A agonists.</b> Guanfacine activates postsynaptic alpha-2A receptors directly, strengthening prefrontal signal-to-noise without raising norepinephrine at all. It is a different route to a similar cognitive endpoint, and because it does not increase overall adrenergic tone it lowers blood pressure rather than raising it. Clonidine is a close relative with less selectivity and more sedation.</p>
<p><b>Alpha-2 antagonists.</b> Yohimbine blocks presynaptic alpha-2 autoreceptors, removing the brake and increasing release. The predictable result is more anxiety, higher blood pressure, and a narrow margin between a noticeable effect and an unpleasant one. It is the mirror image of guanfacine and a good illustration that the same receptor family contains opposite therapeutic directions.</p>
<p><b>Beta blockers.</b> Propranolol blocks beta receptors peripherally, reducing the physical side of anxiety — racing heart, tremor, shaking hands — without much touching the cognitive side. This is why performers use it: the thought is still there, but the body stops amplifying it.</p>
<p>Four mechanisms, one transmitter, and the outcomes range from improved working memory to lowered blood pressure to reduced tremor. Which receptor, and where, decides everything.</p>`,
key:"Atomoxetine blocks reuptake, guanfacine activates alpha-2A directly, yohimbine removes the presynaptic brake, and propranolol blocks beta receptors peripherally. One transmitter, four very different outcomes.",
q:{q:"How does guanfacine improve prefrontal function differently from atomoxetine?",
opts:["It activates postsynaptic alpha-2A receptors directly rather than raising norepinephrine levels","It blocks the norepinephrine transporter more completely","It increases norepinephrine synthesis","It blocks beta receptors in the prefrontal cortex"],
a:0,
why:"Guanfacine is a direct alpha-2A agonist, so it strengthens prefrontal signal-to-noise without increasing overall adrenergic tone — which is also why it lowers blood pressure instead of raising it."}
});
