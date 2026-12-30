# Qubit Circles student activities

[Home](../README.md) · [Classroom alternatives and answer key](teaching-guide.md)

Choose a prediction before opening the feedback. Test it, then explain what you observed. Answer the Check before the optional Challenge. You can retry any Check. You can also continue after one attempt. The maths, hints and worked solutions are optional.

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

In guided mode, select a gate, choose a circle and press **Continue** to apply it. Use **Next lesson** or **Finish** to advance even if you skip a Challenge.

## 1. Can you reverse a change?

Read a circuit and predict a definite result.

### Predict

The black circle is |0⟩ (say “ket zero”). White is |1⟩. A gate is an operation on the qubit. Read the circuit from left to right. X swaps these two states. Start at black. What will you see after two X gates?

- Solid black
- Solid white
- A split circle

<details>
<summary>Show hint</summary>

Follow the colour one flip at a time.

</details>

<details>
<summary>After your attempt</summary>

**Solid black**. Black → white → black. Each X swaps the two colours.

</details>

### Try

1. Choose **Reset to |0⟩**.
2. Apply X twice. Read the circles from left to right.
3. P(0) is the chance of reading 0. Record it after each gate.
4. Reset and try X, I, X. I means identity and leaves the state alone.

<details>
<summary>Show hint</summary>

Compare the circles just before and after I.

</details>

### Explain

X undoes its own change. The chance of reading 0 went from 100% to 0% and back to 100%. Inserting I left that pattern unchanged.

<details>
<summary>Show the maths</summary>

**X² = I**

X² means two successive operations. Apply X, then apply X again. Together they have the same effect as I.

</details>

### Check

Start at 1. Apply X, I, X. What would you read?

- 0
- 1
- Uncertain

<details>
<summary>After your attempt</summary>

**1**. The first X gives 0, I keeps it there and the last X restores 1.

</details>

### Challenge · Find every route

1. Start at white. Use exactly three gates, each X or I, to finish at black.
2. Find every sequence. How do you know you have them all?

<details>
<summary>Show hint</summary>

Group the sequences by the number of flips.

</details>

<details>
<summary>Compare my findings</summary>

The four routes are XII, IXI, IIX and XXX.

An odd number of flips takes white to black. One X can occupy any of three places and three Xs give one more route. Zero or two flips return white. That accounts for every possibility.

</details>

## 2. One detector reading or a hundred experiments?

Compare a repeated measurement with fresh trials.

### Predict

Start with a qubit in state |0⟩ (black). Applying the Hadamard gate (H) creates an equal superposition of |0⟩ and |1⟩ called the **plus state**, written |+⟩.

The circle is half black and half white. Each outcome has a 50% chance when we measure. If we prepare and measure a fresh qubit ten times, what can we predict?

- One reading must be 0
- Either bit is possible, with exactly five zeros in ten trials
- Either bit is possible, and the count can vary

<details>
<summary>Show hint</summary>

If a coin is fair, does every group of ten tosses have to contain exactly five heads?

</details>

<details>
<summary>After your attempt</summary>

**Either bit is possible, and the count can vary**. The bars describe chances. A batch could give six zeros and four ones.

</details>

### Try

**One qubit**

1. Reset to |0⟩ and apply H.
2. Choose **Measure this qubit**. Record the bit.
3. Choose **Measure this qubit** again without using Undo, resetting or applying another gate. Does the reading change?

**Fresh qubits**

1. Choose **Run fresh trials** for 10, then 100, then 1,000 trials.
2. Record the percentage of zeros in each batch. How close is each percentage to 50%?

<details>
<summary>Show hint</summary>

**Simulator tip.** Undo takes you back to an earlier simulated state. In a real experiment, you cannot simply undo a measurement to recover an unknown superposition.

Ten tosses of a fair coin might give seven heads and three tails. With more tosses, the percentage of heads usually gets closer to 50%, although it can move further away in any one batch. Do you see a similar pattern in your fresh trials? The coin models only independent trials in this setting.

</details>

### Explain

**One qubit — Why did the reading stay the same?**

Before the first measurement, the qubit was in a superposition with a 50% chance of each outcome. Measuring it leaves it in the state corresponding to the result. This is called **wavefunction collapse**.

For example, if you read 0, the qubit is now in |0⟩ (black). As long as the state and detector setting stay the same, every further measurement gives 0.

**Fresh qubits — Why did the results vary?**

Each fresh trial starts at |0⟩ and applies H again. That restores the 50% chance of each outcome. Six zeros in ten trials give an observed frequency of 60%, even though the probability of 0 is still 50%.

Over many independent trials, the percentage of zeros tends towards 50%. This is the **law of large numbers**. An individual batch can still be further from 50% than the previous one.

**Key takeaway.** Measuring one qubit 100 times and measuring 100 identically prepared qubits once each are different experiments.

<details>
<summary>Show the maths</summary>

For a qubit prepared as in this experiment, we can write its state as

**|ψ⟩ = a|0⟩ + b|1⟩**

The symbol ψ (psi) names the state. The numbers a and b are **probability amplitudes**. Squaring their magnitudes gives the probability of each outcome.

For the **plus state** |+⟩ from Step 1, both amplitudes are 1/√2.

**P(0) = P(1) = (1/√2)² = ½ = 50%**

Together the two probabilities add up to 100%.

<details>
<summary>Why 1/√2?</summary>

Each outcome needs a probability of ½. Which positive number gives ½ when squared? It is √(½) = 1/√2, about 0.707. If both amplitudes were ½, the probabilities would add up to only ¼ + ¼ = ½.

</details>

</details>

### Check

You just measured 0. With the same detector and no other change, what comes next?

- 0
- 1
- Equally likely

<details>
<summary>After your attempt</summary>

**0**. The first measurement left the qubit in |0⟩. The same detector will read 0 again. To repeat the original 50/50 experiment, prepare the plus state again.

</details>

### Challenge · The mystery qubit

A physicist uses the same method for every fresh preparation. Each qubit starts in |0⟩. Method A applies X. Method B applies H. You measure one qubit and get 1 (white).

1. Can you tell which method the physicist used?
2. Test each method in the simulator with 1, 10 and 100 fresh trials. Reset to |0⟩ before switching methods.
3. Which observation would identify the method with certainty?
4. If all 100 readings were 1, could you be absolutely certain?
5. Would measuring the same qubit 100 times give you the same evidence?

<details>
<summary>Show hint</summary>

Which outcomes are impossible?

</details>

<details>
<summary>Compare my findings</summary>

Both methods can produce a 1. Even one 0 rules out A in this ideal experiment. A always gives 1.

A hundred ones from fresh trials strongly favour A. With B, the chance of that sequence is (½)¹⁰⁰, tiny but still possible. This is the probability of those data given B. It cannot tell us the probability of B given those data on its own.

Repeating the measurement on the same qubit after the first 1 keeps giving 1 with either method. Only the first reading gives new evidence about the preparation.

</details>

## 3. Can a sign change a detector reading?

Compare two states with the same measurement probabilities.

### Predict

H on |0⟩ gives plus, |+⟩. Applying Z to |+⟩ changes the sign on the white part to give minus, |−⟩. Both states give a 50% chance of measuring 0 and a 50% chance of measuring 1.

In Run A, we apply H to the plus state |+⟩. In Run B, we apply H to the minus state |−⟩. If we then measure the qubit in each run, must we get the same result?

- Yes
- No

<details>
<summary>Show hint</summary>

What can you see in the circles that the bars leave out?

</details>

<details>
<summary>After your attempt</summary>

**No**. Although both states have identical measurement probabilities, the difference in sign can affect how they respond to the next gate.

</details>

### Try

Both states give 50/50 readings before the final H. Try each sequence to see what happens next. The table saves each result when you measure.

**Run A — The plus state |+⟩**

1. Reset to |0⟩ and apply H.
2. Look at the circle and the probabilities of 0 and 1.
3. Apply H again, then choose **Measure this qubit**. What result did you get?

**Run B — The minus state |−⟩**

1. Reset to |0⟩. Apply H, then Z.
2. Notice the minus sign on the white half. Have the probabilities changed?
3. Apply H, then choose **Measure this qubit**. How does the result compare with Run A?

<details>
<summary>Show hint</summary>

Choose **Measure this qubit** only after the final H. Measuring earlier would cause wavefunction collapse and change the experiment.

</details>

### Explain

The final H combines two contributions called amplitudes, like adding waves. With plus they cancel for 1, so we get 0. With minus they cancel for 0, so we get 1.

This is **interference**. The sign difference between the two parts is a **relative phase**. A sign on the whole state leaves all predictions unchanged.

<details>
<summary>Show the maths</summary>

Call the input amplitudes a and b. H gives new amplitudes a′ for 0 and b′ for 1.

**a′ = (a + b) / √2**

**b′ = (a − b) / √2**

For plus, a and b are equal. For minus, they have opposite signs and equal magnitudes. Which output vanishes each time?

</details>

### Check

Which operation lets one reading distinguish plus from minus?

- Measure directly
- Apply H then measure
- Apply X then measure

<details>
<summary>After your attempt</summary>

**Apply H then measure**. H maps plus to 0 and minus to 1. The other choices give equal chances for either input.

</details>

### Challenge · Does a pause count as a measurement?

1. Start at |0⟩, apply H, pause to inspect the circle, then apply H again.
2. Run 100 fresh trials.
3. Reset and insert **Measure this qubit** between the H gates.
4. Run 100 more. Which experiment has a certain final result? Explain the difference.

<details>
<summary>Show hint</summary>

What state reaches the last H in each case?

</details>

<details>
<summary>Compare my findings</summary>

Viewing the diagram leaves plus intact. The final H returns 0 with certainty.

Measuring between the H gates leaves the qubit in |0⟩ or |1⟩. H on either gives 50/50 final probabilities. Each trial in the second batch takes the intermediate measurement afresh.

</details>

## 4. What can a pair tell you?

Investigate agreement between two detectors.

### Predict

Alice reads q0 and Bob reads q1. We write Alice first, so 01 means Alice saw 0 and Bob saw 1. Each sees 0 half the time. Must they agree half the time?

- Yes, always
- No, we need their paired results

<details>
<summary>Show hint</summary>

Could their lists contain the same number of zeros in a different order?

</details>

<details>
<summary>After your attempt</summary>

**No, we need their paired results**. We need to know which results occurred together. Their lists could even match on every trial.

</details>

### Try

**Round 1 · Z**

1. Choose **Both detectors → Z**, our usual 0/1 measurement.
2. Prepare **Independent plus states**. Use **Finish preparation** if shown.
3. Choose **Run fresh trials** for 100 fresh pairs.
4. Add the counts for 00 and 11 to count agreements.
5. Record the result before changing the controls.
6. Repeat for **Φ+** (phi plus). Use **Next step** to see H and controlled-NOT (CNOT). CNOT flips target q1 in the contribution where control q0 is 1.
7. Repeat for **Shared random bit**. A coin chooses 00 or 11 on each run.

**Round 2 · X**

1. Now choose **Both detectors → X** and repeat the three preparations.
2. This setting applies H before each readout. Here 0 means plus and 1 means minus. The X gate still means a bit flip.
3. Compare the counts for each preparation across the two settings.

<details>
<summary>Show hint</summary>

If you saw 48 pairs of 00 and 52 of 11, how many pairs disagreed?

</details>

### Explain

Each local circle gives one person’s chances. The pair table tells us how their readings fit together.

In Z the independent pair agrees half the time on average. Both Φ+ and the shared bit always agree. Agreement in one setting alone cannot show entanglement.

In X, independent plus gives only 00, Φ+ gives 00 or 11, and the shared bit gives all four outcomes equally often in theory.

**Entanglement** means the joint quantum state cannot be reproduced by giving the two systems separate states, even with shared randomness. This comparison is not a Bell inequality test.

<details>
<summary>Show the maths</summary>

The amplitudes belong to whole pairs. The ± symbol stands for a choice of plus or minus.

**|Φ±⟩ = (|00⟩ ± |11⟩) / √2**

**|Ψ±⟩ = (|01⟩ ± |10⟩) / √2**

</details>

### Check

Which results count as agreement?

- 00 and 11
- 01 and 10
- Only 00

<details>
<summary>After your attempt</summary>

**00 and 11**. Compare the two bits within each trial. They match in both 00 and 11.

</details>

### Challenge · Identify a mystery pair

An unknown Bell pair always disagrees in Z and always agrees in X. Which pair could it be?

1. Test Φ+, Φ−, Ψ+ and Ψ− with fresh pairs.
2. Could Alice identify it alone?

<details>
<summary>Show hint</summary>

Change only the sign first, then only the Greek letter.

</details>

<details>
<summary>Compare my findings</summary>

The mystery pair is Ψ+ (psi plus). Φ pairs agree in Z, Ψ pairs disagree. Plus pairs agree in X, minus pairs disagree.

Alice cannot tell alone. Each individual record stays 50/50 in theory. The patterns are ideal predictions. Your finite counts are observations.

</details>

## 5. Can one travelling qubit carry a two-bit message?

Trace the qubits and message in superdense coding.

### Predict

Alice and Bob share Φ+, with contributions 00 and 11. Alice wants to send 10. Which gate on her qubit changes the relative sign while keeping those two possible readings?

- I
- X
- Z

<details>
<summary>Show hint</summary>

Think back to the sign on the white half in Lesson 3.

</details>

<details>
<summary>After your attempt</summary>

**Z**. Z changes the sign on 11. Both 00 and 11 keep their original chances.

</details>

### Try

**Encoder guide** · Alice operates on q0.

| Bits | Operation in time order |
| --- | --- |
| 00 | I |
| 01 | X |
| 10 | Z |
| 11 | X then Z |

1. Choose **Message to send → 10**.
2. Build the shared pair with H and CNOT.
3. Under **Alice’s operation on q0**, choose Z.
4. Apply it, then send q0. Who holds each qubit before and after sending?
5. Follow Bob’s CNOT, H and **Measure both**.
6. Try 01 next. Select Alice’s operation again.

<details>
<summary>Show hint</summary>

Compare the intended bits with the bits Bob actually read.

</details>

### Explain

**Worked example** · For 10, Z makes Φ−. Bob now holds both qubits. His CNOT leaves q0 in minus and q1 in 0. H turns minus into 1. The meter reads 10.

Sending one qubit worked because the pair was shared beforehand.

<details>
<summary>Show the maths</summary>

The encoders I, X, Z and X then Z produce Φ+, Ψ+, Φ− and Ψ− respectively, up to a common phase.

In a matrix product the rightmost operator acts first. Alice’s X then Z is written ZX. Bob uses CNOT with control q0 and target q1, then H on q0.

</details>

### Check

After the pair is shared, what travels from Alice to Bob for one message?

- One qubit
- Two qubits
- Two classical bits

<details>
<summary>After your attempt</summary>

**One qubit**. Alice sends q0. Bob already has the other half, q1.

</details>

### Challenge · A missing gate

1. Send 11 with X then Z.
2. After Bob’s CNOT, choose **Skip H**.
3. Before measuring, inspect both sets of bars. Could Bob tell 11 from 01 using just those two Z readings?
4. Try 01 with its correct encoder and the same missing gate.
5. Restore H and compare.

<details>
<summary>Show hint</summary>

Which gate turns a relative sign into a definite reading?

</details>

<details>
<summary>Compare my findings</summary>

Both skipped circuits give 01 or 11 with equal chances. The second bit stays 1 and the first is random in Z. One lucky match proves little.

The sign still differs before measurement. Restoring H turns that difference into a definite first bit and gives the intended messages with certainty.

</details>

## 6. What travels in teleportation?

Follow the input state and Alice’s message.

### Predict

Alice holds the input q0. She and Bob already share Φ+ on q1 and q2. Alice will measure q0 and q1. Would changing the input from 75% zeros to 25% zeros change how often she sends 00?

- Yes
- No

<details>
<summary>Show hint</summary>

Imagine sorting Alice’s messages by input. Which frequency would you compare across the two groups?

</details>

<details>
<summary>After your attempt</summary>

**No**. Each two-bit outcome has probability ¼ for either input. These are ideal probabilities. Actual counts can vary.

</details>

### Try

**Before sending**

1. Set **P(0)** to 75%.
2. Prepare the shared pair, apply CNOT from q0 to q1, then H on q0.
3. Choose **Sample Alice’s result**.
4. Before sending, compare Bob’s local bars with the preparation record. The record is a drawing.

**Work through 01**

1. Use **Another result → Inspect a possible result → 01**. Inspection is a simulator aid. Alice cannot select her outcome.
2. Send both bits. Bob now has a 25% chance of 0.
3. Choose X, apply it and compare with the original 75%.
4. Try a different input. What changes?

<details>
<summary>Show hint</summary>

Read q0 first, then q1. Which contributions exchanged places?

</details>

### Explain

Alice sends two ordinary bits. They tell Bob which change to undo. Before they arrive his local readings reveal nothing about the input.

Alice’s measurement removes the original state from q0. Only the drawing remains as a reference. No second copy survives.

**No-cloning** means it is impossible to copy an arbitrary unknown state perfectly.

**General corrections** · Read Alice’s bits in q0, q1 order. Bob operates on q2.

| Bits | Operation in time order |
| --- | --- |
| 00 | I |
| 01 | X |
| 10 | Z |
| 11 | X then Z |

A correction that works on one input may fail on another. For 11, reversing the order changes only a common sign. For more practice, inspect all four results with different inputs.

<details>
<summary>Show the maths</summary>

Call the input amplitudes a and b. In branch 01 Bob has b and a in that order.

**b|0⟩ + a|1⟩ → a|0⟩ + b|1⟩**

In branch 10 Bob has a and −b. Z reverses that sign change.

</details>

### Check

In the 01 example the two amplitudes exchanged places. Which gate swaps them back for any input?

- I
- X
- Z

<details>
<summary>After your attempt</summary>

**X**. X swaps the two contributions. Z changes a sign.

</details>

### Challenge · Catch a missing sign

1. Reset. Choose **Plus**, prepare the pair and follow Alice’s gates.
2. Inspect 10, send both bits and apply I instead of Z.
3. The usual probabilities match. Which detector could reveal the error?
4. Predict both readings, test them and repeat with Z as the correction.

<details>
<summary>Show hint</summary>

Recall how you distinguished plus from minus.

</details>

<details>
<summary>Compare my findings</summary>

With I as the correction, the output is minus. Both states give 50/50 in Z.

In X the reference gives 0 and the uncorrected output gives 1. After Z both give 0 in X.

This test distinguishes these known alternatives. One reading cannot certify an arbitrary unknown state.

</details>

## Finish

Explain to a partner why two circles with identical probabilities can lead to different final readings. Give an example involving one qubit and another involving a pair. Name the extra operation or measurement setting you would use to tell the preparations apart.

Open **Quiz → Exit ticket** for the three written questions. After Lesson 6, **Finish** opens the ticket directly.

<details>
<summary>Optional gate reference</summary>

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

</details>
