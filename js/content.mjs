import {basis,gate as apply,equivalent,probabilities} from './physics.mjs';
import {denseSteps,generalCorrection} from './protocols.mjs';
const S0=basis(), S1=basis(1,1);
const visual=(opts,target)=>({visual:true,opts,c:opts.findIndex(s=>equivalent(s,target))});
const encoder=(choices,message)=>choices.findIndex(g=>probabilities(denseSteps(g).at(-1).state)[message]>.999999999);
export const CHECKPOINTS={
 bell:[
  {q:'In \u03A6+, if q0 is measured as |0\u27E9, what will q1 be?', opts:['|0\u27E9','|1\u27E9','Undetermined'],c:0,
   ex:'\u03A6+ = (|00\u27E9+|11\u27E9)/\u221A2 \u2014 the outcomes are perfectly correlated.'},
  {q:'Which gate creates the initial superposition on q0 before CNOT?', opts:['X','H','Z'],c:1,
   ex:'H turns a solid circle into a half-black/half-white one.'},
  {q:'CNOT rule: if control q0 is 0, what happens to target q1?', opts:['It flips','It stays the same','It turns white'],c:1,
   ex:'Black (\u2223 0\u27E9) on the control never triggers a flip.'},
  {q:'To build \u03A8+ = (|01\u27E9+|10\u27E9)/\u221A2, what extra gate is applied to q1 first?', opts:['X','Z','H'],c:0,
   ex:'X flips q1 to |1\u27E9 before entangling.'}
 ],
 dense:[
  {q:'Which gate sequence sends the message 11?', opts:['I','X only','X then Z'],c:encoder(['I','X','XZ'],3), ex:'Alice applies X then Z to encode 11.'},
  {q:'Sending 10, which gate does Alice apply?', opts:['Z','X','I'],c:encoder(['Z','X','I'],2), ex:'Z changes the sign of the |11⟩ contribution.'},
  {q:'How many classical bits does superdense coding send per qubit transmitted?', opts:['1','2','4'],c:1, ex:'That\u2019s the whole point \u2014 2 bits over 1 qubit, using pre-shared entanglement.'},
  {q:'What does Bob apply to Alice\u2019s qubit after receiving it, besides CNOT?', opts:['H','Y','Nothing'],c:0, ex:'H combines the amplitudes reversibly. A separate measurement records the bits.'}
 ],
 tel:[
  {q:'What does Bob recover through teleportation?', opts:['A quantum state','Classical bits only','Energy'],c:0, ex:'It transfers q0\u2019s exact amplitude pattern to q2, without physically moving q0.'},
  {q:'If Alice measures q0,q1 = white,white (11), which correction works for every input?', opts:['I','X then Z','Z only'],c:['I','XZ','Z'].findIndex(g=>generalCorrection(3,g)), ex:'X then Z restores the original state up to a common phase.'},
  {q:'Why read the joint state of all three wires before measurement?', opts:['It gives all three qubits the same state','q1 can be correlated with q0 and q2','q1 has no state'],c:1, ex:'Individual circles show local chances. Correlations live in the joint state.'},
  {q:'Which theorem forbids keeping a perfect copy of an unknown input?', opts:['No-cloning theorem','Bell\u2019s theorem','Heisenberg uncertainty'],c:0, ex:'Alice’s measurement removes the original state from q0. No second copy survives.'}
 ]
};
export const QUIZ_BANK=[
 {lesson:0,q:'Which circle represents |0\u27E9?', ...visual([S0,S1,apply(S0,'H')],S0), ex:'A solid black circle is |0\u27E9.'},
 {lesson:1,q:'What does the Hadamard gate do to a solid circle?', opts:['Nothing','Splits it half black/half white','Turns it entirely white'],c:1, ex:'H creates an equal superposition, shown as a 50/50 split.'},
 {lesson:2,q:'Which of these shows H|1\u27E9?', ...visual([apply(S0,'H'),apply(S1,'H'),S1],apply(S1,'H')), ex:'H|1\u27E9=(|0\u27E9\u2212|1\u27E9)/\u221A2 \u2014 the white (right) half is marked with a minus.'},
 {lesson:0,q:'Pauli-X on a qubit is best described as:', opts:['A phase flip','A bit flip (swap colors)','No operation'],c:1, ex:'X swaps black\u2194white, exactly like classical NOT.'},
 {lesson:2,q:'Pauli-Y differs from X because it also adds:', opts:['A ratio change','An i (or \u2212i) phase factor','A second qubit'],c:1, ex:'Y=iXZ, so a phase factor appears alongside the bit flip.'},
 {lesson:2,q:'Which basis states give the same Z readings after the Z gate?', opts:['|0\u27E9','|1\u27E9','Both'],c:2, ex:'Z leaves |0⟩ alone. On |1⟩ alone it adds a common phase.'},
 {lesson:3,q:'In the CNOT rule, a black (|0\u27E9) control component:', opts:['Always flips the target', 'Never flips the target', 'Depends on the target color'],c:1, ex:'Only a white (|1\u27E9) control half triggers a flip on the target.'},
 {lesson:3,q:'Two qubits are entangled. If q0 collapses to black, q1 in a \u03A6+ pair will be:', opts:['Black','White','Random, unrelated to q0'],c:0, ex:'\u03A6+ correlates outcomes: both same color.'},
 {lesson:4,q:'Superdense coding sends how many classical bits per qubit physically transmitted?', opts:['1','2','0'],c:1, ex:'That\u2019s the protocol\u2019s whole advantage \u2014 thanks to pre-shared entanglement.'},
 {lesson:4,q:'To send the message 01 in superdense coding, Alice applies:', opts:['I','X','Z'],c:encoder(['I','X','Z'],1), ex:'A Pauli-X gate encodes 01.'},
 {lesson:5,q:'In teleportation, what is physically sent from Alice to Bob?', opts:['The original qubit q0','Only classical bits (the measurement results)','Nothing'],c:1, ex:'Only 2 classical bits travel; q2 is corrected locally by Bob using them.'},
 {lesson:5,q:'Why can\u2019t Alice just copy q0 and send the copy?', opts:['It would be too slow','The no-cloning theorem forbids copying unknown quantum states','Copying uses too much energy'],c:1, ex:'Alice’s measurement removes the original state. Bob needs her two bits to recover it.'}
];
export const ABOUT_HTML = `
<h1>About Qubit Circles</h1>
<p>This introductory lab uses <a href="https://arxiv.org/abs/2503.15535">Serkan Akkoyun’s schematic representation method</a>. The black and white circles help you make predictions before you tackle the mathematics.</p>
<p>We simulate one to three ideal qubits. Gates and detectors have no noise or losses. Looking at a diagram leaves the state alone. Choosing a meter records one outcome and changes what can happen next. A real detector cannot display a complete unknown state.</p>
<h2>Using the lab</h2>
<p>Choose the Qubit Circles logo to replay the introduction. Start here guides you through six experiments. Explore and the activity tabs let you experiment freely. Keep your own notes. Reloading the page clears your work.</p>
<h3>Playground</h3>
<p>Begin with X (bit flip) and H (Hadamard). Then try changing the sign with Z between two H gates. A solid black circle gives 0 and a white one gives 1. A split circle means both are possible. Read the bars for P(0) and P(1), the chances of each result.</p>
<details><summary>Show the maths · amplitudes and gates</summary>
<p>For a pure state |ψ⟩ = a|0⟩ + b|1⟩, the amplitudes a and b give P(0) = |a|² and P(1) = |b|². Their probabilities sum to 1. For a complex number x + iy, i² = −1 and the squared magnitude is x² + y².</p>
<table><thead><tr><th>Gate</th><th>Output from (a, b)</th></tr></thead><tbody>
<tr><td>I · identity</td><td>(a, b)</td></tr>
<tr><td>X · bit flip</td><td>(b, a)</td></tr>
<tr><td>Z · phase flip</td><td>(a, −b)</td></tr>
<tr><td>H · Hadamard</td><td>((a + b)/√2, (a − b)/√2)</td></tr>
<tr><td>Y · Pauli Y</td><td>(−ib, ia)</td></tr></tbody></table>
<p>H acts by the matrix (1/√2) [[1, 1], [1, −1]] on a column of amplitudes. In a matrix product the rightmost operation acts first. X then Z is ZX. We omit a phase shared by the entire state when drawing it. A relative sign can affect interference.</p>
</details>
<h3>Bell states</h3>
<p>Read the wires from left to right as q0, q1, q2. A controlled NOT (CNOT) flips the target wherever the control is 1. Start with 00, apply H to q0, then use q0 as control and q1 as target to prepare the entangled pair Φ+.</p>
<p>Each local circle gives one person’s chances. Use the joint ket and joint probabilities for correlations. A shared random bit can also give perfect agreement in Z. Try the X setting, which applies H before the usual readout. This comparison distinguishes these preparations. It is not a Bell inequality test.</p>
<h3>Superdense coding</h3>
<p>Alice and Bob share Φ+. Alice operates on q0, then sends it to Bob. He applies CNOT with control q0 and target q1, then H on q0, then measures both bits.</p>
<h3>Teleportation</h3>
<p>Alice and Bob share Φ+ on q1 and q2. Alice applies CNOT with control q0 and target q1 and H on q0. She measures q0 and q1 and sends the two classical bits to Bob. He needs the message to choose his correction. Alice’s measurement removes the original input. No second copy survives, in accordance with the no-cloning principle.</p>
<details><summary>Encoding and correction reference</summary>
<p>Read the operations in time order. The same table gives Alice’s encoding for a requested message and Bob’s general correction for Alice’s measurement result.</p>
<table><thead><tr><th>Bits</th><th>Operation</th></tr></thead><tbody>
<tr><td>00</td><td>I</td></tr><tr><td>01</td><td>X</td></tr><tr><td>10</td><td>Z</td></tr><tr><td>11</td><td>X then Z</td></tr></tbody></table>
<p>For 11, reversing X and Z changes only a common phase. Extra solutions can work for a specific state. For example, X preserves plus.</p></details>
<h3>Further reading</h3>
<p>Akkoyun, S. (2026). <a href="https://iopscience.iop.org/article/10.1088/1361-6552/ae778f">Schematic representation method for quantum circuits: an intuitive approach to quantum gate effects</a>. <i>Physics Education</i>, 61(4), 045015.</p>`;
