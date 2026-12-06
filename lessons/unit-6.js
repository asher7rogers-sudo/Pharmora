/* Unit 6 lessons: Hormones and the endocrine system. Replace this whole file when its lessons change. */

Object.assign(GLOSSARY,{
  "hormone":"A chemical messenger released into the bloodstream that travels to distant cells and changes how they behave.",
  "endocrine":"Describes glands and signaling that release hormones into the blood to act at a distance.",
  "paracrine":"Signaling in which a cell releases a messenger that acts on its close neighbors rather than traveling through the blood.",
  "autocrine":"Signaling in which a cell releases a messenger that acts back on itself.",
  "target cell":"A cell that responds to a particular hormone because it carries the matching receptor.",
  "gland":"An organ or tissue that makes and releases chemical substances such as hormones.",
  "hypothalamus":"A small brain region that links the nervous system to the hormone system. It controls the pituitary and regulates temperature, hunger, thirst, and sleep.",
  "pituitary":"A pea-sized gland under the brain that releases hormones controlling many other glands. It has an anterior and a posterior part.",
  "anterior pituitary":"The front part of the pituitary, which makes and releases LH, FSH, ACTH, TSH, growth hormone, and prolactin.",
  "adrenal gland":"A gland on top of each kidney. Its outer part (cortex) makes cortisol and its inner part (medulla) makes epinephrine.",
  "pancreas":"An organ that makes digestive enzymes and also releases insulin and glucagon to control blood sugar.",
  "gonads":"The testes in males and ovaries in females, which make sex hormones and reproductive cells.",
  "peptide hormone":"A hormone made of a chain of amino acids, such as insulin or growth hormone. It dissolves in blood and acts on receptors at the cell surface.",
  "steroid hormone":"A hormone built from cholesterol, such as testosterone, estrogen, or cortisol. It is fat-soluble and acts through receptors inside the cell.",
  "cholesterol":"A waxy lipid that cells use to build membranes and that the body uses as the raw material for steroid hormones.",
  "receptor tyrosine kinase":"A surface receptor that works as a kinase. Binding switches it on, and it adds phosphate groups to proteins. Insulin's receptor is one.",
  "androgen receptor":"The intracellular receptor that testosterone and related compounds bind. It is found in muscle, bone, skin, brain, and reproductive tissue.",
  "aromatase":"An enzyme that converts testosterone into estradiol, a form of estrogen.",
  "5-alpha reductase":"An enzyme that converts testosterone into dihydrotestosterone (DHT), a form that binds the androgen receptor more strongly.",
  "DHT":"Dihydrotestosterone, a potent androgen made from testosterone in tissues such as skin, hair follicles, and prostate.",
  "estradiol":"The main estrogen. Males make it too, mostly by converting testosterone with aromatase.",
  "releasing hormone":"A hormone made by the hypothalamus that tells the pituitary to release its own hormone.",
  "GnRH":"Gonadotropin-releasing hormone. The hypothalamus releases it in pulses to tell the pituitary to make LH and FSH.",
  "LH":"Luteinizing hormone. The pituitary releases it to tell the gonads to make sex hormones. In males it stimulates the Leydig cells of the testes.",
  "FSH":"Follicle-stimulating hormone. The pituitary releases it to support sperm production in males and egg development in females.",
  "ACTH":"Adrenocorticotropic hormone. The pituitary releases it to tell the adrenal cortex to make cortisol.",
  "TSH":"Thyroid-stimulating hormone. The pituitary releases it to tell the thyroid gland to make thyroid hormones.",
  "growth hormone":"A pituitary hormone that promotes growth and repair and stimulates the liver to make IGF-1. Also called GH.",
  "prolactin":"A pituitary hormone best known for stimulating milk production. Dopamine normally holds its release down.",
  "HPG axis":"The hypothalamic-pituitary-gonadal axis: the chain of GnRH, then LH and FSH, then sex hormones, with feedback that regulates all three levels.",
  "Leydig cells":"Cells in the testes that make testosterone when stimulated by LH.",
  "Sertoli cells":"Cells in the testes that support developing sperm and respond to FSH and testosterone.",
  "hCG":"Human chorionic gonadotropin. A hormone made in pregnancy that binds the same receptor as LH.",
  "HPA axis":"The hypothalamic-pituitary-adrenal axis: the chain of CRH, then ACTH, then cortisol, which runs the body's stress response.",
  "cortisol":"The main stress hormone. It raises blood sugar, suppresses inflammation, and helps the body respond to stress.",
  "adrenal cortex":"The outer layer of the adrenal gland, which makes cortisol and other steroid hormones.",
  "glucocorticoid":"A class of steroid hormones, including cortisol, that affect metabolism and suppress inflammation.",
  "insulin":"A hormone from the pancreas that lowers blood sugar by telling cells to take up glucose and store it.",
  "glucagon":"A pancreatic hormone that raises blood sugar by telling the liver to release stored glucose.",
  "beta cells":"The cells in the pancreas that make and release insulin.",
  "GLUT4":"A glucose transporter that moves to the surface of muscle and fat cells when insulin signals, letting glucose in.",
  "insulin resistance":"A state in which cells respond poorly to insulin, so the body needs more of it to move glucose out of the blood.",
  "GLP-1":"Glucagon-like peptide 1. A hormone released from the gut after eating that boosts insulin release and reduces appetite.",
  "hypoglycemia":"Dangerously low blood sugar, which can cause shakiness, confusion, and loss of consciousness.",
  "thyroid":"A butterfly-shaped gland in the neck that makes hormones controlling metabolic rate.",
  "T3":"Triiodothyronine. The active thyroid hormone that binds receptors in cells.",
  "T4":"Thyroxine. The main hormone the thyroid releases, which tissues convert into the more active T3.",
  "SHBG":"Sex hormone-binding globulin. A liver-made protein that carries sex hormones in the blood and holds them inactive while bound.",
  "albumin":"The most abundant protein in blood plasma, which carries many hormones and drugs loosely.",
  "free hormone":"The portion of a hormone not attached to a carrier protein. Only this part can enter cells and act."
});

LESSONS.push(
{id:51,unit:6,title:"What a hormone is",
body:`
<p>A ${T("hormone")} is a chemical messenger that the body releases into the bloodstream, so it can reach cells far from where it was made. A neurotransmitter crosses a gap of nanometers. A hormone may travel across the whole body. That is the core difference, and it explains most of how the two systems behave.</p>
<p>Signaling comes in three scales. ${T("endocrine")} signaling uses the blood and acts at a distance. ${T("paracrine")} signaling stays local, reaching nearby cells. ${T("autocrine")} signaling acts back on the cell that sent it. The same molecule can use more than one: some transmitters in the brain behave like local hormones.</p>
<p>What makes a cell respond is not the hormone but the ${T("receptor")}. Every cell in the body is bathed in the same blood, but only a ${T("target cell")}, one carrying the right receptor, reads the message. This is the same rule from Unit 3 at larger scale: the receptor determines the effect.</p>
<p>Hormones act slowly but for a long time. Nerve signals take milliseconds and are gone, while a hormone may take minutes to hours to act and keep acting for hours or days. They also work at tiny concentrations, billionths of a gram per milliliter of blood, which is why small changes in hormone levels can have large effects.</p>`,
key:"Hormones travel through the blood to distant targets, and only cells carrying the right receptor respond.",
q:{q:"What makes a cell respond to a particular hormone?",opts:["Having the matching receptor","Being close to the gland that made it","Being a neuron"],a:0,
why:"All cells are exposed to circulating hormones, but only cells with the matching receptor respond."}},

{id:52,unit:6,title:"The endocrine glands",
body:`
<p>The classic hormone-making organs are called ${T("gland","glands")}, and a handful run most of the system. The ${T("hypothalamus")} and the ${T("pituitary")} sit at the base of the brain and act as the control center. The ${T("thyroid")} in the neck sets metabolic rate. The ${T("adrenal gland","adrenal glands")} sit on top of the kidneys and handle stress responses.</p>
<p>The ${T("pancreas")} releases insulin and glucagon to control blood sugar, besides its digestive work. The ${T("gonads")}, the testes and ovaries, make the sex hormones that drive reproduction and many other body-wide effects, including on muscle, bone, mood, and fat distribution.</p>
<p>It is a mistake to think hormones come only from these glands. Fat tissue releases leptin, which signals energy stores. The gut releases hormones that control hunger and insulin release. The kidneys release erythropoietin, which tells bone marrow to make red blood cells. Even bone and the heart make hormones. The endocrine system is better thought of as a network than a list of glands.</p>
<p>All of it is coordinated. Glands are not independent: most are controlled by the pituitary, which is controlled by the hypothalamus, with feedback running back the other way. That chain of command is the subject of the next several lessons, and it is the most important structure in this unit.</p>`,
key:"A handful of glands run the system, but hormones come from many organs, and the glands are coordinated through the pituitary.",
q:{q:"Which organ releases insulin?",opts:["Thyroid","Pancreas","Adrenal gland"],a:1,
why:"Beta cells in the pancreas make and release insulin. The thyroid and adrenal glands make other hormones."}},

{id:53,unit:6,title:"Peptide and steroid hormones",
body:`
<p>Hormones fall into two main chemical families, and the family decides how they behave. ${T("peptide hormone","Peptide hormones")} are chains of amino acids: insulin, ${T("growth hormone")}, ${T("LH")}, ${T("FSH")}, and ${T("hCG")}. They dissolve easily in blood, are stored in ${T("vesicle","vesicles")} ready for release, and act fast.</p>
<p>The catch is that they cannot cross the cell membrane. They bind receptors on the surface, the ${T("GPCR","GPCRs")} and kinase receptors from Unit 4, and act through ${T("second messenger","second messengers")}. They are also fragile. Digestion breaks them apart, which is why most peptide drugs have to be injected and not swallowed.</p>
<p>${T("steroid hormone","Steroid hormones")} are built from ${T("cholesterol")}: testosterone, estrogen, progesterone, and ${T("cortisol")}. They are fat-soluble, so they slip through the cell membrane and bind ${T("nuclear receptor","nuclear receptors")} inside, which then change ${T("gene expression")}. They are not stored; the cell makes them on demand.</p>
<p>That difference sets the tempo. Peptides act in minutes and fade in minutes. Steroids take hours to act and keep acting for much longer, because changing which proteins a cell makes is slow and the effects persist. Thyroid hormones behave like steroids, acting through nuclear receptors, even though they are built from an amino acid. Knowing a hormone's family tells you how fast it acts and how it can be taken.</p>`,
key:"Peptide hormones act fast through surface receptors, and steroid hormones act slowly through nuclear receptors that change gene expression.",
q:{q:"Why are most peptide hormones injected rather than swallowed?",opts:["Digestion breaks them apart before they can work","They are too fat-soluble","They only work on neurons"],a:0,
why:"Peptides are chains of amino acids, and the digestive system breaks them down, so little would reach the blood intact."}},

{id:54,unit:6,title:"Hormone receptors",
body:`
<p>Peptide hormones use receptors on the cell surface, and steroid hormones use receptors inside. The surface kind includes the ${T("GPCR","GPCRs")} you know, plus the ${T("receptor tyrosine kinase","receptor tyrosine kinases")}. Insulin's receptor is one of these: binding switches on its kinase activity, which sets off the PI3K/Akt pathway from lesson 39.</p>
<p>The ${T("androgen receptor")} is the one you will see most in this library. It is an intracellular receptor found in muscle, bone, skin, brain, and reproductive tissue. When a hormone binds it, the complex moves into the nucleus and changes which genes are read. All androgens act through it, including testosterone and most anabolic steroids.</p>
<p>Which tissues respond, and how strongly, depends on enzymes as well as receptors. ${T("5-alpha reductase")} converts testosterone to ${T("DHT")}, which binds the androgen receptor more tightly. It is active in skin, hair follicles, and the prostate. ${T("aromatase")} converts testosterone to ${T("estradiol")}, an estrogen, which then acts on estrogen receptors instead. Both males and females make all of these.</p>
<p>This is why one hormone has many effects. The same testosterone molecule can act on the androgen receptor directly, become DHT in one tissue, and become estradiol in another. Side effects of androgens often come from one of these conversions, and entries in this library will note which route a compound takes.</p>`,
key:"Hormones act through surface or nuclear receptors, and enzymes like 5-alpha reductase and aromatase change which receptors a hormone ends up using.",
q:{q:"What does aromatase do?",opts:["Converts testosterone into estradiol","Converts testosterone into DHT","Breaks down insulin"],a:0,
why:"Aromatase converts testosterone into the estrogen estradiol. 5-alpha reductase makes DHT instead."}},

{id:55,unit:6,title:"The hypothalamus and pituitary",
body:`
<p>The ${T("hypothalamus")} is a small region at the base of the brain, and it is where the nervous system hands off to the hormone system. It senses temperature, hunger, thirst, and stress, and then issues instructions to the ${T("pituitary")} just beneath it. The pituitary is often called the master gland, but the hypothalamus is really the one giving orders.</p>
<p>The orders are ${T("releasing hormone","releasing hormones")}. They travel a tiny private blood supply directly to the ${T("anterior pituitary")}. ${T("GnRH")} tells it to make LH and FSH. CRH tells it to make ${T("ACTH")}. TRH tells it to make ${T("TSH")}. GHRH tells it to make growth hormone. Somatostatin does the opposite and holds growth hormone back, and ${T("dopamine")} holds back ${T("prolactin")}.</p>
<p>The anterior pituitary then releases its own hormones into the general blood: LH, FSH, ACTH, TSH, growth hormone, and prolactin. Each one tells a downstream gland what to do. The posterior pituitary works differently. It stores and releases oxytocin and vasopressin, which are actually made in the hypothalamus.</p>
<p>The pattern is a three-step chain: hypothalamus, pituitary, target gland. You will see it three times in the next lessons, for the gonads, the adrenals, and the thyroid. Learn it once and the rest of endocrinology becomes a variation on a theme.</p>`,
key:"The hypothalamus controls the pituitary, which controls the downstream glands, in a three-step chain.",
q:{q:"What does GnRH tell the pituitary to do?",opts:["Release LH and FSH","Release insulin","Release cortisol"],a:0,
why:"GnRH from the hypothalamus triggers release of LH and FSH, which then act on the gonads."}},

{id:56,unit:6,title:"Feedback control and the HPG axis",
body:`
<p>The chain from lesson 55 is closed by ${T("negative feedback")}. When the final hormone in the chain rises, it signals back to the hypothalamus and pituitary to reduce their output. The system holds the hormone near a ${T("set point")}. The reproductive version is the ${T("HPG axis")}.</p>
<p>In males it runs like this. The hypothalamus releases ${T("GnRH")} in pulses. The pituitary responds with ${T("LH")} and ${T("FSH")}. LH tells the ${T("Leydig cells")} of the testes to make testosterone. FSH, together with testosterone, supports the ${T("Sertoli cells")} that nurture developing sperm. Testosterone and its product estradiol then feed back on the brain to turn GnRH, LH, and FSH down.</p>
<p>Now consider what happens when hormones come from outside. The brain cannot tell where testosterone or other androgens came from. High levels in the blood read as "enough," so GnRH, LH, and FSH fall. The testes receive less stimulation, make less of their own testosterone, produce less sperm, and can shrink. This is the HPG suppression that comes with anabolic steroid use, and the same feedback logic applies to any hormone.</p>
<p>Recovery after stopping is not instant. The axis has to restart, and how long that takes varies between people and with how long and how heavily it was suppressed. In some people it is slow, and in some it may not fully return. This is an area where evidence is limited, so treat any confident claim about exact recovery times with caution.</p>`,
key:"Hormone axes are closed by negative feedback, so hormones taken from outside tell the brain to reduce the body's own production.",
q:{q:"Why do outside androgens reduce the testes' own testosterone output?",opts:["High blood levels signal the brain to lower LH and FSH","The testes cannot recognize testosterone","They destroy the Leydig cells immediately"],a:0,
why:"Negative feedback reads high androgen levels as enough, so the brain reduces the LH and FSH that drive the testes."}},

{id:57,unit:6,title:"The stress system: the HPA axis",
body:`
<p>The stress response runs on the same three-step design. The hypothalamus releases CRH, which tells the pituitary to release ${T("ACTH")}, which tells the ${T("adrenal cortex")} to release ${T("cortisol")}. This is the ${T("HPA axis")}.</p>
<p>Cortisol is the body's main response hormone for sustained demands. It raises blood sugar by telling the liver to make glucose, mobilizes fat and protein for fuel, and sharply dampens inflammation and the immune response. It is a ${T("steroid hormone")} that acts through a nuclear receptor, so its effects build over hours. Epinephrine handles the instant part of stress, and cortisol handles the sustained part.</p>
<p>It follows a daily rhythm. Levels peak shortly after waking and fall through the day to their lowest around midnight. Disrupting sleep or light exposure disturbs the rhythm, and cortisol is closely tied to the sleep and wake cycle.</p>
<p>Feedback applies here too. Cortisol suppresses CRH and ACTH. That is why synthetic ${T("glucocorticoid","glucocorticoids")} such as prednisone, which are very effective at calming inflammation, can suppress the body's own cortisol production when used for long periods. Stopping them abruptly can be dangerous, because the adrenals may not be able to make enough cortisol, so such drugs are tapered under medical supervision.</p>`,
key:"The HPA axis releases cortisol for sustained stress, and long-term steroid medication can suppress it, so it must be tapered.",
q:{q:"Why must long-term glucocorticoid medication usually be tapered?",opts:["The adrenals may have stopped making enough cortisol on their own","Cortisol is toxic if stopped quickly","Glucocorticoids permanently destroy the pituitary"],a:0,
why:"Feedback from the drug suppresses the HPA axis, so abrupt withdrawal can leave the body short of cortisol."}},

{id:58,unit:6,title:"Insulin and blood sugar",
body:`
<p>Blood sugar has to stay in a narrow range, and two pancreatic hormones keep it there. When glucose rises after a meal, ${T("beta cells")} in the ${T("pancreas")} release ${T("insulin")}. When it falls, other pancreatic cells release ${T("glucagon")}, which tells the liver to release stored glucose.</p>
<p>Insulin binds its ${T("receptor tyrosine kinase")}, which switches on the PI3K/Akt pathway. The cell then moves ${T("GLUT4")} transporters to its surface, letting glucose in. The liver and muscle store it as glycogen, and fat cells convert it to fat. Insulin is the body's main anabolic signal: it tells tissues to take in and store fuel.</p>
<p>In ${T("insulin resistance")} cells respond poorly, so the pancreas makes more to compensate. Over years this can exhaust the beta cells and produce type 2 diabetes. In type 1 diabetes the beta cells are destroyed and the body makes almost no insulin at all.</p>
<p>Other hormones push the opposite way. Cortisol, growth hormone, and epinephrine all raise blood sugar. ${T("GLP-1")} is released from the gut after eating and increases insulin release while lowering appetite, and drugs that mimic it, such as semaglutide, are now widely used. One safety point matters: too much insulin causes ${T("hypoglycemia")}, which can lead to seizures, coma, and death. That is why insulin is among the most dangerous compounds to misuse.</p>`,
key:"Insulin lowers blood sugar and drives storage, other hormones raise it, and too much insulin is dangerous.",
q:{q:"What does insulin signaling do to glucose transporters?",opts:["Moves GLUT4 to the cell surface so glucose can enter","Destroys glucose transporters","Blocks glucose from leaving the liver only"],a:0,
why:"Insulin signaling moves GLUT4 to the membrane of muscle and fat cells, allowing glucose to be taken up."}},

{id:59,unit:6,title:"Thyroid hormones",
body:`
<p>The thyroid completes the third version of the chain. The hypothalamus releases TRH, the pituitary releases ${T("TSH")}, and the ${T("thyroid")} releases its hormones. The main output is ${T("T4")}, which is largely inactive. Tissues convert it into ${T("T3")}, the active form that binds the receptors.</p>
<p>The thyroid needs iodine to build its hormones, which is why iodine deficiency causes goiter, an enlarged thyroid. Like steroid hormones, thyroid hormones bind nuclear receptors and change gene expression, so their effects are slow to start and slow to fade.</p>
<p>They set the body's metabolic pace. They affect heart rate, body temperature, how quickly you use energy, gut speed, and brain function. Too little (hypothyroidism) causes tiredness, cold intolerance, weight gain, and slowed thinking. Too much (hyperthyroidism) causes a racing heart, heat intolerance, weight loss, tremor, and anxiety.</p>
<p>Because of negative feedback, TSH is the most sensitive test. If the thyroid is underactive, the pituitary pushes harder and TSH goes up. If the thyroid is overactive, TSH falls. A high TSH therefore points to an underactive thyroid, and a low TSH to an overactive one, which is a good example of reading a lab value as part of a feedback loop and not as a standalone number.</p>`,
key:"The thyroid sets metabolic pace through T3, and TSH rises when the thyroid is underactive because of negative feedback.",
q:{q:"A person has a high TSH. What does that most likely indicate?",opts:["An underactive thyroid that the pituitary is pushing harder","An overactive thyroid","Too much cortisol"],a:0,
why:"With low thyroid hormone, negative feedback is weak, so the pituitary releases more TSH to try to stimulate the thyroid."}},

{id:60,unit:6,title:"Transport and binding proteins",
body:`
<p>Peptide hormones dissolve in blood without help. Steroid and thyroid hormones are fat-soluble, so they cannot simply float in water, and the body carries them on proteins. ${T("albumin")} carries many of them loosely. Others have dedicated carriers: ${T("SHBG")} for sex hormones, cortisol-binding globulin for cortisol, and thyroid-binding globulin for thyroid hormones.</p>
<p>The key idea is that only the ${T("free hormone")} can enter cells and act. A hormone attached to a carrier is inactive while bound. The bound pool works as a reservoir: it keeps the hormone from being cleared too quickly and releases more as free hormone is used.</p>
<p>That is why a lab test can say two different things. Total testosterone counts both bound and free. Free testosterone counts only the active fraction. Two people with the same total can have different free levels if one has more SHBG, because more of theirs is locked up. The right number to look at depends on the question being asked.</p>
<p>The carrier levels themselves change. SHBG is raised by estrogen, thyroid hormone, and some liver conditions, and lowered by insulin resistance, obesity, and androgens. This is one of many ways that one hormone system quietly alters another, and a good reason to read hormone tests as a pattern rather than as single values.</p>`,
key:"Only free hormone is active, and carrier proteins like SHBG change how much of a total level is actually available.",
q:{q:"Two people have the same total testosterone, but one has much higher SHBG. What is likely true of that person?",opts:["Less of their testosterone is free and active","More of their testosterone is free and active","Their testosterone is destroyed faster"],a:0,
why:"More SHBG binds more hormone, leaving a smaller free fraction, even when the total level is the same."}}
);
