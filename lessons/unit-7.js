/* Unit 7 lessons: Pharmacology basics. Replace this whole file when its lessons change. */

Object.assign(GLOSSARY,{
  "pharmacodynamics":"What a drug does to the body: its effects, and how it produces them at receptors and pathways.",
  "pharmacokinetics":"What the body does to a drug: how it is absorbed, distributed, metabolized, and excreted.",
  "dose-response curve":"A graph showing how the size of an effect changes as the amount of a drug increases. Effects usually level off at a maximum.",
  "therapeutic index":"The gap between an amount that produces the intended effect and one that causes harm. A narrow gap means little room for error.",
  "absorption":"The movement of a substance from where it enters the body into the bloodstream.",
  "bioavailability":"The fraction of a dose that reaches the bloodstream in active form.",
  "first-pass metabolism":"The breakdown of a swallowed substance by the gut wall and liver before it ever reaches the general circulation.",
  "route of administration":"The way a substance enters the body, such as by mouth, injection, skin, or inhalation.",
  "distribution":"The spread of a substance from the blood into the body's tissues and fluids.",
  "volume of distribution":"A measure of how widely a substance spreads through the body relative to staying in the blood. A large volume means it moves into tissues.",
  "plasma protein binding":"The attachment of a substance to proteins in the blood. Bound substance is inactive and cannot leave the bloodstream.",
  "lipophilic":"Fat-loving. A lipophilic substance dissolves in fats and crosses cell membranes easily, including the blood-brain barrier.",
  "P-glycoprotein":"A pump in the gut wall, brain capillaries, and other barriers that pushes many substances back out, limiting how much gets in.",
  "metabolism":"The chemical changes the body makes to a substance, mostly in the liver, usually to make it easier to remove.",
  "cytochrome P450":"A large family of liver enzymes, shortened to CYP, that break down most drugs. Different CYP enzymes handle different drugs.",
  "glucuronidation":"A common liver step that attaches a sugar-like group to a substance so it dissolves in water and can be excreted.",
  "metabolite":"A substance produced when the body metabolizes a drug. It may be inactive, active, or toxic.",
  "prodrug":"A drug that is inactive as taken and becomes active only after the body metabolizes it.",
  "hepatotoxicity":"Damage to the liver caused by a substance.",
  "excretion":"The removal of a substance from the body, mainly through the kidneys in urine and the liver in bile.",
  "clearance":"How quickly the body removes a substance from the blood, measured as the volume of blood cleared per unit of time.",
  "steady state":"The point in repeated exposure at which the amount going in equals the amount being removed, so levels stay roughly constant.",
  "ester":"A chemical group attached to a molecule. On some injectable hormones, a longer ester slows release from the injection site.",
  "physical dependence":"A state in which the body has adapted to a substance so that stopping it produces withdrawal symptoms.",
  "addiction":"Compulsive use of a substance despite harm. It is different from physical dependence, which can occur without it.",
  "withdrawal":"The symptoms that appear when a substance the body has adapted to is stopped or reduced.",
  "rebound effect":"A temporary swing in the opposite direction after a drug wears off, such as heightened anxiety after a sedative fades.",
  "cross-tolerance":"Tolerance to one drug that also reduces the effect of related drugs acting on the same system.",
  "sensitization":"An increase in response to a substance after repeated exposure, the opposite of tolerance.",
  "enzyme inhibitor":"A substance that slows an enzyme, so anything the enzyme breaks down lasts longer and builds up.",
  "enzyme induction":"An increase in the amount of an enzyme, caused by a substance, so that other substances are broken down faster.",
  "additive effect":"When two substances with similar actions combine so that their effects add together.",
  "synergistic":"When two substances together produce a larger effect than the sum of what each does alone."
});

LESSONS.push(
{id:61,unit:7,title:"What pharmacology is",
body:`
<p>Pharmacology is the study of how substances interact with the body, and it splits neatly into two questions. ${T("pharmacodynamics")} asks what the drug does to the body: which receptors it hits, which pathways it changes, what effect results. ${T("pharmacokinetics")} asks what the body does to the drug: how it gets in, where it goes, how it is broken down, and how it leaves.</p>
<p>Units 1 to 6 were mostly pharmacodynamics. The remaining lessons in this unit are pharmacokinetics, and the two meet in every real question. A drug with a perfect mechanism does nothing if it never reaches its target, and a drug that reaches it too long can cause problems that its mechanism alone would never predict.</p>
<p>Effects depend on amount. A ${T("dose-response curve")} plots how the effect changes as exposure rises. It usually climbs and then flattens at a maximum, after which more drug adds side effects without adding benefit. Side effects often have their own curve, which can start rising before the wanted effect has peaked.</p>
<p>The gap between those two curves is the ${T("therapeutic index")}. A wide gap means a large safety margin. A narrow one, as with lithium, digoxin, and some hormones, means the helpful amount and the harmful amount are close together, so small differences between people matter. This is the main reason this library does not list dosing: the safe range depends on the person, and the margin is not the same for every compound.</p>`,
key:"Pharmacodynamics is what a drug does, pharmacokinetics is what the body does to it, and a narrow therapeutic index leaves little room for error.",
q:{q:"What does pharmacokinetics describe?",opts:["What the body does to a drug over time","Which receptors a drug binds","How a drug is made in a laboratory"],a:0,
why:"Pharmacokinetics covers absorption, distribution, metabolism, and excretion. Receptor effects belong to pharmacodynamics."}},

{id:62,unit:7,title:"Absorption",
body:`
<p>${T("absorption")} is how a substance gets from where it enters the body into the blood. The ${T("route of administration")} decides a great deal: swallowing, injecting under the skin or into muscle, putting it under the tongue, through the skin, or breathing it in. Each has a different speed and a different fraction that arrives.</p>
<p>That fraction is the ${T("bioavailability")}. An injection into a vein delivers all of it by definition. A swallowed dose has to survive stomach acid, digestive enzymes, and a wall of gut cells, and often only a part gets through.</p>
<p>The biggest obstacle for swallowed drugs is ${T("first-pass metabolism")}. Blood from the gut goes straight to the liver through the portal vein before reaching the rest of the body, and the liver breaks down much of what it receives. Some drugs lose most of their dose this way. Routes that bypass the gut, such as sublingual, skin, or injection, avoid it.</p>
<p>Other factors matter too. Fat-soluble substances cross membranes easily, while charged or large molecules do not. Food in the stomach can slow or change absorption. For injections, the form matters: something in an oil-based solution is released slowly from the injection site, while a water-based one is taken up quickly. The same compound can look very different depending on how it is taken.</p>`,
key:"The route decides how much of a dose arrives and how fast, and swallowed drugs lose some to first-pass metabolism in the liver.",
q:{q:"What is first-pass metabolism?",opts:["Breakdown of a swallowed substance by the gut and liver before it reaches the general circulation","The first time a drug binds a receptor","The fastest phase of excretion"],a:0,
why:"Blood from the gut passes through the liver first, which can break down a large share of the dose before it reaches the rest of the body."}},

{id:63,unit:7,title:"Distribution and the blood-brain barrier",
body:`
<p>Once in the blood, a substance spreads into the body, which is ${T("distribution")}. Where it goes depends on several things. How well it dissolves in fat, how much it binds to proteins, and how well it crosses the walls of blood vessels all matter.</p>
<p>Much of the drug in the blood is attached to carrier proteins, as lesson 60 described for hormones. This is ${T("plasma protein binding")}. Bound drug is inactive and stuck in the blood, and only the free portion reaches tissues. Two drugs that compete for the same carrier can bump each other off, raising the free level of one.</p>
<p>The ${T("volume of distribution")} captures where a substance ends up. A small volume means it stays in the blood. A large one means it moves into tissues, often because it is ${T("lipophilic")} and builds up in fat. Substances stored in fat can leave slowly, which can make them last much longer than the blood level suggests.</p>
<p>The ${T("blood-brain barrier")} is the hardest checkpoint. Small, fat-soluble, uncharged molecules slip across, while large or charged ones mostly cannot. On top of that, pumps like ${T("P-glycoprotein")} actively push many substances back out. A compound can bind the right receptor perfectly and still do nothing in the brain if it cannot get in, and the same barrier is why the brain-affecting properties of otherwise similar compounds can differ so much.</p>`,
key:"Where a substance goes depends on protein binding and fat solubility, and the blood-brain barrier blocks many compounds from the brain.",
q:{q:"Which kind of molecule crosses the blood-brain barrier most easily?",opts:["Small, fat-soluble, uncharged molecules","Large, charged molecules","Molecules bound tightly to blood proteins"],a:0,
why:"Small, lipophilic, uncharged molecules diffuse through the barrier. Large, charged, or protein-bound molecules mostly cannot."}},

{id:64,unit:7,title:"Metabolism and the liver",
body:`
<p>The body treats most drugs as foreign chemicals to be removed, and ${T("metabolism")} is how it prepares them for removal. The liver does most of the work. Its main tools are the ${T("cytochrome P450")} enzymes, usually called CYPs, a family of dozens of enzymes that chemically modify drugs, typically by adding an oxygen.</p>
<p>A second step often follows. In ${T("glucuronidation")}, the liver attaches a bulky water-soluble group to the drug, which makes it easy for the kidneys or bile to carry away. Fat-soluble substances would otherwise be reabsorbed and could linger for a long time.</p>
<p>The products are ${T("metabolite","metabolites")}, and they vary in what they do. Most are inactive. Some are still active, sometimes even more than the original. A ${T("prodrug")} is designed to depend on this: codeine is mostly inactive until a CYP enzyme converts it into morphine, which is why people with low activity of that enzyme get little pain relief. And some metabolites are toxic.</p>
<p>The liver is therefore also where many drugs cause harm. ${T("hepatotoxicity")} is a major reason medicines are withdrawn. A related example is the chemical change made to some oral anabolic steroids, which lets them survive first-pass metabolism. That same change is linked to liver strain, one of the reasons those compounds carry specific warnings.</p>`,
key:"The liver, mainly through CYP enzymes, converts drugs into metabolites that may be inactive, active, or toxic.",
q:{q:"What is a prodrug?",opts:["A drug that is inactive until the body metabolizes it into its active form","A drug that is always toxic","A drug that cannot be metabolized"],a:0,
why:"A prodrug depends on metabolism to become active. Codeine, converted to morphine, is a common example."}},

{id:65,unit:7,title:"Excretion",
body:`
<p>${T("excretion")} is the final step: getting the substance out. The kidneys are the main route. They filter blood, and water-soluble substances pass into urine. Many drugs are also actively pumped into the kidney's tubes, which speeds removal beyond simple filtering.</p>
<p>The liver is the second route. Some drugs and metabolites are released in bile, travel into the intestine, and leave in stool. Others are reabsorbed from the gut and sent round again, which can extend how long a drug lasts. Smaller amounts leave through the lungs, sweat, and breast milk.</p>
<p>Water-soluble substances can leave as they are. Fat-soluble ones cannot, because they would be reabsorbed in the kidney, which is exactly why the liver's job in lesson 64 is to make them water-soluble first. Metabolism and excretion work as a pair.</p>
<p>Speed is measured as ${T("clearance")}: how much blood is completely cleared of a drug per unit of time. Anything that slows clearance makes a drug accumulate. In kidney disease, drugs that depend on the kidneys build up, and in liver disease the same happens with drugs that depend on the liver. Age matters too, since both organs slow with age, which is a major reason older adults often need lower amounts of many medicines.</p>`,
key:"Kidneys and liver remove drugs, and anything that slows clearance, from organ disease to age, makes them build up.",
q:{q:"Why do fat-soluble drugs generally need metabolism before excretion?",opts:["They would be reabsorbed by the kidneys unless made water-soluble","They cannot be metabolized","They are removed only by the lungs"],a:0,
why:"Fat-soluble molecules slip back across membranes in the kidney, so the liver converts them into water-soluble forms that stay in the urine."}},

{id:66,unit:7,title:"Half-life",
body:`
<p>The ${T("half-life")} of a substance is the time it takes for its level in the blood to fall by half. After one half-life, half remains. After two, a quarter. After three, an eighth. Roughly five half-lives are needed for a substance to be almost entirely gone, with about 3 percent left.</p>
<p>The same math applies to building up. With repeated exposure, levels climb until the amount going in matches the amount being removed. This plateau is ${T("steady state")}, and it takes about five half-lives to reach, no matter how large or small the amount. A drug with a half-life of a day reaches steady state in roughly five days. One with a half-life of a week takes about a month.</p>
<p>Half-life is not always the same as how long something works. A short half-life may still produce effects that outlast it, because receptors have adapted or because it triggered a slower pathway. The reverse also happens. Fast-clearing drugs with short half-lives often produce sharper withdrawal, since the level drops quickly.</p>
<p>For injected hormones, there is an extra layer. An ${T("ester")} is a chemical chain attached to the molecule that slows its release from the injection site, so the effective half-life depends on the ester as much as the hormone. This is why the same hormone can have very different timings depending on how it is formulated, and why the half-life listed for a compound should always be read with its form in mind.</p>`,
key:"Half-life is the time for a level to fall by half, and about five half-lives are needed to clear a substance or reach steady state.",
q:{q:"A substance has a half-life of 6 hours. How much remains after 18 hours?",opts:["One eighth of the original","One half of the original","One quarter of the original"],a:0,
why:"18 hours is three half-lives. The level halves three times, leaving one eighth."}},

{id:67,unit:7,title:"Tolerance, dependence, and withdrawal",
body:`
<p>Three words get mixed up constantly, and they mean different things. ${T("tolerance")} is needing more for the same effect. ${T("physical dependence")} is the body adapting so that stopping causes ${T("withdrawal")}. ${T("addiction")} is compulsive use despite harm. A person can be physically dependent without being addicted, as with many blood pressure or antidepressant medications, and the reverse is also possible.</p>
<p>Tolerance comes from two sources. Pharmacodynamic tolerance is the receptor adaptation from lesson 18: desensitization and downregulation. Pharmacokinetic tolerance happens when repeated exposure increases the liver enzymes that break the drug down, so less of it reaches the blood. Some drugs produce both.</p>
<p>Withdrawal usually looks like the opposite of the drug's effect. The brain adapted to the drug's presence by pushing the other way, and when the drug leaves, that push is unopposed. Stopping a sedative leaves the brain over-excited. Stopping a stimulant leaves it under-stimulated. A milder version of this is the ${T("rebound effect")}, a temporary swing the other way as a drug wears off.</p>
<p>Two related ideas round it out. ${T("cross-tolerance")} means tolerance to one drug also reduces the effect of related drugs, which is why someone tolerant to one sedative needs more of another. ${T("sensitization")} is the reverse: with some drugs, repeated exposure increases the response. Some withdrawal, particularly from alcohol and sedatives, can be medically dangerous, so stopping should be done with medical guidance.</p>`,
key:"Tolerance, physical dependence, and addiction are three different things, and withdrawal tends to be the opposite of the drug's effect.",
q:{q:"Which statement is correct?",opts:["A person can be physically dependent on a medication without being addicted to it","Physical dependence and addiction are always the same","Withdrawal is always identical to the drug's effects"],a:0,
why:"Dependence is the body's adaptation, while addiction is compulsive use despite harm. They are related but separate."}},

{id:68,unit:7,title:"Drug interactions and CYP enzymes",
body:`
<p>Interactions come in two kinds. Pharmacokinetic interactions happen when one substance changes how the body handles another. Pharmacodynamic interactions happen when two substances act on the same target or system, so their effects combine.</p>
<p>The classic pharmacokinetic examples involve CYP enzymes. An ${T("enzyme inhibitor")} slows an enzyme, so the drugs it breaks down build up. Grapefruit juice does this to a gut CYP enzyme called CYP3A4, which is why it carries warnings on many medicine labels. The opposite is ${T("enzyme induction")}: some substances increase the amount of an enzyme, so other drugs are cleared faster and work less well. St. John's wort does this to CYP3A4 and has reduced the effect of many medications, including birth control.</p>
<p>Pharmacodynamic interactions are what you saw in earlier units. Two sedatives together have an ${T("additive effect")}, and some combinations are ${T("synergistic")}, producing more than the sum. Two serotonin-raising drugs risk serotonin syndrome. A stimulant plus another stimulant stacks the load on the heart.</p>
<p>This is why interactions are the most useful thing a reference site can show. A person usually knows what a single compound does, but not what it does with the rest of what they take. When the compound pages in this library list interactions, they will name which kind they are, because the mechanism tells you whether the problem is more drug in the blood or more effect at the target.</p>`,
key:"Interactions either change how much drug reaches the blood or combine effects at the same target, and CYP enzymes are the usual culprit for the first kind.",
q:{q:"A substance inhibits the CYP enzyme that clears a certain drug. What happens to that drug's level?",opts:["It rises because it is cleared more slowly","It falls because it is cleared faster","It is unchanged"],a:0,
why:"Inhibiting the enzyme slows breakdown, so the drug accumulates and its effects, including side effects, increase."}}
);
