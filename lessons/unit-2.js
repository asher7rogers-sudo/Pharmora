/* Unit 2 lessons. Replace this whole file when its lessons change. */

LESSONS.push(
{id:10,unit:2,title:"The gap between neurons",
body:`
<p>Neurons do not physically touch. Where one meets the next there is a junction called a ${T("synapse")}, and inside it a gap of about 20 to 40 nanometers — the ${T("synaptic cleft")}.</p>
<p>That gap is the reason the signal changes form. An electrical spike cannot jump the distance, so at the terminal it is converted into a chemical message, released into the cleft, and read by the next cell. Electrical inside the neuron, chemical between neurons.</p>
<p>The two sides have names worth learning: the ${T("presynaptic")} side sends, and the ${T("postsynaptic")} side receives. You will see these constantly in research — a compound described as acting "presynaptically" is changing release, while one acting "postsynaptically" is changing how the message is received.</p>
<p>The gap is also the opportunity. Because the message has to be packaged, released, cross a space, be received, and then cleared away, there are at least five separate points where a drug can intervene. Essentially everything in this library acts at one of them.</p>`,
key:"Signals turn chemical to cross the synaptic gap, and every step of that crossing is a place a drug can act.",
q:{q:"What does it mean that a compound acts presynaptically?",opts:["It acts on the receiving neuron's receptors","It acts on the sending side, affecting release","It acts outside the nervous system"],a:1,
why:"Presynaptic refers to the sending neuron, so presynaptic action generally affects how much neurotransmitter is packaged or released."}},

{id:11,unit:2,title:"Neurotransmitters: the chemical messengers",
body:`
<p>A ${T("neurotransmitter")} is the chemical a neuron releases to speak to the next cell. There are dozens, but a handful do most of the work: ${T("glutamate")}, ${T("GABA")}, ${T("dopamine")}, ${T("serotonin")}, ${T("norepinephrine")}, and ${T("acetylcholine")}.</p>
<p>A common misconception is worth clearing up now. A neurotransmitter does not carry a mood or a feeling inside it. Dopamine is not happiness in molecular form. What a transmitter does depends entirely on which ${T("receptor")} it lands on and where in the brain that happens — the same molecule can excite one circuit and inhibit another.</p>
<p>They are built from ordinary materials. Several are made from amino acids in your diet: dopamine and norepinephrine come from tyrosine, serotonin from tryptophan. The enzymes that perform those conversions are themselves drug targets.</p>
<p>Some messengers act more slowly and broadly. Rather than carrying a precise point-to-point message, they spread across a region and adjust how readily all the neurons there respond — a role called neuromodulation. Dopamine and serotonin do much of their work this way, which is why their effects are diffuse rather than specific.</p>`,
key:"A neurotransmitter's effect comes from its receptor and location, not from the molecule carrying a built-in meaning.",
q:{q:"Why can dopamine excite one circuit and inhibit another?",opts:["Because the effect depends on which receptor it binds","Because dopamine changes chemically between regions","Because only some neurons can detect it"],a:0,
why:"The receptor determines the effect. The same transmitter produces different outcomes at different receptor subtypes and in different regions."}},

{id:12,unit:2,title:"How a signal crosses the synapse",
body:`
<p>Here is the full sequence. An ${T("action potential")} arrives at the ${T("axon terminal")}. Its arrival opens voltage-gated ${T("calcium")} channels, and calcium rushes into the terminal.</p>
<p>Calcium is the trigger. Its entry causes ${T("vesicle","vesicles")} — small sacs loaded with ${T("neurotransmitter")} — to fuse with the membrane and dump their contents into the ${T("synaptic cleft")}. The process is called ${T("exocytosis")}, and it takes well under a millisecond.</p>
<p>The released molecules diffuse across the gap and bind ${T("receptor","receptors")} on the ${T("postsynaptic")} cell. Depending on the receptor, this either opens channels directly and shifts the cell's charge, or starts a slower chemical cascade inside the cell.</p>
<p>Then the signal must be shut off, or the message would never end. Transmitters are pulled back in by ${T("transporter","transporters")}, broken apart by ${T("enzyme","enzymes")}, or absorbed by nearby ${T("astrocyte","astrocytes")}. Block that clearing step and the transmitter lingers, which is precisely how several major drug classes work — not by adding anything, but by stopping the cleanup.</p>`,
key:"Calcium triggers vesicle release, receptors read the message, and clearance ends it — and blocking clearance strengthens the signal.",
q:{q:"What triggers neurotransmitter release at the terminal?",opts:["Potassium leaving the cell","Calcium entering the terminal","Myelin breaking down"],a:1,
why:"The action potential opens calcium channels, and incoming calcium causes vesicles to fuse and release their contents."}},

{id:13,unit:2,title:"Vesicles and release",
body:`
<p>Neurotransmitters are not floating loose in the terminal waiting to leak out. They are packed into ${T("vesicle","vesicles")}, small membrane sacs, each holding thousands of molecules. Packaging matters: it protects the transmitter from ${T("enzyme","enzymes")} inside the cell and makes release fast and controlled.</p>
<p>Vesicles are loaded by transport proteins that pump transmitter molecules inside against their concentration gradient. This loading step is a drug target in its own right — some compounds work by interfering with packing, which empties vesicles or forces their contents out backwards.</p>
<p>Ready vesicles sit docked at the membrane, held in place by ${T("SNARE proteins")}. They are pre-positioned so that when ${T("calcium")} arrives, fusion happens in well under a millisecond. Botulinum toxin paralyzes muscles by cutting these proteins, so release becomes impossible.</p>
<p>Release is quantized, meaning it happens in packets of roughly fixed size rather than as a smooth stream. A stronger signal does not make a vesicle release more; it makes more vesicles release. Intensity is again encoded as a count, the same pattern you saw with firing rate.</p>`,
key:"Transmitters are released in fixed packets from docked vesicles, and both the loading and the fusion machinery are drug targets.",
q:{q:"How does a neuron release more neurotransmitter?",opts:["Each vesicle releases a larger amount","More vesicles fuse and release","The transmitter becomes more concentrated in the cleft on its own"],a:1,
why:"Release is quantized. The size of each packet is roughly fixed, so a stronger signal means more vesicles fusing, not bigger ones."}},

{id:14,unit:2,title:"How signals get cleared",
body:`
<p>A message that never ends is not a message. Once released, transmitter has to be removed from the ${T("synaptic cleft")} quickly, or the receiving cell cannot tell one signal from the next.</p>
<p>The main route is ${T("reuptake")}: a ${T("transporter")} protein on the sending neuron pulls the transmitter back in to be repackaged. It is efficient, since the cell recycles rather than rebuilding from scratch.</p>
<p>Block a transporter and the transmitter stays in the cleft longer, hitting ${T("receptor","receptors")} repeatedly. That one mechanism describes an enormous range of drugs. ${T("SSRI","SSRIs")} block the serotonin transporter. Cocaine blocks the dopamine transporter. Neither adds any transmitter — they just prevent cleanup.</p>
<p>Two other routes finish the job: ${T("enzyme","enzymes")} chop transmitter molecules apart in or near the cleft, and nearby ${T("astrocyte","astrocytes")} absorb what drifts away. Between the three, a synapse can clear itself in milliseconds and be ready for the next signal.</p>`,
key:"Clearing happens by reuptake, enzymes, and glial absorption — and blocking reuptake is one of the most common drug mechanisms there is.",
q:{q:"An SSRI increases serotonin signaling. How?",opts:["It adds extra serotonin to the synapse","It blocks reuptake so serotonin stays in the cleft longer","It makes neurons fire faster"],a:1,
why:"SSRIs block the serotonin transporter. No serotonin is added; it simply is not cleared as quickly."}},

{id:15,unit:2,title:"Enzymes that break transmitters down",
body:`
<p>${T("enzyme","Enzymes")} are proteins that speed up chemical reactions. In signaling, the relevant ones take a transmitter apart so it can no longer activate a ${T("receptor")}.</p>
<p>${T("acetylcholinesterase")} is the fastest of them, clearing ${T("acetylcholine")} from the synapse almost immediately. That speed is necessary at the junction with muscle, where signals must be crisp. Block it and acetylcholine accumulates — which is how some Alzheimer's drugs work therapeutically, and how nerve agents and certain insecticides kill.</p>
<p>${T("monoamine oxidase")} breaks down ${T("dopamine")}, ${T("norepinephrine")}, and ${T("serotonin")}. Blocking it with an ${T("MAOI")} raises all three. ${T("COMT")} handles a similar job mostly outside the synapse, and blocking it is used to make Parkinson's medication last longer.</p>
<p>Notice the pattern running through this unit. There are three separate ways to strengthen a chemical signal without supplying any of the chemical: release more, clear less by blocking transport, or clear less by blocking enzymes. Most compounds you will read about use one of these levers.</p>`,
key:"Enzymes end signals by destroying the transmitter, so blocking them raises that transmitter's activity.",
q:{q:"What is the effect of blocking acetylcholinesterase?",opts:["Acetylcholine is cleared faster","Acetylcholine builds up in the synapse","Acetylcholine stops being released"],a:1,
why:"The enzyme destroys acetylcholine. Blocking it lets acetylcholine accumulate, which can be therapeutic in small measure and lethal in excess."}},

{id:16,unit:2,title:"Why timing matters",
body:`
<p>Synaptic events are measured in milliseconds, and that precision is the point. A single incoming signal is usually too weak to make the receiving cell fire. Several arriving close together can add up and clear ${T("threshold")}; the same signals spread out do nothing.</p>
<p>This is ${T("summation")} in its two forms. Signals from one input arriving in quick succession stack up over time, and signals from different inputs arriving at the same moment stack up across space. Both are a matter of timing.</p>
<p>Timing also decides whether a synapse strengthens. When a sending neuron fires just before the receiving one does, the connection tends to strengthen. Fire in the reverse order and it tends to weaken. The brain is reading order, not just activity.</p>
<p>This is why ${T("half-life")} is more than a pharmacokinetics detail. The body's own transmitters act in milliseconds and are gone. A drug can keep a receptor occupied for hours, which is a fundamentally different kind of signal from the one the system evolved to handle — and a major reason sustained drug exposure provokes the adaptations covered in lesson 18.</p>`,
key:"Signaling depends on precise timing, and drugs that hold receptors open for hours impose a pattern the system was never built for.",
q:{q:"Why does the long duration of a drug's action matter biologically?",opts:["Natural signals last milliseconds, so prolonged occupancy is an unnatural pattern that provokes adaptation","Long-lasting drugs cannot bind receptors properly","Timing has no effect on synaptic strength"],a:0,
why:"Natural signaling is brief and precisely timed. Sustained receptor occupancy is a different kind of input, and the cell adapts to it."}},

{id:17,unit:2,title:"Synaptic strength and plasticity",
body:`
<p>Synapses are not fixed wiring. Their strength changes with use, which is what ${T("plasticity")} means, and it is the physical basis of learning.</p>
<p>Repeated strong activation can produce ${T("long-term potentiation")}: the synapse becomes more responsive and stays that way for hours or longer. The opposite pattern produces ${T("long-term depression")}, a lasting weakening. Both are normal and necessary — learning requires pruning as much as strengthening.</p>
<p>The ${T("NMDA receptor")} is central to this. It only opens when two conditions are met at once: ${T("glutamate")} is present, and the receiving cell is already depolarized. That makes it a coincidence detector, firing only when input and existing activity line up, which is precisely what a learning signal needs to be.</p>
<p>Strengthening is physical. More ${T("receptor","receptors")} are inserted into the receiving membrane, the synapse can enlarge, and new connections form. This also explains how drug effects outlast the drug: a compound that strongly drives a circuit for hours at a time is also changing the strength of those connections.</p>`,
key:"Synapses strengthen and weaken with use, so repeated drug exposure leaves structural changes behind.",
q:{q:"Why is the NMDA receptor described as a coincidence detector?",opts:["It opens whenever glutamate binds","It opens only when glutamate is present and the cell is already depolarized","It opens only in the absence of activity"],a:1,
why:"It requires both conditions at once, so it signals that input and existing activity coincided — exactly what a learning mechanism needs."}},

{id:18,unit:2,title:"Why drugs can change all of this",
body:`
<p>Now put the unit together. A synapse packages a transmitter, releases it on a calcium trigger, lets it bind receptors, and clears it within milliseconds. A compound can interfere at any step, and every step has drugs that do.</p>
<p>The body does not accept the interference passively. Push a receptor too hard for too long and the cell responds: receptors become less responsive, a process called ${T("desensitization")}, and the cell may remove some entirely, which is ${T("downregulation")}. The reverse happens when a receptor is blocked for a long time — the cell builds more, which is ${T("upregulation")}.</p>
<p>These adaptations explain ${T("tolerance")}: the same dose now produces less effect, because the system has rebuilt itself around the drug's presence. They also explain why stopping abruptly can be rough. A brain that downregulated its receptors to cope with a compound is left under-responsive when the compound disappears, and it takes time to rebuild.</p>
<p>There is a lesson here that applies far beyond neurons, and you will meet it again with hormones in Unit 6. Biological systems regulate themselves with feedback. Anything you introduce from outside is something the system will try to compensate for, which is why "more" so often stops meaning "more effect" and starts meaning "more adaptation."</p>`,
key:"Receptors adapt to sustained stimulation or blockade, which is the mechanism behind tolerance and withdrawal.",
q:{q:"Why does tolerance develop with sustained receptor stimulation?",opts:["The drug stops binding the receptor","The cell desensitizes and removes receptors, so the same dose does less","The drug is destroyed faster by the synapse"],a:1,
why:"Desensitization and downregulation reduce the cell's responsiveness, so an unchanged dose produces a smaller effect."}}
);
