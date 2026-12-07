/* Nootropics — Serotonin lifecycle branch.
   Where serotonin comes from, how it is cleared, and the fact that most of it
   is not in the brain at all. The receptors get their own branch. */

Object.assign(GLOSSARY,{
  "serotonin syndrome":"A dangerous excess of serotonin signaling, with agitation, fever, rigidity, and rapid heart rate. It usually results from combining two drugs that raise serotonin by different mechanisms.",
  "MAO-A":"The form of monoamine oxidase that preferentially breaks down serotonin and norepinephrine. MAO-B favors dopamine.",
  "5-HT1A autoreceptor":"A serotonin receptor on the serotonin neuron itself that reduces further firing. Its gradual desensitization is the leading explanation for why SSRIs take weeks to work.",
  "platelet":"A blood cell fragment involved in clotting. Platelets take up and store serotonin, which is why SSRIs can increase bleeding risk."
});

/* ---- 1 ---- */
LESSONS.push({
id:125, branch:"sero-life", title:"Building serotonin",
body:`
<p>${T("serotonin")} is built from ${T("tryptophan")}, an amino acid from protein in the diet, in two steps that should look familiar. ${T("tryptophan hydroxylase")} converts tryptophan to ${T("5-HTP")}, and a decarboxylase converts 5-HTP to serotonin. As with dopamine, the first step is the ${T("rate-limiting step")} and the second is fast.</p>
<p>But serotonin synthesis has a constraint dopamine does not, and it sits before the enzymes. Tryptophan crosses the ${T("blood-brain barrier")} on the ${T("large neutral amino acid transporter")}, which it shares with tyrosine, leucine, valine, and several others. They compete for the same carrier. So the amount of tryptophan reaching the brain depends not on how much tryptophan you ate but on its <em>ratio</em> to the competing amino acids.</p>
<p>This produces the well-known and widely misunderstood turkey effect. Turkey is not unusually high in tryptophan, and a protein-rich meal actually delivers so many competing amino acids that less tryptophan reaches the brain. A carbohydrate-rich meal does the opposite: insulin pulls the competing amino acids into muscle, leaving tryptophan with less competition at the transporter.</p>
<p>Unlike tyrosine hydroxylase, tryptophan hydroxylase is <em>not</em> normally saturated, so supply genuinely can limit serotonin synthesis. That is why ${T("5-HTP")} raises serotonin more reliably than tryptophan does: it bypasses both the transporter competition and the rate-limiting enzyme. It is also why 5-HTP carries a real ${T("serotonin syndrome")} risk alongside anything else serotonergic, which tryptophan largely does not.</p>`,
key:"Tryptophan competes for brain entry with other large amino acids, so the ratio matters more than the amount. 5-HTP bypasses both that competition and the rate-limiting enzyme.",
q:{q:"Why does a high-protein meal reduce tryptophan reaching the brain?",
opts:["It supplies competing amino acids that use the same transporter","Protein destroys tryptophan during digestion","Tryptophan is only absorbed on an empty stomach","Protein blocks tryptophan hydroxylase directly"],
a:0,
why:"Tryptophan shares the large neutral amino acid transporter with several others. More competitors means a smaller share of the carrier, so the ratio decides brain entry, not the absolute amount."}
});

/* ---- 2 ---- */
LESSONS.push({
id:126, branch:"sero-life", title:"Release and clearance",
body:`
<p>Serotonin is packaged by ${T("VMAT2")}, the same transporter that handles dopamine, and released on firing in the usual way. Clearance is where the interesting pharmacology lives.</p>
<p>${T("SERT")}, the serotonin transporter, performs reuptake and is the target of the SSRIs — the most prescribed psychiatric drug class there is. ${T("MAO-A")} breaks down what is not recovered. ${T("COMT")} plays no part here, because serotonin is not a ${T("catecholamine")}.</p>
<p>Blocking SERT raises synaptic serotonin within hours. Yet the clinical effect of an SSRI takes weeks. That gap is one of the most informative facts in neuropharmacology, because it proves the therapeutic effect is not simply "more serotonin" — if it were, it would arrive the same day.</p>
<p>The leading explanation is the ${T("5-HT1A autoreceptor")}. Serotonin neurons carry these on themselves, and when synaptic serotonin rises the autoreceptors sense it and cut firing, largely cancelling the increase. Over two to four weeks they ${T("desensitization","desensitize")}, the brake weakens, and firing recovers while reuptake is still blocked. Only then does serotonin signaling actually rise.</p>
<p>The lesson generalizes well beyond SSRIs: the acute pharmacological action of a drug and the adaptation it provokes can be different things, and the adaptation is often what matters. A mechanism that explains the first day may explain nothing about the outcome.</p>`,
key:"SSRIs raise synaptic serotonin in hours but work in weeks, because 5-HT1A autoreceptors initially cancel the increase and must desensitize first. The adaptation matters more than the acute action.",
q:{q:"Why do SSRIs take weeks to work despite blocking reuptake within hours?",
opts:["5-HT1A autoreceptors sense the rise and cut firing, and must desensitize over weeks before signaling actually increases","The drug takes weeks to cross the blood-brain barrier","SERT is only expressed intermittently","Serotonin synthesis has to increase first, which is slow"],
a:0,
why:"The autoreceptor brake cancels the acute increase. Only as those receptors desensitize does firing recover while reuptake stays blocked, which is when the effect appears."}
});

/* ---- 3 ---- */
LESSONS.push({
id:127, branch:"sero-life", title:"The ninety percent that is not in your brain",
body:`
<p>Around ninety percent of the body's serotonin is in the gut, produced by ${T("enterochromaffin cells")} in the intestinal lining. Most of the rest is in ${T("platelet","platelets")}. Only a small fraction is in the brain, and the two pools are entirely separate: gut serotonin cannot cross the ${T("blood-brain barrier")}, and brain serotonin is synthesized locally from tryptophan that did cross.</p>
<p>This explains the side effect profile of every serotonergic drug. SSRIs block SERT wherever it appears, including the gut, so nausea, cramping, and altered bowel habit are extremely common in the first weeks. Those are not incidental; they are the same drug action in the tissue holding most of the target.</p>
<p>Platelets have no synthesis machinery of their own and take up serotonin from blood through SERT, storing it for release during clotting. Block SERT and platelets load less serotonin, which measurably increases bleeding risk — a real interaction with anticoagulants and with NSAIDs that gets overlooked because it sounds unrelated to a psychiatric drug.</p>
<p>The general principle is worth carrying: a receptor or transporter targeted for a brain effect almost never exists only in the brain. Side effects are usually the same mechanism operating in tissue you were not thinking about, which makes them predictable rather than mysterious once you know the distribution.</p>
<p>It also means that claims about raising serotonin for mood with a supplement acting on the gut are confusing two separate pools. The relevant one is the small fraction behind the barrier, and most peripheral interventions never reach it.</p>`,
key:"Ninety percent of serotonin is in the gut and the pools do not mix. SSRI nausea and bleeding risk are the same mechanism acting where most of the target actually is.",
q:{q:"Why do SSRIs commonly cause nausea and gut symptoms?",
opts:["SERT is blocked in the gut too, which holds most of the body's serotonin","The tablets irritate the stomach lining directly","Brain serotonin travels to the gut and accumulates","Gut bacteria metabolize the drug into an irritant"],
a:0,
why:"Around ninety percent of the body's serotonin is in the gut. Blocking SERT there produces the same pharmacological effect in the tissue holding most of the target."}
});
