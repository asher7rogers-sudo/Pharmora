/* Nootropics — Glutamate, GABA, and the excitation balance branch.
   The fast signaling everything else modulates. This is where memory is
   physically made, and where drugs are least subtle: the margin between effect
   and harm is narrower here than anywhere else in the course. */

Object.assign(GLOSSARY,{
  "AMPA receptor":"The glutamate receptor that carries ordinary fast excitatory signaling. It opens immediately on binding and closes quickly.",
  "NMDA receptor":"A glutamate receptor that opens only when the cell is already depolarized and glutamate is present. This dual requirement makes it a coincidence detector, and it is central to learning.",
  "magnesium block":"A magnesium ion sitting inside the resting NMDA receptor channel, physically plugging it until depolarization expels it.",
  "coincidence detector":"Something that responds only when two conditions occur together. The NMDA receptor detects simultaneous presynaptic release and postsynaptic activity.",
  "GABA-A receptor":"An ionotropic GABA receptor that is a chloride channel. Opening it makes the neuron harder to fire, and it carries several separate drug binding sites.",
  "GABA-B receptor":"A metabotropic GABA receptor producing slower, longer-lasting inhibition than GABA-A.",
  "chloride":"A negatively charged ion. Letting it into a neuron makes the interior more negative, moving the cell away from firing.",
  "benzodiazepine":"A drug class that binds its own site on the GABA-A receptor and increases the effect of GABA, without activating the receptor on its own.",
  "neurosteroid":"A steroid made in or acting on the brain that modulates GABA-A receptors. Allopregnanolone, a progesterone metabolite, is the main example.",
  "uncompetitive antagonist":"A blocker that can only act on a receptor that is already open, so it preferentially blocks overactive receptors and spares normal signaling.",
  "memantine":"An uncompetitive NMDA antagonist used in Alzheimer's disease, tolerated because it blocks excessive activation while leaving normal transmission largely intact.",
  "glutamate-glutamine cycle":"The process by which astrocytes take up released glutamate, convert it to glutamine, and return it to neurons for reuse.",
  "excitation-inhibition balance":"The ratio of excitatory to inhibitory activity in a circuit. Too far either way produces seizure or sedation, so the brain defends it tightly."
});

/* ---- 1 ---- */
LESSONS.push({
id:136, branch:"exc-inhib", title:"The actual signal",
body:`
<p>Everything covered so far in this course has been ${T("neuromodulator","modulation")}. Dopamine, norepinephrine, serotonin, and acetylcholine adjust how signals are handled. ${T("glutamate")} and ${T("GABA")} <em>are</em> the signals.</p>
<p>Roughly eighty percent of synapses in the brain are glutamatergic and most of the rest are GABAergic. The monoamine systems that occupy most of this course are, numerically, a rounding error sitting on top — thousands of neurons adjusting the behavior of billions.</p>
<p>These two work on a different timescale. Glutamate and GABA signal through ${T("ionotropic")} receptors that open in under a millisecond, carrying information at the speed thought requires. ${T("metabotropic")} modulation runs hundreds of times slower.</p>
<p>Glutamate is cleared by astrocytes rather than by the neuron, through the ${T("glutamate-glutamine cycle")}: astrocytes take it up, convert it to glutamine, and hand it back for reuse. This matters because it means glutamate clearance depends on glial health, not just neuronal function.</p>
<p>One consequence should be stated plainly at the start of this branch. Because these systems carry the actual signal rather than adjusting it, drugs that move them substantially do not produce subtle cognitive changes. They sedate you, make you anxious, or cause seizures. The useful compounds here are the ones that modulate gently, and the margin for error is much narrower than anywhere else in this course.</p>`,
key:"Glutamate and GABA carry the brain's actual fast signaling; the monoamines only modulate it. Moving them substantially produces sedation or seizure, not subtle cognitive change.",
q:{q:"Why are drugs acting on glutamate and GABA generally blunter than monoamine drugs?",
opts:["These systems carry the signal itself rather than modulating it, so large changes disrupt function broadly","They cannot cross the blood-brain barrier","They are only present in the spinal cord","Their receptors are metabotropic and therefore slower"],
a:0,
why:"Modulating a system that adjusts signaling allows fine changes. Moving the signaling itself changes everything downstream at once."}
});

/* ---- 2 ---- */
LESSONS.push({
id:137, branch:"exc-inhib", title:"AMPA and NMDA",
body:`
<p>Glutamate acts at two main ionotropic receptors, and the difference between them is the most elegant mechanism in this course.</p>
<p>${T("AMPA receptor","AMPA receptors")} do the ordinary work. Glutamate binds, the channel opens, sodium enters, the cell depolarizes. Fast, simple, and responsible for routine excitatory transmission.</p>
<p>${T("NMDA receptor","NMDA receptors")} have an extra condition. At rest, a magnesium ion sits inside the channel and plugs it — the ${T("magnesium block")}. Glutamate binding is not enough to open it, because the plug is still there. The magnesium is only expelled when the cell is already ${T("depolarization","depolarized")}.</p>
<p>So the NMDA receptor opens only when two things happen together: the presynaptic neuron released glutamate, and the postsynaptic neuron was already active. That makes it a ${T("coincidence detector")} — a molecular device for registering that two events occurred at the same time.</p>
<p>That is the physical basis of the oldest idea in learning theory, that neurons firing together strengthen their connection. It is not a metaphor. There is a magnesium ion in a channel implementing it, and when the receptor opens it admits ${T("calcium")}, which triggers the changes covered in the next lesson.</p>`,
key:"AMPA receptors carry routine excitation. NMDA receptors need both glutamate and existing depolarization to expel a magnesium plug, making them coincidence detectors and the physical basis of associative learning.",
q:{q:"Why does the NMDA receptor require the cell to already be depolarized?",
opts:["A magnesium ion plugs the channel at rest and is only expelled by depolarization","Glutamate cannot bind to a resting cell","The receptor is not expressed until the cell fires","Depolarization is required to synthesize the receptor"],
a:0,
why:"The magnesium block means glutamate binding alone is insufficient. Requiring both conditions is what makes the receptor a coincidence detector."}
});

/* ---- 3 ---- */
LESSONS.push({
id:138, branch:"exc-inhib", title:"How a memory is physically made",
body:`
<p>${T("long-term potentiation","Long-term potentiation")} is the lasting strengthening of a synapse after it has been strongly activated, and it is the best-understood cellular model of memory formation.</p>
<p>The sequence runs from the previous lesson. Strong activation depolarizes the postsynaptic cell, the ${T("magnesium block")} is expelled, NMDA receptors open, and ${T("calcium")} floods in. Calcium is the trigger: it activates ${T("kinase","kinases")}, which ${T("phosphorylation","phosphorylate")} existing AMPA receptors to make them more conductive and drive additional AMPA receptors into the membrane.</p>
<p>The synapse now responds more strongly to the same glutamate release. That is the change, and it is physical — more receptors, working better, at that particular connection.</p>
<p>Sustaining it beyond a few hours requires ${T("gene expression")} and new protein synthesis, which is why anything disrupting protein synthesis in that window blocks long-term memory while leaving short-term memory intact. The time window is also why consolidation during sleep matters, and why the encoding-consolidation switch in the acetylcholine branch is not an academic point.</p>
<p>This is also the honest context for cognitive enhancement claims. LTP depends on precisely timed calcium signals at specific synapses. A compound that raises calcium or glutamate broadly does not produce better learning — it produces noise at every synapse at once, which is the opposite of the selectivity learning requires. Specificity is the whole mechanism.</p>`,
key:"LTP runs from NMDA-mediated calcium entry to more and better AMPA receptors at that synapse. It depends on precise timing and location, so raising glutamate broadly cannot improve learning.",
q:{q:"Why can't broadly raising glutamate improve learning?",
opts:["LTP depends on precisely timed signals at specific synapses, so a broad increase produces noise everywhere instead of selective strengthening","Glutamate is not involved in learning","More glutamate always causes immediate seizures","AMPA receptors cannot be added to a membrane"],
a:0,
why:"Learning strengthens particular connections. A global increase removes the specificity that made the signal meaningful."}
});

/* ---- 4 ---- */
LESSONS.push({
id:139, branch:"exc-inhib", title:"When excitation kills",
body:`
<p>The same calcium entry that forms memories destroys neurons when it goes too far. ${T("excitotoxicity")} is the name for it, and it is why the brain defends its excitation levels so tightly.</p>
<p>Excessive glutamate signaling admits far more calcium than the cell can buffer. High calcium activates proteases that digest cellular structure, damages mitochondria, and generates free radicals. The neuron destroys itself using machinery that exists for normal signaling.</p>
<p>This is the mechanism behind much of the damage in stroke, traumatic brain injury, and status epilepticus. In stroke, failing energy supply means neurons cannot maintain their gradients, glutamate leaks out and cannot be cleared, and the surrounding tissue is killed by excitation rather than directly by the loss of blood flow.</p>
<p>It also sets a hard ceiling on glutamatergic enhancement. A drug that meaningfully increases glutamate signaling moves toward seizure and excitotoxicity, and the gap between a noticeable cognitive effect and a dangerous one is small. This is not a theoretical concern: several compounds marketed historically as cognitive enhancers were abandoned for exactly this reason.</p>
<p>Which is why the compounds that survive in this space are weak modulators rather than agonists, and why that weakness is a design feature rather than a shortcoming.</p>`,
key:"Excess glutamate admits calcium beyond what a neuron can buffer, triggering self-destruction. This caps how far glutamatergic enhancement can go, which is why surviving compounds are weak modulators.",
q:{q:"Why does excitotoxicity limit glutamatergic cognitive enhancement?",
opts:["Meaningfully raising glutamate signaling moves toward seizure and neuronal death, with little margin","Glutamate drugs cannot reach the brain","Excitotoxicity only occurs after a stroke","Glutamate has no role in cognition"],
a:0,
why:"The gap between a noticeable effect and a dangerous one is narrow, because the same calcium entry that strengthens synapses destroys neurons at higher levels."}
});

/* ---- 5 ---- */
LESSONS.push({
id:140, branch:"exc-inhib", title:"GABA-A, the most drugged receptor there is",
body:`
<p>${T("GABA-A receptor","GABA-A receptors")} are ${T("ionotropic")} ${T("chloride")} channels. GABA binds, chloride enters, the interior becomes more negative, and the neuron moves further from ${T("threshold")}. Fast, direct inhibition.</p>
<p>What makes GABA-A remarkable is that it carries several distinct binding sites besides GABA's own. ${T("benzodiazepine","Benzodiazepines")} bind one. Barbiturates bind another. Alcohol, ${T("neurosteroid","neurosteroids")} such as allopregnanolone, and many general anesthetics each act at their own sites. More clinically used drugs converge on this one receptor than on any other in the brain.</p>
<p>Benzodiazepines are ${T("positive allosteric modulator","positive allosteric modulators")}: they do not open the channel themselves, they increase the effect of GABA when GABA is present. That is a genuine safety property. A benzodiazepine alone cannot drive inhibition past what the brain's own GABA release supports, which is why overdose on a benzodiazepine by itself is rarely fatal.</p>
<p>Barbiturates, by contrast, can open the channel directly at higher concentrations. There is no ceiling set by endogenous GABA, which is precisely why they were largely abandoned once benzodiazepines existed.</p>
<p>And it explains the most dangerous interaction in this area. Combining a benzodiazepine with alcohol, or with a barbiturate, puts two different modulators on the same receptor at once. The effects do not add, they multiply, and respiratory depression is the result. This is a mechanistic prediction rather than a statistical observation, which makes it reliable.</p>`,
key:"GABA-A is a chloride channel with multiple drug sites. Benzodiazepines only amplify existing GABA, which caps their effect alone, and combining them with alcohol or barbiturates removes that ceiling.",
q:{q:"Why is a benzodiazepine alone rarely fatal in overdose while the combination with alcohol is dangerous?",
opts:["Benzodiazepines only amplify GABA that is already present, but a second modulator at another site removes that ceiling","Benzodiazepines are not absorbed in large amounts","Alcohol prevents the benzodiazepine from being metabolized","Benzodiazepines do not reach the brain without alcohol"],
a:0,
why:"A positive allosteric modulator is limited by endogenous GABA. Adding a drug acting at a different site on the same receptor removes that limit, and the effects multiply."}
});

/* ---- 6 ---- */
LESSONS.push({
id:141, branch:"exc-inhib", title:"GABA-B and why GABA supplements fail",
body:`
<p>${T("GABA-B receptor","GABA-B receptors")} are ${T("metabotropic")}, producing slower and longer-lasting inhibition through G proteins rather than by opening a channel directly. They sit both pre- and postsynaptically and are harder to target cleanly.</p>
<p>Baclofen is a GABA-B agonist used for spasticity. GHB acts here too. The characteristic profile is heavy sedation with a narrow margin and, with sustained use, a withdrawal syndrome that is genuinely dangerous — more so than most people expect from something framed as a relaxant.</p>
<p>Which brings up the supplement sold simply as "GABA." It does not work, and the reason is the ${T("blood-brain barrier")}. GABA is small but highly polar, and it does not meaningfully cross. Swallowing GABA raises GABA in your blood and leaves your brain essentially unchanged.</p>
<p>Reported effects are a mix of placebo and genuine peripheral action — there are GABA receptors in the enteric nervous system, so a feeling of calm is not necessarily imagined, it is just not happening where people assume.</p>
<p>This is the cleanest example in the course of why the Foundations lesson on brain access comes before the pharmacology. GABA's mechanism is perfectly real and completely irrelevant if the molecule never arrives. Any claim of the form "X is made of Y, so take Y" has to clear that hurdle first, and a surprising number of supplements never do.</p>`,
key:"GABA-B produces slow inhibition and its agonists are heavily sedating. Oral GABA does not cross the blood-brain barrier, so the supplement cannot work by its stated mechanism.",
q:{q:"Why does an oral GABA supplement not raise brain GABA?",
opts:["GABA is too polar to cross the blood-brain barrier in meaningful amounts","GABA is destroyed by stomach acid","GABA has no receptors in the brain","GABA is converted to glutamate during absorption"],
a:0,
why:"The mechanism is real but the molecule never arrives. Brain access has to be established before a precursor argument means anything."}
});

/* ---- 7 ---- */
LESSONS.push({
id:142, branch:"exc-inhib", title:"The balance itself",
body:`
<p>The ${T("excitation-inhibition balance")} is the ratio of excitatory to inhibitory activity in a circuit, and the brain defends it with considerable determination.</p>
<p>Push too far toward excitation and you get anxiety, insomnia, and eventually seizure. Push too far toward inhibition and you get sedation, cognitive slowing, and eventually respiratory depression. Normal function occupies a narrow band between.</p>
<p>What makes this hard to manipulate usefully is that the brain adapts to restore the ratio. Sustained GABA-A enhancement from a benzodiazepine leads to receptor ${T("downregulation","downregulation")} and reduced GABA sensitivity — the brain compensating for imposed inhibition. The drug now does less, which is ${T("tolerance")}.</p>
<p>Stop abruptly and the compensation is exposed with nothing opposing it. The system is now biased toward excitation, which is why benzodiazepine and alcohol withdrawal cause seizures and why both can kill, while opioid withdrawal, which is far more unpleasant, generally does not. Different systems, different consequences for the same pattern of adaptation.</p>
<p>The lesson generalizes to everything in this course. Any sustained push against a defended set point provokes an opposing adaptation, and the adaptation is revealed whenever the push stops. Tolerance and withdrawal are not separate phenomena; they are one adaptation, seen while the drug is present and after it is gone.</p>`,
key:"The brain defends its excitation-inhibition ratio by adapting against sustained drug effects. Tolerance and withdrawal are the same adaptation seen with and without the drug.",
q:{q:"Why can benzodiazepine withdrawal cause seizures when opioid withdrawal generally does not?",
opts:["The brain compensated for imposed inhibition, so removing the drug leaves the system biased toward excitation","Benzodiazepines are chemically more toxic","Opioids do not produce tolerance","Benzodiazepines destroy GABA neurons permanently"],
a:0,
why:"Compensation for sustained GABA-A enhancement reduces inhibitory capacity. Removing the drug exposes that shift with nothing opposing it, pushing the balance toward seizure."}
});

/* ---- 8 ---- */
LESSONS.push({
id:143, branch:"exc-inhib", title:"What actually acts here",
body:`
<p>Given the constraints this branch has established, the compounds that survive in cognitive use are weak and indirect ones. That is not a coincidence.</p>
<p><b>Racetams.</b> Piracetam and relatives are described as ${T("positive allosteric modulator","positive allosteric modulators")} at AMPA receptors, among other proposed mechanisms. The modulation is weak, which given the excitotoxicity ceiling is the only way such a compound could be tolerable. Human evidence in healthy adults is thin and inconsistent, and the clearest findings sit in cognitive impairment rather than enhancement.</p>
<p><b>Noopept.</b> Often grouped with racetams despite a different structure. Proposed mechanisms include modulation of AMPA signaling and effects on neurotrophic factors. The human evidence base is small and dominated by Russian-language work that has not been widely replicated.</p>
<p><b>${T("memantine")}.</b> An ${T("uncompetitive antagonist")} at NMDA receptors, approved for Alzheimer's. Its tolerability comes from an elegant property: it only blocks channels that are already open, so it preferentially suppresses pathological overactivation while leaving normal transmission largely intact. A conventional NMDA blocker would be an anesthetic.</p>
<p><b>Magnesium.</b> Involved in the magnesium block itself, and genuine deficiency has real consequences. Whether supplementing above adequacy does anything cognitive is unestablished, and the forms marketed for brain penetration rest on limited human data.</p>
<p>The pattern across this branch is consistent. Where a compound works at all here, it works gently and selectively, because this system does not tolerate being pushed. The drugs that move it hard are anesthetics, anticonvulsants, and sedatives — all useful, none of them cognitive enhancers.</p>`,
key:"Compounds that work here are weak modulators by necessity. Memantine's selectivity comes from blocking only already-open channels, and anything moving this system hard becomes an anesthetic or sedative.",
q:{q:"Why is memantine tolerable when NMDA blockade is usually anesthetic?",
opts:["It only blocks channels that are already open, so it suppresses overactivation while sparing normal transmission","It does not actually reach NMDA receptors","It is given at amounts too low to have any effect","It blocks AMPA receptors instead"],
a:0,
why:"Uncompetitive antagonism requires the channel to be open first. That makes the block selective for excessive activity rather than blanket suppression of glutamate signaling."}
});
