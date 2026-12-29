import {basis,gate as apply} from './physics.mjs';
const S0=basis(), S1=basis(1,1);
export const CHECKPOINTS={
 bell:[
  {q:'In \u03A6+, if q0 is measured as |0\u27E9, what will q1 be?', opts:['|0\u27E9','|1\u27E9','Undetermined'],c:0,
   ex:'\u03A6+ = (|00\u27E9+|11\u27E9)/\u221A2 \u2014 the outcomes are perfectly correlated.'},
  {q:'Which gate creates the initial superposition on q0 before CNOT?', opts:['X','H','Z'],c:1,
   ex:'H turns a solid circle into a half-black/half-white one.'},
  {q:'CNOT rule: if the control\u2019s left half is black, what happens to the target\u2019s left half?', opts:['It flips','It stays the same','It turns white'],c:1,
   ex:'Black (\u2223 0\u27E9) on the control never triggers a flip.'},
  {q:'To build \u03A8+ = (|01\u27E9+|10\u27E9)/\u221A2, what extra gate is applied to q1 first?', opts:['X','Z','H'],c:0,
   ex:'X flips q1 to |1\u27E9 before entangling.'}
 ],
 dense:[
  {q:'Which gate sequence sends the message 11?', opts:['I','X only','X then Z'],c:2, ex:'Alice applies X then Z to encode 11.'},
  {q:'Sending 10, which gate does Alice apply?', opts:['Z','X','I'],c:0, ex:'Z mirrors the white half without changing the black half.'},
  {q:'How many classical bits does superdense coding send per qubit transmitted?', opts:['1','2','4'],c:1, ex:'That\u2019s the whole point \u2014 2 bits over 1 qubit, using pre-shared entanglement.'},
  {q:'What does Bob apply to Alice\u2019s qubit after receiving it, besides CNOT?', opts:['H','Y','Nothing'],c:0, ex:'H combines the amplitudes reversibly. A separate measurement records the bits.'}
 ],
 tel:[
  {q:'What does teleportation transmit?', opts:['A quantum state','Classical bits only','Energy'],c:0, ex:'It transfers q0\u2019s exact amplitude pattern to q2, without physically moving q0.'},
  {q:'If Alice measures q0,q1 = white,white (11), what does Bob apply?', opts:['I','X then Z','Z only'],c:1, ex:'The XZ correction restores the original state.'},
  {q:'Why read the joint state of all three wires before measurement?', opts:['It looks nicer','q1 can be correlated with q0 and q2','q1 has no state'],c:1, ex:'Individual circles show local chances. Correlations live in the joint state.'},
  {q:'Which theorem forbids keeping a perfect copy of an unknown input?', opts:['No-cloning theorem','Bell\u2019s theorem','Heisenberg uncertainty'],c:0, ex:'Alice’s measurement removes the original state from q0. No second copy survives.'}
 ]
};
export const QUIZ_BANK=[
 {q:'Which glyph represents |0\u27E9?', visual:true, opts:[S0,S1,apply(S0,'H')], c:0, ex:'A solid black circle is |0\u27E9.'},
 {q:'What does the Hadamard gate do to a solid circle?', opts:['Nothing','Splits it half black/half white','Turns it entirely white'],c:1, ex:'H creates an equal superposition, shown as a 50/50 split.'},
 {q:'Which of these shows H|1\u27E9 (with the mirrored minus sign)?', visual:true,
   opts:[apply(S0,'H'), apply(S1,'H'), S1], c:1, ex:'H|1\u27E9=(|0\u27E9\u2212|1\u27E9)/\u221A2 \u2014 the white (right) half is mirrored/negative.'},
 {q:'Pauli-X on a qubit is best described as:', opts:['A phase flip','A bit flip (swap colors)','No operation'],c:1, ex:'X swaps black\u2194white, exactly like classical NOT.'},
 {q:'Pauli-Y differs from X because it also adds:', opts:['A ratio change','An i (or \u2212i) phase factor','A second qubit'],c:1, ex:'Y=iXZ, so a phase factor appears alongside the bit flip.'},
 {q:'Which basis states give the same Z readings after the Z gate?', opts:['|0\u27E9','|1\u27E9','Both'],c:2, ex:'Z|0\u27E9=|0\u27E9; the minus on |1⟩ alone is a common phase.'},
 {q:'In the CNOT rule, a black (|0\u27E9) control half:', opts:['Always flips the target', 'Never flips the target', 'Depends on the target color'],c:1, ex:'Only a white (|1\u27E9) control half triggers a flip on the target.'},
 {q:'Two qubits are entangled. If q0 collapses to black, q1 in a \u03A6+ pair will be:', opts:['Black','White','Random, unrelated to q0'],c:0, ex:'\u03A6+ correlates outcomes: both same color.'},
 {q:'Superdense coding sends how many classical bits per qubit physically transmitted?', opts:['1','2','0'],c:1, ex:'That\u2019s the protocol\u2019s whole advantage \u2014 thanks to pre-shared entanglement.'},
 {q:'To send the message 01 in superdense coding, Alice applies:', opts:['I','X','Z'],c:1, ex:'A Pauli-X gate encodes 01.'},
 {q:'In teleportation, what is physically sent from Alice to Bob?', opts:['The original qubit q0','Only classical bits (the measurement results)','Nothing'],c:1, ex:'Only 2 classical bits travel; q2 is corrected locally by Bob using them.'},
 {q:'Why can\u2019t Alice just copy q0 and send the copy?', opts:['It would be too slow','The no-cloning theorem forbids copying unknown quantum states','Copying uses too much energy'],c:1, ex:'Alice’s measurement removes the original state. Bob needs her two bits to recover it.'}
];
export const ABOUT_HTML = `
<div class="about">
<h2>About Qubit Circles</h2>
<p class="lede">An interactive introduction to quantum circuits, built to help you develop an intuitive picture of qubits and quantum gates before meeting the full mathematics.</p>

<h3>What is this app?</h3>
<p>Quantum circuits are usually described using matrices, complex numbers and Dirac notation such as \\(|0\\rangle\\), \\(|1\\rangle\\) and \\(\\alpha|0\\rangle+\\beta|1\\rangle\\). These tools are essential for doing quantum mechanics precisely, but they can make a first encounter with quantum circuits feel abstract.</p>
<p>This app uses a simple visual language instead. A qubit is represented by a circle:</p>
<ul>
<li><b>&#9679; Black circle = \\(|0\\rangle\\)</b></li>
<li><b>&#9675; White circle = \\(|1\\rangle\\)</b></li>
<li><b>Half-black/half-white circle</b> &mdash; a visual representation of a superposition</li>
<li><b>Signs or symbols inside the circle</b> indicate phase information where needed</li>
</ul>
<p>The visual notation is based on the schematic representation method proposed by Serkan Akkoyun. The aim is not to replace the mathematics of quantum mechanics, but to provide a visual scaffold that makes the effects of common quantum gates easier to follow.</p>

<hr>
<h3>How to use the app</h3>
<h4>1. Playground</h4>
<p>Start with a qubit in either \\(|0\\rangle\\) or \\(|1\\rangle\\), then apply different quantum gates. Try to predict what the circle will look like before clicking the gate. The main gates are:</p>
<ul>
<li><b>H &mdash; Hadamard:</b> creates a superposition, e.g. $$H|0\\rangle=\\frac{|0\\rangle+|1\\rangle}{\\sqrt2}.$$</li>
<li><b>X &mdash; Pauli-X:</b> flips \\(|0\\rangle\\leftrightarrow|1\\rangle\\), similar to a classical NOT.</li>
<li><b>Y &mdash; Pauli-Y:</b> flips the qubit while introducing a phase factor \\(i\\) or \\(-i\\).</li>
<li><b>Z &mdash; Pauli-Z:</b> leaves \\(|0\\rangle\\) unchanged but changes the phase of \\(|1\\rangle\\): $$Z|0\\rangle=|0\\rangle,\\qquad Z|1\\rangle=-|1\\rangle.$$</li>
<li><b>I &mdash; Identity:</b> does nothing to the qubit.</li>
</ul>
<p>Predicting first turns the visual notation into something you can actively reason with, rather than simply watch.</p>

<h4>2. Bell states</h4>
<p>The Bell states are examples of two-qubit entanglement. The app lets you explore two of them: $$|\\Phi^+\\rangle=\\frac{|00\\rangle+|11\\rangle}{\\sqrt2}\\quad\\text{and}\\quad|\\Psi^+\\rangle=\\frac{|01\\rangle+|10\\rangle}{\\sqrt2}.$$</p>
<p>Step through the circuit to see how a Hadamard gate followed by a CNOT gate creates correlations between two qubits. CNOT is visualised by treating parts of the control circle as conditional instructions: a black (\\(|0\\rangle\\)) part leaves the corresponding target part unchanged, while a white (\\(|1\\rangle\\)) part flips it.</p>
<p>At the end, try the measurement. For a Bell state the two results are correlated &mdash; measuring the first qubit of \\(|\\Phi^+\\rangle\\) as \\(|0\\rangle\\) means the second will also be \\(|0\\rangle\\).</p>

<h4>3. Superdense coding</h4>
<p>Superdense coding demonstrates how shared entanglement lets Alice communicate two classical bits by physically transmitting one qubit. Alice and Bob first create a shared Bell state. Alice then chooses one of four operations:</p>
<table><tr><th>Message</th><th>Alice's operation</th></tr>
<tr><td>00</td><td>\\(I\\)</td></tr><tr><td>01</td><td>\\(X\\)</td></tr>
<tr><td>10</td><td>\\(Z\\)</td></tr><tr><td>11</td><td>\\(X\\) then \\(Z\\)</td></tr></table>
<p>Alice sends her qubit to Bob, who uses a CNOT gate and a Hadamard gate to decode the message. The extra information doesn't come from the transmitted qubit alone &mdash; the protocol works because Alice and Bob already share an entangled pair.</p>

<h4>4. Teleportation</h4>
<p>Quantum teleportation transfers an unknown quantum state from one qubit to another. It does not transport a physical particle, and it does not copy the original state.</p>
<p>In the app, the state \\(|\\psi\\rangle=a|0\\rangle+b|1\\rangle\\) is prepared on \\(q_0\\). Alice and Bob also share an entangled pair. Alice measures two qubits and sends the resulting two classical bits to Bob. Depending on those results, Bob applies \\(I\\), \\(X\\), \\(Z\\), or \\(XZ\\) to his qubit &mdash; after which Bob's qubit holds the state Alice started with.</p>
<p>Teleportation illustrates an important combination of ideas: superposition, entanglement, measurement, classical communication and quantum gates.</p>

<h4>5. Quiz</h4>
<p>Test your understanding of the notation and the underlying ideas: recognising \\(|0\\rangle\\) and \\(|1\\rangle\\); the Hadamard, X, Y and Z gates; interpreting CNOT; entanglement; superdense coding; teleportation; and the no-cloning theorem. There are also short checkpoint quizzes within the Bell-state, superdense-coding and teleportation activities.</p>

<hr>
<h3>The physics behind the pictures</h3>
<h4>What is a qubit?</h4>
<p>A bit in an ordinary computer has one of two values: 0 or 1. A qubit is a quantum system with two basis states, \\(|0\\rangle\\) and \\(|1\\rangle\\), that can also be in a superposition: $$|\\psi\\rangle=a|0\\rangle+b|1\\rangle.$$ Here \\(a\\) and \\(b\\) are generally complex numbers called probability amplitudes; for a normalised state, \\(|a|^2+|b|^2=1\\). If measured, the probability of obtaining 0 is \\(|a|^2\\) and of obtaining 1 is \\(|b|^2\\). These are amplitudes, not probabilities themselves, and they can carry phases &mdash; one reason quantum mechanics differs from ordinary probability.</p>

<h4>What does the circle mean?</h4>
<p>The circles are a schematic representation, not a literal picture of a qubit. A solid black circle represents \\(|0\\rangle\\); a solid white circle represents \\(|1\\rangle\\). A divided circle gives an intuitive picture of a state containing both basis components &mdash; for example \\(H|0\\rangle=(|0\\rangle+|1\\rangle)/\\sqrt2\\) is shown as a half-black/half-white circle. For relative minus signs or complex phases, the app adds symbols such as a minus sign or \\(i\\), since colour or area alone can't represent every possible complex amplitude.</p>
<p>This method is a heuristic visual aid, not a complete representation of the entire complex Hilbert space &mdash; arbitrary complex phases can't be captured purely by geometry, so additional symbols are required. <b>The pictures help you think about the mathematics; they do not replace it.</b></p>

<h4>What does a quantum gate do?</h4>
<p>A quantum gate changes a qubit's state. For a single qubit, a gate is a unitary matrix \\(U\\), and applying it gives \\(|\\psi'\\rangle=U|\\psi\\rangle\\).</p>
<p><b>X gate (bit flip):</b> $$X|0\\rangle=|1\\rangle,\\qquad X|1\\rangle=|0\\rangle.$$ That's why the black and white regions swap.</p>
<p><b>Z gate (phase flip):</b> $$Z|0\\rangle=|0\\rangle,\\qquad Z|1\\rangle=-|1\\rangle.$$ The qubit hasn't changed basis state &mdash; its phase has changed. This becomes physically important when quantum states interfere.</p>
<p><b>Y gate:</b> combines a bit flip with a phase change: $$Y|0\\rangle=i|1\\rangle,\\qquad Y|1\\rangle=-i|0\\rangle.$$</p>
<p><b>Hadamard gate:</b> creates superposition: $$H|0\\rangle=\\frac{|0\\rangle+|1\\rangle}{\\sqrt2},\\qquad H|1\\rangle=\\frac{|0\\rangle-|1\\rangle}{\\sqrt2}.$$ The two results differ by a relative minus sign &mdash; quantum information isn't simply "partly 0 and partly 1"; relative phase matters.</p>

<hr>
<h3>Two qubits: correlation and entanglement</h3>
<p>With two qubits there are four basis states, \\(|00\\rangle,|01\\rangle,|10\\rangle,|11\\rangle\\), and a general two-qubit state is a superposition of all four: $$|\\Psi\\rangle=a|00\\rangle+b|01\\rangle+c|10\\rangle+d|11\\rangle.$$ Some two-qubit states separate into independent states for the two qubits; others cannot &mdash; these are entangled. For example \\(|\\Phi^+\\rangle=(|00\\rangle+|11\\rangle)/\\sqrt2\\) is entangled: if you measure the first qubit and get 0, the second will also be 0. This does not mean each qubit secretly had a definite classical value all along &mdash; the pair is described by one joint quantum state, and measurement produces correlated outcomes.</p>

<h4>The CNOT gate</h4>
<p>The controlled-NOT (CNOT) has a control qubit and a target qubit. Rule: if the control is \\(|0\\rangle\\), leave the target unchanged; if the control is \\(|1\\rangle\\), flip the target. Symbolically, \\(|c,t\\rangle\\to|c,t\\oplus c\\rangle\\), where \\(\\oplus\\) is addition modulo 2. The app extends this visually to superpositions by applying the rule to corresponding regions of the circles &mdash; the key step that lets this notation illustrate entanglement and multi-qubit circuits.</p>

<h3>Measurement</h3>
<p>Quantum measurement differs from simply "looking at" a classical bit. Before measurement a qubit may be in superposition \\(|\\psi\\rangle=a|0\\rangle+b|1\\rangle\\); measuring in the computational basis gives 0 or 1 with probabilities \\(P(0)=|a|^2\\), \\(P(1)=|b|^2\\), after which the state is projected onto the outcome measured. For an entangled pair, measuring one qubit can determine the corresponding outcome of the other &mdash; which is exactly what the Bell-state activity lets you experience.</p>

<h3>Why teleportation doesn't violate the no-cloning theorem</h3>
<p>An unknown quantum state can't simply be copied perfectly &mdash; the no-cloning theorem. Teleportation respects this principle. Alice's measurement destroys the original state, and Bob's qubit becomes the corresponding state only after he receives Alice's two classical bits and applies the correction. So there are never two perfect copies of the original unknown state.</p>

<h3>A note about this visual method</h3>
<p>This notation is intended as a learning scaffold, particularly useful for introductory examples with one, two and three qubits, where the visual relationships can be followed step by step. It is not a replacement for state vectors, matrices, Dirac notation or the Bloch sphere. As the number of qubits grows, the number of possible basis states grows exponentially, making a purely visual representation increasingly unwieldy &mdash; so it's a pedagogical aid for introductory circuits, not a substitute for the formal mathematics.</p>
<p>Once the visual ideas feel familiar, try translating what you see here into Dirac notation and matrix operations &mdash; that's where the visual intuition and the formal mathematics come together.</p>

<hr>
<h3>Source and further reading</h3>
<p>The visual notation used by this app is based on:</p>
<p>Akkoyun, S. (2026). &ldquo;Schematic representation method for quantum circuits: an intuitive approach to quantum gate effects.&rdquo; <i>Physics Education</i>, 61(4), 045015.</p>
<p><a href="https://iopscience.iop.org/article/10.1088/1361-6552/ae778f" target="_blank" rel="noopener">Read the original paper at IOP Publishing &#8599;</a></p>
<p class="lede">The paper introduces the black-and-white circle notation and demonstrates it using Bell-state generation, superdense coding and quantum teleportation. It also discusses the method's scope and limitations.</p>
</div>`;
