/* Nootropics — Dopamine receptors branch.
   Two families, five subtypes, four pathways. Where a receptor sits decides
   what activating it does, which is why one drug produces effects that look
   unrelated to each other. */

Object.assign(GLOSSARY,{
  "D1-like":"The dopamine receptor family containing D1 and D5. They couple to Gs proteins and raise cAMP, generally increasing cell excitability.",
  "D2-like":"The dopamine receptor family containing D2, D3, and D4. They couple to Gi proteins and lower cAMP, generally reducing cell excitability.",
  "Gs protein":"A G protein that activates adenylyl cyclase, raising cAMP inside the cell.",
  "Gi protein":"A G protein that inhibits adenylyl cyclase, lowering cAMP inside the cell. The opposite of Gs.",
  "prefrontal cortex":"The front of the cortex, responsible for working memory, planning, and executive control. Its dopamine signaling follows a narrow inverted U.",
  "striatum":"A deep brain structure central to movement, habit, and reward-driven action. It is dense in dopamine receptors and in DAT.",
  "prolactin":"A pituitary hormone best known for milk production. Dopamine continuously suppresses its release, so blocking dopamine raises it.",
  "tuberoinfundibular pathway":"The dopamine pathway from the hypothalamus to the pituitary, whose job is to hold prolactin release down.",
  "extrapyramidal symptoms":"Movement problems — stiffness, tremor, restlessness — caused by blocking D2 receptors in the nigrostriatal pathway.",
  "antipsychotic":"A drug that blocks D2 receptors, used in schizophrenia and related conditions. Its side effects follow directly from which dopamine pathways it blocks.",
  "receptor reserve":"Having more receptors than are needed for a full response, so a partial agonist or incomplete occupancy can still produce a large effect.",
  "constitutive activity":"Receptor signaling that happens with no ligand bound at all. An inverse agonist reduces it below that baseline."
});

/* ---- 1 ---- */
LESSONS.push({
id:113, branch:"dopa-rec", title:"Two families, five subtypes",
body:`
<p>There are five dopamine receptors, and they sort into two families that do opposite things. Getting this split straight makes the rest of the branch follow.</p>
<p>${T("D1-like")} receptors — D1 and D5 — couple to ${T("Gs protein","Gs")} proteins. Activating them raises ${T("cAMP")} inside the cell and generally makes it more excitable. ${T("D2-like")} receptors — D2, D3, and D4 — couple to ${T("Gi protein","Gi")} proteins. Activating them lowers cAMP and generally makes the cell less excitable.</p>
<p>So dopamine is not excitatory or inhibitory as such. It is both, depending on which receptor it reaches. The same molecule arriving at two cells can increase activity in one and reduce it in the other, which is why "raising dopamine" is not a description of an effect, only of a concentration.</p>
<p>All five are ${T("metabotropic")} receptors, meaning they work through ${T("signaling pathway","signaling cascades")} rather than by opening an ion channel directly. That makes dopamine a ${T("neuromodulator")}: slower than glutamate or GABA, and in the business of adjusting how other signals are handled rather than carrying the message itself.</p>
<p>D1 and D2 are by far the most abundant and account for most drug effects. D3, D4, and D5 are more restricted in where they appear, and are covered later in the branch.</p>`,
key:"D1-like receptors raise cAMP and excitability; D2-like lower both. Dopamine's effect depends entirely on which family it reaches.",
q:{q:"Why is 'raising dopamine' not a description of an effect?",
opts:["D1-like and D2-like receptors do opposite things, so the outcome depends on which ones it reaches","Dopamine has no receptors of its own","Dopamine is always inhibitory regardless of receptor","Dopamine levels cannot actually be changed by drugs"],
a:0,
why:"D1-like receptors raise cAMP and excitability while D2-like lower them. The same rise in dopamine produces opposite effects in different cells."}
});

/* ---- 2 ---- */
LESSONS.push({
id:114, branch:"dopa-rec", title:"D1 and the prefrontal cortex",
body:`
<p>D1 is the most abundant dopamine receptor in the brain and the one most directly tied to ${T("working memory")}. Its density in the ${T("prefrontal cortex")} is why that region's dopamine signaling is central to cognition.</p>
<p>The relationship is a sharp ${T("inverted U")}. Too little D1 activation and prefrontal neurons cannot sustain the firing patterns that hold information in mind, so working memory is poor. Too much and the same neurons become noisy and over-persistent, locking onto one representation and refusing to update. Both failures look like a cognitive problem and need opposite corrections.</p>
<p>The useful part is how narrow the optimal band is. Prefrontal D1 signaling has a much tighter window than striatal dopamine signaling, which is why stimulant effects on working memory are so inconsistent between people while their effects on motivation are fairly reliable. The motivational circuit has room to move; the working memory circuit does not.</p>
<p>It also explains why stimulants reliably help working memory in people whose baseline is genuinely low, such as ADHD or sleep deprivation, and often impair it in rested healthy people already sitting near their peak. The drug is not doing something different in the two groups. It is moving both of them the same direction along a curve they started on at different points.</p>`,
key:"Prefrontal D1 signaling follows a narrow inverted U. The same stimulant helps someone below the peak and impairs someone already at it.",
q:{q:"Why do stimulants help working memory in some people and impair it in others?",
opts:["Prefrontal D1 signaling has a narrow optimum and people start at different points on the curve","Stimulants only reach the prefrontal cortex in some people","Working memory is unrelated to dopamine in healthy adults","The impaired group is taking a counterfeit product"],
a:0,
why:"The curve is the explanation. Moving everyone the same direction helps those below the peak and pushes those at it over the top."}
});

/* ---- 3 ---- */
LESSONS.push({
id:115, branch:"dopa-rec", title:"D2, and the receptor that talks back",
body:`
<p>D2 is the receptor most drug effects run through, and it has a feature the others mostly lack: it appears on both sides of the synapse.</p>
<p>${T("postsynaptic")} D2 receptors sit on the receiving neuron and do the normal job of reducing its excitability. ${T("presynaptic")} D2 receptors sit on the dopamine neuron itself, acting as ${T("autoreceptor","autoreceptors")}. They sense how much dopamine the cell has released and dial release down in response — a brake the system applies to itself.</p>
<p>This dual placement produces an effect that looks contradictory until you see the mechanism. A low amount of a D2 agonist preferentially activates the autoreceptors, which are more sensitive, so the net result is <em>less</em> dopamine release. A larger amount recruits postsynaptic receptors too and the direction reverses. One drug, opposite effects, decided by how much is present.</p>
<p>D2 also comes in two forms spliced from the same gene: D2-short, which is mostly the autoreceptor, and D2-long, which is mostly postsynaptic. A drug that favored one over the other could in principle raise or lower dopamine signaling deliberately, which is an active area of drug design.</p>
<p>The presence of ${T("receptor reserve")} complicates it further: there are often more D2 receptors than needed for a full response, so a partial agonist occupying many of them can still produce a near-complete effect in one tissue while acting as a functional antagonist in another with fewer spare receptors.</p>`,
key:"D2 is both postsynaptic and a presynaptic autoreceptor. Autoreceptors are more sensitive, so a small amount of agonist can reduce dopamine release while a larger amount increases signaling.",
q:{q:"Why can a small amount of a D2 agonist reduce dopamine signaling?",
opts:["It preferentially activates the more sensitive presynaptic autoreceptors, which cut release","D2 agonists destroy dopamine neurons at low concentrations","Small amounts cannot cross the blood-brain barrier","D2 receptors are only present before the synapse"],
a:0,
why:"Autoreceptors are more sensitive than postsynaptic D2 receptors. Activating them tells the neuron to release less, so the net effect at low occupancy is reduced signaling."}
});

/* ---- 4 ---- */
LESSONS.push({
id:116, branch:"dopa-rec", title:"D3, D4, and D5",
body:`
<p>The three less common receptors are worth knowing mostly for where they are, because their restricted distribution is what makes them interesting as drug targets.</p>
<p><b>D3</b> is concentrated in limbic regions tied to motivation and reward rather than spread through motor areas. That selectivity has made it a long-running target for addiction research: a drug acting on D3 without touching D2 might reduce drug-seeking without causing the movement problems D2 blockade brings. Compounds exist, clean human results mostly do not.</p>
<p><b>D4</b> sits in the prefrontal cortex and the amygdala. It drew attention because a common variation in its gene has been linked, inconsistently, to novelty-seeking and to ADHD. The honest summary is that the associations are real but small and the replication record is patchy — a good example of a gene-behavior link that was oversold in the press and has not held its original shape.</p>
<p><b>D5</b> is a D1-like receptor with higher affinity for dopamine than D1 itself, but it is far less abundant. Its distinct role is not well established, and most effects attributed to "D1-like" signaling are really D1.</p>
<p>The reason to learn these is less about the receptors themselves and more about the pattern: selectivity is the whole game in receptor pharmacology. Almost every unwanted effect of a dopaminergic drug comes from hitting a receptor in a region you were not aiming at, which is the subject of the next lesson.</p>`,
key:"D3 is limbic and a target for addiction work, D4 is prefrontal with weak behavioral associations, D5 is a less abundant D1-like receptor. Selectivity is what makes subtypes matter.",
q:{q:"Why is D3 a target of interest for addiction research?",
opts:["It is concentrated in limbic reward regions, so acting on it might avoid the motor effects of D2 blockade","It is the only receptor dopamine binds","It is found only in people with addictions","Blocking it eliminates dopamine synthesis"],
a:0,
why:"D3's limbic concentration offers the possibility of affecting motivation and drug-seeking without the movement problems that come from blocking D2 in motor pathways."}
});

/* ---- 5 ---- */
LESSONS.push({
id:117, branch:"dopa-rec", title:"The four pathways",
body:`
<p>Dopamine neurons are not spread evenly. They run in four distinct pathways, and a drug reaching the whole brain hits all four at once. Nearly every side effect in dopaminergic pharmacology is one of these pathways responding when you were aiming at another.</p>
<p>The ${T("mesolimbic pathway")} runs to the nucleus accumbens and drives motivation, reward learning, and effort. This is the one people mean when they talk about dopamine, and it is where dependence risk sits.</p>
<p>The ${T("mesocortical pathway")} runs to the ${T("prefrontal cortex")} and carries the working memory and executive function effects from earlier in this branch.</p>
<p>The ${T("nigrostriatal pathway")} runs to the ${T("striatum")} and controls movement. It is the pathway Parkinson's destroys, and blocking it with a drug produces ${T("extrapyramidal symptoms")}: stiffness, tremor, and restlessness.</p>
<p>The ${T("tuberoinfundibular pathway")} runs from the hypothalamus to the pituitary, and its entire job is holding ${T("prolactin")} release down. Dopamine here is a continuous brake rather than a signal.</p>
<p>That last one has a consequence worth carrying into other courses. Because dopamine suppresses prolactin tonically, anything that blocks D2 receptors raises prolactin, and anything that activates them lowers it. This is why ${T("antipsychotic","antipsychotics")} cause lactation and why cabergoline, a D2 agonist, is used to bring prolactin down — the same mechanism, driven in opposite directions.</p>`,
key:"Four pathways: mesolimbic for motivation, mesocortical for executive function, nigrostriatal for movement, tuberoinfundibular for prolactin suppression. A systemic drug hits all four.",
q:{q:"Why does blocking D2 receptors raise prolactin?",
opts:["Dopamine continuously suppresses prolactin release through the tuberoinfundibular pathway, so blocking it removes the brake","D2 receptors convert dopamine into prolactin","Prolactin and dopamine are produced by the same cells","Blocking D2 damages the pituitary gland"],
a:0,
why:"The tuberoinfundibular pathway holds prolactin down continuously. Removing that inhibition lets prolactin rise, which is why D2 antagonists raise it and D2 agonists like cabergoline lower it."}
});

/* ---- 6 ---- */
LESSONS.push({
id:118, branch:"dopa-rec", title:"What acts on them",
body:`
<p>With the families and pathways in place, the drug classes sort themselves.</p>
<p><b>Direct agonists</b> bind the receptor themselves. Cabergoline and pramipexole are D2-like agonists used for high prolactin, Parkinson's, and restless legs. Because they bypass the dopamine neuron entirely, they still work when those neurons are dying — and because they are not subject to the normal release controls, they carry an impulse-control risk that gets underestimated.</p>
<p><b>Antagonists</b> block the receptor. ${T("antipsychotic","Antipsychotics")} are D2 antagonists, and their side effect profile reads straight off the previous lesson: movement problems from nigrostriatal blockade, raised prolactin from tuberoinfundibular blockade, and blunted motivation from mesolimbic blockade. None of those are mysterious; they are the same drug action in three places it was not aimed at.</p>
<p><b>Partial agonists</b> such as aripiprazole produce a moderate response regardless of how much dopamine is around — damping signaling where it is high and supporting it where it is low. Whether that reads as agonism or antagonism depends on the local dopamine level and on ${T("receptor reserve")}.</p>
<p><b>Indirect agents</b> are everything from the previous branch: reuptake blockers, releasers, and breakdown inhibitors. They do not touch the receptor at all. They change how much dopamine is present and let the existing receptor distribution decide the consequences.</p>
<p>That distinction is the practical one. An indirect agent works through the brain's own release patterns and is limited by them. A direct agonist overrides those patterns, which makes it more powerful and much less self-limiting.</p>`,
key:"Direct agonists bypass the dopamine neuron and its controls; antagonists produce side effects pathway by pathway; indirect agents change dopamine levels and leave the receptors to decide what follows.",
q:{q:"What is the practical difference between a direct D2 agonist and a reuptake blocker?",
opts:["The agonist overrides the brain's own release patterns, while the reuptake blocker works through them and is limited by them","The agonist cannot reach the brain","Reuptake blockers act on a different receptor family","There is no meaningful difference between them"],
a:0,
why:"An indirect agent amplifies release the neuron controls, so the brain's regulation still applies. A direct agonist activates the receptor regardless of what the neuron is doing, which is why it is less self-limiting."}
});
