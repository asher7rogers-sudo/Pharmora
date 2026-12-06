/* Unit 4 lessons: Signaling pathways. Replace this whole file when its lessons change. */

Object.assign(GLOSSARY,{
  "signaling pathway":"The chain of steps that carries a message from a receptor at the cell surface to a final change inside the cell.",
  "signal transduction":"The process of converting a signal arriving at the cell surface into a response inside the cell.",
  "cascade":"A pathway in which each step activates the next, often with many molecules switched on at every stage.",
  "amplification":"When one activated molecule switches on many others, so a small signal produces a large response.",
  "effector":"The molecule at the end of a pathway that actually carries out the response, such as an enzyme, a channel, or a gene.",
  "adenylyl cyclase":"The enzyme that makes cAMP from ATP.",
  "phosphodiesterase":"A family of enzymes that break down cAMP or cGMP, ending the signal. Often shortened to PDE.",
  "cGMP":"A second messenger related to cAMP, involved in blood vessel relaxation and other processes.",
  "PKA":"Protein kinase A. The main enzyme switched on by cAMP, which then adds phosphate groups to many target proteins.",
  "Gs":"A G protein that activates adenylyl cyclase, raising cAMP.",
  "Gi":"A G protein that inhibits adenylyl cyclase, lowering cAMP.",
  "Gq":"A G protein that activates phospholipase C, leading to calcium release inside the cell.",
  "phospholipase C":"An enzyme switched on by Gq that splits a membrane lipid into two second messengers, IP3 and DAG.",
  "IP3":"A second messenger that opens calcium stores inside the cell.",
  "DAG":"A second messenger, left in the membrane, that activates protein kinase C.",
  "endoplasmic reticulum":"A network of membranes inside the cell that, among other jobs, stores calcium.",
  "calmodulin":"A protein that binds calcium and then switches on many enzymes, acting as a calcium sensor.",
  "PKC":"Protein kinase C. An enzyme activated by DAG and calcium that phosphorylates many target proteins.",
  "kinase":"An enzyme that adds a phosphate group to another protein, usually changing its activity.",
  "phosphatase":"An enzyme that removes a phosphate group from a protein, reversing a kinase's action.",
  "phosphorylation":"Adding a phosphate group to a protein. It works like a molecular on/off or dimmer switch.",
  "transcription factor":"A protein that binds DNA and turns specific genes on or off.",
  "gene expression":"The process of reading a gene to make its protein, which determines what a cell can do.",
  "negative feedback":"A loop in which a system's output reduces the process that produced it, keeping things stable.",
  "positive feedback":"A loop in which a system's output boosts the process that produced it, pushing it further in the same direction.",
  "set point":"The target level a feedback system tries to maintain.",
  "convergence":"When several different pathways feed into the same downstream molecule.",
  "divergence":"When one signal splits into several pathways, producing multiple different effects.",
  "AMPK":"An energy-sensing enzyme switched on when a cell's energy supply is low. It shifts the cell toward conserving and producing energy.",
  "mTOR":"A growth-regulating pathway switched on by nutrients and growth signals. It promotes building proteins and cell growth.",
  "PI3K/Akt pathway":"A pathway switched on by insulin and growth factors that promotes cell survival, growth, and glucose uptake.",
  "MAPK pathway":"A kinase cascade, also called the ERK pathway, that carries growth signals toward the nucleus and drives cell division and change.",
  "NF-kB":"A transcription factor that turns on genes involved in inflammation and immune responses.",
  "nuclear receptor":"A receptor found inside the cell that, once bound by a hormone such as a steroid, travels to the nucleus and acts as a transcription factor.",
  "disinhibition":"Increasing activity by removing inhibition, for example when an inhibitory neuron is itself inhibited."
});

LESSONS.push(
{id:31,unit:4,title:"What a signaling pathway is",
body:`
<p>A ${T("receptor")} sitting in a cell membrane cannot do much on its own. What matters is what happens next, and that is a ${T("signaling pathway")}: a chain of steps that carries the message from the surface to a final response inside the cell. The process is called ${T("signal transduction")}, meaning a signal is converted from one form into another.</p>
<p>Almost every pathway has the same rough shape. A ligand arrives at the receptor. The receptor activates a relay, often a ${T("G protein")} or an enzyme. The relay produces more signaling molecules, which switch on more enzymes. Eventually an ${T("effector")} does something visible: opens a channel, changes metabolism, or turns a gene on or off.</p>
<p>Many pathways are ${T("cascade","cascades")}, where each step activates several molecules at the next one. That produces ${T("amplification")}. One receptor can switch on dozens of G proteins, each of which switches on more enzymes. A faint signal outside the cell becomes a loud one inside.</p>
<p>This is why the same pathway shows up in so many research papers. Pathways are shared machinery. Different receptors, in different tissues, plug into the same internal relays, and compounds are often described by which pathway they end up changing. This unit teaches you the handful that come up again and again.</p>`,
key:"A pathway is a relay from receptor to response, and cascades amplify a small signal into a large effect.",
q:{q:"Why does a cascade amplify a signal?",opts:["Each activated molecule can switch on many molecules at the next step","The ligand multiplies itself inside the cell","The receptor gets larger the longer it is activated"],a:0,
why:"At each stage one activated molecule activates several others, so the response grows with every step."}},

{id:32,unit:4,title:"Second messengers",
body:`
<p>The ligand that arrives at the cell surface is the first messenger. It usually cannot cross the membrane, so something inside the cell has to carry the news onward. That something is a ${T("second messenger","second messenger")}: a small molecule made inside the cell, within seconds, in response to a receptor being activated.</p>
<p>The main ones are ${T("cAMP")}, ${T("cGMP")}, ${T("IP3")}, ${T("DAG")}, and ${T("calcium")}. Each is made by a specific enzyme. ${T("adenylyl cyclase")}, for example, builds cAMP from ATP, the cell's energy currency. Because they are small and mobile, second messengers spread quickly through the cell and reach many targets at once.</p>
<p>They are also built to be temporary. ${T("phosphodiesterase","Phosphodiesterases")}, usually called PDEs, break cAMP and cGMP down within moments. That rapid cleanup is what lets a cell respond to the next signal instead of staying stuck on the last one.</p>
<p>This gives you a second place to intervene, besides the receptor. Block the cleanup enzyme and the messenger lasts longer. Sildenafil works this way: it inhibits PDE5, which breaks down cGMP in blood vessel walls, so the relaxing signal persists. Caffeine is mainly an adenosine receptor blocker, but at high amounts it also inhibits PDEs. The same logic as reuptake blockers in Unit 2, one level further inside.</p>`,
key:"Second messengers carry the message inside the cell, and cleanup enzymes like PDEs are a drug target.",
q:{q:"Sildenafil inhibits PDE5. What happens to cGMP in the affected cells?",opts:["It is broken down faster","It lasts longer because its breakdown is blocked","It is no longer made at all"],a:1,
why:"PDE5 breaks down cGMP. Blocking the enzyme lets cGMP persist, so its signal continues."}},

{id:33,unit:4,title:"cAMP and the PKA pathway",
body:`
<p>This is the most widely used pathway in the body, and the one to learn first. It starts with a ${T("GPCR")} that couples to ${T("Gs")}, a G protein that activates ${T("adenylyl cyclase")}. cAMP levels rise. cAMP switches on ${T("PKA")}, which then adds phosphate groups to many target proteins and changes what they do.</p>
<p>The opposite exists too. A receptor coupled to ${T("Gi")} inhibits adenylyl cyclase, so cAMP falls. This is the explanation for something from lesson 28: dopamine raises cAMP at D1 receptors, which couple to Gs, and lowers it at D2 receptors, which couple to Gi. Same transmitter, opposite internal result.</p>
<p>What PKA does depends on the cell. In the heart, beta-adrenergic receptors use this pathway, and PKA makes calcium channels open more readily, so beats get faster and stronger. In the liver, the hormone glucagon uses it to release stored sugar. In neurons, PKA reaches into the nucleus and helps switch on genes involved in long-term memory.</p>
<p>So when a paper says a compound "increases cAMP signaling" or acts through "Gs-coupled receptors," you now know the chain: receptor, Gs, adenylyl cyclase, cAMP, PKA, and then whatever PKA does in that particular tissue.</p>`,
key:"Gs raises cAMP and Gi lowers it, and PKA turns that into different effects depending on the tissue.",
q:{q:"A drug activates a Gi-coupled receptor. What happens to cAMP?",opts:["It rises","It falls","It stays exactly the same"],a:1,
why:"Gi inhibits adenylyl cyclase, so less cAMP is made and levels fall."}},

{id:34,unit:4,title:"Calcium signaling",
body:`
<p>Calcium is the cell's most versatile signal, and it works because of a steep gradient. Inside a resting cell, free ${T("calcium")} is kept extremely low, roughly ten thousand times lower than outside. Pumps work constantly to keep it that way, which means any opening lets calcium rush in and any release from stores makes a sudden, large change.</p>
<p>There is a second route besides channels in the membrane. A ${T("GPCR")} coupled to ${T("Gq")} activates ${T("phospholipase C")}, which splits a membrane lipid into two messengers. ${T("IP3")} diffuses to the ${T("endoplasmic reticulum")}, the cell's internal calcium store, and opens it. ${T("DAG")} stays in the membrane and activates ${T("PKC")}.</p>
<p>Calcium does nothing by itself. It binds sensor proteins such as ${T("calmodulin")}, which then switch on many enzymes. This is why a calcium surge can mean completely different things in different cells: release of a ${T("vesicle")} in a neuron, contraction in a muscle, secretion of a hormone in a gland.</p>
<p>You have already seen it twice. In lesson 12, calcium entering the terminal triggered neurotransmitter release. Here it is released from stores. The molecule is the same and the principle is the same: a sudden spike, read by a sensor, converted into an action.</p>`,
key:"Calcium is kept very low inside cells, so a sudden rise is a strong signal, and Gq pathways create it by opening internal stores.",
q:{q:"What does a Gq-coupled receptor ultimately do to calcium?",opts:["Lowers it by shutting stores","Raises it by releasing it from internal stores","Has no effect on it"],a:1,
why:"Gq activates phospholipase C, which makes IP3, and IP3 opens the calcium stores in the endoplasmic reticulum."}},

{id:35,unit:4,title:"Kinases and phosphorylation",
body:`
<p>Most pathways end the same way: with a ${T("kinase")} adding a phosphate group to a protein. This is ${T("phosphorylation")}. A phosphate is small but carries a strong negative charge, so attaching one changes a protein's shape and therefore its behavior. It can switch a protein on, switch it off, or alter where it goes in the cell.</p>
<p>It is reversible, which is the point. A ${T("phosphatase")} removes the phosphate and restores the original state. The balance between kinases and phosphatases sets how active a protein is at any moment, and shifting that balance is how a cell responds and then resets.</p>
<p>Kinases are often chained together. One kinase phosphorylates the next, which phosphorylates the next, and the signal travels down the line like a bucket brigade. This is where the amplification of a ${T("cascade")} often comes from, and it is why you see long names like ${T("PKA")} and ${T("PKC")} in pathway diagrams: the "K" is kinase.</p>
<p>Because kinases are so central, they are major drug targets. Many modern cancer drugs are kinase inhibitors, designed to block a pathway that is stuck in the on position. The same idea applies throughout pharmacology: wherever a pathway has an enzyme step, that step is a place to intervene.</p>`,
key:"Phosphorylation is the cell's reversible switch, and kinases are chained into cascades that make good drug targets.",
q:{q:"What does a phosphatase do?",opts:["Adds a phosphate to a protein","Removes a phosphate, reversing a kinase's action","Breaks down second messengers"],a:1,
why:"Phosphatases take phosphate groups off proteins, so the pair of kinase and phosphatase works as an on/off control."}},

{id:36,unit:4,title:"Turning genes on and off",
body:`
<p>Some pathways end not with a quick change in activity but with a change in which proteins the cell makes. That is a change in ${T("gene expression")}. It is slower than anything we have covered so far, taking minutes to hours, but its effects last far longer.</p>
<p>The key players are ${T("transcription factor","transcription factors")}, proteins that bind DNA and switch particular genes on or off. Many pathways end at one. PKA, for example, phosphorylates a transcription factor called CREB, which then turns on genes involved in building and strengthening synapses. This is part of how short-term activity becomes long-term memory.</p>
<p>Some receptors skip the relay entirely. ${T("nuclear receptor","Nuclear receptors")} sit inside the cell, and when a steroid or thyroid hormone binds one, the receptor itself moves to the nucleus and acts as a transcription factor. This is the reason, from lesson 19, that steroid hormones act more slowly than neurotransmitters: they work by changing which proteins are made.</p>
<p>It also helps explain a pattern you will meet again: some compounds take days or weeks to show their full effect even though they bind their target within hours. Changes in gene expression and the rebuilding of synapses take time. How much of any delayed effect comes from that is often still debated, so treat it as one plausible factor and not a settled answer.</p>`,
key:"Pathways that end at transcription factors change which proteins a cell makes, which is slow but long-lasting.",
q:{q:"Why do steroid hormones typically act more slowly than neurotransmitters?",opts:["They are broken down more slowly","They work by changing gene expression, which takes time","They cannot bind receptors"],a:1,
why:"Steroids bind intracellular receptors that act as transcription factors, so their effects depend on making new proteins."}},

{id:37,unit:4,title:"Feedback loops",
body:`
<p>Pathways do not simply run once and stop. They are wired into loops that regulate themselves, and the most important kind is ${T("negative feedback")}: the output of a system reduces the process that produced it. A home thermostat is the classic picture. When the room is warm enough, the heater shuts off.</p>
<p>Biology is full of these. A pathway that raises a messenger often also switches on the enzyme that breaks it down. A receptor that is overstimulated is phosphorylated and desensitized, which is the mechanism behind the ${T("desensitization")} from lesson 18. Negative feedback keeps systems near a ${T("set point")} and stops them from running away.</p>
<p>The opposite, ${T("positive feedback")}, pushes a process further in the same direction. It is rarer and used when you want an all-or-nothing outcome. The rising phase of an ${T("action potential")} is a positive feedback loop: sodium entering makes the cell more depolarized, which opens more sodium channels.</p>
<p>Hold onto this idea, because hormones in Unit 6 are built entirely out of feedback loops. When you add a compound from outside a loop, the system usually adjusts the part it controls. That is the basic reason that taking in a hormone tends to switch off the body's own production of it.</p>`,
key:"Negative feedback keeps a system near its set point, and outside compounds often cause the system to turn down its own output.",
q:{q:"Which best describes negative feedback?",opts:["The output of a system reduces the process that made it","The output of a system speeds up the process that made it","A signal that is always inhibitory"],a:0,
why:"In negative feedback the output dampens its own production, which keeps the system stable around a set point."}},

{id:38,unit:4,title:"Cross-talk between pathways",
body:`
<p>Diagrams make pathways look like separate straight lines. Inside a cell they are a tangled network. Pathways branch, merge, and influence each other constantly, which is called cross-talk.</p>
<p>${T("divergence","Divergence")} means one signal splits into several. A single receptor can activate more than one G protein and set off several pathways at once, so one binding event can change metabolism, gene expression, and activity together. ${T("convergence","Convergence")} is the reverse: several different receptors feed into the same downstream molecule, which adds their effects together.</p>
<p>The result is that the same ligand can produce different outcomes depending on what else the cell is receiving. A pathway that is already switched on by one signal may respond more or less strongly to a second. It is the cell-level version of ${T("summation")}, adding up many inputs before committing to a response.</p>
<p>This is the honest reason pharmacology is hard to predict. A compound hits one receptor, but the receptor sits inside a network. You cannot read off a compound's effects from its target alone. That is why this library records mechanisms, pathways, and what human research actually found, and treats the mechanism as a hypothesis and the results as the evidence.</p>`,
key:"Pathways branch and merge, so a drug's effects cannot be predicted from its target alone.",
q:{q:"What is convergence in a signaling network?",opts:["One signal splitting into several pathways","Several different pathways feeding into the same downstream molecule","A pathway turning itself off"],a:1,
why:"Convergence is when different inputs meet at a shared downstream step, so their effects combine."}},

{id:39,unit:4,title:"Pathways named in this course",
body:`
<p>A handful of pathways account for a large share of what you will read. You do not need the details yet, only to recognize the names and their general jobs.</p>
<p>${T("AMPK")} is an energy sensor. It switches on when a cell's energy is low, for example during exercise or fasting, and shifts the cell toward burning fuel and conserving resources. ${T("mTOR")} is nearly its opposite in spirit: it switches on when nutrients and growth signals are plentiful, and promotes building protein and growing. The two roughly oppose each other, and the balance between them comes up constantly in discussions of metabolism, muscle, and aging.</p>
<p>The ${T("PI3K/Akt pathway")} is switched on by insulin and growth factors such as IGF-1, and promotes growth, survival, and glucose uptake. The ${T("MAPK pathway")}, also called ERK, carries growth signals to the nucleus and drives cell division. ${T("NF-kB")} is a transcription factor that turns on inflammation genes. And ${T("cAMP")}/${T("PKA")} you already know.</p>
<p>A caution worth carrying forward. Papers often say a compound "activates AMPK" or "inhibits mTOR" as though that settles what it does. It does not. Those statements usually come from cell or animal experiments, and a compound can touch a pathway without producing the claimed effect in a living person. Metformin, for example, is thought to act partly through AMPK, but researchers still debate how much of its effect depends on it.</p>`,
key:"AMPK, mTOR, PI3K/Akt, MAPK, and NF-kB come up constantly, and a compound touching a pathway is not proof of a benefit.",
q:{q:"What condition switches on AMPK?",opts:["Abundant nutrients and growth signals","Low cellular energy","High levels of insulin only"],a:1,
why:"AMPK senses low energy. mTOR is the one that responds to abundant nutrients and growth signals."}},

{id:40,unit:4,title:"Reading a pathway diagram",
body:`
<p>Pathway diagrams look intimidating but follow simple rules. Boxes or names are molecules. Arrows ending in a point mean "activates." Lines ending in a flat bar mean "inhibits." That is nearly all the grammar there is.</p>
<p>The one rule that trips people up is chains of inhibition. If A inhibits B and B inhibits C, then A removes a brake from C, and the net effect is that A increases C. Neuroscientists call this ${T("disinhibition")}. Several drug effects work this way, including a major mechanism you will meet in lesson 47.</p>
<p>When you meet a new diagram, ask three questions. Where does it start: what is the input? Where does it end: what is the output, the thing the cell actually does? And where does it branch: which arrow leads somewhere you would not have expected? Answering those three usually makes even a crowded figure readable.</p>
<p>Finally, remember what a diagram leaves out. It is a simplification drawn from experiments, usually in one cell type at one time. Arrows may be missing, tissue differences are erased, and the strength of each link is not shown. Use diagrams to understand structure, and the studies themselves to judge whether the effect is real.</p>`,
key:"Arrows activate, bars inhibit, and an inhibition of an inhibitor is an activation.",
q:{q:"A inhibits B, and B inhibits C. What is A's net effect on C?",opts:["It decreases C","It increases C","It has no effect on C"],a:1,
why:"A reduces B, which removes B's inhibition of C, so C goes up. This is disinhibition."}}
);
