import {basis,gate as apply,equivalent,probabilities} from './physics.mjs';
import {denseSteps,generalCorrection} from './protocols.mjs';
const S0=basis(), S1=basis(1,1);
const visual=(opts,target)=>({visual:true,opts,c:opts.findIndex(s=>equivalent(s,target))});
const encoder=(choices,message)=>choices.findIndex(g=>probabilities(denseSteps(g).at(-1).state)[message]>.999999999);
export const CHECKPOINTS={
 bell:[
  {q:'For Φ+ in Z, Alice reads 0. What does Bob read?', opts:['0','1','Either bit'],c:0,
   ex:'Φ+ gives only 00 or 11 in Z. The only result starting with 0 is 00.'},
  {q:'Which gate creates the initial superposition on q0 before CNOT?', opts:['X','H','Z'],c:1,
   ex:'H on |0⟩ makes plus. Both readings have a 50% chance.'},
  {q:'For CNOT, if control q0 is 0, what happens to target q1?', opts:['It flips','It stays the same','It turns white'],c:1,
   ex:'Only a 1 on the control triggers a flip.'},
  {q:'Both local circles show 50/50 in Z. How can you count agreements?', opts:['Add 00 and 11','Add 01 and 10','Count Alice’s zeros'],c:0,
   ex:'The two bits match in 00 and 11. The local circles alone cannot tell you how often they match.'}
 ],
 dense:[
  {q:'Which gate sequence sends the message 11?', opts:['I','X only','X then Z'],c:encoder(['I','X','XZ'],3), ex:'X changes which bits are paired and Z changes their relative sign. Bob decodes both changes.'},
  {q:'To send 10, which gate does Alice apply?', opts:['Z','X','I'],c:encoder(['Z','X','I'],2), ex:'Z changes the sign of the |11⟩ contribution.'},
  {q:'How many ordinary bits can Alice send with one travelling qubit and a shared Bell pair?', opts:['1','2','4'],c:1, ex:'Bob already has half the pair. Together the qubits let him distinguish four two-bit messages.'},
  {q:'After CNOT and before measurement, what does Bob apply to q0?', opts:['H','X','Nothing'],c:0, ex:'H turns the relative sign into a definite bit. The meter records it.'}
 ],
 tel:[
  {q:'What does Bob recover through teleportation?', opts:['A quantum state','Classical bits only','Energy'],c:0, ex:'Bob uses the shared pair and Alice’s two bits to recover the input state on q2.'},
  {q:'Alice reports 01 in q0, q1 order. Which correction works for every input?', opts:['I','X','Z'],c:['I','X','Z'].findIndex(g=>generalCorrection(1,g)), ex:'X swaps the two contributions back.'},
  {q:'Before Alice sends her bits, what do Bob’s local bars tell him about the input?', opts:['Its probabilities','Nothing about the input','Its relative sign'],c:1, ex:'His local chances stay 50/50 for every input until he learns her result.'},
  {q:'Why is the preparation record consistent with no-cloning?', opts:['Only the drawing remains','Alice keeps q0 in its original state','The drawing is a second qubit'],c:0, ex:'Alice’s measurement removes the original state. A drawing records the preparation.'}
 ]
};
export const QUIZ_BANK=[
 {lesson:0,q:'Which circle represents |0⟩?', ...visual([S0,S1,apply(S0,'H')],S0), ex:'A solid black circle is |0⟩.'},
 {lesson:1,q:'What does H on |0⟩ prepare?', opts:['White','Plus, with two equal chances','A single recorded bit'],c:1, ex:'H prepares plus. You need a meter to record a bit.'},
 {lesson:2,q:'Start at black and apply H, then Z. Which circle do you see?', ...visual([apply(S0,'H'),apply(S1,'H'),S1],apply(apply(S0,'H'),'Z')), ex:'Z changes plus to minus. Look for the minus sign on white.'},
 {lesson:0,q:'What does X do to black and white?', opts:['Changes only a sign','Swaps the colours','Leaves both alone'],c:1, ex:'X flips black to white and white to black.'},
 {lesson:2,q:'Why do H, H and H, Z, H give different readings from black?', opts:['Z measures the qubit','The sign changes which contributions cancel','Z makes white more likely immediately'],c:1, ex:'The last H combines the contributions. They cancel for 1 with plus and for 0 with minus.'},
 {lesson:1,q:'How can you estimate the chance of 0 after H on black?', opts:['Measure one qubit repeatedly','Count the white halves','Repeat the preparation for every trial'],c:2, ex:'The first measurement leaves a definite state. Each fresh trial starts over before H.'},
 {lesson:3,q:'During CNOT, when does control q0 flip target q1?', opts:['When q0 is 0','When q0 is 1','Whenever q1 is 1'],c:1, ex:'CNOT flips the target only in contributions with a 1 on the control.'},
 {lesson:3,q:'Which preparation always gives 00 when both detectors measure X?', opts:['Independent plus states','Φ+','Shared random bit'],c:0, ex:'Each detector applies H before reading. H takes plus to 0 on each wire.'},
 {lesson:4,q:'After sharing a Bell pair, how many qubits does Alice send for a two-bit message?', opts:['2','1','0'],c:1, ex:'She sends q0. Bob already holds q1.'},
 {lesson:4,q:'To send the message 01 in superdense coding, what does Alice apply?', opts:['I','X','Z'],c:encoder(['I','X','Z'],1), ex:'X flips Alice’s qubit. Bob decodes the resulting pair as 01.'},
 {lesson:5,q:'In teleportation, what travels from Alice to Bob after they share a pair?', opts:['The original qubit q0','Two ordinary bits','Nothing'],c:1, ex:'Alice sends her two readings. Bob uses them to correct q2.'},
 {lesson:5,q:'Why can’t Alice just copy q0 and send the copy?', opts:['It would be too slow','No-cloning forbids perfectly copying an arbitrary unknown state','Copying uses too much energy'],c:1, ex:'Alice’s measurement removes the original state. Bob needs her two bits to recover it.'}
];
export const ABOUT_HTML = `
<h1>About Qubit Circles</h1>
<p>This introductory lab uses <a href="https://arxiv.org/abs/2503.15535">Serkan Akkoyun’s schematic representation method</a>. The black and white circles help you make predictions before you tackle the mathematics.</p>
<p>We simulate one to three ideal qubits. Gates and detectors have no noise or losses. Looking at a diagram leaves the state alone. Choosing a meter records one outcome and changes what can happen next. A real detector cannot display a complete unknown state.</p>
<h2>Using the lab</h2>
<p>Choose the Qubit Circles logo to replay the introduction. Start here guides you through six experiments. Each Check comes before an optional Challenge. Explore and the activity tabs let you experiment freely. Keep your own notes. Reloading the page clears your work.</p>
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
