/* Nootropics — Foundations branch.
   Course-specific groundwork: what the category is, what cognition is made of,
   and the rules every later branch depends on. It applies the Foundations
   course rather than repeating it. Lesson ids start at 101 so the Foundations
   course keeps 1–72. */

Object.assign(GLOSSARY,{
  "nootropic":"A substance claimed to improve some aspect of cognition. The word is used loosely: it covers prescription stimulants, herbal extracts, and compounds with no human evidence at all.",
  "cognitive domain":"One separable part of mental performance, such as attention, working memory, or processing speed. They can move independently, so a drug can improve one and worsen another.",
  "working memory":"The ability to hold a small amount of information in mind and work with it. Holding a phone number while you find a pen uses it.",
  "executive function":"The set of processes that control other processes: planning, switching between tasks, suppressing a habit, and holding to a goal.",
  "processing speed":"How quickly simple mental operations are carried out. It is measured in fractions of a second and is one of the easiest domains to move with a stimulant.",
  "catecholamine":"The family of transmitters built from tyrosine: dopamine, norepinephrine, and epinephrine. They share a synthesis pathway, so a step that affects one often affects the others.",
  "cholinergic":"Relating to acetylcholine. A cholinergic drug increases acetylcholine signaling; an anticholinergic reduces it.",
  "neuromodulator":"A transmitter that adjusts how other signals are handled rather than carrying the message itself. Dopamine and norepinephrine mostly work this way.",
  "efflux pump":"A protein that actively pushes a substance back out of a cell or tissue. In the brain these pumps eject many drugs that would otherwise get in.",
  "P-glycoprotein":"The main efflux pump at the blood-brain barrier. It is a major reason a compound can be fat-soluble and still fail to reach the brain.",
  "inverted U":"The relationship where performance improves as a signal increases, peaks, and then declines. Most cognitive transmitter systems behave this way, so more is not better past the peak.",
  "practice effect":"The improvement that comes from having taken a test before. It can be mistaken for a drug effect if a study has no control group doing the same tests.",
  "crossover design":"A study where each person receives both the drug and the placebo at different times, so each person acts as their own comparison.",
  "washout period":"The gap between treatments in a crossover study, long enough for the first compound to clear before the second begins.",
  "responder":"A person who shows a clear effect from a compound that does little in the average participant. Averages hide responders, and individual reports overstate them.",
  "subjective measure":"An outcome based on what a person reports rather than what is measured. It is the easiest kind of outcome to move with expectation alone."
});

/* ---- 101 ---- */
LESSONS.push({
id:101, branch:"noot-found", title:"What a nootropic is",
body:`
<p>The word ${T("nootropic")} was coined in 1972 by Corneliu Giurgea, the chemist who synthesized piracetam. He meant something specific. A nootropic had to improve learning and memory, protect the brain against injury, lack the side effects of a stimulant, and have very low toxicity. By that definition almost nothing on sale today qualifies, including most of what gets sold under the name.</p>
<p>The word has since loosened to mean roughly "a substance someone takes hoping to think better." That covers prescription stimulants with decades of trial data, herbal extracts with a handful of small studies, and research chemicals with nothing but a mechanism and a forum thread. Grouping those together is the central problem with the category: the label describes an intention, not a property of the molecule.</p>
<p>This course treats "nootropic" as a loose heading and judges each compound on its own. The useful questions are always the same four. What does it do mechanistically? Does it reach the brain? What has actually been measured in people? And what does it cost you, in side effects, in ${T("tolerance")}, and in risk?</p>
<p>That last question matters more than the category suggests. A compound marketed as a gentle cognitive aid can carry a real cardiovascular load, a dependence risk, or no safety data whatsoever. The word nootropic does nothing to flag that, which is exactly why it is worth distrusting as a category.</p>`,
key:"Nootropic describes why someone takes a substance, not what the substance is. Judge each compound by mechanism, brain access, human evidence, and cost.",
q:{q:"Why is 'nootropic' a weak category to reason from?",
opts:["It describes an intended use rather than a shared property of the molecules","It only applies to prescription drugs","It was never formally defined by anyone","It refers exclusively to compounds that failed clinical trials"],
a:0,
why:"Giurgea's original definition was strict, but the word now groups compounds that share only the hope behind taking them. Mechanism, evidence, and risk differ enormously within the category."}
});

/* ---- 102 ---- */
LESSONS.push({
id:102, branch:"noot-found", title:"What cognition is made of",
body:`
<p>"Improving cognition" is not one thing, and treating it as one is where most nootropic claims fall apart. Mental performance splits into ${T("cognitive domain","domains")} that can move independently, and a compound that lifts one often leaves the others flat or pushes them down.</p>
<p>${T("working memory")} is the ability to hold a few items in mind and manipulate them. ${T("processing speed")} is how fast simple operations run. Sustained attention is the ability to stay on a task that offers nothing interesting. ${T("executive function")} covers planning, task switching, and suppressing a habit in favor of a goal. Separately from all of these sits motivation, which determines whether you start at all.</p>
<p>These dissociate in practice. A stimulant reliably improves sustained attention and processing speed while often making flexible, divergent thinking worse: you become better at grinding through a known task and worse at stepping back to ask whether it is the right task. People taking it frequently report feeling sharper while producing work that is no better, because the domain that improved was not the one the job depended on.</p>
<p>So the first question to ask about any claimed effect is: which domain, and measured how? "Feels like it helps me focus" is a ${T("subjective measure")} covering at least three separable things, and it is the easiest kind of outcome to move with expectation alone.</p>`,
key:"Cognition is several separable domains, not one quantity. A compound that improves attention may do nothing for memory and may actively impair flexible thinking.",
q:{q:"A stimulant improves someone's sustained attention but their work does not get better. What is the most likely explanation?",
opts:["The domain it improved was not the one their task depended on","Stimulants do not affect attention","They did not take enough for an effect","Attention and work quality are the same measurement"],
a:0,
why:"Domains dissociate. Improving sustained attention does nothing for a task bottlenecked on flexible or divergent thinking, which stimulants often make worse."}
});

/* ---- 103 ---- */
LESSONS.push({
id:103, branch:"noot-found", title:"Getting into the brain",
body:`
<p>Before a compound can affect cognition it has to reach the brain, and most things do not. The ${T("blood-brain barrier")} is a tight lining of the brain's blood vessels, sealed where ordinary capillaries are leaky. It is the single most common reason a mechanism that works beautifully in a dish does nothing in a person.</p>
<p>Two properties mostly decide passage. Small and ${T("lipophilic")} molecules can dissolve through the membrane directly, which is why nicotine and caffeine arrive within minutes. Large, charged, or water-loving molecules cannot, which is why most peptides are useless taken orally even when their mechanism is sound.</p>
<p>Being fat-soluble is not sufficient, though, because the barrier also pushes back. ${T("P-glycoprotein")} and related ${T("efflux pump","efflux pumps")} actively eject many compounds that have already crossed. A molecule can be the right size, dissolve through perfectly well, and still never reach a useful concentration because it is being pumped out as fast as it arrives.</p>
<p>Some compounds get around all of this by being carried. Glucose and amino acids have dedicated transporters, and a drug shaped enough like one can hitch a ride. L-DOPA is the classic case: dopamine itself cannot cross the barrier at all, but its precursor uses the amino acid transporter and is converted on the other side. That trick is why Parkinson's is treated with L-DOPA rather than with dopamine.</p>`,
key:"A sound mechanism is worthless if the compound never reaches the brain. Size, fat solubility, efflux pumps, and transporters decide that before pharmacology matters.",
q:{q:"Why is Parkinson's disease treated with L-DOPA rather than with dopamine itself?",
opts:["Dopamine cannot cross the blood-brain barrier, but L-DOPA uses an amino acid transporter and is converted inside","Dopamine is too expensive to manufacture","L-DOPA is a stronger agonist at dopamine receptors","Dopamine is broken down in the stomach and L-DOPA is not"],
a:0,
why:"Dopamine is too polar to cross. L-DOPA is shaped enough like an amino acid to be carried across by a transporter, then converted to dopamine on the other side."}
});

/* ---- 104 ---- */
LESSONS.push({
id:104, branch:"noot-found", title:"The four places a drug can act",
body:`
<p>Almost every compound in this course works at one of four points in the life of a ${T("neurotransmitter")}. Learning these four makes unfamiliar mechanisms readable, because a new drug is nearly always doing one of them to a transmitter you already know.</p>
<p><b>Synthesis.</b> A drug can change how much transmitter gets built, usually by supplying a precursor or by affecting an ${T("enzyme")} in the pathway. Alpha-GPC supplying choline for acetylcholine works here. This point is slow, limited by feedback, and generally the weakest lever.</p>
<p><b>Release.</b> A drug can force transmitter out of the ${T("vesicle","vesicles")} or increase the chance of release when the neuron fires. Amphetamine does the forceful version, reversing the transporter so dopamine pours out regardless of whether the cell is firing. This is why its effect is large and why it carries the problems it does.</p>
<p><b>Removal.</b> Once released, transmitter is cleared by ${T("reuptake")} through a ${T("transporter")} or broken down by an enzyme. Block either and the signal lasts longer. Methylphenidate blocks reuptake; selegiline blocks ${T("monoamine oxidase")}. Crucially, this only amplifies signaling that is already happening, which makes it gentler than forcing release.</p>
<p><b>The receptor.</b> A drug can bind the ${T("receptor")} directly as an ${T("agonist")}, block it as an ${T("antagonist")}, or bind elsewhere and change how the receptor responds as a ${T("positive allosteric modulator","modulator")}. Caffeine is an antagonist at adenosine receptors, which is why it removes a brake rather than pressing an accelerator.</p>`,
key:"Nearly every mechanism is synthesis, release, removal, or receptor action. Removal-blockers amplify existing signaling; release-forcers create signaling that was not there.",
q:{q:"Why is blocking reuptake generally gentler than forcing release?",
opts:["It only amplifies signaling that is already happening, rather than creating it independently of firing","It produces no effect in the synapse at all","It works on a different transmitter","Reuptake blockers cannot cross the blood-brain barrier"],
a:0,
why:"A reuptake blocker extends signals the neuron chose to send, so the brain's own patterns are preserved. Forcing release empties the cell regardless of whether it was firing."}
});

/* ---- 105 ---- */
LESSONS.push({
id:105, branch:"noot-found", title:"The transmitters that matter here",
body:`
<p>Four systems account for nearly everything in this course. Each gets its own branch later; what matters now is what each contributes, so the names stop being interchangeable.</p>
<p>${T("dopamine")} is not the pleasure chemical, despite the reputation. It tracks whether something turned out better than expected, and it drives the willingness to expend effort. Raise it and tasks feel more worth starting. This is the motivation lever, and it is also where dependence risk concentrates.</p>
<p>${T("norepinephrine")} sets arousal and signal-to-noise. More of it sharpens the difference between what you are attending to and everything else, up to a point, after which it produces the narrow, jittery, startle-prone state of being over-aroused. Most stimulants raise dopamine and norepinephrine together, which is why their benefits and their side effects arrive as a package.</p>
<p>${T("acetylcholine")} is the memory and attention transmitter in the cortex, and the one racetams and choline sources target. Its effects are less dramatic than catecholamines and the evidence for boosting it in healthy people is considerably thinner than the supplement market suggests.</p>
<p>${T("glutamate")} and ${T("GABA")} are the excitation and inhibition that everything else modulates. They are not subtle levers: drugs that move them substantially sedate you, make you anxious, or cause seizures. Most useful compounds touch them indirectly, if at all.</p>`,
key:"Dopamine drives effort, norepinephrine sets arousal and signal-to-noise, acetylcholine serves memory and attention, and glutamate and GABA are the excitation balance everything else adjusts.",
q:{q:"What does dopamine most directly contribute to cognition?",
opts:["The willingness to expend effort, and learning from outcomes better than expected","The raw speed of electrical conduction down axons","Inhibition of overactive cortical circuits","The formation of long-term memories in the hippocampus"],
a:0,
why:"Dopamine signals reward prediction error and drives effort allocation. Calling it the pleasure chemical misses what it actually tracks."}
});

/* ---- 106 ---- */
LESSONS.push({
id:106, branch:"noot-found", title:"More is not better: the inverted U",
body:`
<p>The single most useful idea in this course is that cognitive transmitter systems follow an ${T("inverted U")}. Performance rises as signaling increases, reaches a peak, and then falls. Past the peak, more of the same drug makes things worse by the same mechanism that was making them better.</p>
<p>Dopamine in the prefrontal cortex is the best-documented case. Too little and working memory is poor and tasks feel not worth starting. Too much and performance degrades into perseveration: locked onto one thing, unable to switch, which people describe as being focused on the wrong task for four hours. Both ends look like a cognitive problem and they need opposite corrections.</p>
<p>This explains an otherwise confusing observation. The same compound at the same amount can help one person noticeably and impair another, because they started at different points on the curve. Someone with low baseline dopamine signaling has room to climb; someone already near their peak has nowhere to go but over.</p>
<p>It also explains why stacking compounds that act on one system tends to disappoint. Two drugs that each nudge dopamine upward do not produce twice the benefit. If the first one got you near the peak, the second takes you over it, and the result is worse than either alone.</p>`,
key:"Transmitter systems have an optimum, not a maximum. Past the peak, more of what was helping becomes what is hurting, and two drugs on one system often overshoot.",
q:{q:"Two people take the same compound and one improves while the other gets worse. What does the inverted U explain about this?",
opts:["They started at different points on the curve, so the same increase moved one toward the peak and the other past it","One of them absorbed the compound and the other did not","The compound has no real effect in either person","The second person built tolerance faster"],
a:0,
why:"Baseline position on the curve determines the direction of the effect. The same increase helps someone with room to climb and impairs someone already near their peak."}
});

/* ---- 107 ---- */
LESSONS.push({
id:107, branch:"noot-found", title:"Why it stops working",
body:`
<p>Almost every compound that reliably changes cognition becomes less effective with repeated use. The mechanisms behind that are worth knowing, because they determine whether a break restores the effect and how long it has to be.</p>
<p>${T("downregulation")} is the cell reducing how many receptors it displays. Flooded with signal, it withdraws receptors from the surface over days, so the same amount of drug now meets fewer targets. Rebuilding them takes days to weeks, which is why a short break often fails to restore anything.</p>
<p>${T("desensitization")} is faster and shorter. The receptor is still present but temporarily stops responding, usually through ${T("phosphorylation")}. This runs on minutes to hours and is why a second dose the same day does noticeably less than the first.</p>
<p>${T("cross-tolerance")} is the one people miss. Tolerance built to one compound transfers to another that shares the mechanism, because the adaptation happened at the receptor, not to the drug. Switching from one stimulant to another does not reset anything if both arrive at the same receptors.</p>
<p>There is a quieter version of the same problem. Compounds that raise effort and motivation can shift which tasks feel worth doing, so the comparison you are making is not between your medicated and unmedicated self but between a current state and a remembered one. That is a hard thing to be objective about, which is the subject of the next lesson.</p>`,
key:"Downregulation removes receptors over days, desensitization silences them over hours, and cross-tolerance carries both to any drug sharing the mechanism.",
q:{q:"Someone switches from one stimulant to another to escape tolerance, and the new one disappoints. Why?",
opts:["Cross-tolerance: the adaptation happened at receptors both drugs act on, so switching does not reset it","The second drug was a lower quality product","Tolerance only affects the first drug a person ever takes","The new drug cannot cross the blood-brain barrier"],
a:0,
why:"Tolerance is an adaptation at the receptor, not a property of the molecule. Any compound reaching the same receptors meets the same adapted state."}
});

/* ---- 108 ---- */
LESSONS.push({
id:108, branch:"noot-found", title:"Why the claims are hard to test",
body:`
<p>Cognitive enhancement is unusually difficult to study, and knowing why will save you from most of the bad claims you will meet.</p>
<p>The ${T("placebo effect")} is large here because the main outcomes are ${T("subjective measure","subjective")}. Asking whether someone feels sharper after taking something they paid for and expect to work is close to measuring their expectations. Any study without a blinded placebo arm is reporting expectation as much as pharmacology.</p>
<p>${T("practice effect","Practice effects")} inflate results independently of that. Cognitive tests improve with repetition, so a group tested before and after will improve on the second attempt whether or not the compound did anything. Without a control group taking the same tests on the same schedule, that improvement is not attributable.</p>
<p>Then there is the ceiling. Most enhancement studies recruit young healthy adults who are already near their best on the measures used, leaving very little room to show improvement. Effects frequently appear in sleep-deprived, elderly, or impaired groups and vanish in rested healthy ones. A result in one population is not a result in another, and marketing routinely elides that.</p>
<p>Finally, averages hide ${T("responder","responders")}. A trial can show no mean effect while containing people who responded strongly, and a forum full of enthusiastic reports is the opposite error: the people who felt nothing mostly did not post. Both the null trial and the glowing thread can be accurate and neither tells you what will happen to you. The honest position for most compounds here is genuine uncertainty, and ${T("crossover design","a personal crossover")} with a ${T("washout period")} is the only thing that narrows it.</p>`,
key:"Placebo, practice effects, ceiling effects in healthy subjects, and responder variability all inflate or hide cognitive results. Blinding and a control group are the minimum for a claim to mean anything.",
q:{q:"A study tests people before and after four weeks on a compound and reports improvement. What is the most important thing missing?",
opts:["A control group taking the same tests on the same schedule, since cognitive tests improve with practice alone","A larger sample of participants","A longer treatment period","Measurement of blood levels of the compound"],
a:0,
why:"Practice effects alone produce improvement on repeated cognitive testing. Without a control group doing the same tests, the improvement cannot be attributed to the compound."}
});
