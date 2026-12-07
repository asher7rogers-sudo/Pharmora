/* Course setup: glossary, unit list, and the helper lessons use.
   Lesson files in /lessons add to LESSONS and GLOSSARY. */
/* ============ glossary ============ */
const GLOSSARY = {
  "nervous system":"The body's signaling network: the brain, spinal cord, and the nerves running through the rest of the body.",
  "neuron":"A cell built to carry signals. It receives input at one end, passes an electrical signal along its length, and releases chemicals at the other end.",
  "central nervous system":"The brain and spinal cord — where signals are processed and decisions are made.",
  "peripheral nervous system":"All the nerves outside the brain and spinal cord, carrying signals to and from the rest of the body.",
  "autonomic nervous system":"The part of the nervous system that runs automatic functions like heart rate, digestion, and sweating, without conscious control.",
  "dendrites":"The branching structures on a neuron that receive signals from other neurons.",
  "soma":"The cell body of a neuron, holding the nucleus. It adds up incoming signals and decides whether the neuron fires.",
  "axon":"The long fiber that carries a neuron's signal away from the cell body toward other cells.",
  "axon terminal":"The end of an axon, where chemical messengers are released onto the next cell.",
  "glial cells":"Support cells in the nervous system. They feed neurons, insulate them, clean up debris, and regulate the chemical environment.",
  "astrocyte":"A star-shaped glial cell that supports neurons, helps control the blood-brain barrier, and clears leftover neurotransmitters.",
  "microglia":"The immune cells of the brain. They remove damaged cells and debris, and drive inflammation in the brain.",
  "myelin":"A fatty insulating sheath wrapped around some axons. It makes signals travel far faster.",
  "oligodendrocyte":"The glial cell that produces myelin inside the brain and spinal cord.",
  "blood-brain barrier":"A tight lining of blood vessels in the brain that blocks most substances in the blood from reaching brain tissue.",
  "ion":"An atom or molecule carrying an electrical charge, such as sodium, potassium, calcium, or chloride.",
  "ion channel":"A protein pore in a cell membrane that lets specific ions pass through, often opening and closing in response to a signal.",
  "membrane potential":"The difference in electrical charge between the inside and outside of a cell.",
  "resting potential":"The steady negative charge inside a neuron when it is not firing, usually around -70 millivolts.",
  "sodium-potassium pump":"A protein that constantly pushes sodium out of the cell and potassium in, maintaining the resting charge.",
  "depolarization":"When the inside of a neuron becomes less negative, moving it closer to firing.",
  "hyperpolarization":"When the inside of a neuron becomes more negative, moving it further from firing.",
  "threshold":"The level of depolarization a neuron must reach before it fires an action potential.",
  "action potential":"The brief electrical spike that travels down an axon when a neuron fires. It is all-or-nothing: it happens fully, or not at all.",
  "refractory period":"A brief window after firing during which a neuron cannot fire again, which keeps signals moving in one direction.",
  "saltatory conduction":"The way a signal jumps between gaps in the myelin sheath, which speeds it up dramatically.",
  "nodes of Ranvier":"The small bare gaps between segments of myelin along an axon, where the signal is regenerated.",
  "excitatory":"A signal that makes the receiving neuron more likely to fire.",
  "inhibitory":"A signal that makes the receiving neuron less likely to fire.",
  "glutamate":"The main excitatory neurotransmitter in the brain.",
  "GABA":"The main inhibitory neurotransmitter in the brain.",
  "summation":"The process of adding up many incoming excitatory and inhibitory signals to decide whether a neuron fires.",
  "synapse":"The junction between two neurons, where a signal passes from one to the next.",
  "synaptic cleft":"The narrow gap between two neurons at a synapse, which chemical messengers cross.",
  "presynaptic":"The sending side of a synapse.",
  "postsynaptic":"The receiving side of a synapse.",
  "neurotransmitter":"A chemical messenger released by one neuron to signal to another.",
  "receptor":"A protein that a chemical messenger binds to, producing an effect in the receiving cell.",
  "vesicle":"A small membrane-wrapped sac inside the axon terminal that stores neurotransmitters until they are released.",
  "exocytosis":"The process of a vesicle fusing with the cell membrane and emptying its contents outside the cell.",
  "calcium":"An ion that acts as a trigger inside cells. In a neuron, its entry at the terminal is what causes neurotransmitter release.",
  "reuptake":"The process of pulling a neurotransmitter back out of the synapse and into the cell that released it.",
  "transporter":"A protein that carries a substance across a cell membrane — for example, pulling a neurotransmitter back into the neuron.",
  "enzyme":"A protein that speeds up a chemical reaction, such as breaking a neurotransmitter apart.",
  "monoamine oxidase":"An enzyme that breaks down dopamine, norepinephrine, and serotonin.",
  "acetylcholinesterase":"The enzyme that breaks down acetylcholine in the synapse, very rapidly.",
  "COMT":"An enzyme that breaks down dopamine and norepinephrine, mainly outside the synapse.",
  "dopamine":"A neurotransmitter involved in motivation, movement, and learning from reward.",
  "serotonin":"A neurotransmitter involved in mood, sleep, appetite, and gut function.",
  "norepinephrine":"A neurotransmitter and hormone involved in alertness, focus, and the stress response.",
  "acetylcholine":"A neurotransmitter used at muscles and throughout the brain, involved in attention and memory.",
  "plasticity":"The ability of synapses to get stronger or weaker with use, which is the basis of learning.",
  "long-term potentiation":"A lasting strengthening of a synapse after repeated activation — a cellular basis of memory.",
  "agonist":"A substance that binds a receptor and activates it, producing the same kind of effect as the body's own messenger.",
  "antagonist":"A substance that binds a receptor without activating it, blocking the body's own messenger from acting there.",
  "half-life":"The time it takes for the amount of a substance in the body to fall by half."
};

/* ============ course data ============ */
const UNITS = [
  {n:1,title:"The nervous system",range:"Lessons 1–9"},
  {n:2,title:"The synapse",range:"Lessons 10–18"},
  {n:3,title:"Receptors",range:"Lessons 19–30"},
  {n:4,title:"Signaling pathways",range:"Lessons 31–40"},
  {n:5,title:"Major neurotransmitters",range:"Lessons 41–50"},
  {n:6,title:"Hormones and the endocrine system",range:"Lessons 51–60"},
  {n:7,title:"Pharmacology basics",range:"Lessons 61–68"},
  {n:8,title:"Reading the science",range:"Lessons 69–72"}
];

/* Courses.

   Each course is a substance family with a numbered list of branches, the way
   the original site organized it. Foundations is its own course and is
   finished: its eight branches are the eight units.

   Only branches actually seen on the original site are listed. Names we have
   not recovered are counted in `moreBranches` rather than invented. A branch
   with `units` is written and opens; a branch with `planned` shows the lesson
   count the original listed. */
const COURSES = [
  {
    id:"foundations",
    title:"Foundations",
    blurb:"How the body works, before any compound is named. Neurons, synapses, receptors, signaling, neurotransmitters, hormones, and how a drug moves through the body. Every other course assumes this material.",
    branches:[
      {n:1, id:"f-nerves",   title:"The nervous system", units:[1]},
      {n:2, id:"f-synapse",  title:"The synapse", units:[2]},
      {n:3, id:"f-receptor", title:"Receptors", units:[3]},
      {n:4, id:"f-signal",   title:"Signaling pathways", units:[4]},
      {n:5, id:"f-nt",       title:"Major neurotransmitters", units:[5]},
      {n:6, id:"f-hormone",  title:"Hormones and the endocrine system", units:[6]},
      {n:7, id:"f-pharm",    title:"Pharmacology basics", units:[7]},
      {n:8, id:"f-science",  title:"Reading the science", units:[8]}
    ],
    moreBranches:null
  },
  {
    id:"nootropics",
    title:"Nootropics",
    blurb:"Cognition, mood, and the compounds that act on them. Starts with what the category actually is and how a compound reaches the brain, then follows each transmitter through its lifecycle, its receptors, and the drugs that target it.",
    branches:[
      {n:1,  id:"noot-found", title:"Foundations", lessons:[101,102,103,104,105,106,107,108]},
      {n:2,  id:"dopa-life",  title:"Dopamine lifecycle", lessons:[109,110,111,112]},
      {n:3,  id:"dopa-rec",   title:"Dopamine receptors", lessons:[113,114,115,116,117,118]},
      {n:4,  id:"ne-arousal", title:"Norepinephrine and arousal", lessons:[119,120,121,122,123,124]},
      {n:5,  id:"sero-life",  title:"Serotonin lifecycle", lessons:[125,126,127]},
      {n:6,  id:"sero-rec",   title:"Serotonin receptors", planned:16},
      {n:7,  id:"ach-memory", title:"Acetylcholine and memory", lessons:[128,129,130,131,132,133,134,135]},
      {n:8,  id:"exc-inhib",  title:"Glutamate, GABA, and the excitation balance", lessons:[136,137,138,139,140,141,142,143]},
      {n:9,  id:"biosynth",   title:"Biosynthesis, enzyme lab", planned:10},
      {n:10, id:"stimulants", title:"Stimulants", planned:10},
      {n:11, id:"racetams",   title:"Racetams and choline sources", planned:8},
      {n:12, id:"sleep",      title:"Sleep, circadian rhythm, and recovery", planned:6},
      {n:13, id:"stacking",   title:"Tolerance, stacking, and what goes wrong", planned:6},
      {n:14, id:"noot-evid",  title:"Evidence and safety", planned:2}
    ],
    moreBranches:null
  },
  {
    id:"aas",
    title:"Anabolic steroids",
    blurb:"The androgen receptor, the HPG axis, and what each structural change does to a molecule and to the body that has to clear it.",
    branches:[],
    moreBranches:null
  },
  {
    id:"bone",
    title:"Bone formation",
    blurb:"Bone as living tissue: how it is built, broken down, and rebuilt, and what acts on that cycle.",
    branches:[],
    moreBranches:null
  }
];

const T = (w,label) => `<i class="term" data-t="${w}">${label||w}</i>`;

const LESSONS = [];
const TOTAL_PLANNED = 72;
