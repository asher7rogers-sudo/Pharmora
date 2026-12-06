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
  {key:"peptide", name:"Peptide and growth hormones",  blurb:"Protein-based hormones and the compounds that stimulate their release."},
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
cat:"peptide", cls:"Recombinant peptide hormone",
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
cat:"peptide", cls:"Peptide hormone; LH analogue",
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
cat:"peptide", cls:"Oral growth hormone secretagogue; ghrelin receptor agonist",
summary:"An orally active compound that makes the pituitary release more growth hormone by mimicking ghrelin.",
mech:[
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
cat:"peptide", cls:"Peptide growth factor",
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
];
