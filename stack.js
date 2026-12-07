/* Pharmora stack checker.

   This file holds the interaction rules used by the Stack page. The page is a
   reference lookup: it reports what is documented to interact between the
   compounds you select, and the mechanism behind it. It does not score a
   combination, approve one, suggest additions, or save a protocol.

   PROPS maps a property name to the compound ids that carry it. Two property
   names are computed from the compound data instead of listed here:
     "aas"          any compound whose category is aas
     "preclinical"  any compound whose evidence rating is preclinical
     "any"          every selected compound (used for counting the selection)

   A rule fires when every requirement in `need` is met:
     ids    these exact compound ids are all selected
     props  [[property, howMany], ...] at least howMany selected compounds
            carry that property
   Fields:
     sev     high | watch | note | info
     title   short headline
     what    what happens
     why     the mechanism, which is the part worth learning
     lessons Foundations lesson ids that explain the mechanism
*/

const PROPS = {
  // 17-alpha-alkylated orals. Methenolone is 1-methylated, not 17-aa, so it is
  // deliberately absent: it does not carry the same liver load.
  oral17aa:["oxandrolone","stanozolol","methandrostenolone","oxymetholone","turinabol","fluoxymesterone"],
  nineteenNor:["nandrolone","trenbolone"],
  // Already 5-alpha-reduced or otherwise not a substrate for 5-alpha reductase.
  notFiveAR:["oxandrolone","stanozolol","oxymetholone","drostanolone","methenolone"],
  stimulant:["caffeine","amphetamine","methylphenidate","clenbuterol","nicotine","modafinil"],
  ai:["anastrozole","letrozole","exemestane"],
  serm:["tamoxifen","clomiphene","raloxifene"],
  glp1:["semaglutide","tirzepatide"],
  // Raise growth hormone, which works against insulin.
  ghAxis:["somatropin","mk677","cjc1295","sermorelin","tesamorelin","ipamorelin"],
  sarm:["ostarine","rad140","lgd4033","andarine","yk11"],
  glucoseLowering:["metformin","berberine","semaglutide","tirzepatide"],
  sedating:["melatonin","ashwagandha","theanine"],
  cholinergic:["alphagpc","bacopa"],
  racetam:["piracetam","noopept"],
  hepatic:["oxandrolone","stanozolol","methandrostenolone","oxymetholone","turinabol","fluoxymesterone","ostarine","rad140","lgd4033","andarine","yk11","ashwagandha"],
  oral:["oxandrolone","stanozolol","methandrostenolone","oxymetholone","turinabol","fluoxymesterone","ostarine","rad140","lgd4033","andarine","yk11","anastrozole","letrozole","exemestane","tamoxifen","clomiphene","raloxifene","finasteride","cabergoline","metformin","berberine","modafinil","liothyronine","mk677","caffeine","creatine","melatonin","magnesium","zinc","vitamind","ashwagandha","rhodiola","tongkat","bacopa","piracetam","noopept","alphagpc","theanine","omega3","dnp","clenbuterol","amphetamine","methylphenidate","cardarine","sr9009"]
};

const SEV = {
  high:{label:"Serious", rank:0},
  watch:{label:"Caution", rank:1},
  note:{label:"Note", rank:2},
  info:{label:"Informational", rank:3}
};

const STACK_RULES = [

/* ---------- serious ---------- */
{
  id:"dnp-anything", sev:"high",
  need:{ids:["dnp"], props:[["any",2]]},
  title:"DNP alongside anything else",
  what:"DNP is the one entry in this library with no usable margin between an effect and a fatal outcome, and deaths are documented at amounts people believed were conservative. Adding any second compound removes the only thing that makes the risk legible, which is knowing what caused a symptom.",
  why:"DNP uncouples oxidative phosphorylation. Mitochondria keep burning fuel but stop capturing the energy as ATP, so it leaves as heat. Nothing in the body senses this and throttles it, and the half-life is long enough that heat accumulates across days. Hyperthermia from DNP cannot be reversed by stopping the compound, because what is already absorbed keeps working.",
  lessons:[64,66]
},
{
  id:"two-orals", sev:"high",
  need:{props:[["oral17aa",2]]},
  title:"Two or more 17-alpha-alkylated orals",
  what:"Liver strain is additive, and the markers that show it (ALT, AST, bilirubin) can move a long way before a person feels anything. Cholestatic injury and peliosis hepatis are both reported with 17-aa compounds used alone, and more than one at a time raises the exposure without raising the warning.",
  why:"The 17-alpha methyl group exists to survive first-pass metabolism in the liver. That is what makes these compounds orally active, and it is the same property that makes them hepatotoxic: the liver cannot clear them efficiently, so it is exposed for longer at higher concentrations. The modification that makes the drug work is the modification that does the damage.",
  lessons:[62,64]
},
{
  id:"t3-stim", sev:"high",
  need:{ids:["liothyronine"], props:[["stimulant",1]]},
  title:"T3 with a stimulant",
  what:"Resting heart rate, blood pressure, and cardiac oxygen demand all rise from both directions at once. Arrhythmia is the reported endpoint, and the risk is highest in anyone with an undiagnosed structural or conduction problem, which is exactly the group that does not know to be careful.",
  why:"T3 increases the number of beta-adrenergic receptors the heart expresses. A stimulant then supplies more adrenergic signal to a heart that has more places to receive it, so the effect is multiplicative rather than additive. This is why thyroid excess and adrenergic drugs are a recognized cardiac combination in clinical medicine.",
  lessons:[43,59]
},
{
  id:"multi-stim", sev:"high",
  need:{props:[["stimulant",2]]},
  title:"More than one stimulant",
  what:"Heart rate, blood pressure, and anxiety load stack, and tolerance to the subjective effect arrives faster than tolerance to the cardiovascular effect. That gap is what makes this combination deceptive: it stops feeling like much while still doing the same thing to the heart.",
  why:"These compounds reach the same adrenergic endpoint by different routes. Caffeine blocks adenosine receptors, removing a brake. Amphetamine and methylphenidate increase synaptic norepinephrine. Clenbuterol agonizes beta-2 receptors directly. Nicotine drives catecholamine release. Because the mechanisms differ, nothing saturates, and the effects sum at the receptor.",
  lessons:[43,67]
},
{
  id:"igf-glucose", sev:"high",
  need:{ids:["igf1"], props:[["glucoseLowering",1]]},
  title:"IGF-1 with a glucose-lowering compound",
  what:"Hypoglycemia is the risk, and it can arrive quickly. Symptoms are confusion, sweating, and loss of consciousness, which is a problem when the person affected is the one who has to recognise it.",
  why:"IGF-1 has enough structural similarity to insulin to bind the insulin receptor, weakly but meaningfully. Metformin, berberine, and the GLP-1 agonists all lower blood glucose by separate mechanisms. Two independent routes to the same endpoint, with no shared feedback, which is the general shape of a dangerous combination.",
  lessons:[54,58]
},
{
  id:"two-ai", sev:"high",
  need:{props:[["ai",2]]},
  title:"Two aromatase inhibitors",
  what:"Estradiol is driven far lower than intended. Reported consequences are joint pain, falling bone density, worsened lipids, loss of libido, and low mood. Bone loss is the one that does not announce itself and does not fully reverse.",
  why:"Estradiol is not a male-versus-female hormone, it is a signal men need at a specific low concentration, and the aromatase enzyme is the only route to it in men. Two inhibitors of a single enzyme do not divide the work, they compound the blockade. Exemestane is irreversible, so its effect does not clear when a dose is missed.",
  lessons:[53,54]
},

/* ---------- caution ---------- */
{
  id:"multi-aas", sev:"watch",
  need:{props:[["aas",2]]},
  title:"More than one anabolic-androgenic steroid",
  what:"Suppression of natural testosterone production is near-total with one compound and is not made worse in any gradual way by a second. What does accumulate is the rest: HDL falls further, hematocrit rises further, blood pressure rises further, and the time the axis needs to recover gets longer.",
  why:"The HPG axis responds to total androgenic signal, not to the number of compounds supplying it. The hypothalamus reads the signal, cuts GnRH, and LH and FSH fall behind it, so the testes stop producing. Adding a second compound adds its own side-effect profile on top of a shutdown that is already complete.",
  lessons:[55,56]
},
{
  id:"nor-ai-only", sev:"watch",
  need:{props:[["nineteenNor",1],["ai",1]]},
  title:"A 19-nor compound with an aromatase inhibitor only",
  what:"The aromatase inhibitor controls estradiol and does nothing about the progestogenic side of nandrolone and trenbolone. People read that as the estrogen problem being solved, then meet the symptoms anyway and raise the inhibitor, which lowers estradiol further without touching the actual cause.",
  why:"Nandrolone and trenbolone have meaningful affinity for the progesterone receptor. Progesterone receptor activity produces effects that overlap with estrogenic ones, and prolactin can rise as well. None of that runs through aromatase, so an aromatase inhibitor cannot reach it. Same symptom, different receptor.",
  lessons:[29,54]
},
{
  id:"sarm-oral", sev:"watch",
  need:{props:[["oral17aa",1],["sarm",1]]},
  title:"A SARM with a 17-alpha-alkylated oral",
  what:"Liver strain is additive. Case reports of cholestatic injury exist for RAD-140 and LGD-4033 used by themselves, and the marketing claim that SARMs are liver-safe is not supported by those reports.",
  why:"SARMs are not liver-safe by design, they are tissue-selective by design, which is a different claim. The selectivity is about which androgen receptors they activate strongly, not about what the liver has to do to clear them. Both compound classes are processed hepatically and both have documented hepatic signal.",
  lessons:[64,68]
},
{
  id:"two-sarm", sev:"watch",
  need:{props:[["sarm",2]]},
  title:"Two or more SARMs",
  what:"Androgen receptor suppression of the HPG axis and the hepatic signal both add up, while the human evidence base for any single one is thin and for combinations is absent.",
  why:"Every SARM here works through the androgen receptor, so the axis reads them the same way it reads a steroid and suppresses accordingly. The selectivity that distinguishes them is relative, not absolute. Two partial agonists at one receptor do not combine in a way anyone has measured in humans.",
  lessons:[24,56]
},
{
  id:"fin-dht", sev:"watch",
  need:{ids:["finasteride"], props:[["notFiveAR",1]]},
  title:"Finasteride with a compound it cannot act on",
  what:"No benefit for the compound selected. Finasteride is still doing its usual job on the body's own testosterone, so the side-effect profile is present without the intended protection.",
  why:"Finasteride blocks 5-alpha reductase, the enzyme that converts testosterone to DHT. Oxandrolone, stanozolol, oxymetholone, drostanolone, and methenolone are already derived from DHT or otherwise are not substrates for that enzyme. There is no conversion step left to block. The target is absent, not resistant.",
  lessons:[23,53]
},
{
  id:"fin-nandrolone", sev:"watch",
  need:{ids:["finasteride","nandrolone"]},
  title:"Finasteride with nandrolone works backwards",
  what:"Blocking 5-alpha reductase makes nandrolone more androgenic in scalp and prostate tissue, not less. This is the opposite of what the combination is usually chosen for.",
  why:"5-alpha reductase converts nandrolone to dihydronandrolone, which binds the androgen receptor more weakly than nandrolone itself. In tissues rich in that enzyme the conversion is protective. Blocking it leaves the stronger parent compound in place. The same enzyme that strengthens testosterone weakens nandrolone, so an inhibitor has opposite consequences depending on the substrate.",
  lessons:[26,54]
},
{
  id:"gh-glucose", sev:"watch",
  need:{props:[["ghAxis",1],["glucoseLowering",1]]},
  title:"A growth hormone compound with a glucose-lowering compound",
  what:"The two work against each other on blood sugar, and the result is harder to predict than either alone. Fasting glucose and HbA1c stop being readable as a measure of what any single compound is doing.",
  why:"Growth hormone is diabetogenic. It reduces insulin sensitivity in muscle and fat and promotes hepatic glucose output, which is part of how it spares protein and mobilises fat. Metformin and the GLP-1 agonists push in the opposite direction by separate routes. Opposing drugs on one endpoint do not cancel cleanly, they widen the range the endpoint moves through.",
  lessons:[58,60]
},
{
  id:"gh-t3", sev:"watch",
  need:{props:[["ghAxis",1]], ids:["liothyronine"]},
  title:"A growth hormone compound with T3",
  what:"Thyroid levels end up higher than the T3 alone accounts for, which matters because the cardiac effects of thyroid excess track the level rather than the source.",
  why:"Growth hormone increases peripheral conversion of T4 to T3 by deiodinase enzymes. Starting GH often unmasks a thyroid picture that was previously compensated. Adding T3 on top of that raises the endogenous contribution and the exogenous one together.",
  lessons:[59,60]
},
{
  id:"ash-t3", sev:"watch",
  need:{ids:["ashwagandha","liothyronine"]},
  title:"Ashwagandha with T3",
  what:"Ashwagandha has been reported to raise thyroid hormone levels, including a published case of thyrotoxicosis in someone taking it as a supplement. On top of exogenous T3 the effects add.",
  why:"The mechanism is not fully characterized, which is part of the point. A supplement with an uncharacterized effect on a hormone axis is harder to reason about than a drug with a known one, because there is no dose-response curve to work from and no reason to expect the effect to be consistent between products.",
  lessons:[59,69]
},
{
  id:"serm-ai", sev:"watch",
  need:{props:[["serm",1],["ai",1]]},
  title:"A SERM with an aromatase inhibitor",
  what:"Tamoxifen measurably lowers plasma anastrozole, by roughly 27% in the trial that looked at it directly. The aromatase inhibitor is doing less than the amount taken implies, which is invisible without bloodwork.",
  why:"This was found in the ATAC trial, where the combination arm did worse than anastrozole alone. The interaction is pharmacokinetic rather than pharmacodynamic: the two drugs have separate targets, but one changes how much of the other is circulating. It is a clean example of why interactions cannot be predicted from mechanism alone.",
  lessons:[68,70]
},
{
  id:"glp1-oral", sev:"watch",
  need:{props:[["glp1",1],["oral",1]]},
  title:"A GLP-1 agonist with oral compounds",
  what:"Oral absorption becomes slower and less consistent. Anything where timing or steady levels matter is affected, and the change is largest in the first weeks and after any increase.",
  why:"GLP-1 agonists slow gastric emptying, which is part of how they produce satiety. An oral drug's absorption profile assumes a normal rate of delivery to the small intestine. Slow that down and peak concentration falls and arrives later, even though the total amount absorbed may be unchanged.",
  lessons:[62,66]
},
{
  id:"hepatic-ash", sev:"watch",
  need:{ids:["ashwagandha"], props:[["hepatic",2]]},
  title:"Ashwagandha alongside another compound with hepatic signal",
  what:"Ashwagandha has accumulated case reports of liver injury, including cholestatic hepatitis, in people taking it as directed. Combined with anything else carrying hepatic signal it adds exposure that would not be expected from a herbal supplement.",
  why:"Herbal products are not held to the identity and content standards drugs are, so the compound responsible for a reported injury is often unidentified and the amount present varies between products. That uncertainty is itself the risk: an unquantified hepatic load cannot be subtracted from a total.",
  lessons:[64,69]
},
{
  id:"berb-metformin", sev:"watch",
  need:{ids:["berberine","metformin"]},
  title:"Berberine with metformin",
  what:"Glucose lowering and gastrointestinal effects are both additive, and berberine separately raises levels of other drugs cleared by CYP3A4, which widens the effect beyond these two.",
  why:"Both reach AMPK activation and both reduce hepatic glucose output, so this is two routes to one endpoint. Berberine also inhibits CYP3A4 and P-glycoprotein, which is why it interacts with far more than its label suggests: a CYP inhibitor affects every drug that enzyme clears, not only ones with a related mechanism.",
  lessons:[58,68]
},

/* ---------- notes ---------- */
{
  id:"aas-stim", sev:"note",
  need:{props:[["aas",1],["stimulant",1]]},
  title:"An anabolic-androgenic steroid with a stimulant",
  what:"Blood pressure rises from both. AAS also raise hematocrit, so the blood is thicker while the stimulant raises heart rate and constricts vessels.",
  why:"The two act on different parts of the same system. AAS change the substrate, raising red cell mass and shifting lipids over weeks. Stimulants change the acute demand through adrenergic signaling. Chronic structural change plus acute load is the combination that shows up in cardiac event reports.",
  lessons:[43,60]
},
{
  id:"multi-sedating", sev:"note",
  need:{props:[["sedating",2]]},
  title:"More than one sedating compound",
  what:"Additive drowsiness, and next-day grogginess is the common complaint. Relevant to anything requiring alertness the following morning.",
  why:"Melatonin acts on MT1 and MT2 receptors and shifts circadian timing rather than sedating directly. Ashwagandha appears to act partly through GABAergic pathways. Theanine is also GABAergic and raises alpha wave activity. Different entry points into overlapping systems, so they sum without any one saturating.",
  lessons:[45,48]
},
{
  id:"racetam-choline", sev:"note",
  need:{props:[["racetam",1],["cholinergic",1]]},
  title:"A racetam with a choline source",
  what:"Commonly paired on the reasoning that racetams increase demand for acetylcholine and a choline source supplies the precursor. Reported effect is mixed: some people find headaches reduced, others notice nothing.",
  why:"The headache attributed to racetams is usually explained as acetylcholine depletion, with alpha-GPC supplying choline to replenish it. The mechanism is plausible and the controlled evidence is thin, which makes this a good example of a mechanism-led practice that has not been tested properly.",
  lessons:[44,70]
},
{
  id:"two-cholinergic", sev:"note",
  need:{props:[["cholinergic",2]]},
  title:"Two cholinergic compounds",
  what:"Additive cholinergic effect. At higher intakes this presents as headache, nausea, or low mood rather than as improved cognition.",
  why:"More acetylcholine signaling is not monotonically better. Cholinergic systems have an optimum, and pushing past it degrades the same functions it improves below it. This is the general shape of most neurotransmitter interventions and the reason more of a working compound stops working.",
  lessons:[44,50]
},
{
  id:"cab-stim", sev:"note",
  need:{ids:["cabergoline"], props:[["stimulant",1]]},
  title:"Cabergoline with a stimulant",
  what:"Both increase dopaminergic signaling by different routes. Reported effects of overshooting are nausea, impulsivity, and difficulty sleeping.",
  why:"Cabergoline is a direct D2 agonist, binding the receptor itself. Stimulants increase how much dopamine is present in the synapse. Agonist plus more endogenous ligand at one receptor family is the same additive pattern as two stimulants, and the D2 receptor is also where cabergoline's prolactin effect comes from.",
  lessons:[22,41]
},
{
  id:"zinc-mag", sev:"note",
  need:{ids:["zinc","magnesium"]},
  title:"Zinc with magnesium",
  what:"At high intakes they compete for absorption, so taking both together can mean absorbing less of each than the amounts suggest. Ordinary dietary amounts are not a problem.",
  why:"Both are divalent cations and share intestinal transport routes. Absorption of minerals is saturable and competitive, so the ratio matters as much as the amount. Zinc also competes with copper over time, which is why sustained high zinc intake produces copper deficiency.",
  lessons:[62,65]
},
{
  id:"creatine-caffeine", sev:"note",
  need:{ids:["creatine","caffeine"]},
  title:"Creatine with caffeine",
  what:"Often claimed to blunt creatine's effect. The claim traces to one 1996 study, later work has largely failed to reproduce it, and current evidence does not support avoiding the combination.",
  why:"Worth knowing as a case study in how a single small finding becomes received wisdom. The original study was small, the proposed mechanism involving muscle relaxation time was never confirmed, and the finding did not replicate. Nothing about the mechanism of either compound predicts an interaction.",
  lessons:[70,71]
},
{
  id:"preclinical", sev:"note",
  need:{props:[["preclinical",1]]},
  title:"Something selected has preclinical evidence only",
  what:"For these compounds there is no human interaction data at all. Nothing appearing or not appearing above reflects anything measured in people.",
  why:"Interaction data comes from human pharmacokinetic studies, trial safety reporting, and post-marketing surveillance. A compound that never reached human trials has none of those. Animal and cell data can describe a mechanism but cannot tell you what happens alongside another drug in a person, because interactions usually turn on metabolism and clearance rather than on mechanism.",
  lessons:[69,71]
},

/* ---------- informational ---------- */
{
  id:"caff-thea", sev:"info",
  need:{ids:["caffeine","theanine"]},
  title:"Caffeine with theanine",
  what:"Theanine reduces the jitteriness and blood pressure response to caffeine while leaving the alertness largely intact. This is one of the better-supported pairings in the nootropics category.",
  why:"The two act on separate systems that converge on arousal. Caffeine blocks adenosine receptors, removing inhibition. Theanine increases alpha wave activity and appears to act GABAergically, adding inhibition back in a different place. The result is one effect damped without the other being removed, which is unusual and why the pairing holds up.",
  lessons:[45,50]
},
{
  id:"hcg-ai", sev:"info",
  need:{ids:["hcg"], props:[["ai",1]]},
  title:"hCG with an aromatase inhibitor",
  what:"A documented and intended pairing rather than a conflict. hCG drives testicular testosterone production, which raises the substrate available for aromatization, and the inhibitor is there for that reason.",
  why:"hCG mimics LH at the LH receptor on Leydig cells. Stimulated Leydig cells also express aromatase, so hCG raises estradiol by two routes at once: more testosterone to convert, and more conversion happening locally. This is why the estradiol response to hCG is larger than the testosterone rise alone predicts.",
  lessons:[55,56]
},
{
  id:"cab-nor", sev:"info",
  need:{props:[["nineteenNor",1]], ids:["cabergoline"]},
  title:"Cabergoline with a 19-nor compound",
  what:"An intended pairing. Cabergoline is chosen specifically to address the prolactin side of nandrolone and trenbolone, which an aromatase inhibitor cannot reach.",
  why:"Prolactin release from the pituitary is held back by dopamine acting at D2 receptors. Cabergoline is a D2 agonist, so it restores that brake directly. This is the mechanism the aromatase route misses, and it is why the two management approaches are not interchangeable.",
  lessons:[41,55]
},
{
  id:"vitd-mag", sev:"info",
  need:{ids:["vitamind","magnesium"]},
  title:"Vitamin D with magnesium",
  what:"Magnesium is required to activate vitamin D, so low magnesium can mean supplemented vitamin D does less than expected and blood levels respond poorly.",
  why:"The enzymes that hydroxylate vitamin D in the liver and kidney, turning it into 25(OH)D and then calcitriol, are magnesium-dependent. Vitamin D is a hormone rather than a vitamin in any useful sense, and like other hormones it needs a conversion chain to reach its active form. A missing cofactor stalls the chain regardless of how much precursor is available.",
  lessons:[53,54]
}
];
