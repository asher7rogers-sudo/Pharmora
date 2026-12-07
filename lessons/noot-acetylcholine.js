/* Nootropics — Acetylcholine and memory branch.
   The transmitter behind racetams, choline supplements, and the Alzheimer's
   drugs. Also the branch where the gap between a good mechanism and good human
   evidence is widest, which is worth seeing directly. */

Object.assign(GLOSSARY,{
  "choline":"A nutrient obtained from food, mainly eggs, liver, and soy. It is the precursor to acetylcholine and also a building block of cell membranes.",
  "choline acetyltransferase":"The enzyme that joins choline to an acetyl group to make acetylcholine. Abbreviated ChAT.",
  "nucleus basalis":"A cluster of cholinergic neurons in the basal forebrain that supplies acetylcholine to most of the cortex. It degenerates early in Alzheimer's disease.",
  "medial septum":"A cholinergic nucleus that supplies the hippocampus and helps drive the theta rhythm associated with memory encoding.",
  "alpha7 receptor":"A nicotinic receptor subtype that is highly permeable to calcium and is implicated in attention and in the gating of sensory input.",
  "alpha4beta2 receptor":"The most common nicotinic receptor subtype in the brain, and the one most responsible for nicotine's reinforcing effects.",
  "M1 receptor":"The muscarinic subtype most abundant in the cortex and hippocampus, central to the role of acetylcholine in memory.",
  "citicoline":"A choline donor that also supplies cytidine, used as a precursor for both acetylcholine and membrane phospholipids.",
  "cholinesterase inhibitor":"A drug that blocks acetylcholinesterase, so released acetylcholine persists longer in the synapse.",
  "anticholinergic burden":"The combined blocking effect on muscarinic receptors from all the drugs a person takes. It accumulates across unrelated prescriptions.",
  "theta rhythm":"A 4-8 Hz oscillation in the hippocampus associated with memory encoding and spatial navigation.",
  "TMAO":"Trimethylamine N-oxide, a compound produced when gut bacteria metabolize choline and carnitine. Elevated levels are associated with cardiovascular risk."
});

/* ---- 1 ---- */
LESSONS.push({
id:128, branch:"ach-memory", title:"Built in one step, destroyed in microseconds",
body:`
<p>${T("acetylcholine")} is simpler to make than the monoamines. One enzyme, ${T("choline acetyltransferase")}, joins ${T("choline")} to an acetyl group. There is no multi-step chain and no equivalent of tyrosine hydroxylase holding the pace.</p>
<p>The interesting constraint is at the other end. ${T("acetylcholinesterase")} is among the fastest enzymes known, capable of processing thousands of molecules per second per enzyme. Acetylcholine released into a synapse is gone in well under a millisecond.</p>
<p>That speed changes the pharmacology completely. The monoamines are cleared mostly by ${T("reuptake")}, so blocking a transporter is the obvious lever. Acetylcholine has no reuptake transporter for the transmitter itself — only one that recovers choline after the molecule has already been destroyed. There is nothing to block that would extend the signal, except the enzyme.</p>
<p>So the entire category of acetylcholine drugs splits in two: supply more precursor, or inhibit the enzyme. Those are the only levers, and the rest of this branch is largely about how well each one works. The answer for the first is "less than advertised," and the answer for the second is "genuinely, in a specific disease, modestly."</p>`,
key:"Acetylcholine is made in one step and destroyed in under a millisecond by an exceptionally fast enzyme. With no reuptake of the transmitter, the only levers are precursor supply and enzyme inhibition.",
q:{q:"Why is there no acetylcholine reuptake inhibitor equivalent to an SSRI?",
opts:["Acetylcholine is destroyed by an enzyme in the synapse rather than being recovered by a transporter","Acetylcholine is not cleared from the synapse at all","Its transporter is identical to SERT and already blocked","Acetylcholine diffuses away too quickly for any drug to matter"],
a:0,
why:"Acetylcholinesterase destroys the molecule almost instantly. The only transporter recovers choline afterwards, so there is no reuptake step to block."}
});

/* ---- 2 ---- */
LESSONS.push({
id:129, branch:"ach-memory", title:"Where it comes from",
body:`
<p>Like norepinephrine, cortical acetylcholine comes from a small number of neurons with very wide projections. Two sources matter for cognition.</p>
<p>The ${T("nucleus basalis")} in the basal forebrain supplies most of the cortex. The ${T("medial septum")} supplies the hippocampus and helps generate the ${T("theta rhythm")}, the oscillation that accompanies memory encoding and spatial navigation.</p>
<p>The nucleus basalis matters historically. It degenerates early and severely in Alzheimer's disease, and the loss correlates with the degree of cognitive impairment. That observation produced the cholinergic hypothesis of Alzheimer's in the 1970s, and every approved Alzheimer's drug for the following three decades came from it.</p>
<p>The hypothesis was correct about the correlation and wrong about what followed from it. Restoring acetylcholine produces a real but modest symptomatic improvement, and does not slow the underlying disease at all. The cholinergic loss turned out to be one consequence of the pathology rather than its driver.</p>
<p>That is worth sitting with, because the same reasoning error shows up constantly in the nootropics world. A transmitter is low in a condition, so raising it should fix the condition. Sometimes the low level is the cause; often it is a downstream symptom, and correcting it treats the readout rather than the problem.</p>`,
key:"Cortical acetylcholine comes from the nucleus basalis, which degenerates in Alzheimer's. Restoring it helps symptoms without slowing the disease, because the loss was a consequence rather than the cause.",
q:{q:"What does the limited success of cholinergic drugs in Alzheimer's demonstrate?",
opts:["A transmitter deficit can be a consequence of pathology rather than its cause, so correcting it treats the readout","Acetylcholine plays no role in memory","The drugs never reached the brain","Alzheimer's does not involve the nucleus basalis"],
a:0,
why:"The correlation between cholinergic loss and impairment was real, but restoring acetylcholine gives only symptomatic benefit. The deficit was downstream of the actual pathology."}
});

/* ---- 3 ---- */
LESSONS.push({
id:130, branch:"ach-memory", title:"Nicotinic receptors",
body:`
<p>Acetylcholine acts at two receptor families named for the drugs that first distinguished them. ${T("nicotinic receptor","Nicotinic receptors")} are ${T("ionotropic")} — the receptor is itself an ion channel, so binding opens a pore directly and the response is immediate.</p>
<p>${T("alpha4beta2 receptor","Alpha4beta2")} is the most common subtype in the brain and carries most of nicotine's reinforcing effect. ${T("alpha7 receptor","Alpha7")} is notably permeable to ${T("calcium")}, which lets it trigger ${T("signaling pathway","signaling cascades")} rather than only passing current, and it is implicated in attention and sensory gating.</p>
<p>Nicotinic receptors have a property worth understanding: they ${T("desensitization","desensitize")} rapidly. Sustained exposure drives them into a closed state that does not respond even with ligand bound. So continuous nicotine exposure produces, paradoxically, a partly blocked receptor population.</p>
<p>This explains the shape of nicotine dependence. Chronic use desensitizes receptors and the brain ${T("upregulation","upregulates")} their number in compensation. During a break the receptors recover sensitivity while still being unusually numerous, which is a hypersensitive state — and a large part of why craving spikes after several hours without.</p>
<p>It also explains why nicotine's acute cognitive effects are real but modest and fade fast, while its dependence liability is severe. The receptor adapts quickly in a direction that drives further use, independently of whether the cognitive effect is still there.</p>`,
key:"Nicotinic receptors are ion channels that desensitize quickly, prompting upregulation. That adaptation drives dependence even as the cognitive effect fades.",
q:{q:"Why does craving spike several hours after the last nicotine exposure?",
opts:["Receptors recover sensitivity while still upregulated in number, producing a hypersensitive state","Nicotine is still rising in the blood at that point","The receptors are permanently destroyed by each exposure","Acetylcholine synthesis stops entirely during a break"],
a:0,
why:"Chronic exposure desensitizes receptors and the brain compensates by making more. When they resensitize during a gap, the enlarged population is unusually responsive."}
});

/* ---- 4 ---- */
LESSONS.push({
id:131, branch:"ach-memory", title:"Muscarinic receptors",
body:`
<p>${T("muscarinic receptor","Muscarinic receptors")} are ${T("metabotropic")}: slower, longer-lasting, working through G proteins rather than opening a channel. There are five, M1 through M5, and they carry most of acetylcholine's cognitive effects.</p>
<p>${T("M1 receptor")} is the most abundant in the cortex and hippocampus and the one most tied to memory. M2 often acts as an ${T("autoreceptor")}, reducing further release. M3 handles most peripheral effects — glands, smooth muscle, the gut.</p>
<p>The clinically important fact is that a great many drugs block muscarinic receptors as an unintended side effect. Older antihistamines, tricyclic antidepressants, some bladder medications, and several antipsychotics are all ${T("anticholinergic")} to varying degrees. None of them are prescribed for that property.</p>
<p>Blocking M1 and M3 produces a recognizable cluster: dry mouth, blurred vision, constipation, urinary retention, confusion, and memory impairment. The confusion and memory effects are strongest in older adults, whose cholinergic reserve is already lower.</p>
<p>Scopolamine, a muscarinic antagonist, produces memory impairment reliably enough in healthy volunteers that it is used as an experimental model of amnesia. That is about as direct a demonstration as pharmacology offers that muscarinic signaling is required for normal memory formation — and it makes the point that blocking this system does measurable damage even if boosting it does less good than hoped.</p>`,
key:"Muscarinic receptors carry acetylcholine's cognitive effects, and M1 is central to memory. Many unrelated drugs block them accidentally, producing confusion and memory impairment.",
q:{q:"Why is scopolamine used as an experimental model of amnesia?",
opts:["Blocking muscarinic receptors reliably impairs memory formation in healthy volunteers","It destroys the hippocampus permanently","It is the only drug that crosses the blood-brain barrier","It blocks nicotinic receptors specifically"],
a:0,
why:"Muscarinic blockade produces consistent, reversible memory impairment, which is direct evidence that muscarinic signaling is required for normal encoding."}
});

/* ---- 5 ---- */
LESSONS.push({
id:132, branch:"ach-memory", title:"Encoding against consolidation",
body:`
<p>Acetylcholine does not simply improve memory. It switches the hippocampus between two incompatible modes, and understanding that is more useful than any supplement in this branch.</p>
<p>When acetylcholine is high, the hippocampus favors <em>encoding</em>: new sensory input dominates, and the internal connections that would replay stored patterns are suppressed. The system is biased toward taking information in. When acetylcholine is low, that suppression lifts and the hippocampus favors <em>consolidation</em>: replaying what was recently encoded and transferring it to the cortex for long-term storage.</p>
<p>These cannot run at once, which is the point. A system that was simultaneously writing new information and replaying old information would interfere with itself. Acetylcholine is the switch that keeps them separate.</p>
<p>The timing follows naturally. Acetylcholine is high during waking and during REM sleep, and drops to its lowest during slow-wave sleep — exactly when consolidation and hippocampal replay occur.</p>
<p>So the common framing of acetylcholine as the memory transmitter, where more is better, has the mechanism backwards. Raising it around the clock would bias toward encoding at the expense of consolidation. Memory needs both phases, and the low-acetylcholine phase is not a deficiency to be corrected. This is the ${T("inverted U")} from Foundations appearing as a timing problem rather than a dose problem.</p>`,
key:"High acetylcholine favors encoding and suppresses replay; low acetylcholine during slow-wave sleep allows consolidation. Both are required, so permanently raising it is not an improvement.",
q:{q:"Why is acetylcholine lowest during slow-wave sleep?",
opts:["Low acetylcholine allows hippocampal replay and consolidation, which encoding would interfere with","The brain stops producing it when unconscious","Acetylcholine is only needed for muscle movement","It is destroyed faster at night by increased enzyme activity"],
a:0,
why:"High acetylcholine biases the hippocampus toward encoding new input and suppresses replay. Consolidation requires the opposite state, which is why the two are separated in time."}
});

/* ---- 6 ---- */
LESSONS.push({
id:133, branch:"ach-memory", title:"Does supplying choline help?",
body:`
<p>The reasoning behind choline supplements is straightforward: acetylcholine is made from choline, so more choline should mean more acetylcholine. The question is whether supply is actually the constraint.</p>
<p>Mostly it is not. Choline acetyltransferase is not normally saturated in the way tyrosine hydroxylase is, but neither is it usually starved. Dietary choline deficiency is real and matters, and most people in developed countries fall somewhere below the recommended intake — but below the recommendation is not the same as limiting acetylcholine synthesis in the brain.</p>
<p>The forms differ in how well they get there. Choline bitartrate is cheap and raises blood choline but crosses the ${T("blood-brain barrier")} poorly. Alpha-GPC and ${T("citicoline")} cross considerably better, which is why they dominate the nootropic market and cost more. Citicoline also supplies cytidine, used in membrane phospholipid synthesis, which is a separate mechanism from acetylcholine entirely.</p>
<p>The human evidence for cognitive benefit in healthy people is weak. Studies in cognitively impaired or elderly populations show more, consistent with the ceiling effect from Foundations: there is room to improve when something is actually low.</p>
<p>There is also a reason not to take large amounts indefinitely. Gut bacteria convert choline to ${T("TMAO")}, which is associated with cardiovascular risk in observational work. The association is not proven causal and the picture is unsettled — but it is a real consideration against taking high doses of something whose cognitive benefit in healthy people is unestablished.</p>`,
key:"Choline supply rarely limits acetylcholine synthesis in healthy people. Alpha-GPC and citicoline reach the brain better than bitartrate, but evidence of benefit sits mainly in impaired populations.",
q:{q:"Why does choline bitartrate underperform alpha-GPC as a nootropic?",
opts:["It raises blood choline but crosses the blood-brain barrier poorly","It is not actually a source of choline","It is destroyed by stomach acid","It blocks choline acetyltransferase"],
a:0,
why:"Getting choline into the blood is not the same as getting it into the brain. Alpha-GPC and citicoline cross the barrier considerably better."}
});

/* ---- 7 ---- */
LESSONS.push({
id:134, branch:"ach-memory", title:"Blocking the enzyme",
body:`
<p>The other lever is ${T("cholinesterase inhibitor","inhibiting acetylcholinesterase")} so released acetylcholine persists. This is the only approach in this branch with solid trial evidence behind it, and the evidence is narrower than people assume.</p>
<p>Donepezil, rivastigmine, and galantamine are approved for Alzheimer's disease. They produce a measurable improvement in cognitive scores and in daily function, roughly equivalent to turning the clock back six to twelve months. They do not slow the disease. When stopped, the benefit is lost promptly.</p>
<p>In cognitively healthy people the picture is different. Studies are small and results are inconsistent, with gastrointestinal side effects common enough to limit use. Raising acetylcholine indefinitely in a system that is working normally runs into the inverted U and the encoding-consolidation switch from two lessons ago. There is no reason to expect a clean benefit and some reason to expect disruption of sleep-dependent consolidation.</p>
<p>Huperzine A, sold as a supplement, is a potent and long-acting cholinesterase inhibitor. The regulatory classification is a labelling artifact rather than a statement about its pharmacology: it is a strong drug sold without the oversight a strong drug would normally attract, and its long duration makes the consolidation concern more pointed, not less.</p>
<p>The honest summary for this branch is that the mechanism is well established, the clinical benefit exists in a specific disease, and the enhancement case in healthy people is weak. That gap between mechanistic plausibility and demonstrated benefit is the normal state of affairs in nootropics, not an exception.</p>`,
key:"Cholinesterase inhibitors give real symptomatic benefit in Alzheimer's without slowing it, and show little in healthy people. Huperzine A is a potent one sold as a supplement.",
q:{q:"What do cholinesterase inhibitors achieve in Alzheimer's disease?",
opts:["A real symptomatic improvement without slowing the underlying disease","A cure when started early enough","Permanent regrowth of cholinergic neurons","Nothing measurable in any population"],
a:0,
why:"They improve cognitive scores and daily function by roughly six to twelve months' worth, and the benefit is lost on stopping. The pathology continues regardless."}
});

/* ---- 8 ---- */
LESSONS.push({
id:135, branch:"ach-memory", title:"The burden nobody counts",
body:`
<p>The most practically important fact in this branch is not about enhancement. It is that a great many ordinary drugs block muscarinic receptors, and their effects add up.</p>
<p>${T("anticholinergic burden","Anticholinergic burden")} is the combined muscarinic blockade from everything a person takes. Diphenhydramine, the common sleep aid and older antihistamine, is strongly anticholinergic. So are many tricyclic antidepressants, bladder antispasmodics, some antipsychotics, and certain muscle relaxants. Each may be modest alone; three together are not.</p>
<p>In older adults the burden is associated with confusion, falls, and measurable cognitive impairment. Several large observational studies have found an association between sustained high anticholinergic burden and later dementia risk. Those are observational, so causation is not established and confounding by indication is a genuine problem — people take these drugs for reasons that may themselves relate to risk. The association has nonetheless been consistent enough across studies to change prescribing guidance.</p>
<p>The reason it belongs in this branch is the asymmetry. Boosting acetylcholine in a healthy brain has weak evidence behind it. Blocking it has clear, replicated, dose-related harms. The cholinergic system is easier to damage than to improve, which is the general pattern for well-regulated systems.</p>
<p>It also makes a practical point worth carrying out of the nootropics course entirely: the largest available cognitive gain for many people is not adding a compound but noticing one they are already taking. A nightly antihistamine for sleep is doing more to their memory than most of the supplements in this course would.</p>`,
key:"Many common drugs block muscarinic receptors and the burden accumulates, with consistent associations to impairment and dementia risk. The system is easier to damage than to improve.",
q:{q:"What is the asymmetry this lesson points to?",
opts:["Boosting acetylcholine in healthy people has weak evidence, while blocking it has clear replicated harms","Blocking acetylcholine improves memory in older adults","Only prescription drugs carry anticholinergic effects","Anticholinergic effects are limited to the gut"],
a:0,
why:"Well-regulated systems are generally easier to disrupt than to enhance. The evidence for harm from blockade is far stronger than the evidence for benefit from boosting."}
});
