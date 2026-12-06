/* Unit 8 lessons: Reading the science. Replace this whole file when its lessons change. */

Object.assign(GLOSSARY,{
  "in vitro":"Done in a dish or test tube, outside a living organism. Studies on cells are in vitro.",
  "in vivo":"Done in a living organism, such as an animal or a person.",
  "preclinical":"Describes research done before testing in humans, including cell and animal studies.",
  "randomized controlled trial":"A study in which participants are randomly assigned to receive the treatment or a comparison, which is the strongest design for testing whether something works. Often shortened to RCT.",
  "placebo":"An inactive treatment, such as a sugar pill, given to a comparison group so the effect of the real treatment can be separated from expectation.",
  "placebo effect":"A real change in how someone feels or functions that comes from expecting a treatment to work, not from the treatment itself.",
  "blinding":"Keeping participants, and in double-blind studies also the researchers, unaware of who gets the real treatment, so expectations do not bias results.",
  "control group":"The comparison group in a study, which does not receive the treatment being tested.",
  "sample size":"The number of participants in a study. Small samples produce noisy, unreliable results.",
  "correlation":"A relationship in which two things tend to change together. It does not show that one causes the other.",
  "causation":"A relationship in which one thing actually produces a change in another.",
  "confounder":"A third factor that is linked to both the thing being studied and the outcome, creating a misleading apparent link between them.",
  "observational study":"A study that watches what happens to people without assigning them a treatment, so it can show links but struggles to prove cause.",
  "surrogate endpoint":"A measurable marker, such as a blood level, used in place of the outcome people actually care about, such as a heart attack.",
  "statistical significance":"A result unlikely to be due to chance alone. It does not tell you whether the effect is large or important.",
  "relative risk":"How much more or less likely an outcome is in one group compared with another, expressed as a ratio or percentage change.",
  "absolute risk":"The actual chance of an outcome happening, such as 2 in 1000. It shows how big a change really is.",
  "effect size":"How large the difference between groups is, which matters more for real-world importance than whether it is statistically significant.",
  "abstract":"The short summary at the start of a paper. It is useful for orientation but leaves out important detail.",
  "systematic review":"A review that gathers all the studies on a question using a stated method, to avoid cherry-picking.",
  "meta-analysis":"A statistical combination of results from several studies into one overall estimate.",
  "conflict of interest":"A situation in which the people running or paying for a study stand to gain from a particular result.",
  "peer review":"Scrutiny of a paper by independent experts before publication. It improves quality but does not guarantee the findings are correct.",
  "preprint":"A paper shared publicly before peer review, which means its claims have not yet been checked by independent experts."
});

LESSONS.push(
{id:69,unit:8,title:"Human, animal, and cell studies",
body:`
<p>Not all studies are equal, and the first thing to check is what was actually studied. The evidence runs along a ladder. At the bottom, ${T("in vitro")} work tests a compound on cells in a dish. Above that, animal studies test it in a living body, usually mice or rats. At the top, human studies test it in people. Cell and animal work are both ${T("preclinical")}, and animal work is also ${T("in vivo")}, meaning it happens in a living body.</p>
<p>The difficulty is that results do not carry over reliably. A compound can kill cancer cells in a dish and do nothing in a mouse. It can work in mice and fail in people. A large majority of drugs that look promising in early research never make it through human testing. The step from one level to the next is where most ideas fail.</p>
<p>There are specific reasons for this. Cells in a dish have no liver, no blood-brain barrier, and no feedback loops, so they leave out most of lessons 61 to 68. Animals metabolize drugs differently from humans, and a rodent dose scaled up to a person can mean something quite different. A mouse may also respond to a hormone in ways a human does not.</p>
<p>So when a claim says a compound "increases muscle growth" or "extends lifespan," your first question should be: in what? In cells, in rodents, or in humans? This library will label that clearly on every compound page, because the answer changes how much weight the claim deserves.</p>`,
key:"Cell and animal results often fail to carry over to humans, so always check what species or system a claim comes from.",
q:{q:"A paper reports that a compound shrinks tumors in mice. What is the most accurate takeaway?",opts:["It is a preclinical result that may not hold in humans","It proves the compound treats cancer in people","It is irrelevant to humans in every case"],a:0,
why:"Animal results are preclinical. They justify further research, but many do not carry over to humans."}},

{id:70,unit:8,title:"Sample size, placebo, and blinding",
body:`
<p>Even in humans, a study can be weak. The first thing to check is the ${T("sample size")}. With ten people, a few unusual individuals can swing the whole result, and any difference you see may be chance. Larger samples smooth that out. Many interesting findings come from small studies and fail to hold when repeated with more people.</p>
<p>The second is whether there is a comparison. A ${T("control group")} receives something else so you can tell what the treatment itself did. Without one, you cannot separate its effect from people simply getting better, or from the ${T("placebo effect")}, a real improvement that comes from expecting to improve. The placebo effect is strong, especially for pain, mood, and sleep.</p>
<p>A ${T("placebo")} is an inactive treatment that looks like the real thing. ${T("blinding")} means people do not know which they got. In a double-blind study, neither the participants nor the researchers know, which prevents expectations from shaping the results or how they are measured.</p>
<p>Put together, the gold standard is a ${T("randomized controlled trial")}, or RCT: people are randomly assigned to treatment or comparison, ideally double-blind. Randomization matters because it spreads unknown differences between people evenly across groups. An uncontrolled report of ten people who felt great is an anecdote, not evidence, however sincere it is.</p>`,
key:"Strong human evidence needs enough people, a comparison group, and ideally random assignment and blinding.",
q:{q:"Why does a trial need a placebo group?",opts:["To separate the treatment's real effect from expectation and natural recovery","To make the study cheaper","To make sure everyone gets the real treatment"],a:0,
why:"Without a comparison, an improvement could be due to expectation or natural recovery, not the treatment."}},

{id:71,unit:8,title:"Correlation and causation",
body:`
<p>Two things moving together does not mean one causes the other. This is ${T("correlation")} versus ${T("causation")}, and it is the single most common error in health claims. Ice cream sales and drowning both rise in summer, but ice cream does not cause drowning. Hot weather drives both.</p>
<p>That hidden third factor is a ${T("confounder")}. An ${T("observational study")} watches people without assigning them a treatment, so confounders are a constant risk. If people who take a supplement are healthier, it may be because they also exercise more and eat better. Statistical adjustments help, but they cannot remove every possible confounder. Only randomization reliably does.</p>
<p>Be careful with numbers as well. A headline saying a compound "doubles" some risk is a ${T("relative risk")}. Whether that matters depends on the ${T("absolute risk")}. Doubling a one in a million chance is still a one in half a million chance. Always look for both.</p>
<p>Two more traps. A ${T("surrogate endpoint")} is a marker, like a blood level, used instead of the outcome that matters, like a heart attack. Improving the marker does not always improve the outcome. And ${T("statistical significance")} only says a result is unlikely to be chance. It does not say it is large, important, or real in the way you want. A big study can find a tiny, meaningless difference and call it significant, which is why you also need the ${T("effect size")}.</p>`,
key:"A link is not a cause, relative risk can mislead without absolute risk, and a significant result is not necessarily an important one.",
q:{q:"A study reports that a compound increases a risk by 100 percent. What should you check next?",opts:["The absolute risk, to see how big the real change is","Nothing, since 100 percent is always large","Whether the compound has a long name"],a:0,
why:"Doubling a very small risk can still leave it very small. Absolute risk shows how much the real chance changes."}},

{id:72,unit:8,title:"How to read a study",
body:`
<p>Most people read the ${T("abstract")} and stop. It is a useful summary, but it is also the part most likely to be written to sound impressive. A better order is to skim the abstract, then go straight to the methods: who was studied, how many, for how long, what was compared, and what was measured. If the methods are weak, the results do not matter.</p>
<p>Then read the results for the ${T("effect size")} and not only whether it was significant. Check the limitations section, where honest authors list what could be wrong. Look at who paid for the work and whether anyone had a ${T("conflict of interest")}. That does not make a result false, but it tells you where to look harder.</p>
<p>Also note where it sits. A ${T("preprint")} has not been checked by independent experts. ${T("peer review")} improves quality but does not guarantee a result is correct. Single studies, even good ones, are rarely the last word. The strongest evidence comes from a ${T("systematic review")}, which collects all the studies on a question by a stated method, and a ${T("meta-analysis")}, which combines their results statistically.</p>
<p>That completes Foundations. You now have the vocabulary for receptors, pathways, neurotransmitters, hormones, and how drugs move through the body, plus a way of judging evidence. Everything else on Pharmora builds on it. The compound pages, the study summaries, and the interaction checker all assume you can read a mechanism, tell cell results from human ones, and ask what a number really means.</p>`,
key:"Read the methods before the results, check effect size and funding, and give the most weight to systematic reviews and well-run trials.",
q:{q:"Which type of evidence is generally strongest?",opts:["A systematic review or meta-analysis of well-run trials","A single small cell study","A personal testimonial"],a:0,
why:"Pooling many well-designed studies gives a more reliable answer than any one small study or anecdote."}}
);
