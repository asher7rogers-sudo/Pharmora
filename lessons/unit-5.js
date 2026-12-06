/* Unit 5 lessons: Major neurotransmitters. Replace this whole file when its lessons change. */

Object.assign(GLOSSARY,{
  "nigrostriatal pathway":"The dopamine pathway from the substantia nigra to the striatum. It is central to controlling movement and is the pathway lost in Parkinson's disease.",
  "mesolimbic pathway":"The dopamine pathway from the ventral tegmental area to the nucleus accumbens. It is central to motivation and reward.",
  "mesocortical pathway":"The dopamine pathway from the ventral tegmental area to the prefrontal cortex, involved in attention, planning, and decision-making.",
  "reward prediction error":"The difference between the reward expected and the reward received. Dopamine neurons signal this difference, which drives learning.",
  "raphe nuclei":"Clusters of neurons in the brainstem that make most of the brain's serotonin.",
  "locus coeruleus":"A small brainstem nucleus that makes most of the brain's norepinephrine and drives alertness.",
  "sympathetic nervous system":"The branch of the autonomic nervous system that prepares the body for action, the fight-or-flight response.",
  "parasympathetic nervous system":"The branch of the autonomic nervous system that handles rest and digestion, largely using acetylcholine.",
  "adrenergic receptor":"A receptor for norepinephrine and epinephrine. The main types are alpha-1, alpha-2, beta-1, and beta-2.",
  "nicotinic receptor":"An ionotropic acetylcholine receptor, found at muscles, in autonomic ganglia, and in the brain. Nicotine activates it.",
  "muscarinic receptor":"A metabotropic acetylcholine receptor with five subtypes, found in the brain and in organs controlled by the parasympathetic system.",
  "neuromuscular junction":"The synapse where a motor neuron signals a muscle fiber using acetylcholine.",
  "anticholinergic":"Describes a substance that blocks acetylcholine's effects at muscarinic receptors, causing effects such as dry mouth, constipation, and confusion.",
  "AMPA receptor":"An ionotropic glutamate receptor that carries most fast excitatory signaling in the brain.",
  "excitotoxicity":"Damage or death of neurons caused by excessive glutamate activity, as can happen in stroke.",
  "endorphin":"One of the body's own opioid peptides, released during stress and pain, which acts on opioid receptors.",
  "opioid receptor":"A family of receptors, mu, delta, and kappa, that respond to the body's endorphins and to opioid drugs. All are Gi/Go-coupled.",
  "naloxone":"A competitive opioid receptor antagonist that rapidly reverses opioid effects, including overdose.",
  "histamine":"A messenger involved in wakefulness in the brain, in allergy and immune responses, and in the stomach's acid release.",
  "orexin":"A neuropeptide, also called hypocretin, made in the hypothalamus that keeps the brain awake and stabilizes wakefulness.",
  "narcolepsy":"A sleep disorder in which the brain cannot maintain wakefulness. One form is caused by loss of orexin neurons.",
  "retrograde signaling":"Signaling that runs backward across a synapse, from the receiving neuron to the sending neuron.",
  "endocannabinoid":"One of the body's own cannabis-like messengers, such as anandamide and 2-AG, made on demand in the receiving neuron.",
  "CB1 receptor":"The main cannabinoid receptor in the brain, found on the terminals of many neurons, where it reduces neurotransmitter release."
});

LESSONS.push(
{id:41,unit:5,title:"Dopamine",
body:`
<p>${T("dopamine")} is made from the amino acid tyrosine, which is converted first into L-DOPA and then into dopamine. Most of it comes from small clusters of neurons deep in the midbrain, which send long branching fibers to the rest of the brain. Those fibers form a few pathways that are worth knowing by name.</p>
<p>The ${T("nigrostriatal pathway")} supports movement. It is the one that degenerates in Parkinson's disease, which is why L-DOPA is a treatment. The ${T("mesolimbic pathway")} runs to the nucleus accumbens and is central to motivation and reward. The ${T("mesocortical pathway")} runs to the prefrontal cortex, which handles attention, planning, and working memory.</p>
<p>The popular idea that dopamine is the "pleasure chemical" is not quite right. Dopamine neurons seem to signal a ${T("reward prediction error")}: the gap between what was expected and what happened. A better-than-expected outcome produces a burst, and the brain learns to repeat whatever led there. Dopamine is closer to "this matters, do more of it" than to enjoyment itself.</p>
<p>Dopamine works through two receptor families. D1-type receptors couple to ${T("Gs")} and raise cAMP. D2-type receptors couple to ${T("Gi")} and lower it. Antipsychotics mainly block D2 receptors, and many stimulants raise dopamine by acting on its ${T("transporter")}. Too little or too much in a given pathway produces very different problems.</p>`,
key:"Dopamine runs in separate pathways for movement, reward, and attention, and it signals prediction errors more than pleasure.",
q:{q:"Which dopamine pathway degenerates in Parkinson's disease?",opts:["The mesolimbic pathway","The nigrostriatal pathway","The mesocortical pathway"],a:1,
why:"The nigrostriatal pathway controls movement, and its loss produces the movement problems of Parkinson's disease."}},

{id:42,unit:5,title:"Serotonin",
body:`
<p>${T("serotonin")} is made from the amino acid tryptophan. Surprisingly, about 90 percent of the body's serotonin is in the gut, where it helps regulate digestion. Only a small fraction is in the brain, produced by neurons in the ${T("raphe nuclei")} of the brainstem, which send fibers almost everywhere.</p>
<p>Because it reaches so much of the brain, serotonin affects many things: mood, sleep, appetite, body temperature, pain, and impulse control. Like dopamine it often works as a modulator, adjusting how readily circuits respond instead of carrying a precise signal. That breadth is why drugs that change it have wide effects.</p>
<p>It has at least fourteen receptor subtypes, grouped into seven families named 5-HT1 through 5-HT7. All but one are metabotropic. The exception, 5-HT3, is an ${T("ionotropic")} channel, and it is found in the gut and the vomiting center, which is why anti-nausea drugs like ondansetron block it. Others have been linked to mood (5-HT1A), sleep and perception (5-HT2A), and appetite (5-HT2C).</p>
<p>${T("SSRI","SSRIs")}, ${T("MAOI","MAOIs")}, and several other classes all raise serotonin activity. Combining more than one of them can push it too high, producing serotonin syndrome, a dangerous condition with agitation, fever, and muscle rigidity. This is one of the clearest examples of why interaction information matters.</p>`,
key:"Most serotonin is in the gut, the brain's share is widely modulatory, and combining serotonin-raising compounds is a real danger.",
q:{q:"Which serotonin receptor is an ion channel rather than a metabotropic receptor?",opts:["5-HT1A","5-HT2A","5-HT3"],a:2,
why:"5-HT3 is the only ionotropic serotonin receptor, which is why its effects, including nausea, are fast."}},

{id:43,unit:5,title:"Norepinephrine and epinephrine",
body:`
<p>${T("norepinephrine")} is made from dopamine by one more enzymatic step, and epinephrine, also called adrenaline, is made from norepinephrine by one more. They are close chemical cousins. In the brain, norepinephrine comes mainly from the ${T("locus coeruleus")}, a tiny brainstem nucleus that sets overall alertness and focus.</p>
<p>Outside the brain, norepinephrine is the main messenger of the ${T("sympathetic nervous system")}, the body's fight-or-flight system. The adrenal glands release epinephrine into the blood. Together they raise heart rate, open the airways, send blood to muscle, and release stored fuel.</p>
<p>They act on ${T("adrenergic receptor","adrenergic receptors")}. Alpha-1 receptors couple to ${T("Gq")} and constrict blood vessels. Beta-1 receptors, in the heart, couple to ${T("Gs")} and speed it up. Beta-2 receptors, in the lungs, open the airways. Alpha-2 receptors are ${T("autoreceptor","autoreceptors")}: they sense released norepinephrine and reduce further release, a built-in brake.</p>
<p>That map explains a lot of familiar drugs. Beta blockers slow the heart by blocking beta-1. Albuterol opens airways by activating beta-2. Clonidine activates alpha-2 autoreceptors, which turns the brain's norepinephrine output down. The receptor, not the messenger, again decides the result.</p>`,
key:"Norepinephrine and epinephrine drive alertness and fight-or-flight, and the receptor subtype decides which organ responds.",
q:{q:"What does activating an alpha-2 autoreceptor do?",opts:["Increases norepinephrine release","Reduces further norepinephrine release","Speeds up the heart directly"],a:1,
why:"Alpha-2 autoreceptors sense released norepinephrine and dial release down, a negative feedback brake."}},

{id:44,unit:5,title:"Acetylcholine",
body:`
<p>${T("acetylcholine")} was the first neurotransmitter ever discovered, and it works in two very different settings. In the body it is the messenger at the ${T("neuromuscular junction")}, where a motor neuron tells a muscle to contract. It is also the main messenger of the ${T("parasympathetic nervous system")}, the rest-and-digest side that slows the heart and stimulates digestion.</p>
<p>In the brain, acetylcholine comes mostly from clusters in the basal forebrain and brainstem. It supports attention, learning, and memory, and the loss of these neurons is a major feature of Alzheimer's disease. That is why the standard Alzheimer's drugs block ${T("acetylcholinesterase")}, so the remaining acetylcholine lasts longer.</p>
<p>It has two receptor families, and the names come from drugs that activate them. ${T("nicotinic receptor","Nicotinic receptors")} are ${T("ionotropic")} and fast. They sit at muscles and in the brain, and nicotine activates them. ${T("muscarinic receptor","Muscarinic receptors")} are ${T("metabotropic")} and slower, with five subtypes, named for the mushroom toxin muscarine.</p>
<p>Blocking muscarinic receptors produces what are called ${T("anticholinergic")} effects: dry mouth, constipation, blurred vision, and confusion, especially in older people. Many common drugs, including older antihistamines such as diphenhydramine, have these effects as a side effect, so it is worth recognizing the pattern.</p>`,
key:"Acetylcholine drives muscles and rest-and-digest, supports memory in the brain, and its two receptor families are nicotinic (fast) and muscarinic (slow).",
q:{q:"Nicotine acts on which kind of acetylcholine receptor?",opts:["Muscarinic","Nicotinic","Adrenergic"],a:1,
why:"Nicotinic receptors are named for nicotine, which activates them. They are ionotropic channels."}},

{id:45,unit:5,title:"GABA",
body:`
<p>${T("GABA")} is the brain's main inhibitory messenger, and it is made from ${T("glutamate")}, the main excitatory one, by a single enzyme that needs vitamin B6 to work. That is a neat design: the brake and the accelerator are built from the same raw material.</p>
<p>It has two receptor types. GABA-A receptors are ${T("ionotropic")} channels that let chloride into the cell, producing fast ${T("hyperpolarization")}. GABA-B receptors are ${T("metabotropic")}, coupled to ${T("Gi")}, and act more slowly. Baclofen, a muscle relaxant, activates GABA-B.</p>
<p>The GABA-A receptor is the target of an unusually large number of drugs, because it has many ${T("allosteric site","allosteric sites")}. Benzodiazepines, barbiturates, alcohol, many sleep medicines, and some of the body's own neurosteroids all tune it from different positions. Because they push on the same system, combining them can add up dangerously, as lesson 27 described.</p>
<p>Too little inhibition produces anxiety, tremor, and in the extreme, seizures. This is also why stopping a GABA-boosting drug abruptly after long use can be hazardous: the brain adapted to the extra inhibition, and when it disappears the excitation is left unopposed. Withdrawal from alcohol or benzodiazepines can be medically serious for this reason.</p>`,
key:"GABA is the brain's brake, GABA-A is a chloride channel with many drug sites, and abrupt withdrawal can leave excitation unopposed.",
q:{q:"Which GABA receptor is a chloride channel?",opts:["GABA-A","GABA-B","Both of them"],a:0,
why:"GABA-A is ionotropic and passes chloride. GABA-B is metabotropic and works through a G protein."}},

{id:46,unit:5,title:"Glutamate",
body:`
<p>${T("glutamate")} is the most abundant excitatory messenger in the brain, used by roughly half of all neurons. Almost every circuit you can name depends on it. It is also an ordinary amino acid, which creates a design problem: the brain has to keep it tightly confined to the synapse.</p>
<p>It acts on several receptor types. ${T("AMPA receptor","AMPA receptors")} carry most of the fast excitation. The ${T("NMDA receptor")}, which you met in lesson 17, is the coincidence detector behind learning. Others, called metabotropic glutamate receptors, work through G proteins and tune circuits more slowly.</p>
<p>Clearing is critical. ${T("astrocyte","Astrocytes")} soak up glutamate and convert it to glutamine, which is handed back to neurons to be rebuilt into glutamate or GABA. If clearing fails or release is excessive, glutamate overstimulates its receptors and calcium floods in. This is ${T("excitotoxicity")}, a major cause of cell death in stroke and some neurodegenerative conditions.</p>
<p>Drugs that block the NMDA receptor include ketamine, PCP, and memantine, and they produce very different effects depending on how and where they act. Ketamine causes dissociation and, at low amounts under medical supervision, has rapid antidepressant effects that researchers are still working to understand. Memantine is used in Alzheimer's disease.</p>`,
key:"Glutamate is the brain's main accelerator, and too much of it kills neurons, which is why clearing it matters.",
q:{q:"What is excitotoxicity?",opts:["Neuron damage from excessive glutamate activity","Neurons firing too slowly","A normal part of learning"],a:0,
why:"Overstimulation of glutamate receptors lets too much calcium into neurons and damages or kills them."}},

{id:47,unit:5,title:"Endorphins and opioid peptides",
body:`
<p>Long before anyone made opioid drugs, the body had its own. ${T("endorphin","Endorphins")}, enkephalins, and dynorphins are short protein chains released during pain, stress, and strenuous exercise. They act on ${T("opioid receptor","opioid receptors")}, which come in three main types: mu, delta, and kappa.</p>
<p>All three are ${T("metabotropic")} receptors coupled to ${T("Gi")}. Activating them lowers cAMP, opens potassium channels, and closes calcium channels, all of which ${T("hyperpolarization","hyperpolarize")} the neuron and reduce neurotransmitter release. The overall effect is to quiet signaling, which is why they relieve pain.</p>
<p>The mu receptor carries most of the effects people associate with opioids: pain relief and a rewarding feeling, but also respiratory depression. Mu receptors in the brainstem regions that control breathing slow the drive to breathe, and that is what makes overdose dangerous. Reward arises partly through ${T("disinhibition")}. Opioids inhibit inhibitory neurons that normally restrain dopamine neurons, so dopamine rises indirectly.</p>
<p>${T("naloxone")} is a competitive ${T("antagonist")} with high ${T("affinity")}. It displaces opioids from mu receptors within minutes and can reverse an overdose, which is why it is carried by first responders. The same system adapts to prolonged use through ${T("tolerance")} and dependence, using the receptor changes you saw in lesson 18.</p>`,
key:"Opioid receptors quiet neurons through Gi signaling, respiratory depression is what makes overdose lethal, and naloxone reverses it.",
q:{q:"Why can opioids cause fatal overdose?",opts:["They activate mu receptors in the brainstem that drive breathing, slowing it","They block all neurotransmitter release in the body","They permanently destroy receptors"],a:0,
why:"Mu receptors in the brainstem respiratory centers reduce the drive to breathe, and at high exposure breathing can stop."}},

{id:48,unit:5,title:"Histamine and orexin",
body:`
<p>${T("histamine")} is best known from allergies, but in the brain it does something quite different: it promotes wakefulness. Histamine neurons in the hypothalamus fire during waking and fall silent in sleep, and their fibers reach almost the whole brain.</p>
<p>That explains an everyday observation. Older antihistamines such as diphenhydramine cross the ${T("blood-brain barrier")} and block H1 receptors in the brain, which makes you drowsy. Newer ones were designed to stay out of the brain, so they cause far less sedation. H2 receptors in the stomach control acid release, and drugs that block them reduce acid. H3 receptors are autoreceptors, and H4 receptors sit on immune cells.</p>
<p>${T("orexin")}, also called hypocretin, is a neuropeptide made by a small group of neurons in the hypothalamus. Its job is to stabilize wakefulness, keeping you awake without sudden slips into sleep. It also supports appetite and arousal.</p>
<p>The clearest proof is ${T("narcolepsy")}, where orexin neurons are lost and people fall asleep abruptly and unpredictably. Going the other way, drugs that block orexin receptors, such as suvorexant, treat insomnia by turning down the wake signal. Sleep is not just the absence of waking, but a balance between systems that promote each state.</p>`,
key:"In the brain histamine and orexin both hold you awake, which is why blocking them causes sleepiness.",
q:{q:"Why do older antihistamines like diphenhydramine make people drowsy?",opts:["They block H1 receptors in the brain, where histamine promotes wakefulness","They raise GABA directly","They increase orexin release"],a:0,
why:"They cross the blood-brain barrier and block brain histamine receptors, removing a wake-promoting signal."}},

{id:49,unit:5,title:"Endocannabinoids",
body:`
<p>The cannabis plant works because the body already has a cannabinoid system. The ${T("endocannabinoid","endocannabinoids")}, mainly anandamide and 2-AG, are fatty molecules the body makes itself. Unlike most messengers, they are not stored in ${T("vesicle","vesicles")}. They are made on demand from membrane lipids, at the moment they are needed.</p>
<p>They also travel the wrong way. A receiving neuron makes the endocannabinoid and releases it backward across the synapse to the sending neuron. This is ${T("retrograde signaling")}. There it binds ${T("CB1 receptor","CB1 receptors")}, which are among the most abundant ${T("GPCR","GPCRs")} in the brain, and reduces further neurotransmitter release.</p>
<p>That makes the system a feedback regulator. A neuron that is being driven too hard says, in effect, "that is enough" to whatever is stimulating it. It helps explain why cannabinoids affect so many things at once: mood, appetite, memory, and pain all depend on circuits that CB1 receptors help tune.</p>
<p>Enzymes end the signal. FAAH breaks down anandamide, and MAGL breaks down 2-AG, and blocking either is an active research area. THC, the main psychoactive compound in cannabis, is a ${T("partial agonist")} at CB1. CB2 receptors are found mostly on immune cells.</p>`,
key:"Endocannabinoids are made on demand and travel backward across the synapse to turn down release from the sending neuron.",
q:{q:"What does retrograde signaling mean?",opts:["Signaling from the receiving neuron back to the sending neuron","Signaling that is slower than usual","Signaling through gap junctions only"],a:0,
why:"Endocannabinoids are made by the receiving cell and act backward on the sending terminal to reduce release."}},

{id:50,unit:5,title:"How the systems interact",
body:`
<p>Every lesson in this unit treated one messenger at a time, but the brain does not work that way. These systems are wired into each other, and a change in one rarely stays in one.</p>
<p>The clearest connections are indirect. Serotonin neurons send fibers to dopamine neurons, and in some circuits serotonin dampens dopamine release. Opioids raise dopamine, as lesson 47 showed, by silencing GABA neurons that hold it back. Norepinephrine and acetylcholine together shape attention, and the balance between ${T("glutamate")} and ${T("GABA")} underlies almost everything.</p>
<p>This is the underlying reason "selective" is a relative word. A drug may be selective for one receptor, but the receptor sits inside a network, so its effects ripple outward. A compound that raises one messenger often changes the activity of others, and the body responds with the adaptations from lesson 18.</p>
<p>It also explains why the same compound can feel different from one person to the next, or from one day to the next. State matters: sleep, stress, other compounds, and the baseline activity of each system all shift the result. When the library lists a compound's "mechanism," read it as the first move in a chain, not the whole story. The rest of the story is what the human research found.</p>`,
key:"The neurotransmitter systems regulate each other, so changing one almost always changes others.",
q:{q:"Why can a drug selective for one receptor still affect other systems?",opts:["Because receptors are connected within networks, so effects spread","Because selective drugs bind every receptor","Because selectivity never exists in practice"],a:0,
why:"The target receptor is part of a connected network, so its effects can change activity in other messenger systems."}}
);
