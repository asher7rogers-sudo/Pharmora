/* Unit 1 lessons. Replace this whole file when its lessons change. */

LESSONS.push(
{id:1,unit:1,title:"What the nervous system does",
body:`
<p>Everything you feel, think, and do runs on one system whose only job is moving information around. The ${T("nervous system")} senses what is happening inside and outside the body, decides what it means, and sends out instructions in response. A sound reaches your ear, a signal travels inward, something is recognized, and you turn your head — all in a fraction of a second.</p>
<p>It is useful to split it in two. The ${T("central nervous system")} is the brain and spinal cord, where signals are sorted and decisions get made. The ${T("peripheral nervous system")} is everything else: the nerves threading out to your skin, muscles, and organs, carrying information in and commands out.</p>
<p>A large part of this runs without you. The ${T("autonomic nervous system")} handles heart rate, breathing, digestion, pupil size, and sweating in the background. This matters for pharmacology because many compounds act on exactly these automatic systems — which is why a stimulant raises your heart rate whether or not you wanted that part.</p>
<p>Keep one idea in mind for the rest of the course: the nervous system is chemical as much as electrical. Signals travel through cells electrically, but they pass between cells chemically. That handoff is where nearly every drug in this library does its work.</p>`,
key:"The nervous system carries information, and the chemical handoff between cells is where most drugs act.",
q:{q:"Why is the chemical side of signaling so important for pharmacology?",opts:["Because signals inside a cell are chemical, not electrical","Because the handoff between cells is chemical, and that is where most drugs act","Because the brain contains no electrical activity"],a:1,
why:"Signals travel within a neuron electrically and between neurons chemically. Drugs mostly interfere with that between-cell chemistry."}},

{id:2,unit:1,title:"Brain, spinal cord, and nerves",
body:`
<p>The brain is the processing center, but it is not one uniform thing. Different regions handle different jobs: deep structures manage drives, arousal, and reward, while the outer layer handles planning, reasoning, and voluntary movement. When you later read that a compound acts "in the striatum" or "in the prefrontal cortex," it is telling you which job is being affected.</p>
<p>The spinal cord is the main cable between brain and body, and it is not just a wire. Some responses never reach the brain at all — pull your hand off something hot and the spinal cord has already acted before you consciously feel it.</p>
<p>Out in the body, nerves are bundles of ${T("axon","axons")}, the long fibers that carry signals. Sensory nerves carry information inward; motor nerves carry commands outward. A single nerve can contain thousands of fibers running in both directions.</p>
<p>One structural detail matters enormously for drugs: the brain is walled off from the bloodstream by the ${T("blood-brain barrier")}. A substance can circulate through your whole body and still never reach brain tissue. This single fact explains why two compounds with near-identical mechanisms can have completely different mental effects.</p>`,
key:"Brain regions do different jobs, and the blood-brain barrier decides which compounds reach the brain at all.",
q:{q:"Two compounds act on the same receptor, but only one affects mood. What is a likely explanation?",opts:["Only one of them crosses the blood-brain barrier","The other one is not a real drug","Receptors in the body are electrical, not chemical"],a:0,
why:"If a compound cannot cross the blood-brain barrier, its receptor targets in the brain are out of reach, no matter how well it binds them."}},

{id:3,unit:1,title:"What a neuron is",
body:`
<p>A ${T("neuron")} is a cell shaped by one purpose: receive a signal at one end, carry it across a distance, and pass it to the next cell. The human brain holds roughly 86 billion of them, and each can connect to thousands of others.</p>
<p>What makes a neuron unusual is its reach. Most cells are compact. A neuron can stretch a signal-carrying fiber from your spine to your foot — a single cell nearly a meter long.</p>
<p>Neurons do not act alone, and they are rarely a simple chain. A neuron gathers input from many sources at once, adds it up, and only fires if the total is strong enough. That adding-up step, called ${T("summation")}, is why signaling is more like a running vote than a row of dominoes.</p>
<p>Neurons also change with use. Connections that fire together repeatedly grow stronger, and unused ones fade. This is ${T("plasticity")}, and it is the reason a drug taken repeatedly can leave the brain working differently than it did before — the system adapts around whatever you keep doing to it.</p>`,
key:"A neuron sums up many inputs before firing, and its connections change with repeated use.",
q:{q:"What does it mean that neurons show plasticity?",opts:["They can regrow after any injury","Their connections strengthen or weaken with use","They fire at a fixed, unchangeable rate"],a:1,
why:"Plasticity is the strengthening and weakening of connections with use. It underlies learning, and also the adaptations that follow repeated drug use."}},

{id:4,unit:1,title:"Parts of a neuron: dendrites, soma, axon",
body:`
<p>Signals enter through the ${T("dendrites")}, branching extensions that fan out from the cell body. The more branches, the more connections a neuron can receive. Dendrites are studded with ${T("receptor","receptors")}, so this is the surface where chemical messages are actually read.</p>
<p>Those inputs converge on the ${T("soma")}, the cell body. It keeps the cell alive and, at the point where the axon begins, performs the decisive tally: add every excitatory input, subtract every inhibitory one, and check the total.</p>
<p>If the total clears the bar, the signal travels down the ${T("axon")}, a single long fiber leaving the cell body. The axon does not weaken the signal along the way; it regenerates it, so it arrives at full strength no matter how far it has to travel.</p>
<p>At the far end sit the ${T("axon terminal","axon terminals")}, where the electrical signal gets converted into a chemical one. Messengers are released here onto the next cell. Learn this layout now — in: dendrites, decide: soma, travel: axon, hand off: terminal — because nearly every mechanism in this course is an interference with one of these four steps.</p>`,
key:"Dendrites receive, the soma decides, the axon carries, and the terminal hands the signal off chemically.",
q:{q:"Where does a neuron decide whether to fire?",opts:["At the dendrites, as each signal arrives","At the soma, where inputs are added together","At the axon terminal, after release"],a:1,
why:"Inputs converge on the cell body, and the combined total is what determines whether the neuron fires."}},

{id:5,unit:1,title:"Glial cells and what they do",
body:`
<p>Neurons get the attention, but they are not the majority of what is in your head. ${T("glial cells","Glial cells")} are the support network, and without them neurons could not function for long.</p>
<p>${T("astrocyte","Astrocytes")} are the most common. They supply neurons with fuel, help maintain the ${T("blood-brain barrier")}, and sweep leftover ${T("neurotransmitter","neurotransmitters")} out of the gaps between cells so that signals end cleanly instead of smearing together.</p>
<p>${T("microglia")} are the brain's immune cells. They patrol for damage, clear away debris and dying cells, and prune unused connections. They also drive inflammation in the brain — a process increasingly linked to mood, cognition, and the long-term effects of various compounds.</p>
<p>${T("oligodendrocyte","Oligodendrocytes")} wrap axons in ${T("myelin")}, the insulation that makes signals travel fast. One of these cells can wrap segments of many different axons at once. When myelin is damaged, as in multiple sclerosis, signals slow down or fail even though the neurons themselves are intact.</p>`,
key:"Glial cells feed neurons, clear the synapse, insulate axons, and run immune defense in the brain.",
q:{q:"Which glial cell produces the insulation around axons in the brain?",opts:["Astrocytes","Microglia","Oligodendrocytes"],a:2,
why:"Oligodendrocytes make myelin in the brain and spinal cord. Astrocytes support and clean up; microglia handle immune defense."}},

{id:6,unit:1,title:"Electrical charge inside a cell",
body:`
<p>A resting neuron is not at zero. The inside sits at roughly -70 millivolts relative to the outside, a state called the ${T("resting potential")}. That stored difference is what makes firing possible — like water held behind a dam.</p>
<p>The charge comes from ${T("ion","ions")}: sodium, potassium, chloride, and calcium. Each carries a charge, and each is kept at different concentrations inside and outside the cell. Sodium is concentrated outside, potassium inside.</p>
<p>Keeping it that way costs energy. The ${T("sodium-potassium pump")} continuously pushes sodium out and potassium in, burning a large share of the brain's energy budget just to stay ready. This is one reason the brain consumes around a fifth of your body's energy while sitting still.</p>
<p>Ions cross the membrane through ${T("ion channel","ion channels")}, pores that open and close. When channels open, ions rush in or out and the charge shifts. Movement toward zero is ${T("depolarization")}, bringing the cell closer to firing; movement further negative is ${T("hyperpolarization")}, pushing it away. Hold onto those two words — a huge number of drug effects reduce to one or the other.</p>`,
key:"Neurons hold a negative resting charge using ion pumps, and shifts in that charge move them toward or away from firing.",
q:{q:"A compound opens channels that let chloride (a negative ion) into a neuron. What happens?",opts:["The cell hyperpolarizes and is less likely to fire","The cell depolarizes and is more likely to fire","Nothing, since chloride is not involved in signaling"],a:0,
why:"Letting negative charge in makes the inside more negative — hyperpolarization — which moves the cell away from firing. This is roughly how GABA-A acting drugs calm the brain."}},

{id:7,unit:1,title:"The action potential: how a neuron fires",
body:`
<p>When ${T("depolarization")} reaches a certain point — the ${T("threshold")}, usually around -55 millivolts — the neuron commits. Sodium channels fly open, sodium floods in, and the charge inside shoots upward. This spike is the ${T("action potential")}.</p>
<p>The crucial property is that it is all-or-nothing. A neuron cannot fire a weak signal or a strong one; it either fires fully or it does not fire. Intensity is encoded in how often it fires, not how hard.</p>
<p>The spike is brief. Sodium channels shut, potassium flows out, and the cell drops back toward rest, usually overshooting slightly. The whole event takes about a millisecond.</p>
<p>Right afterward comes the ${T("refractory period")}, a short window where the neuron cannot fire again no matter the input. This does two things: it caps the maximum firing rate, and it forces the signal to travel one direction down the axon, since the stretch just behind it is temporarily unable to fire.</p>`,
key:"Firing is all-or-nothing, intensity is coded in firing rate, and the refractory period keeps signals moving one way.",
q:{q:"How does a neuron signal that a stimulus is more intense?",opts:["By producing a larger action potential","By firing more often","By lowering its resting potential permanently"],a:1,
why:"Action potentials are all-or-nothing and do not vary in size. Intensity is carried by firing frequency."}},

{id:8,unit:1,title:"Speed of signals and myelin",
body:`
<p>Not all signals travel at the same speed. A bare axon conducts slowly — around one meter per second. A thick ${T("myelin","myelinated")} axon can hit over 100. That gap is the difference between jerking your hand back instantly and noticing the burn later.</p>
<p>Two things set the speed: thickness and insulation. Wider axons conduct faster, and myelin speeds things up far more dramatically than width alone.</p>
<p>Myelin does not cover the axon continuously. It comes in segments with bare gaps between them, the ${T("nodes of Ranvier")}. ${T("ion channel","Ion channels")} cluster at these gaps, so the signal regenerates only there and effectively jumps from gap to gap — a process called ${T("saltatory conduction")}.</p>
<p>This is also efficient. Regenerating the signal at a few points instead of along the entire length means far less ion pumping, so the cell spends less energy carrying the same message farther and faster.</p>`,
key:"Myelin makes signals jump between gaps, which is both much faster and much cheaper than continuous conduction.",
q:{q:"Why does myelin make conduction faster?",opts:["It makes the axon generate larger action potentials","It lets the signal regenerate only at gaps instead of along the whole axon","It removes the need for ion channels entirely"],a:1,
why:"Insulation between nodes means the signal is only rebuilt at the gaps, so it effectively jumps along the axon."}},

{id:9,unit:1,title:"Excitatory and inhibitory signals",
body:`
<p>Signals come in two flavors. An ${T("excitatory")} input pushes a neuron toward firing; an ${T("inhibitory")} input pushes it away. Most neurons receive thousands of both at once.</p>
<p>In the brain, ${T("glutamate")} is the main excitatory messenger and ${T("GABA")} is the main inhibitory one. Nearly every brain circuit is a balance between the two, and that balance is what gets tipped by sedatives, stimulants, and anticonvulsants alike.</p>
<p>Inhibition is not the absence of activity — it is active, deliberate suppression, and it is what gives the brain precision. Without it, excitation spreads unchecked, which in the extreme is what a seizure is.</p>
<p>The firing decision comes from ${T("summation")}: add up all excitation, subtract all inhibition, and compare the result to ${T("threshold")}. This gives you two broad ways to quiet a brain circuit — reduce excitation, or increase inhibition — and two ways to activate one. Most compounds in this library do one of those four things.</p>`,
key:"Firing is the net result of excitation minus inhibition, and most drugs shift that balance in one of four ways.",
q:{q:"A drug increases GABA activity. What is the broad effect on the circuit?",opts:["More excitation, so more firing","More inhibition, so less firing","No change, since GABA is not involved in firing"],a:1,
why:"GABA is the main inhibitory neurotransmitter, so increasing its activity raises inhibition and reduces firing."}}
);
