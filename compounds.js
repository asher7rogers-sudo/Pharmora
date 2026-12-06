/* Pharmora compound database.
   One entry per compound. The Compounds page, search, and filters are built from this file.
   Deliberately no dosing information: amounts vary by person and context.

   Field guide
     id        unique slug, used in links
     name      display name
     aliases   other names people search for
     cat       category key from CATEGORIES below
     cls       drug class, one line
     summary   one sentence: what it is
     mech      how it works, mechanism only
     targets   receptors, enzymes, and pathways it acts on
     evidence  one of: strong, moderate, limited, preclinical
     evNote    what kind of research exists, stated plainly
     effects   what research reports it does
     risks     documented side effects and harms
     inter     interactions worth knowing
     legal     status in the United States
     lessons   course lessons that explain the mechanism
*/

const CATEGORIES = [
  {key:"aas",     name:"Anabolic-androgenic steroids", blurb:"Testosterone and its synthetic relatives, acting on the androgen receptor."},
  {key:"growth",  name:"Growth hormone and secretagogues", blurb:"Growth hormone, the factors it works through, and the compounds that make the body release more of it."},
  {key:"sarm",    name:"SARMs",                        blurb:"Selective androgen receptor modulators. None are approved medicines."},
  {key:"ancil",   name:"Ancillary compounds",          blurb:"Hormone modulators used alongside other compounds, mostly to manage estrogen or restart the HPG axis."},
  {key:"noot",    name:"Nootropics and stimulants",    blurb:"Compounds taken for alertness, focus, or cognition."},
  {key:"metab",   name:"Metabolic compounds",          blurb:"Compounds affecting blood sugar, insulin sensitivity, and body weight."},
  {key:"supp",    name:"Supplements and adaptogens",   blurb:"Widely available compounds for sleep, stress, and general health."}
];

const EVIDENCE = {
  strong:     {label:"Strong human evidence",   note:"Multiple randomized controlled trials in people."},
  moderate:   {label:"Moderate human evidence", note:"Some human trials, often small or with mixed results."},
  limited:    {label:"Limited human evidence",  note:"Few human studies, poor quality, or mostly observational."},
  preclinical:{label:"Preclinical only",        note:"Cell or animal research, with little or no human data."}
};

const COMPOUNDS = [

/* ---------------- Anabolic-androgenic steroids ---------------- */
{
id:"testosterone", name:"Testosterone", aliases:["Test","Testosterone enanthate","Testosterone cypionate","TRT"],
cat:"aas", cls:"Endogenous androgen; anabolic-androgenic steroid",
summary:"The body's primary androgen, and the reference point every other anabolic compound is compared against.",
mech:[
 "Binds the androgen receptor inside cells. The complex moves to the nucleus and changes which genes are read, increasing muscle protein synthesis.",
 "Converted by 5-alpha reductase into DHT in skin, hair follicles, and prostate, where DHT binds the androgen receptor more tightly.",
 "Converted by aromatase into estradiol in fat and other tissues, so some of its effects are actually estrogenic.",
 "Suppresses the HPG axis through negative feedback: high blood levels reduce GnRH, LH, and FSH, so the testes make less of their own."
],
targets:["Androgen receptor","5-alpha reductase (converted)","Aromatase (converted)","HPG axis"],
evidence:"strong", evNote:"Extensively studied in humans for hypogonadism, and in controlled trials of supraphysiological doses. Long-term cardiovascular safety at high doses is still debated.",
effects:[
 "Increases muscle mass and strength, with effects that rise with dose in controlled trials.",
 "Maintains bone density, libido, mood, and red blood cell production.",
 "In deficiency, restoring levels improves energy, mood, sexual function, and body composition."
],
risks:[
 "Suppresses the body's own testosterone and sperm production. Recovery after stopping varies and can be slow or incomplete.",
 "Raises hematocrit (thicker blood), which increases clotting risk.",
 "Shifts cholesterol unfavorably: lowers HDL, raises LDL.",
 "Estrogen-related effects from aromatization, including gynecomastia and water retention.",
 "DHT-related effects: acne, oily skin, accelerated male-pattern hair loss, prostate enlargement.",
 "Mood changes, including irritability and aggression in some people at high doses."
],
inter:["Aromatase inhibitors reduce the estradiol it converts into","5-alpha reductase inhibitors reduce DHT conversion","Raises blood pressure risk alongside stimulants","May increase effect of blood thinners"],
legal:"Schedule III controlled substance. Legal by prescription; possession without one is a federal offense.",
lessons:[54,56,60],
},
{
id:"nandrolone", name:"Nandrolone", aliases:["Deca","Deca-Durabolin","Nandrolone decanoate","19-nortestosterone"],
cat:"aas", cls:"19-nor anabolic-androgenic steroid",
summary:"A testosterone derivative missing one carbon, which changes how it is metabolized and what side effects it produces.",
mech:[
 "Binds the androgen receptor like testosterone, but is reduced by 5-alpha reductase into DHN, a weaker androgen, rather than into a stronger one.",
 "Aromatizes to estrogen at a lower rate than testosterone.",
 "Is also a progesterone receptor agonist, which produces effects testosterone does not."
],
targets:["Androgen receptor","Progesterone receptor","HPG axis"],
evidence:"moderate", evNote:"Studied in humans for anemia, HIV wasting, and osteoporosis. Little controlled human data on the high doses used for muscle building.",
effects:["Increases muscle mass and lean body weight","Studied for improving bone density and red blood cell counts","Commonly reported to reduce joint discomfort, though this is poorly studied"],
risks:[
 "Strongly and persistently suppresses the HPG axis. Recovery is often slower than with testosterone.",
 "Progesterone receptor activity can cause gynecomastia and sexual dysfunction that aromatase inhibitors do not resolve.",
 "Raises prolactin in some people.",
 "Unfavorable cholesterol changes.",
 "Detectable in testing for a long period after stopping."
],
inter:["Dopamine agonists such as cabergoline are used to counter raised prolactin","Aromatase inhibitors do not address its progesterone effects"],
legal:"Schedule III controlled substance.",
lessons:[54,56],
},
{
id:"trenbolone", name:"Trenbolone", aliases:["Tren","Trenbolone acetate","Parabolan"],
cat:"aas", cls:"19-nor anabolic-androgenic steroid",
summary:"A veterinary androgen with very high androgen receptor affinity and a correspondingly harsh side effect profile.",
mech:[
 "Binds the androgen receptor with much higher affinity than testosterone.",
 "Does not aromatize to estrogen at all, because its structure resists the aromatase enzyme.",
 "Has progesterone receptor activity, and raises prolactin in many users.",
 "Appears to act as a glucocorticoid receptor antagonist, which is one proposed reason for its effect on body composition."
],
targets:["Androgen receptor (high affinity)","Progesterone receptor","Glucocorticoid receptor"],
evidence:"preclinical", evNote:"Developed for cattle. Essentially no controlled human studies exist. Almost everything known about its effects in people comes from case reports and self-report.",
effects:["Reported large gains in muscle mass and strength with reduced fat","No human trials support any specific claim about magnitude"],
risks:[
 "Severe HPG axis suppression.",
 "Marked cardiovascular strain: sharp HDL reduction, raised blood pressure, and case reports of cardiomyopathy.",
 "Frequently reported neuropsychiatric effects including insomnia, night sweats, anxiety, irritability, and aggression.",
 "Kidney strain reported in case studies.",
 "Prolactin-related sexual dysfunction and gynecomastia.",
 "Because it does not aromatize, estrogen can fall too low when used alone, which harms joints, mood, and lipids."
],
inter:["Aromatase inhibitors are generally counterproductive with it alone","Prolactin management is sometimes attempted with dopamine agonists"],
legal:"Schedule III controlled substance. Not approved for human use in the United States.",
lessons:[54,56,26],
},
{
id:"oxandrolone", name:"Oxandrolone", aliases:["Anavar","Var"],
cat:"aas", cls:"Oral 17-alpha-alkylated anabolic-androgenic steroid (DHT derivative)",
summary:"An oral androgen originally approved for weight regain after surgery, trauma, and burns, with an unusually mild reputation.",
mech:[
 "Binds the androgen receptor. It is a DHT derivative, so it does not aromatize into estrogen.",
 "17-alpha-alkylated so it survives first-pass metabolism in the liver, which is what makes it orally active.",
 "Low androgenic-to-anabolic ratio relative to testosterone in animal assays, which is the basis of its mild reputation."
],
targets:["Androgen receptor","Liver (first-pass metabolism)"],
evidence:"moderate", evNote:"Real human trials exist, in burn patients, HIV wasting, and Turner syndrome. Those populations and purposes differ from athletic use.",
effects:["Improves lean body mass and wound healing in burn and catabolic patients","Modest muscle and strength gains reported in healthy users","Does not cause the water retention associated with aromatizing compounds"],
risks:[
 "Still suppresses the HPG axis, despite its mild reputation.",
 "17-alpha-alkylation strains the liver; raised liver enzymes are common and cholestatic injury is documented.",
 "Markedly lowers HDL cholesterol, often more sharply than injectable testosterone.",
 "DHT-derived, so acne and hair loss are possible in susceptible people."
],
inter:["Adds liver strain when combined with other oral 17-alpha-alkylated compounds, alcohol, or hepatotoxic drugs","Can increase the effect of warfarin"],
legal:"Schedule III controlled substance. Available by prescription.",
lessons:[54,56,62,64],
},
{
id:"stanozolol", name:"Stanozolol", aliases:["Winstrol","Winny"],
cat:"aas", cls:"Oral or injectable 17-alpha-alkylated anabolic-androgenic steroid (DHT derivative)",
summary:"A DHT-derived androgen available in both oral and injectable forms, known for harsh effects on cholesterol and joints.",
mech:[
 "Binds the androgen receptor; does not aromatize to estrogen.",
 "17-alpha-alkylated in both its oral and injectable forms, so liver strain applies to both.",
 "Strongly lowers SHBG, which raises the free fraction of other hormones present."
],
targets:["Androgen receptor","SHBG (lowers)","Liver"],
evidence:"limited", evNote:"Some older human studies, mostly in hereditary angioedema and anemia. Very little controlled data on performance use.",
effects:["Increases strength and lean mass without water retention","Lowered SHBG raises free testosterone levels"],
risks:[
 "Among the most severe HDL-lowering compounds in this class.",
 "Hepatotoxic, with documented cases of liver injury and peliosis hepatis.",
 "Frequently reported joint pain and dryness.",
 "HPG axis suppression.",
 "Tendon problems reported in animal studies and case reports."
],
inter:["Compounds liver strain with other orals and alcohol","Potentiates warfarin significantly"],
legal:"Schedule III controlled substance.",
lessons:[54,60,64],
},
{
id:"methandrostenolone", name:"Methandrostenolone", aliases:["Dianabol","Dbol","Metandienone","D-bol"],
cat:"aas", cls:"Oral 17-alpha-alkylated anabolic-androgenic steroid",
summary:"One of the oldest synthetic anabolic steroids, a testosterone derivative that aromatizes readily.",
mech:[
 "Binds the androgen receptor and strongly raises muscle protein synthesis.",
 "Aromatizes to estrogenic metabolites, producing significant estrogen-related effects.",
 "17-alpha-alkylated for oral activity, with the liver strain that follows."
],
targets:["Androgen receptor","Aromatase (converted)","Liver"],
evidence:"limited", evNote:"Widely used since the 1960s, but modern controlled trials are scarce. Most information is from older literature and clinical case reports.",
effects:["Rapid gains in body weight and strength, a substantial part of which is water","Well documented to increase muscle mass in the short term"],
risks:[
 "Significant estrogen-related effects: gynecomastia, water retention, raised blood pressure.",
 "Hepatotoxicity, with raised liver enzymes common.",
 "Sharp adverse changes in cholesterol.",
 "Strong HPG axis suppression.",
 "Much of the weight gained is water and is lost on stopping."
],
inter:["Often paired with aromatase inhibitors to manage estrogen","Liver strain adds to other orals and alcohol"],
legal:"Schedule III controlled substance.",
lessons:[54,56,64],
},
{
id:"oxymetholone", name:"Oxymetholone", aliases:["Anadrol","A-drol","Anapolon"],
cat:"aas", cls:"Oral 17-alpha-alkylated anabolic-androgenic steroid (DHT derivative)",
summary:"A potent oral androgen approved for certain anemias, and among the harshest compounds in this class.",
mech:[
 "Binds the androgen receptor; a DHT derivative that does not aromatize directly.",
 "Despite not aromatizing, it produces estrogen-like effects, likely by acting on the estrogen receptor itself.",
 "Stimulates erythropoietin, which is why it was approved for anemia.",
 "17-alpha-alkylated, so orally active and hepatotoxic."
],
targets:["Androgen receptor","Estrogen receptor (direct activity)","Erythropoietin production","Liver"],
evidence:"moderate", evNote:"Human trials exist for anemia and HIV wasting. Those uses were medically supervised and differ from performance use.",
effects:["Large and rapid gains in body weight and strength","Raises red blood cell production, its approved medical use"],
risks:[
 "Among the most hepatotoxic compounds in common use; liver tumors and peliosis hepatis are documented with prolonged use.",
 "Severe cholesterol changes.",
 "Water retention and raised blood pressure.",
 "Estrogen-like effects that aromatase inhibitors do not address, because it is not aromatizing.",
 "Strong HPG suppression; headaches and appetite loss are frequently reported."
],
inter:["Severe additive liver strain with other orals or alcohol","Potentiates warfarin"],
legal:"Schedule III controlled substance. Available by prescription for specific anemias.",
lessons:[54,64,65],
},

/* ---------------- Peptide and growth hormones ---------------- */
{
id:"somatropin", name:"Growth hormone", aliases:["HGH","Somatropin","GH","Human growth hormone"],
cat:"growth", cls:"Recombinant peptide hormone",
summary:"A synthetic copy of the pituitary hormone that drives growth and repair, acting largely through IGF-1 from the liver.",
mech:[
 "Binds growth hormone receptors, mainly on liver cells, triggering release of IGF-1, which carries out most of its growth effects.",
 "Directly promotes fat breakdown (lipolysis) in fat tissue.",
 "Reduces insulin sensitivity, raising blood sugar, which is a direct effect rather than a side issue.",
 "Being a peptide, it is destroyed by digestion, so it must be injected."
],
targets:["Growth hormone receptor","IGF-1 (downstream)","Insulin signaling (opposes)"],
evidence:"strong", evNote:"Extensively studied for growth hormone deficiency in children and adults. Evidence for benefit in healthy adults, particularly for muscle gain or anti-aging, is much weaker.",
effects:[
 "In deficiency: restores growth, improves body composition, bone density, and quality of life.",
 "In healthy adults: reduces fat mass and increases lean mass, but the lean gain is substantially water, and strength gains are not reliably shown in trials.",
 "Often reported to improve connective tissue repair and sleep quality."
],
risks:[
 "Insulin resistance and raised blood sugar, which can progress to diabetes.",
 "Joint pain, swelling of hands and feet, and carpal tunnel syndrome are common.",
 "Enlargement of soft tissue and, with prolonged high exposure, of bone in the hands, feet, and face (acromegaly), which does not reverse.",
 "Possible growth of existing tumors, since IGF-1 promotes cell growth.",
 "Enlargement of internal organs including the heart with chronic high exposure."
],
inter:["Opposes insulin, so blood sugar control is harder","Combined with insulin or thyroid hormone, metabolic effects compound","Glucocorticoids blunt its effects"],
legal:"Prescription only. Distribution or possession for non-approved uses carries specific federal penalties beyond ordinary prescription law.",
lessons:[53,55,58],
},
{
id:"hcg", name:"hCG", aliases:["Human chorionic gonadotropin","Pregnyl","Ovidrel"],
cat:"ancil", cls:"Peptide hormone; LH analogue",
summary:"A pregnancy hormone that binds the same receptor as LH, so it can stimulate the testes directly.",
mech:[
 "Binds the LH receptor on Leydig cells in the testes, telling them to make testosterone, bypassing the pituitary entirely.",
 "Because it acts below the level of the pituitary, it maintains testicular function even while the HPG axis is suppressed from above.",
 "Has a longer half-life than natural LH."
],
targets:["LH receptor","Leydig cells","HPG axis (acts downstream of it)"],
evidence:"moderate", evNote:"Well studied for fertility treatment and for hypogonadotropic hypogonadism. Less formally studied for maintaining testicular function during androgen use.",
effects:["Stimulates testosterone production by the testes","Maintains or restores testicular size and sperm production when the axis is suppressed","Used medically to trigger ovulation and to treat undescended testicles"],
risks:[
 "Can raise estradiol substantially, since the stimulated testosterone aromatizes.",
 "Prolonged high exposure can desensitize Leydig cells, reducing their response.",
 "Does not restore the pituitary itself, so it does not fully resolve HPG suppression on its own.",
 "Often marketed fraudulently for weight loss, where it has repeatedly failed to outperform placebo."
],
inter:["Often used with aromatase inhibitors to control the resulting estradiol","Used alongside SERMs in attempts to restart the HPG axis"],
legal:"Prescription only.",
lessons:[55,56],
},
{
id:"mk677", name:"MK-677", aliases:["Ibutamoren","Nutrobal"],
cat:"growth", cls:"Non-peptide ghrelin receptor agonist; oral growth hormone secretagogue",
summary:"An orally active compound that makes the pituitary release more growth hormone by mimicking ghrelin.",
mech:[
 "A spiropiperidine, not a peptide, which is why it survives digestion and works taken by mouth, unlike the injectable secretagogues.",
 "Agonist at the ghrelin receptor (GHS-R) in the pituitary and hypothalamus, stimulating release of the body's own growth hormone.",
 "Raises both growth hormone and IGF-1 levels, while preserving the natural pulsing pattern of release.",
 "Ghrelin receptor activity also strongly stimulates appetite."
],
targets:["Ghrelin receptor (GHS-R1a)","Growth hormone release","IGF-1 (downstream)"],
evidence:"moderate", evNote:"Several human trials exist, including in older adults and in hip fracture recovery, but it was never approved. Trials showed it raises IGF-1 reliably; functional benefits were less clear.",
effects:["Reliably increases growth hormone and IGF-1 levels","Markedly increases appetite","Increases lean body mass in trials, though a meaningful part is water","Often reported to deepen sleep"],
risks:[
 "Reduces insulin sensitivity and raises fasting blood sugar.",
 "Water retention, joint pain, and swelling, as with growth hormone itself.",
 "Increased appetite can be unwanted.",
 "A trial in older adults with hip fracture was noted for a higher rate of heart failure in the treatment group.",
 "Sold as a research chemical, so purity and content are not guaranteed."
],
inter:["Compounds the blood sugar effects of growth hormone and glucocorticoids","Caution alongside anything affecting insulin sensitivity"],
legal:"Not an approved drug. Not a controlled substance federally, but illegal to sell as a dietary supplement. Banned in sport by WADA.",
lessons:[53,55,58],
},
{
id:"igf1", name:"IGF-1", aliases:["Insulin-like growth factor 1","IGF-1 LR3","Mecasermin"],
cat:"growth", cls:"Peptide growth factor",
summary:"The growth factor that carries out most of growth hormone's effects, made mainly by the liver.",
mech:[
 "Binds the IGF-1 receptor, a receptor tyrosine kinase, activating the PI3K/Akt pathway that drives growth and cell survival.",
 "Structurally similar to insulin and can bind the insulin receptor weakly, which is why it can lower blood sugar.",
 "Normally carried in blood by binding proteins that control how much is free and active."
],
targets:["IGF-1 receptor","PI3K/Akt pathway","Insulin receptor (weak)","mTOR (downstream)"],
evidence:"limited", evNote:"Approved as mecasermin for severe IGF-1 deficiency in children. Essentially no controlled human studies for muscle building; most claims come from animal and cell research.",
effects:["Promotes muscle cell growth and proliferation in laboratory studies","Treats growth failure in children with IGF-1 deficiency","Claims about localized muscle growth in humans are not supported by controlled trials"],
risks:[
 "Hypoglycemia, which can be severe, because of its insulin-like activity.",
 "Promotes growth of existing tumors, a theoretical concern grounded in its biology.",
 "Jaw and organ growth with chronic exposure.",
 "Research-chemical versions have unverified content."
],
inter:["Dangerous alongside insulin because both lower blood sugar","Growth hormone raises IGF-1, so combining them compounds effects"],
legal:"Mecasermin is prescription only. Research-chemical versions are not approved for human use.",
lessons:[53,54,58],
},

/* ---------------- SARMs ---------------- */
{
id:"ostarine", name:"Ostarine", aliases:["MK-2866","Enobosarm","GTx-024"],
cat:"sarm", cls:"Selective androgen receptor modulator",
summary:"The most studied SARM, designed to act on muscle and bone while largely sparing prostate and skin.",
mech:[
 "Binds the androgen receptor as a partial agonist, producing a tissue-selective pattern of activation.",
 "Selectivity comes from how the bound receptor recruits different partner proteins in different tissues, so it behaves like an agonist in muscle and much less so in prostate.",
 "Does not aromatize into estrogen and is not a substrate for 5-alpha reductase."
],
targets:["Androgen receptor (tissue-selective partial agonist)"],
evidence:"moderate", evNote:"Reached phase II and III trials for muscle wasting and breast cancer, so real human data exists. It failed to win approval, and long-term safety data is absent.",
effects:["Increases lean body mass in trials, with gains smaller than those from testosterone","Studied for cancer-related muscle wasting and for improving stair-climb power in older adults"],
risks:[
 "Suppresses the HPG axis, contrary to frequent claims that SARMs do not. Suppression is dose-dependent and documented in trials.",
 "Lowers HDL cholesterol.",
 "Raises liver enzymes; case reports of drug-induced liver injury exist.",
 "No long-term human safety data at all.",
 "Independent analyses have repeatedly found that products sold as SARMs often contain the wrong compound, the wrong amount, or unlisted drugs."
],
inter:["Adds to the HPG suppression of any androgen","Adds liver strain alongside oral steroids or other hepatotoxic compounds"],
legal:"Not an approved drug. Illegal to sell as a dietary supplement; the FDA has issued warning letters. Banned by WADA.",
lessons:[24,29,54,56],
},
{
id:"rad140", name:"RAD-140", aliases:["Testolone"],
cat:"sarm", cls:"Selective androgen receptor modulator",
summary:"A potent experimental SARM with much less human data than ostarine, and documented reports of liver injury.",
mech:[
 "High-affinity androgen receptor agonist with tissue selectivity, like other SARMs.",
 "Shows strong anabolic activity in animal studies relative to its effect on prostate tissue.",
 "Does not aromatize."
],
targets:["Androgen receptor (tissue-selective)"],
evidence:"preclinical", evNote:"Studied in animals and entered early human trials for breast cancer. No completed trials support muscle-building use, and nearly all reports in that context are self-reported.",
effects:["Increases muscle mass in animal studies","Human effect sizes are not established by controlled trials"],
risks:[
 "Multiple published case reports of significant drug-induced liver injury, some severe.",
 "Marked HPG axis suppression reported by users.",
 "Substantial HDL reduction.",
 "No long-term safety data.",
 "Frequent mislabeling and contamination in products sold under this name."
],
inter:["Liver strain adds to oral steroids and alcohol","Adds to the HPG suppression of other androgens"],
legal:"Not an approved drug. Illegal to sell as a dietary supplement. Banned by WADA.",
lessons:[24,29,54,64],
},

/* ---------------- Ancillary compounds ---------------- */
{
id:"anastrozole", name:"Anastrozole", aliases:["Arimidex","AI"],
cat:"ancil", cls:"Non-steroidal aromatase inhibitor",
summary:"Blocks the enzyme that converts testosterone into estrogen, lowering estradiol levels throughout the body.",
mech:[
 "Competitively and reversibly inhibits aromatase, the enzyme that converts androgens into estrogens.",
 "Lowers circulating estradiol substantially, which also reduces estrogen's negative feedback on the HPG axis and can raise LH and testosterone."
],
targets:["Aromatase (inhibits)","Estradiol (lowers)","HPG axis (indirect)"],
evidence:"strong", evNote:"Extensively studied and approved for hormone-receptor-positive breast cancer in postmenopausal women. Its use alongside androgens is far less formally studied.",
effects:["Reduces estradiol levels","Reduces estrogen-related effects such as gynecomastia and water retention","Raises testosterone in men with low testosterone and high estradiol"],
risks:[
 "Estrogen is necessary in men as well; pushing it too low causes joint pain, low libido, fatigue, and depressed mood.",
 "Low estrogen significantly reduces bone mineral density over time.",
 "Worsens cholesterol, particularly HDL.",
 "Easy to overshoot, since the goal is a balanced level rather than the lowest possible."
],
inter:["Used with aromatizing androgens to control estradiol","Pointless against non-aromatizing compounds such as trenbolone or oxandrolone","Combining with other estrogen-lowering agents risks driving estrogen too low"],
legal:"Prescription only.",
lessons:[54,56,60],
},
{
id:"tamoxifen", name:"Tamoxifen", aliases:["Nolvadex","Tamox"],
cat:"ancil", cls:"Selective estrogen receptor modulator (SERM)",
summary:"Blocks estrogen receptors in some tissues while activating them in others, the classic example of tissue-selective action.",
mech:[
 "Binds the estrogen receptor and acts as an antagonist in breast tissue but as an agonist in bone and liver.",
 "Blocking estrogen receptors in the hypothalamus and pituitary removes estrogen's negative feedback, raising GnRH, LH, FSH, and therefore testosterone.",
 "Does not lower estradiol levels; it changes where estrogen can act."
],
targets:["Estrogen receptor (tissue-selective)","HPG axis"],
evidence:"strong", evNote:"One of the most studied drugs in oncology, with decades of trial data in breast cancer. Use for post-cycle HPG recovery is common but not formally established in trials.",
effects:["Treats and prevents hormone-receptor-positive breast cancer","Treats and can reverse gynecomastia","Raises LH, FSH, and testosterone by blocking feedback"],
risks:[
 "Increased risk of blood clots.",
 "Increased risk of uterine cancer in women, from its agonist activity in the uterus.",
 "Hot flashes, mood changes, and reduced libido.",
 "Can affect vision at high exposure.",
 "Because it does not lower estradiol, it does not address water retention."
],
inter:["Its activation depends on CYP2D6, so strong CYP2D6 inhibitors such as some SSRIs reduce its effect","Raises clotting risk alongside other prothrombotic factors"],
legal:"Prescription only.",
lessons:[24,29,56],
},
{
id:"clomiphene", name:"Clomiphene", aliases:["Clomid","Enclomiphene"],
cat:"ancil", cls:"Selective estrogen receptor modulator (SERM)",
summary:"A SERM used to restart or stimulate the HPG axis by blocking estrogen feedback at the brain.",
mech:[
 "Blocks estrogen receptors in the hypothalamus and pituitary, so the brain senses less estrogen and increases GnRH, LH, and FSH output.",
 "The resulting rise in LH stimulates the testes to make more testosterone.",
 "A mixture of two isomers: enclomiphene is the antagonist that drives this effect, while zuclomiphene is more estrogenic and clears much more slowly."
],
targets:["Estrogen receptor (hypothalamus and pituitary)","HPG axis","LH and FSH (raises)"],
evidence:"moderate", evNote:"Approved and well studied for ovulation induction in women. Use in men for hypogonadism and HPG recovery is common and supported by smaller studies rather than large trials.",
effects:["Raises LH, FSH, and endogenous testosterone in men","Induces ovulation in women","Used to improve sperm counts"],
risks:[
 "Mood changes, including irritability and depressed mood, reported fairly often.",
 "Visual disturbances, which are a signal to stop and seek medical advice.",
 "Raises estradiol along with testosterone, since more testosterone means more substrate for aromatase.",
 "The slow-clearing zuclomiphene isomer accumulates with prolonged use."
],
inter:["Often used with hCG or alongside aromatase inhibitors during attempts to restart the axis","Only works if the pituitary and testes can still respond"],
legal:"Prescription only.",
lessons:[29,55,56],
},
{
id:"finasteride", name:"Finasteride", aliases:["Propecia","Proscar"],
cat:"ancil", cls:"5-alpha reductase inhibitor",
summary:"Blocks the conversion of testosterone into DHT, reducing androgen activity in skin, hair follicles, and prostate.",
mech:[
 "Inhibits type II 5-alpha reductase, the enzyme that converts testosterone into DHT.",
 "Lowers serum DHT substantially while leaving testosterone largely intact, and often slightly raised.",
 "Because DHT binds the androgen receptor more strongly than testosterone, reducing it lowers androgen signaling specifically in DHT-dependent tissues."
],
targets:["5-alpha reductase type II","DHT (lowers)"],
evidence:"strong", evNote:"Large randomized trials support its use for male-pattern hair loss and benign prostatic hyperplasia. The nature and persistence of sexual side effects remains actively debated.",
effects:["Slows and partially reverses male-pattern hair loss","Shrinks an enlarged prostate and improves urinary symptoms","Reduces DHT-driven acne and oily skin"],
risks:[
 "Sexual side effects including reduced libido and erectile difficulty, reported in a minority of users.",
 "Reports of symptoms persisting after stopping, described as post-finasteride syndrome. Whether this is a distinct condition is scientifically contested.",
 "Mood changes and depression reported; regulators have added warnings.",
 "Lowers PSA readings, which can mask prostate cancer screening results.",
 "Not for use by women who may become pregnant, due to birth defect risk."
],
inter:["Reduces DHT conversion from testosterone and other 5-alpha reductase substrates","Does not affect compounds that are already DHT derivatives, such as oxandrolone or stanozolol"],
legal:"Prescription only.",
lessons:[54,29],
},

/* ---------------- Nootropics and stimulants ---------------- */
{
id:"caffeine", name:"Caffeine", aliases:["Coffee","1,3,7-trimethylxanthine"],
cat:"noot", cls:"Adenosine receptor antagonist; central stimulant",
summary:"The most widely used psychoactive compound in the world, working by blocking the brain's sleepiness signal.",
mech:[
 "Blocks adenosine receptors, mainly A1 and A2A. Adenosine builds up through the day and promotes sleepiness, so blocking it removes that brake.",
 "The resulting disinhibition indirectly raises dopamine and norepinephrine activity.",
 "At much higher concentrations it also inhibits phosphodiesterases, raising cAMP, though this is not the main mechanism at ordinary intakes."
],
targets:["Adenosine A1 and A2A receptors","Phosphodiesterase (at high concentration)","Dopamine (indirect)"],
evidence:"strong", evNote:"One of the best-studied compounds in existence, with large numbers of randomized trials for alertness, endurance, and cognition.",
effects:["Reliably improves alertness, reaction time, and perceived exertion","Improves endurance performance in a large body of trials","Modest improvement in vigilance and sustained attention, strongest in sleep-deprived people"],
risks:[
 "Disrupts sleep for many hours; its half-life means afternoon intake often affects nighttime sleep.",
 "Anxiety, jitteriness, and raised heart rate, especially in sensitive people.",
 "Tolerance develops to much of the alertness effect with regular use.",
 "Withdrawal causes headache, fatigue, and low mood for several days.",
 "Raises blood pressure acutely."
],
inter:["Metabolized by CYP1A2; inhibitors such as fluvoxamine sharply increase its levels","Adds cardiovascular strain alongside other stimulants","Partly offsets the sedation of alcohol without reversing impairment"],
legal:"Unregulated and widely available. Concentrated powder forms have caused deaths and are restricted.",
lessons:[33,62,66,67],
},
{
id:"theanine", name:"L-Theanine", aliases:["Theanine","Suntheanine"],
cat:"noot", cls:"Amino acid analogue found in tea",
summary:"An amino acid from tea leaves, most often taken with caffeine to smooth out its edge.",
mech:[
 "Structurally similar to glutamate and binds weakly to glutamate receptors, with modest effects.",
 "Increases alpha wave activity in the brain, a pattern associated with relaxed alertness.",
 "May modestly increase GABA and dopamine, though human evidence for this is thin."
],
targets:["Glutamate receptors (weak)","Alpha wave activity"],
evidence:"moderate", evNote:"A number of small human trials, mostly on stress, attention, and the caffeine combination. Study quality is mixed and many are small or industry-funded.",
effects:["Reduces self-reported stress and anxiety modestly","Combined with caffeine, improves attention and reduces jitteriness more than caffeine alone in several trials","Does not cause sedation"],
risks:["Very well tolerated, with few reported adverse effects","May lower blood pressure slightly","Evidence for most individual claims is weaker than its popularity suggests"],
inter:["Commonly combined with caffeine, where the pairing is better studied than theanine alone","May add to blood pressure lowering medication"],
legal:"Sold as a dietary supplement.",
lessons:[46,70],
},
{
id:"modafinil", name:"Modafinil", aliases:["Provigil","Modalert","Armodafinil"],
cat:"noot", cls:"Wakefulness-promoting agent; dopamine reuptake inhibitor",
summary:"A prescription wakefulness drug for sleep disorders, widely used off-label for alertness.",
mech:[
 "Inhibits the dopamine transporter, raising dopamine in the synapse. This is now considered its primary mechanism.",
 "Also increases histamine and orexin activity in the hypothalamus, systems that maintain wakefulness.",
 "Affects norepinephrine and reduces GABA release in some regions."
],
targets:["Dopamine transporter","Orexin system","Histamine system"],
evidence:"strong", evNote:"Strong trial evidence for narcolepsy, shift work sleep disorder, and sleep apnea-related sleepiness. Evidence for cognitive enhancement in rested, healthy people is weaker and inconsistent.",
effects:["Reliably reduces sleepiness in sleep disorders","Improves alertness and sustained attention, especially under sleep deprivation","Effects on complex cognition in rested people are small and inconsistent across trials"],
risks:[
 "Headache and nausea are the most common side effects.",
 "Insomnia if taken too late, given its long half-life.",
 "Rare but serious skin reactions including Stevens-Johnson syndrome, which require immediate medical attention.",
 "Reduces the effectiveness of hormonal contraceptives by inducing CYP3A4.",
 "Dependence potential is lower than classic stimulants but not zero."
],
inter:["Induces CYP3A4, reducing levels of many drugs including hormonal birth control","Inhibits CYP2C19, raising levels of some others","Adds cardiovascular strain with other stimulants"],
legal:"Schedule IV controlled substance. Prescription only.",
lessons:[41,48,68],
},
{
id:"creatine", name:"Creatine", aliases:["Creatine monohydrate"],
cat:"noot", cls:"Energy substrate; naturally occurring compound",
summary:"The most strongly supported performance supplement available, and increasingly studied for cognition.",
mech:[
 "Stored in muscle as phosphocreatine, which rapidly regenerates ATP during short, intense effort.",
 "Increases the muscle's capacity for repeated high-intensity contractions before fatigue.",
 "Draws water into muscle cells, which contributes to its early weight gain.",
 "The brain also uses phosphocreatine, which is the basis for research into cognitive effects."
],
targets:["Phosphocreatine and ATP system","Muscle cell hydration"],
evidence:"strong", evNote:"Hundreds of randomized trials. One of the few supplements where the evidence base is genuinely robust, with a strong long-term safety record in healthy people.",
effects:[
 "Reliably increases strength, power output, and lean mass gains during resistance training.",
 "Improves performance in repeated short, intense efforts.",
 "Emerging evidence for modest cognitive benefit, strongest under sleep deprivation or in vegetarians."
],
risks:[
 "Weight gain of a few pounds from water, early on.",
 "Occasional gut discomfort, usually from taking a large amount at once.",
 "Repeatedly shown not to damage kidneys in healthy people, despite persistent claims; those with existing kidney disease should ask a doctor.",
 "Monohydrate is the form with the evidence; newer forms are generally not better."
],
inter:["No significant interactions established","Caffeine and creatine were once thought to conflict, but evidence for this is weak"],
legal:"Sold as a dietary supplement.",
lessons:[69,70,72],
},
{
id:"alphagpc", name:"Alpha-GPC", aliases:["L-Alpha glycerylphosphorylcholine","Choline alfoscerate"],
cat:"noot", cls:"Choline source",
summary:"A choline compound that crosses into the brain and serves as raw material for acetylcholine.",
mech:[
 "Delivers choline across the blood-brain barrier, where it is used to synthesize acetylcholine.",
 "Raises acetylcholine availability, which supports attention and memory circuits.",
 "Also contributes to cell membrane phospholipids."
],
targets:["Acetylcholine synthesis","Cholinergic system"],
evidence:"limited", evNote:"Some trials in cognitive decline and dementia, mostly older and from a small number of research groups. Evidence in healthy people is thin, and findings on power output are inconsistent.",
effects:["Studied as adjunct therapy in cognitive decline with modest reported benefit","Some small trials report improved power output; results are inconsistent","Claims about cognitive enhancement in healthy young people are not well supported"],
risks:[
 "Headache, nausea, and insomnia reported.",
 "One analysis of a large observational dataset reported an association with increased stroke risk. This is observational and unconfirmed, but worth noting.",
 "Too much cholinergic activity can cause low mood and lethargy in some people."
],
inter:["Adds to the effects of other cholinergic compounds and of acetylcholinesterase inhibitors","May counteract anticholinergic medications"],
legal:"Sold as a dietary supplement in the United States; a prescription medicine in some countries.",
lessons:[44,63,71],
},
{
id:"piracetam", name:"Piracetam", aliases:["Nootropil"],
cat:"noot", cls:"Racetam",
summary:"The original nootropic, the compound that gave the category its name, with a mechanism still not well understood.",
mech:[
 "Modulates AMPA glutamate receptors, apparently increasing their sensitivity rather than activating them directly.",
 "Improves cell membrane fluidity, which is one proposed basis for its effects.",
 "Reported to improve blood flow and oxygen use in the brain.",
 "The mechanism remains genuinely unsettled after decades of research."
],
targets:["AMPA receptors (modulation)","Cell membrane fluidity"],
evidence:"limited", evNote:"Many older studies, largely in cognitive decline, dementia, and after stroke, with mixed results and dated methods. Little good evidence of benefit in healthy people.",
effects:["Some evidence of benefit in age-related cognitive decline and after stroke","Used for cortical myoclonus, where evidence is better","Benefit in healthy young people is not established"],
risks:["Generally well tolerated","Agitation, anxiety, and insomnia reported","May increase bleeding risk by reducing platelet aggregation","Cleared by the kidneys, so caution with kidney impairment"],
inter:["May add to the effect of blood thinners","Often combined with a choline source, based on reports of headaches, though this is poorly studied"],
legal:"Not approved by the FDA, and not lawfully sold as a dietary supplement in the United States. A prescription medicine in parts of Europe.",
lessons:[46,69,71],
},

/* ---------------- Metabolic compounds ---------------- */
{
id:"metformin", name:"Metformin", aliases:["Glucophage"],
cat:"metab", cls:"Biguanide; antihyperglycemic",
summary:"The first-line diabetes medication, also heavily studied for longevity, with a mechanism still debated.",
mech:[
 "Reduces glucose production by the liver, which is its main glucose-lowering action.",
 "Activates AMPK, the cellular energy sensor, though how much of its benefit depends on this is contested.",
 "Inhibits complex I of the mitochondrial respiratory chain, which is thought to underlie the AMPK activation.",
 "Improves insulin sensitivity in muscle and fat tissue."
],
targets:["Hepatic glucose production","AMPK","Mitochondrial complex I","Insulin sensitivity"],
evidence:"strong", evNote:"Decades of large trials in type 2 diabetes. Evidence for longevity or healthspan benefit in people without diabetes is preliminary; a dedicated trial is ongoing.",
effects:["Lowers blood sugar and HbA1c in type 2 diabetes","Improves insulin sensitivity and modestly reduces body weight","Used in PCOS","Associated with lower cancer and mortality rates in observational data, which cannot establish cause"],
risks:[
 "Gastrointestinal upset is very common at first, often improving over weeks.",
 "Reduces vitamin B12 absorption with long-term use, which should be monitored.",
 "Lactic acidosis, which is rare but serious, mainly in kidney impairment.",
 "Some evidence it blunts the muscle and fitness gains from resistance and endurance training, probably by dampening mTOR signaling."
],
inter:["Risk rises with kidney impairment, dehydration, or heavy alcohol use","Iodinated contrast agents for imaging require temporary interruption","May blunt training adaptations, which matters if muscle gain is the goal"],
legal:"Prescription only.",
lessons:[39,58,71],
},
{
id:"berberine", name:"Berberine", aliases:["Berberine HCl"],
cat:"metab", cls:"Plant alkaloid",
summary:"A plant compound with metabolic effects often compared to metformin, though the comparison is overstated.",
mech:[
 "Activates AMPK, similar in direction to metformin.",
 "Inhibits mitochondrial complex I, which is thought to drive the AMPK effect.",
 "Alters gut bacteria composition, which may contribute to its metabolic effects.",
 "Reduces cholesterol by increasing LDL receptor expression in the liver."
],
targets:["AMPK","Mitochondrial complex I","LDL receptor expression","Gut microbiome"],
evidence:"moderate", evNote:"A reasonable number of human trials exist, but many are small, short, and conducted in a limited set of regions, which weakens confidence in the overall picture.",
effects:["Lowers fasting blood glucose and HbA1c in trials","Lowers LDL cholesterol and triglycerides","Modest weight reduction in some trials"],
risks:[
 "Gastrointestinal upset, cramping, and constipation are common.",
 "Poor absorption, so blood levels are low and variable.",
 "A potent CYP3A4 inhibitor, making drug interactions a genuine concern.",
 "Not for use in pregnancy; can cause kernicterus in newborns.",
 "Marketing it as natural metformin overstates the quality and size of the evidence."
],
inter:["Inhibits CYP3A4, raising levels of many medications including statins and some blood thinners","Adds to blood-sugar-lowering drugs, risking hypoglycemia"],
legal:"Sold as a dietary supplement.",
lessons:[39,58,68],
},
{
id:"semaglutide", name:"Semaglutide", aliases:["Ozempic","Wegovy","Rybelsus"],
cat:"metab", cls:"GLP-1 receptor agonist",
summary:"A long-acting mimic of a gut hormone, used for type 2 diabetes and obesity.",
mech:[
 "Agonist at the GLP-1 receptor, a GPCR, mimicking the gut hormone released after eating.",
 "Increases insulin release from the pancreas when blood sugar is high, and suppresses glucagon.",
 "Slows gastric emptying, so food stays in the stomach longer.",
 "Acts on hypothalamic appetite centers, reducing hunger and food reward signals.",
 "Modified to resist breakdown, giving it a half-life of about a week."
],
targets:["GLP-1 receptor","Pancreatic insulin release","Gastric emptying","Hypothalamic appetite centers"],
evidence:"strong", evNote:"Large randomized trials for diabetes, weight loss, and cardiovascular outcomes. One of the better-evidenced recent drug classes, though very long-term data is still accumulating.",
effects:["Substantial weight loss in trials, considerably greater than earlier weight-loss drugs","Improves blood sugar control in type 2 diabetes","Reduced cardiovascular events in a large outcomes trial"],
risks:[
 "Nausea, vomiting, diarrhea, and constipation are very common, especially early.",
 "Pancreatitis and gallbladder disease.",
 "Significant loss of lean mass alongside fat loss, which matters for long-term metabolic health.",
 "Thyroid C-cell tumors in rodents led to a boxed warning; relevance to humans is unestablished.",
 "Weight tends to return after stopping, so it is generally a long-term treatment.",
 "Compounded and grey-market versions have caused dosing errors and harm."
],
inter:["Slowed gastric emptying can change absorption of oral medications","Combined with insulin or sulfonylureas, raises hypoglycemia risk"],
legal:"Prescription only.",
lessons:[58,62,70],
},

/* ---------------- Supplements and adaptogens ---------------- */
{
id:"melatonin", name:"Melatonin", aliases:["N-acetyl-5-methoxytryptamine"],
cat:"supp", cls:"Hormone; chronobiotic",
summary:"The hormone that signals darkness to the body, best understood as a timing cue rather than a sedative.",
mech:[
 "Released by the pineal gland in darkness, binding MT1 and MT2 receptors in the brain's master clock.",
 "MT1 activation reduces alerting signals; MT2 activation shifts the timing of the circadian rhythm.",
 "It tells the body what time it is rather than forcing sleep, which is why timing matters more than amount."
],
targets:["MT1 and MT2 receptors","Suprachiasmatic nucleus (circadian clock)"],
evidence:"moderate", evNote:"Good evidence for circadian problems such as jet lag and delayed sleep phase. Evidence for ordinary insomnia is weaker, showing small reductions in time to fall asleep.",
effects:["Effective for jet lag and shifting sleep timing","Reduces time to fall asleep modestly in insomnia trials","Helpful in delayed sleep phase disorder, where timing is the problem"],
risks:[
 "Grogginess the next morning, often because the amount taken is far higher than needed.",
 "Vivid dreams and headaches.",
 "Over-the-counter products in the United States are frequently mislabeled; analyses have found actual content varying widely from the label.",
 "Long-term effects in children and adolescents are not well established."
],
inter:["Adds to sedatives and alcohol","Fluvoxamine strongly raises melatonin levels by inhibiting its metabolism","May affect blood sugar and blood pressure medication"],
legal:"Sold as a dietary supplement in the United States; prescription-only in several other countries.",
lessons:[48,51,70],
},
{
id:"ashwagandha", name:"Ashwagandha", aliases:["Withania somnifera","KSM-66","Sensoril"],
cat:"supp", cls:"Adaptogenic herb",
summary:"An herb from Ayurvedic medicine, most studied for stress and cortisol.",
mech:[
 "Appears to reduce HPA axis activity, lowering cortisol in trials.",
 "Contains withanolides, thought to be the active compounds.",
 "May have GABAergic activity, suggested by animal research.",
 "Mechanisms are not well characterized in humans."
],
targets:["HPA axis","Cortisol (lowers)","GABA system (proposed)"],
evidence:"moderate", evNote:"A fair number of human trials for stress and anxiety, but many are small, short, and funded by extract manufacturers, which is a real limitation.",
effects:["Reduces self-reported stress and anxiety, with reduced cortisol in several trials","Some trials report modest improvements in strength and muscle gain","Some evidence for improved sleep quality","Small trials report raised testosterone in men, though this evidence is weak"],
risks:[
 "Liver injury: a growing number of case reports, and several national regulators have issued warnings.",
 "Can affect thyroid hormone levels, raising them in some people.",
 "May stimulate the immune system, a concern in autoimmune conditions.",
 "Not for use in pregnancy.",
 "Gastrointestinal upset and drowsiness."
],
inter:["Adds to sedatives","May interfere with thyroid medication","Caution with immunosuppressants","Liver risk adds to other hepatotoxic compounds"],
legal:"Sold as a dietary supplement.",
lessons:[57,64,70],
},
{
id:"magnesium", name:"Magnesium", aliases:["Magnesium glycinate","Magnesium citrate","Magnesium L-threonate"],
cat:"supp", cls:"Essential mineral",
summary:"A mineral involved in hundreds of enzyme reactions, where benefit depends largely on whether you were short of it.",
mech:[
 "Acts as a cofactor for more than 300 enzymes, including those handling ATP.",
 "Blocks the NMDA receptor channel in a voltage-dependent way, which dampens excitatory signaling.",
 "Supports normal muscle and nerve function, and relaxes blood vessels.",
 "Different salt forms differ in absorption and in whether they reach the brain."
],
targets:["NMDA receptor (blocks)","ATP-dependent enzymes","Muscle and nerve function"],
evidence:"moderate", evNote:"Strong evidence for correcting deficiency. Evidence for benefit in people who are not deficient is much weaker, and many trials are small.",
effects:["Corrects deficiency, which is common in modern diets","Modest blood pressure reduction in trials","Some evidence for reduced muscle cramps and improved sleep quality, with mixed results","Supports normal insulin sensitivity"],
risks:[
 "Diarrhea is the main limit, especially with citrate and oxide forms.",
 "Dangerous accumulation in kidney impairment.",
 "Oxide is poorly absorbed, despite being common and cheap."
],
inter:["Reduces absorption of several antibiotics and of levothyroxine if taken together","Adds to blood pressure medication"],
legal:"Sold as a dietary supplement.",
lessons:[17,46,63],
}
,

/* ---------------- Batch 2 ---------------- */
{
id:"boldenone", name:"Boldenone", aliases:["Equipoise","EQ","Boldenone undecylenate"],
cat:"aas", cls:"Injectable anabolic-androgenic steroid (veterinary)",
summary:"A testosterone derivative developed for horses, with a very long-acting ester and a reputation for raising appetite and red blood cells.",
mech:[
 "Binds the androgen receptor. Structurally testosterone with an added double bond, which reduces its androgenic potency relative to its anabolic effect.",
 "Aromatizes to estrogen at roughly half the rate of testosterone.",
 "The undecylenate ester is unusually long, giving it a half-life measured in weeks and a slow build to steady state."
],
targets:["Androgen receptor","Aromatase (converted)","Erythropoiesis","HPG axis"],
evidence:"preclinical", evNote:"Developed and licensed for veterinary use. No meaningful controlled human trials exist; human information is self-report and case reports.",
effects:["Reported slow, steady gains in lean mass","Consistently reported to increase appetite","Raises red blood cell production noticeably"],
risks:[
 "Raises hematocrit substantially, thickening the blood and increasing clotting risk. This is its most distinctive hazard.",
 "HPG axis suppression, prolonged because of the long ester.",
 "Estrogen-related effects from aromatization.",
 "Very long detection window in drug testing.",
 "Frequently reported to raise anxiety, though this is not formally studied."
],
inter:["Adds to the hematocrit-raising effect of testosterone and other androgens","Aromatase inhibitors are used to manage its estrogen conversion"],
legal:"Schedule III controlled substance. Not approved for human use in the United States.",
lessons:[54,56,66],
},
{
id:"drostanolone", name:"Drostanolone", aliases:["Masteron","Drostanolone propionate","Mast"],
cat:"aas", cls:"Injectable anabolic-androgenic steroid (DHT derivative)",
summary:"A DHT-derived androgen once used in breast cancer treatment, with mild anti-estrogenic activity of its own.",
mech:[
 "Binds the androgen receptor; a DHT derivative, so it does not aromatize.",
 "Has weak aromatase-inhibiting activity, so it can slightly lower estradiol from other sources.",
 "Binds SHBG with high affinity, which frees up other hormones that would otherwise be bound."
],
targets:["Androgen receptor","Aromatase (weak inhibition)","SHBG (binds)"],
evidence:"limited", evNote:"Was used clinically for advanced breast cancer decades ago, so some old human data exists. Nothing modern or controlled supports its performance use.",
effects:["Reported to produce a drier, harder look, with no water retention","Raises free levels of other hormones by occupying SHBG","Modest strength gains relative to other injectables"],
risks:[
 "Strongly androgenic for its class: accelerated hair loss and acne in susceptible people.",
 "Lowers HDL cholesterol.",
 "HPG axis suppression.",
 "Its estrogen-lowering activity can push estradiol too low when stacked with an aromatase inhibitor."
],
inter:["Stacking with an aromatase inhibitor risks driving estrogen too low","Raises the free fraction of other androgens by binding SHBG"],
legal:"Schedule III controlled substance.",
lessons:[54,60],
},
{
id:"methenolone", name:"Methenolone", aliases:["Primobolan","Primo","Methenolone enanthate","Methenolone acetate"],
cat:"aas", cls:"Anabolic-androgenic steroid (DHT derivative), oral and injectable",
summary:"A mild DHT-derived androgen whose oral form avoids the liver-damaging modification used in most oral steroids.",
mech:[
 "Binds the androgen receptor with modest potency; does not aromatize.",
 "The oral form is 1-methylated rather than 17-alpha-alkylated, so it is far less hepatotoxic than other orals, but also poorly absorbed.",
 "Low overall anabolic potency compared with testosterone."
],
targets:["Androgen receptor"],
evidence:"limited", evNote:"Some older clinical use for anemia and in children. Little controlled data at performance-relevant exposure.",
effects:["Modest lean mass gains, generally smaller than most compounds in this class","No estrogenic effects, since it does not aromatize","Oral form is gentler on the liver than other oral steroids"],
risks:[
 "Still suppresses the HPG axis, despite its mild reputation.",
 "Lowers HDL cholesterol.",
 "DHT-derived, so hair loss and acne are possible.",
 "Among the most commonly counterfeited compounds, because it is expensive and its effects are subtle enough that fakes go unnoticed."
],
inter:["No distinctive interactions beyond those shared by androgens"],
legal:"Schedule III controlled substance.",
lessons:[54,62],
},
{
id:"turinabol", name:"Turinabol", aliases:["Tbol","4-chlorodehydromethyltestosterone","Oral Turinabol"],
cat:"aas", cls:"Oral 17-alpha-alkylated anabolic-androgenic steroid",
summary:"A Dianabol derivative with a chlorine atom that blocks aromatization, developed and used in the East German state doping program.",
mech:[
 "Binds the androgen receptor. A 4-chloro modification of methandrostenolone that prevents conversion to estrogen.",
 "17-alpha-alkylated for oral activity, with the liver strain that follows.",
 "Lowers SHBG substantially, raising the free fraction of other hormones."
],
targets:["Androgen receptor","SHBG (lowers)","Liver"],
evidence:"limited", evNote:"Extensive undocumented use in the East German program, with long-term follow-up studies of former athletes showing lasting harm. Very little controlled trial data.",
effects:["Steady lean gains with no water retention, since it does not aromatize","Lowered SHBG raises free testosterone"],
risks:[
 "Hepatotoxic, as with all 17-alpha-alkylated orals.",
 "Marked HDL reduction.",
 "HPG axis suppression.",
 "Metabolites remain detectable in testing for an exceptionally long time, which is how retrospective doping cases were reopened years later.",
 "Follow-up of East German athletes documented lasting endocrine and psychiatric harm from systematic use."
],
inter:["Liver strain adds to other orals and alcohol","Raises free levels of other androgens by lowering SHBG"],
legal:"Schedule III controlled substance. Not approved for human use in the United States.",
lessons:[54,60,64],
},
{
id:"fluoxymesterone", name:"Fluoxymesterone", aliases:["Halotestin","Halo"],
cat:"aas", cls:"Oral 17-alpha-alkylated anabolic-androgenic steroid",
summary:"An extremely androgenic oral steroid, and one of the most hepatotoxic compounds in common use.",
mech:[
 "Binds the androgen receptor with high potency and strong androgenic character.",
 "Does not aromatize to estrogen.",
 "17-alpha-alkylated and halogenated, a combination associated with severe liver strain."
],
targets:["Androgen receptor (strongly androgenic)","Liver"],
evidence:"limited", evNote:"Approved historically for hypogonadism and breast cancer, now rarely used. No controlled data supports its performance use.",
effects:["Reported sharp increases in strength and aggression without weight gain","No water retention"],
risks:[
 "Among the most hepatotoxic anabolic steroids; liver injury and tumors are documented.",
 "Severe adverse cholesterol changes.",
 "Strongly androgenic: rapid hair loss, severe acne, prostate effects.",
 "Frequently reported aggression and irritability.",
 "Strong HPG axis suppression."
],
inter:["Severe additive liver strain with other orals or alcohol","Potentiates warfarin"],
legal:"Schedule III controlled substance.",
lessons:[54,64],
},

{
id:"ipamorelin", name:"Ipamorelin", aliases:["GHRP"],
cat:"growth", cls:"Pentapeptide; selective ghrelin receptor agonist",
summary:"An injectable growth hormone secretagogue designed to be more selective than earlier peptides in its class.",
mech:[
 "Binds the ghrelin receptor in the pituitary, triggering a pulse of the body's own growth hormone.",
 "More selective than earlier GHRPs, so it raises growth hormone with less effect on cortisol and prolactin.",
 "Being a peptide, it is destroyed by digestion and must be injected.",
 "Short acting, producing a pulse rather than a sustained elevation."
],
targets:["Ghrelin receptor (GHS-R1a)","Growth hormone release"],
evidence:"preclinical", evNote:"Studied in animals and in small early-phase work, mostly for gut motility. No completed human trials support body composition claims. Sold as a research chemical.",
effects:["Raises growth hormone in a pulse, with downstream IGF-1 increase","Less appetite stimulation than ghrelin agonists that are not selective"],
risks:[
 "Raises blood sugar and reduces insulin sensitivity, like other growth hormone pathways.",
 "Water retention, joint aches, and tingling in the hands.",
 "No long-term human safety data.",
 "Purity and content are unverified in research-chemical supply."
],
inter:["Compounds the metabolic effects of growth hormone and MK-677","Often combined with a GHRH analogue, which is more studied in theory than in practice"],
legal:"Not an approved drug. Not lawfully sold as a dietary supplement. Banned by WADA.",
lessons:[53,55,58],
},
{
id:"cjc1295", name:"CJC-1295", aliases:["Modified GRF (1-29)","CJC-1295 DAC"],
cat:"growth", cls:"GHRH analogue",
summary:"A synthetic copy of the hypothalamic hormone that tells the pituitary to release growth hormone.",
mech:[
 "Mimics GHRH, binding its receptor on the anterior pituitary to stimulate growth hormone release.",
 "Acts at a different point than ghrelin agonists, which is the reasoning behind combining the two.",
 "The DAC version attaches to albumin in the blood, extending its half-life to days and producing a sustained rise rather than a pulse.",
 "Because it works through the pituitary, its effect is limited by what the pituitary can produce."
],
targets:["GHRH receptor","Anterior pituitary","Growth hormone release"],
evidence:"preclinical", evNote:"Small early human studies showed it raises growth hormone and IGF-1. No trials established benefit for body composition or performance, and development did not continue.",
effects:["Raises growth hormone and IGF-1 levels","The sustained DAC form flattens the natural pulsing pattern, which may matter since pulsing appears to be biologically important"],
risks:[
 "Water retention, joint pain, and tingling in the hands.",
 "Reduced insulin sensitivity.",
 "Injection site reactions and flushing.",
 "No long-term safety data; research-chemical supply is unverified."
],
inter:["Combined with ghrelin agonists such as ipamorelin to act on two pathways at once","Adds to the blood sugar effects of growth hormone"],
legal:"Not an approved drug. Not lawfully sold as a dietary supplement. Banned by WADA.",
lessons:[53,55,58],
},
{
id:"tesamorelin", name:"Tesamorelin", aliases:["Egrifta"],
cat:"growth", cls:"GHRH analogue",
summary:"The one growth hormone secretagogue with FDA approval, used to reduce visceral fat in HIV-associated lipodystrophy.",
mech:[
 "A stabilized GHRH analogue that binds the GHRH receptor and raises the body's own growth hormone and IGF-1.",
 "Preserves the natural pulsing pattern of release.",
 "Reduces visceral fat specifically, the fat around the organs, more than fat under the skin."
],
targets:["GHRH receptor","Growth hormone release","Visceral fat"],
evidence:"strong", evNote:"Approved on the basis of large randomized trials in HIV-associated lipodystrophy. Those trials are in a specific patient group, so results do not transfer directly to healthy people.",
effects:["Reduces visceral fat by a meaningful margin in trials","Raises IGF-1","Studied for liver fat, with some positive findings"],
risks:[
 "Reduced insulin sensitivity and raised blood sugar.",
 "Joint pain, swelling, and tingling in the hands.",
 "Injection site reactions are common.",
 "Benefits reverse when stopped.",
 "Theoretical concern about promoting growth of existing tumors, as with anything that raises IGF-1."
],
inter:["Adds to the blood sugar effects of growth hormone and glucocorticoids","Effect is blunted by anything suppressing the pituitary"],
legal:"Prescription only.",
lessons:[53,55,58],
},
{
id:"sermorelin", name:"Sermorelin", aliases:["GHRH (1-29)","Geref"],
cat:"growth", cls:"GHRH analogue",
summary:"The shortest active fragment of GHRH, once an approved medicine and now mostly supplied through compounding pharmacies.",
mech:[
 "The first 29 amino acids of GHRH, which is the part that binds the receptor and triggers growth hormone release.",
 "Very short half-life, producing a brief pulse.",
 "Depends on a working pituitary, so it does nothing if the pituitary is the problem."
],
targets:["GHRH receptor","Growth hormone release"],
evidence:"moderate", evNote:"Was approved for diagnosing and treating growth hormone deficiency in children, so real clinical data exists. It was withdrawn commercially, and evidence for anti-aging or body composition use in healthy adults is absent.",
effects:["Raises growth hormone in a short pulse","Used historically to test whether a pituitary can respond"],
risks:[
 "Injection site reactions, flushing, and headache.",
 "Reduced insulin sensitivity, as with any growth hormone increase.",
 "Marketed heavily by anti-aging clinics on evidence that does not support those claims."
],
inter:["Blunted by somatostatin and by glucocorticoids","Often combined with ghrelin agonists"],
legal:"No longer marketed as an approved drug in the United States; supplied by compounding pharmacies by prescription.",
lessons:[53,55],
},

{
id:"lgd4033", name:"LGD-4033", aliases:["Ligandrol","VK5211"],
cat:"sarm", cls:"Selective androgen receptor modulator",
summary:"One of the more potent SARMs, with real early-phase human data and clearly documented hormone suppression.",
mech:[
 "Binds the androgen receptor with high affinity as a tissue-selective agonist, favoring muscle and bone over prostate.",
 "Does not aromatize and is not acted on by 5-alpha reductase.",
 "Suppresses the HPG axis through the same negative feedback as any androgen."
],
targets:["Androgen receptor (tissue-selective)","HPG axis"],
evidence:"moderate", evNote:"Phase 1 and 2 human trials exist, including in healthy men and after hip fracture. They were short, and no long-term safety data exists.",
effects:["Dose-dependent increase in lean body mass in a three-week healthy-volunteer trial","Studied for muscle wasting and recovery after hip fracture"],
risks:[
 "Clear, dose-dependent suppression of testosterone, LH, and FSH, documented in the trials themselves.",
 "Significant HDL reduction.",
 "Raised liver enzymes; published case reports of drug-induced liver injury.",
 "No long-term human safety data.",
 "Testing of products sold under this name repeatedly finds wrong compounds or wrong amounts."
],
inter:["Adds to the HPG suppression of other androgens","Liver strain adds to oral steroids and alcohol"],
legal:"Not an approved drug. Illegal to sell as a dietary supplement. Banned by WADA.",
lessons:[24,29,54,56],
},
{
id:"andarine", name:"Andarine", aliases:["S-4","GTx-007"],
cat:"sarm", cls:"Selective androgen receptor modulator",
summary:"An early SARM abandoned in development, best known for a distinctive and reversible effect on vision.",
mech:[
 "Partial agonist at the androgen receptor with tissue selectivity.",
 "Weaker than later SARMs, which contributed to its development being dropped.",
 "Its metabolites interact with receptors in the retina, which is thought to explain the vision effects."
],
targets:["Androgen receptor (partial agonist)","Retinal receptors (off-target)"],
evidence:"preclinical", evNote:"Animal studies and limited early human work. Development was discontinued; no trials support performance use.",
effects:["Increases lean mass in animal studies","Human effect sizes are not established"],
risks:[
 "A yellow tint to vision and difficulty adapting to darkness, widely and consistently reported. It appears to reverse on stopping, but it is a clear sign of off-target activity.",
 "HPG axis suppression.",
 "HDL reduction.",
 "No long-term safety data, and frequent mislabeling in products sold under this name."
],
inter:["Adds to the HPG suppression of other androgens"],
legal:"Not an approved drug. Illegal to sell as a dietary supplement. Banned by WADA.",
lessons:[24,29,54],
},
{
id:"yk11", name:"YK-11", aliases:["YK11"],
cat:"sarm", cls:"Steroidal androgen receptor modulator, commonly mislabeled as a SARM",
summary:"Sold as a SARM, but structurally a steroid derived from DHT, with almost no research of any kind behind it.",
mech:[
 "Despite being marketed as a SARM, it is a steroidal compound built on a DHT backbone, so the SARM label is inaccurate.",
 "Acts as a partial agonist at the androgen receptor.",
 "Claimed to inhibit myostatin, a protein that limits muscle growth. This comes from a small number of cell studies and has not been shown in humans."
],
targets:["Androgen receptor (partial agonist)","Myostatin pathway (cell studies only)"],
evidence:"preclinical", evNote:"A handful of cell studies from one research group. No animal safety studies of substance and no human studies at all. This is among the least studied compounds sold for muscle building.",
effects:["Increased markers of muscle cell growth in cell culture","Nothing established in humans"],
risks:[
 "Essentially unknown safety profile, which is itself the main risk.",
 "Being steroidal and 17-alpha substituted, liver strain is expected and user reports support it.",
 "HPG suppression reported.",
 "Severe HDL reduction reported.",
 "Marketing it as a SARM misrepresents what it is."
],
inter:["Liver strain adds to oral steroids and alcohol","Adds to the HPG suppression of other androgens"],
legal:"Not an approved drug. Illegal to sell as a dietary supplement. Banned by WADA.",
lessons:[24,54,69],
},

{
id:"exemestane", name:"Exemestane", aliases:["Aromasin"],
cat:"ancil", cls:"Steroidal aromatase inhibitor",
summary:"An aromatase inhibitor that permanently disables the enzyme rather than blocking it temporarily.",
mech:[
 "A steroidal aromatase inhibitor that binds the enzyme irreversibly, so the cell must build new enzyme to restore activity.",
 "This is why it is sometimes called a suicide inhibitor, in contrast to anastrozole and letrozole, which are reversible.",
 "Has a mildly androgenic metabolite, which may explain why it is somewhat gentler on cholesterol than the non-steroidal options."
],
targets:["Aromatase (irreversible inhibition)","Estradiol (lowers)"],
evidence:"strong", evNote:"Approved and well studied for hormone-receptor-positive breast cancer. Its use alongside androgens is not formally studied.",
effects:["Lowers estradiol","Reduces gynecomastia and water retention from aromatizing compounds","Because the block is irreversible, levels do not rebound as quickly when stopping"],
risks:[
 "Driving estrogen too low causes joint pain, low libido, fatigue, and low mood.",
 "Reduces bone mineral density over time.",
 "Easy to overshoot, especially because its effect persists after the last exposure.",
 "Fatigue and hot flashes."
],
inter:["Used with aromatizing androgens","Useless against non-aromatizing compounds","Stacking with another estrogen-lowering agent risks crashing estrogen"],
legal:"Prescription only.",
lessons:[54,56,60],
},
{
id:"letrozole", name:"Letrozole", aliases:["Femara"],
cat:"ancil", cls:"Non-steroidal aromatase inhibitor",
summary:"The most potent of the common aromatase inhibitors, capable of nearly eliminating circulating estradiol.",
mech:[
 "Competitively inhibits aromatase, more strongly than anastrozole.",
 "Can suppress estradiol by well over 95 percent, which is useful in oncology and dangerous outside it.",
 "Removing estrogen's negative feedback raises LH, FSH, and testosterone."
],
targets:["Aromatase (strong inhibition)","Estradiol (lowers sharply)","HPG axis"],
evidence:"strong", evNote:"Extensively studied and approved for breast cancer, and used for ovulation induction. Its use for managing estrogen alongside androgens is not supported by trials.",
effects:["Sharply lowers estradiol","Used in attempts to reverse established gynecomastia","Raises testosterone in men by removing feedback"],
risks:[
 "Its potency is the hazard: crashing estrogen causes severe joint pain, loss of libido, fatigue, and depressed mood, often within days.",
 "Rapid loss of bone mineral density.",
 "Markedly worsens cholesterol.",
 "Rebound estrogen increase when stopped abruptly."
],
inter:["Easily drives estrogen too low when combined with other estrogen-lowering compounds","No value against non-aromatizing compounds"],
legal:"Prescription only.",
lessons:[54,56,60],
},
{
id:"cabergoline", name:"Cabergoline", aliases:["Dostinex","Caber"],
cat:"ancil", cls:"Dopamine D2 receptor agonist",
summary:"A long-acting dopamine agonist that lowers prolactin, used medically for prolactin-secreting pituitary tumors.",
mech:[
 "Agonist at dopamine D2 receptors on the pituitary cells that make prolactin.",
 "Dopamine is the body's natural brake on prolactin release, so activating D2 receptors shuts prolactin production down.",
 "Very long half-life, so its effect persists for days after a single exposure."
],
targets:["Dopamine D2 receptor","Prolactin (lowers)"],
evidence:"strong", evNote:"Well studied and approved for hyperprolactinemia and prolactinoma. Its use alongside 19-nor steroids to manage prolactin is common practice rather than an evidence-based one.",
effects:["Reliably lowers prolactin","Shrinks prolactin-secreting pituitary tumors","Used to address sexual dysfunction attributed to raised prolactin"],
risks:[
 "Heart valve damage with sustained high exposure, which is why the much higher amounts once used in Parkinson's disease were restricted.",
 "Impulse control problems, including compulsive gambling and hypersexuality, a recognized effect of dopamine agonists.",
 "Nausea, dizziness, and drops in blood pressure on standing.",
 "Driving prolactin too low causes its own problems.",
 "Often used without ever measuring prolactin, so the problem being treated is frequently unconfirmed."
],
inter:["Opposed by dopamine antagonists such as antipsychotics","Adds to blood-pressure-lowering effects","Used alongside nandrolone and trenbolone, which raise prolactin"],
legal:"Prescription only.",
lessons:[41,55],
},
{
id:"raloxifene", name:"Raloxifene", aliases:["Evista"],
cat:"ancil", cls:"Selective estrogen receptor modulator (SERM)",
summary:"A SERM approved for osteoporosis that blocks estrogen in breast tissue while supporting it in bone.",
mech:[
 "Binds the estrogen receptor, acting as an antagonist in breast and uterus but an agonist in bone.",
 "Unlike tamoxifen, it does not stimulate the uterine lining, which removes that cancer risk.",
 "Blocks estrogen receptors in breast tissue more strongly than tamoxifen in some comparisons."
],
targets:["Estrogen receptor (tissue-selective)","Bone density"],
evidence:"strong", evNote:"Large randomized trials support its use for osteoporosis and breast cancer risk reduction. Its use for gynecomastia is supported mainly by small studies in adolescent boys.",
effects:["Increases bone mineral density and reduces spine fractures","Reduces breast cancer risk in high-risk women","Small studies suggest it reduces established gynecomastia, in some comparisons more effectively than tamoxifen"],
risks:[
 "Increased risk of blood clots, including deep vein thrombosis and pulmonary embolism.",
 "Increased risk of fatal stroke in women with existing cardiovascular risk.",
 "Hot flashes and leg cramps.",
 "Does not raise testosterone the way tamoxifen and clomiphene do, so it is not useful for restarting the HPG axis."
],
inter:["Clot risk adds to other prothrombotic factors","Reduces absorption of levothyroxine"],
legal:"Prescription only.",
lessons:[24,29,54],
},

{
id:"nicotine", name:"Nicotine", aliases:["Nicotine pouches","Nicotine gum","Nicotine patch"],
cat:"noot", cls:"Nicotinic acetylcholine receptor agonist",
summary:"A potent stimulant and one of the most addictive substances known, whose harm depends heavily on how it is delivered.",
mech:[
 "Agonist at nicotinic acetylcholine receptors in the brain and body.",
 "Activating these receptors in the reward pathway raises dopamine in the nucleus accumbens, which drives its addictiveness.",
 "Improves attention and working memory through cholinergic activity, the same system covered in lesson 44.",
 "Receptors desensitize and upregulate rapidly, producing tolerance and withdrawal within days."
],
targets:["Nicotinic acetylcholine receptors","Dopamine (indirect)","Sympathetic nervous system"],
evidence:"strong", evNote:"Extremely well studied, both as an addictive substance and as a cognitive agent. Its cognitive effects are real but small, and the addiction risk is well quantified.",
effects:["Small but reliable improvements in attention, working memory, and reaction time in trials","Suppresses appetite","Effects are strongest in people already dependent, where it is partly relieving withdrawal"],
risks:[
 "Among the most addictive substances known, with dependence developing quickly.",
 "Raises heart rate and blood pressure, and constricts blood vessels.",
 "Withdrawal causes irritability, poor concentration, and low mood.",
 "Harms adolescent brain development; this is a specific and well-documented concern.",
 "Most of smoking's cancer risk comes from combustion rather than nicotine, but nicotine itself is not harmless, and pouches and vapes carry their own risks."
],
inter:["Adds cardiovascular strain with other stimulants","Induces CYP1A2, speeding clearance of caffeine and some medications","Stopping nicotine changes the levels of drugs it was inducing"],
legal:"Legal with age restrictions. Regulated as a tobacco product.",
lessons:[44,18,67],
},
{
id:"amphetamine", name:"Amphetamine", aliases:["Adderall","Dextroamphetamine","Vyvanse","Lisdexamfetamine"],
cat:"noot", cls:"Releasing agent; central nervous system stimulant",
summary:"A prescription stimulant for ADHD that forces dopamine and norepinephrine out of neurons rather than just blocking their reuptake.",
mech:[
 "Enters the neuron through the dopamine and norepinephrine transporters, then reverses them so transmitter flows out instead of in.",
 "Also empties the vesicles that store transmitter into the cell body, adding to the release.",
 "This makes it a releasing agent, a stronger mechanism than the reuptake blockade used by methylphenidate.",
 "Lisdexamfetamine is a prodrug, inactive until the body converts it, which slows its onset."
],
targets:["Dopamine transporter (reverses)","Norepinephrine transporter","VMAT2","TAAR1"],
evidence:"strong", evNote:"One of the best-evidenced treatments in psychiatry for ADHD, with large randomized trials. Evidence that it improves cognition in people without ADHD is weak, and effects are mostly on effort and alertness rather than actual ability.",
effects:[
 "Substantially reduces ADHD symptoms in trials.",
 "Increases alertness, wakefulness, and perceived motivation.",
 "In people without ADHD, improvements in real cognitive performance are small and inconsistent, even though users feel more productive."
],
risks:[
 "High potential for dependence and addiction, which is why it is Schedule II.",
 "Raises heart rate and blood pressure; cardiovascular events are a concern at high exposure.",
 "Can trigger psychosis, particularly at high amounts or in susceptible people.",
 "Insomnia, appetite suppression, and weight loss.",
 "Tolerance to the euphoric and alerting effects develops; withdrawal brings fatigue and low mood.",
 "Neurotoxicity at high repeated exposure, shown in animals and suspected in heavy human use."
],
inter:["Dangerous with MAOIs, risking hypertensive crisis","Adds cardiovascular strain with other stimulants","Urine pH changes its excretion rate substantially"],
legal:"Schedule II controlled substance. Prescription only.",
lessons:[41,43,67],
},
{
id:"methylphenidate", name:"Methylphenidate", aliases:["Ritalin","Concerta"],
cat:"noot", cls:"Dopamine and norepinephrine reuptake inhibitor; stimulant",
summary:"The other main ADHD stimulant, which blocks reuptake rather than forcing release.",
mech:[
 "Blocks the dopamine and norepinephrine transporters, so released transmitter stays in the synapse longer.",
 "Unlike amphetamine, it does not reverse the transporters or empty vesicles, so it depends on the neuron releasing transmitter normally.",
 "This ceiling is why its effects are often described as smoother, and why its abuse potential is somewhat lower, though still significant."
],
targets:["Dopamine transporter","Norepinephrine transporter"],
evidence:"strong", evNote:"Large trial evidence for ADHD in children and adults. As with amphetamine, cognitive enhancement in people without ADHD is weakly supported.",
effects:["Reduces ADHD symptoms substantially in trials","Improves sustained attention and reduces impulsivity","Small and inconsistent cognitive effects in people without ADHD"],
risks:[
 "Dependence potential, though generally lower than amphetamine.",
 "Raises heart rate and blood pressure.",
 "Insomnia and appetite suppression.",
 "Anxiety and irritability, particularly as it wears off.",
 "Can trigger or worsen tics in susceptible people."
],
inter:["Dangerous with MAOIs","Adds cardiovascular strain with other stimulants","May raise levels of some antidepressants"],
legal:"Schedule II controlled substance. Prescription only.",
lessons:[14,41,43],
},
{
id:"bacopa", name:"Bacopa monnieri", aliases:["Brahmi","Bacopa"],
cat:"noot", cls:"Adaptogenic herb; cholinergic modulator",
summary:"An Ayurvedic herb with reasonable evidence for memory, but only after weeks of consistent use.",
mech:[
 "Contains bacosides, thought to be the active compounds.",
 "Appears to modulate acetylcholine and to have antioxidant effects in the hippocampus, a region central to memory.",
 "May promote dendrite growth in animal studies.",
 "Effects build over 8 to 12 weeks, which distinguishes it from compounds that work acutely."
],
targets:["Cholinergic system","Hippocampus","Antioxidant pathways"],
evidence:"moderate", evNote:"Several randomized controlled trials in humans, mostly on memory in older adults, with generally positive but modest findings. Trials are small and extracts vary.",
effects:["Improves memory acquisition and recall in trials, with modest effect sizes","Some evidence for reduced anxiety","Requires weeks of use; single doses do nothing"],
risks:[
 "Gastrointestinal upset, cramping, and diarrhea are common, and better with food.",
 "Can cause fatigue or a flattened feeling in some people.",
 "May affect thyroid hormone levels.",
 "Extract standardization varies widely between products."
],
inter:["May add to the effects of cholinergic compounds","Possible interaction with thyroid medication","May add to sedatives"],
legal:"Sold as a dietary supplement.",
lessons:[44,17,70],
},
{
id:"noopept", name:"Noopept", aliases:["N-phenylacetyl-L-prolylglycine ethyl ester","GVS-111"],
cat:"noot", cls:"Dipeptide nootropic",
summary:"A Russian-developed compound often grouped with the racetams, active at much smaller amounts but studied far less.",
mech:[
 "A dipeptide that is structurally unrelated to the racetams, despite usually being grouped with them.",
 "Reported to increase BDNF and NGF, proteins that support neuron growth and survival.",
 "Modulates AMPA and NMDA glutamate receptor signaling.",
 "Active at far smaller amounts than piracetam, which is often misread as meaning it is stronger rather than just more potent."
],
targets:["BDNF and NGF (reported)","AMPA and NMDA receptors","Cholinergic system"],
evidence:"limited", evNote:"Most research comes from Russian laboratories and is not widely replicated. Human trials are few, small, and difficult to assess from outside that literature.",
effects:["Claimed improvements in memory and cognition, mostly from the original research group","Studied for cognitive impairment after brain injury","Benefits in healthy people are not established"],
risks:[
 "Irritability and headache reported.",
 "Sleep disruption.",
 "Very little safety data, particularly long-term.",
 "Unapproved and unregulated, so purity varies."
],
inter:["May add to stimulant effects","Often combined with a choline source, on reasoning that is not well tested"],
legal:"Not an approved drug in the United States and not lawfully sold as a dietary supplement. A prescription medicine in Russia.",
lessons:[17,26,69],
},

{
id:"cardarine", name:"Cardarine", aliases:["GW-501516","GW1516","Endurobol"],
cat:"metab", cls:"PPAR-delta agonist, frequently mislabeled as a SARM",
summary:"An endurance-enhancing compound abandoned in development after long-term animal studies found cancer across multiple organs.",
mech:[
 "Agonist at PPAR-delta, a nuclear receptor controlling genes for fat metabolism.",
 "Shifts muscle toward burning fat rather than glucose, which is the basis of its endurance effects.",
 "Not a SARM. It does not touch the androgen receptor at all, despite being sold alongside them.",
 "Increases expression of genes associated with slow-twitch muscle fiber characteristics."
],
targets:["PPAR-delta","Fatty acid oxidation","Muscle fiber gene expression"],
evidence:"preclinical", evNote:"Dramatic endurance results in mice. Human trials were limited to short metabolic studies. Development was stopped after two-year rodent studies found tumors in many organs at a range of exposures.",
effects:["Large endurance improvements in rodents","Lowers triglycerides and raises HDL in short human studies","Endurance claims in humans rest on animal data and self-report"],
risks:[
 "The reason development stopped: two-year rodent carcinogenicity studies found tumors across multiple organ systems. This is the single most important fact about this compound.",
 "No long-term human safety data exists, and never will from the abandoned program.",
 "Sold as a research chemical with no quality control.",
 "Commonly and wrongly sold as a SARM, which misleads buyers about what they are taking."
],
inter:["No well-characterized interactions, because development stopped before that work was done"],
legal:"Not an approved drug. Illegal to sell as a dietary supplement; the FDA has specifically warned about it. Banned by WADA.",
lessons:[36,39,69],
},
{
id:"sr9009", name:"SR9009", aliases:["Stenabolic"],
cat:"metab", cls:"Rev-erb agonist",
summary:"A circadian clock protein agonist whose dramatic mouse results almost certainly do not transfer, because it is barely absorbed by mouth.",
mech:[
 "Agonist at Rev-erb, a nuclear receptor that helps run the circadian clock and regulates metabolism.",
 "Increases mitochondrial numbers and metabolic rate in mouse studies.",
 "Has very poor oral bioavailability, reported in the low single digits, and a short half-life.",
 "The mouse studies that produced the exciting results used injection, not oral administration."
],
targets:["Rev-erb alpha and beta","Mitochondrial biogenesis","Circadian clock genes"],
evidence:"preclinical", evNote:"Mouse studies only. No human trials. The pharmacokinetics make the oral products sold to consumers unlikely to do much of anything.",
effects:["Increased endurance and reduced fat mass in injected mice","Nothing demonstrated in humans"],
risks:[
 "Unknown safety profile in humans entirely.",
 "Interfering with circadian clock machinery has unclear long-term consequences.",
 "Sold orally despite the evidence that oral absorption is minimal, so buyers are likely paying for little effect.",
 "No quality control in research-chemical supply."
],
inter:["Not characterized"],
legal:"Not an approved drug. Illegal to sell as a dietary supplement. Banned by WADA.",
lessons:[36,62,69],
},
{
id:"clenbuterol", name:"Clenbuterol", aliases:["Clen","Spiropent"],
cat:"metab", cls:"Beta-2 adrenergic receptor agonist",
summary:"An asthma drug in some countries, used off-label for fat loss, and not a steroid despite usually being discussed alongside them.",
mech:[
 "Agonist at beta-2 adrenergic receptors, the same receptors covered in lesson 43.",
 "Raises metabolic rate and promotes fat breakdown through cAMP signaling.",
 "Has mild anabolic effects in livestock, though evidence for this in humans is weak.",
 "Long half-life compared with other beta-2 agonists, so its effects and side effects persist."
],
targets:["Beta-2 adrenergic receptor","cAMP and PKA pathway","Lipolysis"],
evidence:"limited", evNote:"Approved as an asthma treatment in some countries and used widely in livestock. Human data on fat loss is thin, and most of what is claimed comes from animal work.",
effects:["Raises metabolic rate modestly","Promotes fat loss, though the magnitude in humans is uncertain","Opens airways, its actual medical use"],
risks:[
 "Tachycardia, palpitations, and raised blood pressure.",
 "Pronounced tremor, anxiety, and insomnia.",
 "Lowers potassium, which can cause dangerous heart rhythms.",
 "Cardiac hypertrophy in animal studies at sustained exposure.",
 "Beta-2 receptors downregulate quickly, so the effect fades within weeks.",
 "Poisoning outbreaks have occurred from contaminated meat."
],
inter:["Severe additive cardiovascular strain with other stimulants","Potassium-lowering effect adds to diuretics","Beta blockers oppose it directly"],
legal:"Not approved for human use in the United States. Banned by WADA. Approved for veterinary use in some contexts.",
lessons:[43,33,18],
},
{
id:"liothyronine", name:"T3", aliases:["Liothyronine","Cytomel","Triiodothyronine"],
cat:"metab", cls:"Thyroid hormone",
summary:"The active thyroid hormone, prescribed for hypothyroidism and misused for fat loss at considerable cost to muscle.",
mech:[
 "Binds thyroid hormone receptors inside the cell, which act as transcription factors and change gene expression.",
 "Raises metabolic rate across nearly every tissue.",
 "Taking it from outside suppresses TSH through negative feedback, so the thyroid reduces its own output.",
 "Unlike T4, it needs no conversion, so it acts faster and more sharply."
],
targets:["Thyroid hormone receptors","TSH (suppresses)","Basal metabolic rate"],
evidence:"strong", evNote:"Well established for treating hypothyroidism. Its use for fat loss in people with normal thyroid function is not supported by evidence and is a different proposition entirely.",
effects:["Corrects hypothyroidism","Raises metabolic rate and causes weight loss, a substantial share of which is muscle rather than fat"],
risks:[
 "Significant muscle loss alongside fat loss, which is the main objection to using it for body composition.",
 "Cardiac strain: raised heart rate, palpitations, arrhythmias, and in the long term increased cardiac workload.",
 "Bone loss with sustained excess.",
 "Suppresses the thyroid axis; recovery after stopping takes time and is not always complete.",
 "Anxiety, heat intolerance, tremor, and insomnia."
],
inter:["Adds cardiovascular strain with stimulants and beta-2 agonists","Absorption reduced by calcium, iron, and magnesium taken at the same time","Growth hormone use increases T4 to T3 conversion"],
legal:"Prescription only.",
lessons:[59,36,56],
},
{
id:"tirzepatide", name:"Tirzepatide", aliases:["Mounjaro","Zepbound"],
cat:"metab", cls:"Dual GIP and GLP-1 receptor agonist",
summary:"A newer weight and diabetes drug that acts on two gut hormone receptors instead of one.",
mech:[
 "Agonist at both the GLP-1 receptor and the GIP receptor, two gut hormones released after eating.",
 "The GLP-1 arm works as described for semaglutide: more insulin when glucose is high, less glucagon, slower stomach emptying, reduced appetite.",
 "The contribution of the GIP arm is still being worked out, but the combination produces more weight loss in trials than GLP-1 alone.",
 "Engineered for a long half-life allowing weekly use."
],
targets:["GLP-1 receptor","GIP receptor","Pancreatic insulin release","Hypothalamic appetite centers"],
evidence:"strong", evNote:"Large randomized trials for type 2 diabetes and obesity, including head-to-head comparison with semaglutide. Very long-term data is still accumulating.",
effects:["Greater average weight loss in trials than semaglutide","Strong improvements in blood sugar control","Improvements in sleep apnea and other obesity-related conditions in dedicated trials"],
risks:[
 "Nausea, vomiting, diarrhea, and constipation, often worst when starting.",
 "Pancreatitis and gallbladder disease.",
 "Loss of lean mass alongside fat, as with other drugs in this class.",
 "Thyroid C-cell tumors in rodents led to a boxed warning; human relevance is unestablished.",
 "Weight returns after stopping in most people.",
 "Compounded versions have caused dosing errors and harm."
],
inter:["Slowed stomach emptying changes absorption of oral medications","Hypoglycemia risk rises with insulin or sulfonylureas"],
legal:"Prescription only.",
lessons:[58,62,70],
},
{
id:"dnp", name:"DNP", aliases:["2,4-Dinitrophenol","Dinitrophenol"],
cat:"metab", cls:"Mitochondrial uncoupler; industrial chemical",
summary:"A mitochondrial poison sold for fat loss that has killed many people, with no antidote and no safe margin.",
mech:[
 "Carries protons across the inner mitochondrial membrane, collapsing the gradient that mitochondria use to make ATP.",
 "Energy that would have become ATP is released as heat instead. This is called uncoupling.",
 "Because the cell gets no ATP from it, metabolism accelerates to compensate, burning fuel at an enormous rate.",
 "The heat has no off switch. The same mechanism that burns fat raises body temperature without limit."
],
targets:["Mitochondrial inner membrane","Oxidative phosphorylation (uncouples)"],
evidence:"preclinical", evNote:"Used as a diet drug in the 1930s and banned after deaths and cataracts. Modern human data consists of coroner reports and poisoning case series. It has never been shown safe at any exposure.",
effects:["Causes rapid fat loss, which is not disputed","The mechanism producing that loss is the same one that causes fatal overheating"],
risks:[
 "Fatal hyperthermia. Body temperature rises uncontrollably, and deaths are regularly reported, including in young healthy people.",
 "There is no antidote. Once overheating begins, cooling is the only treatment, and it often fails.",
 "The gap between an amount that causes fat loss and one that kills is extremely narrow, and varies between people and with ambient temperature.",
 "Cataracts, nerve damage, and liver and kidney injury in survivors.",
 "Sold in unmarked powders where a weighing error is lethal.",
 "Deaths have followed single exposures, not only chronic use."
],
inter:["Heat-generating effects compound with stimulants, hot weather, and exertion, all of which have featured in fatal cases"],
legal:"Not approved for human consumption anywhere. Illegal to sell for human use in the United States, the United Kingdom, and the EU. Regulators have issued repeated public warnings after deaths.",
lessons:[61,65,69],
},

{
id:"vitamind", name:"Vitamin D", aliases:["Cholecalciferol","Vitamin D3","Calcitriol"],
cat:"supp", cls:"Secosteroid hormone",
summary:"Technically a hormone rather than a vitamin, with clear benefits for deficiency and disappointing results for almost everything else.",
mech:[
 "Made in skin from cholesterol when exposed to UVB light, then converted by the liver and kidneys into its active form.",
 "Binds the vitamin D receptor, a nuclear receptor that acts as a transcription factor, the same mechanism as steroid hormones in lesson 53.",
 "Controls calcium absorption from the gut and calcium deposition in bone.",
 "Vitamin D receptors are present in many tissues beyond bone, which fueled a great deal of research into other effects."
],
targets:["Vitamin D receptor","Calcium absorption","Bone mineralization","Immune modulation"],
evidence:"strong", evNote:"Strong evidence for correcting deficiency and preventing rickets and osteomalacia. Large trials such as VITAL largely failed to find benefit for cancer or cardiovascular disease in people who were not deficient, which is an important corrective to earlier observational enthusiasm.",
effects:["Corrects deficiency, which is common at higher latitudes and in people with darker skin or limited sun exposure","Supports bone health, especially with adequate calcium","Reduces respiratory infection risk modestly in deficient people","Large trials found little benefit for cancer, heart disease, or depression in people who were not deficient"],
risks:[
 "Toxicity from excessive supplementation causes high blood calcium, kidney stones, and kidney damage. This is rare but real, and comes from supplements rather than sun.",
 "Very high intermittent doses have paradoxically increased fall and fracture risk in some trials.",
 "Observational associations with many diseases largely did not survive randomized testing."
],
inter:["Works alongside vitamin K2 and magnesium in calcium handling","Raises calcium levels, relevant with thiazide diuretics","Fat-soluble, so absorption improves with food"],
legal:"Sold as a dietary supplement.",
lessons:[53,54,71],
},
{
id:"omega3", name:"Omega-3", aliases:["Fish oil","EPA","DHA","Icosapent ethyl"],
cat:"supp", cls:"Essential fatty acids",
summary:"Fatty acids with solid evidence for lowering triglycerides and a genuinely contested record on heart disease.",
mech:[
 "EPA and DHA are incorporated into cell membranes, changing their fluidity and the signaling that happens there.",
 "Serve as precursors to resolvins and protectins, molecules that actively help end inflammation.",
 "Reduce the liver's production of triglycerides.",
 "DHA is a major structural component of brain and retinal tissue."
],
targets:["Cell membrane composition","Inflammatory resolution pathways","Hepatic triglyceride production"],
evidence:"strong", evNote:"Triglyceride lowering is well established. Cardiovascular outcomes are genuinely contested: REDUCE-IT found benefit with purified EPA, while STRENGTH found none with an EPA/DHA combination, and the difference may come down to the comparison oil used.",
effects:["Reliably lowers triglycerides","Purified EPA reduced cardiovascular events in one major trial, though the result is debated","Modest blood pressure reduction","Evidence for mood, cognition, and joint pain is mixed and weaker than marketing suggests"],
risks:[
 "Increased risk of atrial fibrillation at higher intakes, seen consistently across several trials. This is the most important recent finding.",
 "Fishy aftertaste and gastrointestinal upset.",
 "Mild increase in bleeding tendency, though clinically significant bleeding is uncommon.",
 "Oxidized or rancid products are common, and oxidation may negate the benefit."
],
inter:["May add to the effect of blood thinners","Lowers blood pressure alongside antihypertensives"],
legal:"Sold as a dietary supplement; purified prescription versions also exist.",
lessons:[63,70,72],
},
{
id:"rhodiola", name:"Rhodiola rosea", aliases:["Golden root","Arctic root"],
cat:"supp", cls:"Adaptogenic herb",
summary:"An arctic herb studied mainly for fatigue, where the evidence is suggestive but the trials are small.",
mech:[
 "Contains rosavins and salidroside, considered the active compounds.",
 "Appears to modulate the HPA axis and reduce cortisol response to stress.",
 "May inhibit monoamine oxidase, which would raise monoamine levels, though human relevance is unclear.",
 "Mechanisms are poorly characterized compared with pharmaceutical compounds."
],
targets:["HPA axis","Cortisol response","Monoamine oxidase (proposed)"],
evidence:"limited", evNote:"A number of small human trials on fatigue and stress, with generally positive findings but frequent methodological weaknesses and small sample sizes. Several were industry-funded.",
effects:["Reduces self-reported fatigue in several small trials, particularly stress-related fatigue","Some evidence for reduced burnout symptoms","Effects on physical performance are inconsistent across trials"],
risks:[
 "Generally well tolerated.",
 "Can be activating, causing jitteriness or insomnia if taken late.",
 "Possible interaction with antidepressants through monoamine effects.",
 "Extract quality and rosavin content vary widely between products."
],
inter:["Theoretical interaction with MAOIs and SSRIs through monoamine effects","May add to stimulants"],
legal:"Sold as a dietary supplement.",
lessons:[57,42,70],
},
{
id:"zinc", name:"Zinc", aliases:["Zinc picolinate","Zinc gluconate"],
cat:"supp", cls:"Essential trace mineral",
summary:"A mineral needed for hundreds of enzymes, where deficiency genuinely lowers testosterone but supplementing beyond sufficiency does not raise it.",
mech:[
 "A cofactor for over 300 enzymes, including those involved in DNA synthesis and immune function.",
 "Required for normal testosterone production; deficiency impairs it.",
 "Involved in the structure of many transcription factors, through zinc finger domains.",
 "Competes with copper for absorption, which matters at sustained high intake."
],
targets:["Zinc-dependent enzymes","Testosterone synthesis","Immune function"],
evidence:"strong", evNote:"Strong evidence for correcting deficiency, including its effect on testosterone and immune function. Evidence that supplementing a zinc-sufficient person raises testosterone is essentially absent, despite heavy marketing.",
effects:["Corrects deficiency, which restores testosterone in deficient men","Shortens the duration of the common cold modestly, in lozenge form started early","Supports immune function and wound healing","Does not raise testosterone in men who already have enough"],
risks:[
 "Sustained high intake causes copper deficiency, which can cause anemia and neurological problems. This is the main hazard of long-term supplementation.",
 "Nausea on an empty stomach.",
 "Intranasal zinc products caused permanent loss of smell and were withdrawn.",
 "Interferes with absorption of several medications."
],
inter:["Reduces copper absorption with chronic use","Reduces absorption of tetracycline and quinolone antibiotics","Taken with iron and calcium, absorption of all three falls"],
legal:"Sold as a dietary supplement.",
lessons:[56,63,71],
},
{
id:"tongkat", name:"Tongkat ali", aliases:["Eurycoma longifolia","Longjack"],
cat:"supp", cls:"Herbal extract",
summary:"A Southeast Asian root studied for testosterone and stress, with modest evidence and real quality-control problems.",
mech:[
 "Contains eurycomanone and related compounds, considered the active constituents.",
 "Proposed to raise testosterone by reducing SHBG, freeing bound hormone, rather than by increasing production.",
 "May reduce cortisol, which would indirectly support the testosterone to cortisol ratio.",
 "Mechanisms are not well established in humans."
],
targets:["SHBG (proposed reduction)","Cortisol","Testosterone (free fraction)"],
evidence:"limited", evNote:"Several small human trials report raised testosterone and reduced stress markers, but most are small, short, and conducted or funded by extract producers. Independent replication is limited.",
effects:["Small increases in testosterone reported in trials, mostly in men with low baseline levels","Some evidence for reduced cortisol and improved mood under stress","Effects on body composition and strength are not established"],
risks:[
 "Heavy metal contamination, particularly mercury, has been found in some products from certain sources.",
 "Insomnia and restlessness reported.",
 "Not advised with hormone-sensitive conditions.",
 "Extract standardization varies enormously; most studies used a specific standardized extract rather than generic root powder."
],
inter:["Theoretical interaction with hormone therapies","May add to stimulants"],
legal:"Sold as a dietary supplement.",
lessons:[60,57,70],
}
];
