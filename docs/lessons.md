# Qubit Circles student activities

[Home](../README.md) · [Classroom alternatives and answer key](teaching-guide.md)

These are the student-facing scripts for the planned guided mode. Some controls are still to be built. For each activity, show the prediction before the result. Reveal the hint on request and the explanation after the attempt. Reserve the maths for an expandable panel. A student can complete lessons 1–4 without opening it.

## Welcome

**Explore quantum computing, one circle at a time.**

Think of a physics experiment with a source, an apparatus you can adjust and a detector with two possible readings. Here you prepare a quantum system, change it and measure it. Your job is to predict what the detector will say and find out when a prediction can be certain.

A **bit** is a value, 0 or 1. A **qubit** is a quantum system with two basis states. A basis is a set of distinct reference states that a measurement can tell apart with certainty. We'll start with a detector whose two results we call 0 and 1. This setting is called the **Z basis**. Later we'll change the detector setting.

| On screen | How to read it |
| --- | --- |
| Solid black, \|0⟩ | Say “ket zero”. A Z measurement gives 0 with certainty. |
| Solid white, \|1⟩ | Say “ket one”. A Z measurement gives 1 with certainty. |
| Split circle | Both Z results are possible. Read their chances from the labelled bars. |
| A sign on one part | Tracks a difference in phase. It can affect the next operation. |
| Square on a circuit wire | A gate, an operation that changes or preserves the state. Read from left to right. |
| Meter | A measurement that gives one recorded result. |

A circle summarises what we can predict. A detector gives one result per measurement. The circle isn't a picture of a particle cut into pieces. When two qubits are linked, read the pair display to find out how their results fit together.

Choose **Start here** for a guided experiment or **Explore** to apply gates freely. It's fine to make a wrong prediction. Find the step where the result surprised you, then try again.

## 1. Can you reverse a change?

**Goal.** Read a circuit and predict a definite result.

**Predict.** Prepare black. The X gate exchanges black and white. What will you see after two X gates?

**Try.** Reset to |0⟩. Apply **X** once. Record the circle and the two probability bars. Apply **X** again. Now insert **I** between the two X gates and repeat.

**Hint.** Read one square at a time. I leaves the state alone.

**Explain.** The first X turns |0⟩ into |1⟩. The next X returns it to |0⟩. I stands for identity, so inserting it changes neither prediction. Applying a gate can be reversible. A measurement plays a different role.

**Challenge.** Starting from |1⟩, finish at |0⟩ with three gates drawn from X and I. Find two solutions. How many times must you use X?

**Show the maths.** Applying X twice gives the identity, written $X^2=I$. Any odd number of flips swaps the two starting states. Any even number restores them.

## 2. One detector reading or a hundred experiments?

**Goal.** Distinguish a probability from a count and a fresh preparation from a repeated measurement.

**Predict.** Prepare |0⟩ and apply **H**, the Hadamard gate. It produces an equal superposition called **plus**, written |+⟩. Both bars read 50%. What can you predict about one reading? Must ten trials give exactly five zeros?

**Try.**

1. Choose **Measure this qubit**. Write down the bit.
2. Measure that same qubit again with the same detector setting. Do not apply a gate or reset. Record the second bit.
3. Choose **Run fresh trials**. Run 10, then 100, then 1,000 trials of the original preparation and H. Each trial starts again from |0⟩.
4. Record the fraction of zeros for each batch. Compare the observed frequency with the predicted probability.

**Hint.** In step 2 the first measurement has already prepared a definite result. In step 3 each run starts before H.

**Explain.** In this ideal experiment the second measurement repeats the first result. With fresh preparations each run has an equal chance of 0 or 1. A batch can give 6 zeros and 4 ones. Larger batches typically give frequencies closer to 50%, though any individual batch can move further away.

**Challenge.** Find a preparation that always gives 1 and one that gives approximately half ones over many trials. Describe your procedure so a classmate can repeat it.

**Show the maths.** When we know the qubit's preparation fully and it has a state of its own, we can describe it with a single vector called a pure state.

$$
\lvert\psi\rangle=a\lvert0\rangle+b\lvert1\rangle.
$$

The symbol ψ (psi) names the state. The numbers $a$ and $b$ are **amplitudes**. Their squared magnitudes give the probabilities, $P(0)=|a|^2$ and $P(1)=|b|^2$. These add to 1. For plus, both amplitudes are $1/\sqrt{2}$, so each probability is $1/2$. If 6 of your 10 readings are zero, your measured frequency is $6/10=0.6$.

## 3. Can a sign change a detector reading?

**Goal.** Use interference to distinguish two states that have identical Z probabilities.

**Predict.** H makes a split circle from black. What do you expect a second H to do? What if you put a Z gate between the two H gates? The Z gate changes the sign of the |1⟩ contribution. The Z detector setting reads out 0 or 1. Choose the gate here.

**Try.** Start both runs at |0⟩. Pause just before the final H and record the signs and both bars. Leave the qubit unmeasured until the end.

| Run | Operations in time order | Sign before last H | Final reading |
| --- | --- | --- | --- |
| A | H, H | Record it | Predict, then test |
| B | H, Z, H | Record it | Predict, then test |

**Hint.** Think of adding waves. Two equal contributions can add together or cancel. Look for the change that the bars alone miss.

**Explain.** Run A gives 0. Run B gives 1. Z changes plus into **minus**, written |−⟩, by changing the sign of the |1⟩ contribution. This difference between the two parts is a **relative phase**. The last H combines the amplitudes. In run A the contributions to 1 cancel. In run B the contributions to 0 cancel. This is **interference**.

**Challenge.** Turn black into white without X or Y. Then repeat H, H with a Z-basis measurement between the H gates. Across many fresh runs, does the final result remain certain?

**After the challenge.** H, Z, H solves the first task. The intermediate measurement leaves either |0⟩ or |1⟩. H applied to either gives equal Z probabilities. The final certainty is lost. Watching a simulator's state diagram does not perform a measurement.

**Show the maths.** Let $a$ and $b$ be the two input amplitudes. H produces

$$
a'=\frac{a+b}{\sqrt{2}},\qquad b'=\frac{a-b}{\sqrt{2}}.
$$

Insert $a=b=1/\sqrt{2}$ and then $a=1/\sqrt{2},\ b=-1/\sqrt{2}$. Which output amplitude vanishes each time?

A minus sign on the **entire** state is a global phase. Multiplying both amplitudes by −1 leaves every measurement prediction unchanged. A minus sign on only one nonzero contribution can change interference.

### Optional gate reference

| Gate | What it does to the amplitude pair (a, b) |
| --- | --- |
| I, identity | (a, b) |
| X, bit flip | (b, a) |
| Z, phase flip | (a, −b) |
| H, Hadamard | ((a + b)/√2, (a − b)/√2) |
| Y, Pauli Y | (−ib, ia), where i² = −1 |

A complex number can carry a phase. For $a=x+iy$, the squared magnitude is $x^2+y^2$. If you've studied matrices, the same H rule is

$$
\begin{pmatrix}a'\\b'\end{pmatrix}
=\frac{1}{\sqrt{2}}\begin{pmatrix}1&1\\1&-1\end{pmatrix}
\begin{pmatrix}a\\b\end{pmatrix}.
$$

## 4. What can a pair tell you?

**Goal.** Explain why two 50/50 circles alone cannot tell you whether the results will agree.

**Predict.** Alice has qubit q0 and Bob has q1. We write Alice's bit first, so 01 means Alice saw 0 and Bob saw 1. If both people see zeros about half the time, must their readings agree half the time?

**Try.** Compare three ways to prepare a fresh pair. For each, run 100 trials and record the four counts 00, 01, 10 and 11.

1. **Independent plus states.** Start with 00 and apply H to each qubit.
2. **Bell pair Φ+** (“phi plus”). Start with 00. Apply H to q0, then **CNOT** from q0 to q1. CNOT flips the target q1 on the part where the control q0 is 1 and leaves the other part alone.
3. **Shared random bit.** Toss a fair coin for each preparation. Prepare 00 for heads or 11 for tails.

**Hint.** Compare how often Alice sees zero with how often the two bits match. These answer different questions.

**Explain.** In the Z basis all three preparations give each person a 50% chance of zero. The independent pair has four equally likely outcomes. For the Bell pair and shared random bit, only 00 and 11 occur. Agreement in this one setting alone cannot establish entanglement.

**Change the detector setting.** Choose **X basis** on both wires. This applies H to each just before the usual readout. Choosing this setting differs from applying an X gate. Here 0 means plus and 1 means minus. Try all three preparations again. The independent plus states give 00 every time. Φ+ still gives matching bits. The shared random bit now gives all four outcomes equally often. These settings distinguish the three preparations you tested.

**Challenge.** Explore Φ−, Ψ+ (“psi plus”) and Ψ−. Which change affects agreement in the Z basis? Which affects agreement in the X basis? Can Alice use her local record alone to tell which Bell pair she received?

**Show the maths.** A joint state lists amplitudes for whole pairs. The four Bell states are

$$
\lvert\Phi^\pm\rangle=\frac{\lvert00\rangle\pm\lvert11\rangle}{\sqrt{2}},
\qquad
\lvert\Psi^\pm\rangle=\frac{\lvert01\rangle\pm\lvert10\rangle}{\sqrt{2}}.
$$

An entangled pure state cannot be written as a product of two individual qubit states. For Φ+, two independent 50/50 states would also produce 01 and 10. Their absence rules out that product description. A shared random bit is a mixture of preparations, which is why we also tested another setting.

## 5. Can one travelling qubit carry a two-bit message?

**Goal.** Account for the resources used in superdense coding.

**Predict.** Alice and Bob already share Φ+. Alice wants Bob to read 10. Which operation can change the pair's relative sign while leaving its Z outcomes unchanged?

**Try.** Choose 10. Apply a gate to Alice's q0. Send q0 to Bob. Bob now holds both qubits. Step through **CNOT from q0 to q1**, then **H on q0**, then **Measure both**. Compare the decoded bits with your message. Try the other messages.

**Hint.** The first message bit tells Alice whether to change the phase with Z. The second tells her whether to flip with X. If both are needed, apply X first.

**Explain.** For 10, Z turns Φ+ into Φ−. Bob's CNOT leaves q0 in minus and q1 in 0. H changes minus to 1. Measurement reads 10. H combines amplitudes reversibly. The meter records the result. The experiment uses one previously shared entangled pair and one transmitted qubit for each two-bit message.

**Challenge.** Send 11. Try decoding without the last H. Which message bit becomes unpredictable?

**Show the maths.** The four encodings I, X, Z and X followed by Z produce Φ+, Ψ+, Φ− and Ψ− respectively, up to an overall phase. Bob's operations map these four alternatives onto four distinct two-bit readings.

## 6. What travels in teleportation?

**Goal.** Trace an unknown state through a protocol using shared entanglement and two classical bits.

**Predict.** Alice holds the input q0. Alice and Bob also share a Bell pair on q1 and q2. Alice will measure her two qubits. Will the two bits she sends reveal the input probabilities?

**Try.**

1. Prepare q0 with P(0) = 75%. The probability of 1 is 25%. Save the preparation diagram for comparison.
2. Prepare Φ+ on q1 and q2. Apply CNOT from q0 to q1, then H on q0.
3. Sample Alice's two bits in order q0, q1. Inspect the outcome before sending the message. What information does Bob have locally?
4. Send both bits. Inspect Bob's conditional state. Choose a correction on q2 and compare the result with the preparation record.
5. Inspect each possible result. This simulator lets you study a branch. Alice cannot select a measurement result in the experiment.
6. Repeat with the minus state. Compare both the signs and the probabilities.

**Hint.** The second bit tells Bob whether to apply X. The first tells him whether to apply Z. Apply X before Z when both bits are 1.

**Explain.** Each two-bit result has probability 1/4, whatever the input. Without Alice's message, Bob's local statistics reveal nothing about that input. With the two bits, Bob can undo the corresponding change. Alice's measurement removes the original state from q0. The saved drawing is a record of the preparation. There is no second surviving copy. Teleportation respects the no-cloning principle and requires ordinary communication.

**Challenge.** Inspect 10 with a plus input. Skip Z. The Z probabilities look right. What measurement could reveal the error?

**Show the maths.** For an input $a\lvert0\rangle+b\lvert1\rangle$, branch 01 leaves Bob with $b\lvert0\rangle+a\lvert1\rangle$. X swaps the amplitudes back. For branch 10 the state is $a\lvert0\rangle-b\lvert1\rangle$. Z reverses the sign change. Compare whole states up to a common phase. One detector reading cannot certify an unknown state.

## Finish

Explain to a partner why two circles with identical probabilities can lead to different final readings. Give an example involving one qubit and another involving a pair. Name the extra operation or measurement setting you would use to tell the preparations apart.
