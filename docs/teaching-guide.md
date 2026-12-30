# Teaching with Qubit Circles

[Student activities](lessons.md) · [App](https://adrianiam.github.io/qubit/) · [Implementation plan](implementation.md)

## Suggested first class

Allow 50 minutes for the core lab. Students need fractions, percentages and the idea of adding positive and negative numbers. The optional maths panels develop the amplitude calculations. Lesson 3 introduces signed amplitudes in words so students can skip the algebra. Leave complex numbers and matrices for the optional reference. Keep the two communication protocols for a second class or independent work.

Ask students to work in pairs. One predicts and explains while the other operates the simulator. Swap roles after each experiment. Ask for a written prediction before revealing the next result.

Use **Predict → Try → Explain → Check → Challenge** throughout. Accept a reasoned guess. In guided mode, choose a circle and press **Continue** to apply a gate. Have students record what happened before opening Explain. Check tests one idea from that observation. A student can retry or continue after an attempt.

Use **Next lesson** or **Finish** to complete the lesson. Challenges are optional investigations. **Show hint** gives a clue. Only **Compare my findings** marks a challenge reviewed. A skipped solution stays marked skipped until the student opens it. Neither status measures mastery. Students can revisit from the home screen during the same session.

| Minutes | Activity | Evidence to collect |
| --- | --- | --- |
| 0–5 | Introduce the two detector outcomes and the legend. Ask what a split circle might mean. | A prediction about a single detector reading |
| 5–10 | Lesson 1, X and I | P(0) after each step of X, X and X, I, X |
| 10–20 | Lesson 2, H and measurement | One bit, its repeat and percentages for 10, 100 and 1,000 fresh trials |
| 20–32 | Lesson 3, interference | Compare the saved circles before the last H and the two final readings |
| 32–45 | Lesson 4, pairs | 00 and 11 counts for each preparation, first in Z and then X |
| 45–50 | Individual exit ticket | A prediction and an explanation in the student's own words |

**Second class, 40 minutes.** Spend five minutes recalling the Bell comparisons, 12 minutes encoding and decoding messages, 18 minutes sampling Alice’s bits and working through 01 and five minutes accounting for what travels in each protocol. Use extra time to investigate the other branches or swap the bit order deliberately and diagnose the mistake.

### Classroom alternatives without a device

- Sketch black, white and split circles. Label the chances beside each one. Use the same split for 75/25 and 50/50. A sign on white can change the next gate’s result.
- Model an equal-probability Z measurement with one fair coin toss per fresh preparation. Keep the recorded bit for immediate remeasurement. A coin models counts in this setting only. It cannot explain interference.
- For the pair comparisons, use the table below. Two independent coins give an example of four equally likely outcomes. One coin can select between two equally likely pairs. Label these as classroom samples.
- Cover the decoding and correction columns in the protocol tables. Predict the next step and work through intermediate states before revealing each answer.
- Ask the Check questions below aloud or on paper. Use the same six-point exit ticket in class or from the Quiz tab.

## Feedback examples for the app

- **Correct prediction.** “You predicted 1. The final H made the contributions to 0 cancel. Try removing Z and predict again.”
- **Incorrect prediction.** “You predicted 50/50. Look at the minus sign just before H. Which contributions cancel when H combines them?”
- **After an unsuccessful correction.** “The usual probabilities match. Which setting might expose the different signs? Predict both readings.” Let students choose before naming a setting.
- **After a correct circuit with a different gate sequence.** “Your circuit reached the same physical state. Can you do it with fewer gates?”

Pick feedback that matches the actual input, attempt and outcome. Use the second example only for the H–Z–H run from zero. Offer **Show hint**, **Try again** and **Continue** as appropriate.

## Student record sheet

Copy one row for each preparation or detector setting. Keep predictions and observations separate. For a single qubit, use the 0 and 1 columns in place of 00 and 01 and leave the others blank.

| Preparation and gates | Setting | Prediction | Trials | 00 or 0 | 01 or 1 | 10 | 11 | What changed my mind? |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | | |

For single qubits, divide the zero count by the batch size and multiply by 100. Compare percentages across batches. A larger batch can be further from 50% even when each trial is fair. For pairs, add 00 and 11 counts and divide by the total to estimate the probability of agreement. Add 00 and 01 counts and divide by the total to estimate Alice's probability of zero. These quantities need not be equal.

## Instructor key and feedback

Use these as expected results for an ideal simulator. Keep the key hidden during the prediction step. Accept equivalent reasoning in the student's own words.

### Lessons 1–3

1. **Reversibility.** Two X gates on black give white and then black. P(0) follows 100%, 0%, 100%. I preserves the intermediate state. For **Find every route**, credit the completeness argument. One X among three positions gives XII, IXI or IIX. Three flips give XXX. These four exhaust the odd counts. Zero and two flips leave white.
2. **Sampling.** Ten fresh trials can produce any count from zero to ten. Six zeros give 60% observed versus 50% predicted for plus. Keep one recorded bit for an immediate repeat. The seven-heads analogy applies only to independent trials here. For **The mystery qubit**, compare X and H on zero with 1, 10 and 100 fresh trials. Both can give 1. Any zero rules out X. A hundred ones favour X, but their probability under H is (½)¹⁰⁰. This likelihood is for the data given H. A probability for H given the data would also require prior information. Measuring one already measured qubit repeatedly adds no evidence.
3. **Interference.** The comparison saves each completed run across Reset. Before the final H, both states give 50/50 probabilities. H, H gives 0 and H, Z, H gives 1. The relative sign changes which contributions cancel. For **Does a pause count as a measurement?**, pausing preserves plus so H returns 0. Measuring between the gates leaves |0⟩ or |1⟩. H on either gives 50/50. Each of the 100 fresh trials takes its own intermediate reading. Do not require exactly 50 of each outcome.

### Lesson 4

Ask whether two local lists with half zeros must agree half the time. They need not. Run 100 fresh pairs for each of independent plus, Φ+ and the shared random bit in Z and then X. Have students write the counts down before changing controls. The shared bit is a new coin choice between 00 and 11 for each pair. If 48 pairs read 00 and 52 read 11, all 100 agree.

The entries below are probabilities in displayed order 00, 01, 10, 11. For X readout use 0 for plus and 1 for minus.

| Preparation | Both measure Z | Both measure X |
| --- | --- | --- |
| Independent plus states | (¼, ¼, ¼, ¼) | (1, 0, 0, 0) |
| Equal classical mixture of 00 and 11 | (½, 0, 0, ½) | (¼, ¼, ¼, ¼) |
| Φ+ | (½, 0, 0, ½) | (½, 0, 0, ½) |
| Φ− | (½, 0, 0, ½) | (0, ½, ½, 0) |
| Ψ+ | (0, ½, ½, 0) | (½, 0, 0, ½) |
| Ψ− | (0, ½, ½, 0) | (0, ½, ½, 0) |

**Identify a mystery pair.** Ψ+ always disagrees in Z and agrees in X in this model. Distinguish ideal predictions from finite observations. Φ versus Ψ determines agreement in Z. The relative sign determines agreement in X. Each party alone sees a uniform local distribution for every Bell state. Comparing records requires communication. The classroom comparison distinguishes these preparations. Avoid presenting it as a Bell inequality test.

**Discussion after the Check.** Φ+ and a shared random bit both give matching Z results. Which helps distinguish them over many trials, more Z trials, both measuring X, or Alice measuring Z alone? Both should measure X and compare. Φ+ still agrees every time. The mixture agrees half the time on average. A local split alone does not establish a pure plus state. An entangled joint state cannot be reproduced by assigning separate quantum states, even with shared randomness.

### Lesson 5

Start with Φ+ on q0 and q1. Alice operates on q0. After she sends it, Bob applies CNOT from q0 to q1 and H on q0 before reading both bits.

| Message | Alice in time order | Pair sent for decoding | After Bob's CNOT | Readout after H |
| --- | --- | --- | --- | --- |
| 00 | I | Φ+ | plus, 0 | 00 |
| 01 | X | Ψ+ | plus, 1 | 01 |
| 10 | Z | Φ− | minus, 0 | 10 |
| 11 | X then Z | Ψ− | minus, 1 | 11 |

Z changes the sign on 11 without changing the two possible Z readings. If Alice chooses I for 10, Bob undoes the original preparation and reads 00. Have students compare the intended bits with the actual encoder and readout. Changing the message resets Alice’s selector to I. Ask them to select again for 01.

**A missing gate.** Compare 11 and 01 before measurement. Without the final H both give 01 and 11 with equal chances. The sign differs but the first bit is random in Z, and the second stays 1. A single match can be accidental. Restoring H makes each intended message certain.

### Lesson 6

Write the input as the amplitude pair (a, b). Use the ordered bits **q0 then q1**, where q0 held the input. Some textbooks list the two measurements in the opposite order. Each row has probability 1/4.

| Alice's bits | Bob before correction | Bob in time order | Recovered amplitudes |
| --- | --- | --- | --- |
| 00 | (a, b) | I | (a, b) |
| 01 | (b, a) | X | (a, b) |
| 10 | (a, −b) | Z | (a, b) |
| 11 | (−b, a) | X then Z | (a, b) |

Have students sample once and compare Bob’s local 50/50 bars with the preparation drawing before sending. Changing P(0) from 75% to 25% leaves the probability of 00 at ¼. Inspect 01 and send the bits. Inspection selects a branch in the simulator only. Alice cannot choose it in the experiment.

For 75% probability of zero take a = √3/2 and b = 1/2. In branch 01 Bob initially has 25% probability of zero. X restores 75%. The original state is gone after measurement. The drawing is a reference only. No-cloning rules out perfect copying of an arbitrary unknown state.

**Catch a missing sign.** With plus in branch 10, choosing I leaves minus. Both give 50/50 in Z. Measure fresh reference and output preparations in X to get 0 and 1 respectively. Correcting with Z gives 0 for both in X. This test distinguishes these known alternatives. One reading cannot certify an arbitrary unknown state. If the class asks why other corrections sometimes work, try X on plus. It leaves that particular state unchanged. The table gives corrections that work for **any** input. Reversing X and Z in the final row changes only a common sign, which is physically equivalent here.

## Guided Checks

Use these before the optional Challenges. Give feedback immediately and offer **Try again** or **Continue**. The independent Quiz and three four-question protocol checkpoints are separate. No question requires optional Pauli Y, complex phases or a Challenge solution.

| Lesson | Prompt and choices | Key and feedback after submission |
| --- | --- | --- |
| 1 | Start at 1. Apply X, I, X. What would you read? 0 / 1 / uncertain | **1.** The first X gives 0, I keeps it there and the last X restores 1. |
| 2 | You just measured 0. With the same detector and no other change, what comes next? 0 / 1 / equally likely | **0.** The first measurement left the qubit in the zero state. Prepare plus again to repeat the original 50/50 experiment. |
| 3 | Which operation lets one reading distinguish plus from minus? Measure directly / apply H then measure / apply X then measure | **Apply H then measure.** H maps plus to 0 and minus to 1. The other choices give equal chances for either input. |
| 4 | Which results count as agreement? 00 and 11 / 01 and 10 / only 00 | **00 and 11.** Compare the bits within each trial. |
| 5 | After the pair is shared, what travels from Alice to Bob for one message? One qubit / two qubits / two classical bits | **One qubit.** Bob already has the other half. |
| 6 | In the 01 example the two amplitudes exchanged places. Which gate swaps them back for any input? I / X / Z | **X.** X swaps the two contributions. Z changes a sign. |

### Independent assessment keys

- **Quiz, 1–6.** Black, plus, the split with a minus on white after H then Z, a colour swap, the sign changes cancellation, and fresh preparation on every trial.
- **Quiz, 7–12.** Control 1 triggers CNOT, independent plus states give 00 in X, one travelling qubit, X for 01, two ordinary bits and no-cloning.
- **Bell checkpoint.** 0, H, target unchanged, add 00 and 11.
- **Superdense coding checkpoint.** X then Z, Z, two ordinary bits, H.
- **Teleportation checkpoint.** A quantum state, X, no local information about the input, only the drawing remains as a reference.

## Exit ticket

1. Why do H–H and H–Z–H on zero have different outcomes even though their bars agree just before the final H?
2. A lab partner repeatedly measures one prepared qubit and reports 100 identical readings. What would you change to estimate the original probability?
3. Two detectors each report zero half the time. What further information would you ask for before describing their relationship?

Award one point per answer for a correct prediction or procedure and one for a physical reason, six points total. Look for relative phase and interference in question 1, fresh preparation and measurement back-action in question 2, and joint counts with a specified basis in question 3. If students struggle, revisit the corresponding experiment and ask for a second explanation.

### Optional extension assessment

Ask students to compare the two communication protocols. A complete answer identifies the shared Bell pair used in both, the one qubit transmitted for two classical bits in superdense coding, and the two classical bits transmitted to recover a quantum state in teleportation. Ask why Bob cannot learn the input before the message arrives and why Alice cannot keep a perfect copy.
