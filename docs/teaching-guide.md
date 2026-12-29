# Teaching with Qubit Circles

[Student activities](lessons.md) · [App](https://adrianiam.github.io/qubit/) · [Implementation plan](implementation.md)

## Suggested first class

Allow 50 minutes for the core lab. Students need fractions, percentages and the idea of adding positive and negative numbers. The optional maths panels introduce amplitudes, complex numbers and a matrix example. Keep the two communication protocols for a second class or independent work.

Ask students to work in pairs. One predicts and explains while the other operates the simulator. Swap roles after each experiment. Ask for a written prediction before revealing the next result.

| Minutes | Activity | Evidence to collect |
| --- | --- | --- |
| 0–5 | Introduce the two detector outcomes and the legend. Ask what a split circle might mean. | A prediction about a single detector reading |
| 5–10 | Lesson 1, X and I | Two sequences with the same final state |
| 10–20 | Lesson 2, H and measurement | Recorded bit, repeat reading and frequencies for three sample sizes |
| 20–32 | Lesson 3, interference | H–H and H–Z–H diagrams with intermediate signs |
| 32–45 | Lesson 4, pairs | One table of joint counts and a comparison across settings |
| 45–50 | Individual exit ticket | A prediction and an explanation in the student's own words |

**Second class, 40 minutes.** Spend five minutes recalling the Bell comparisons, 12 minutes encoding and decoding messages, 18 minutes investigating teleportation branches and five minutes accounting for what travels in each protocol. Ask students to swap the bit order deliberately once and diagnose the mistake.

### While the planned controls are being built

- Use the current Playground for X, H and Z. Sketch the sequence on paper. Record the result after each gate. The current predictions advance automatically.
- Model the equal-probability Z measurement with one fair coin toss per fresh preparation. Keep the recorded bit for an immediate remeasurement. State that the coin models the counts for this setting only. It cannot explain interference.
- For Bell states, treat each current **Measure** click as a new preparation. Use the table below for the settings the app lacks. Students can generate example counts using two independent coins for four equally likely outcomes or one coin for two equally likely outcomes. Label these as classroom samples.
- Use the existing encoding walkthrough and selectable teleportation outcomes. Cover the answer text until the student has predicted the correction. Use the tables to work out the intermediate states on paper. The current slider changes a diagram. Supply numerical probabilities separately.
- Ask the checkpoint questions below aloud or on paper if the in-app quizzes stall. These suggested questions can also replace recall-only items when implementing the new lessons.

## Feedback examples for the app

- **Correct prediction.** “You predicted 1. The final H made the contributions to 0 cancel. Try removing Z and predict again.”
- **Incorrect prediction.** “You predicted 50/50. Look at the minus sign just before H. Which contributions cancel when H combines them?”
- **After an unsuccessful correction.** “The probabilities match, but the relative sign differs. Try the X detector setting on fresh runs of the input and output.”
- **After a correct circuit with a different gate sequence.** “Your circuit reached the same physical state. Can you do it with fewer gates?”

Pick feedback that matches the actual input, attempt and outcome. Use the second example only for the H–Z–H run from zero. Offer **Show hint**, **Try again** and **Continue** as appropriate.

## Student record sheet

Copy one row for each preparation or detector setting. Keep predictions and observations separate. For a single qubit, use the 0 and 1 columns in place of 00 and 01 and leave the others blank.

| Preparation and gates | Setting | Prediction | Trials | 00 or 0 | 01 or 1 | 10 | 11 | What changed my mind? |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | | |

For pairs, add 00 and 11 counts and divide by the total to estimate the probability of agreement. Add 00 and 01 counts and divide by the total to estimate Alice's probability of zero. These quantities need not be equal.

## Instructor key and feedback

Use these as expected results for an ideal simulator. Keep the key hidden during the prediction step. Accept equivalent reasoning in the student's own words.

### Lessons 1–3

1. **Reversibility.** X, I, I and X, X, X both send 1 to 0. Any odd count of X works here. If a student counts every gate as a flip, ask them to test I by itself.
2. **Sampling.** X on 0 gives 1 with certainty. H on 0 gives 1 with probability 1/2. After the first ideal measurement the immediate repeat in the same basis matches. If students expect exactly five ones in ten trials, ask whether ten heads in ten fair tosses is impossible or simply unlikely.
3. **Interference.** H, Z, H on 0 produces 1. H, H gives 0. A Z measurement between the H gates gives a 50/50 final distribution over fresh runs, regardless of the first bit. If students describe minus as a negative probability, have them square the magnitudes, then add the signed amplitudes before squaring for the final H.

### Lesson 4

The entries below are probabilities in displayed order 00, 01, 10, 11. For X readout use 0 for plus and 1 for minus.

| Preparation | Both measure Z | Both measure X |
| --- | --- | --- |
| Independent plus states | (¼, ¼, ¼, ¼) | (1, 0, 0, 0) |
| Equal classical mixture of 00 and 11 | (½, 0, 0, ½) | (¼, ¼, ¼, ¼) |
| Φ+ | (½, 0, 0, ½) | (½, 0, 0, ½) |
| Φ− | (½, 0, 0, ½) | (0, ½, ½, 0) |
| Ψ+ | (0, ½, ½, 0) | (½, 0, 0, ½) |
| Ψ− | (0, ½, ½, 0) | (0, ½, ½, 0) |

Φ versus Ψ determines agreement in Z. The relative sign determines agreement in X. Each party alone sees a uniform local distribution for every Bell state. Comparing records requires communication. The classroom comparison distinguishes these preparations. Avoid presenting it as a Bell inequality test.

### Lesson 5

Start with Φ+ on q0 and q1. Alice operates on q0. After she sends it, Bob applies CNOT from q0 to q1 and H on q0 before reading both bits.

| Message | Alice in time order | Pair sent for decoding | After Bob's CNOT | Readout after H |
| --- | --- | --- | --- | --- |
| 00 | I | Φ+ | plus, 0 | 00 |
| 01 | X | Ψ+ | plus, 1 | 01 |
| 10 | Z | Φ− | minus, 0 | 10 |
| 11 | X then Z | Ψ− | minus, 1 | 11 |

Omitting H leaves the first bit random in Z. The second bit remains readable. Ask where the shared pair came from before counting transmission costs.

### Lesson 6

Write the input as the amplitude pair (a, b). Use the ordered bits **q0 then q1**, where q0 held the input. Some textbooks list the two measurements in the opposite order. Each row has probability 1/4.

| Alice's bits | Bob before correction | Bob in time order | Recovered amplitudes |
| --- | --- | --- | --- |
| 00 | (a, b) | I | (a, b) |
| 01 | (b, a) | X | (a, b) |
| 10 | (a, −b) | Z | (a, b) |
| 11 | (−b, a) | X then Z | (a, b) |

For 75% probability of zero take a = √3/2 and b = 1/2. In branch 01 Bob initially has 25% probability of zero. X restores 75%. In branch 10 for a plus input, skipping Z leaves minus. An X measurement gives 1 with certainty instead of 0. If the class asks why other corrections sometimes work, try X on plus. It leaves that particular state unchanged. The table gives corrections that work for **any** input. Reversing X and Z in the final row changes only a common sign, which is physically equivalent here.

## Checkpoint questions for guided mode

Show one prompt at a time. Let the student commit a prediction, reveal explanatory feedback and offer a retry. Use the original four-question protocol quizzes with the corrections in M1. Add these as concept checks in the corresponding activities.

| Lesson | Prompt and choices | Key and feedback after submission |
| --- | --- | --- |
| 1 | Starting at 1, apply X, I, X. Is the result 0, 1 or uncertain? | **1.** The two flips cancel. I preserves the intermediate state. |
| 2 | A first Z measurement gave 0. If nothing changes, is the next Z reading 0, 1 or equally likely? | **0.** The first measurement left the qubit in the zero state. Resetting and applying H would be a different experiment. |
| 3 | Which distinguishes plus from minus in one ideal trial? Measure Z directly, apply H then measure Z, or apply X then measure Z? | **H then Z readout.** H turns the relative sign into a definite bit. Both other procedures give 50/50 statistics. |
| 4 | Φ+ and a shared random bit both give matching Z results. What helps distinguish them over many trials? More Z trials, both measure X, or Alice measures Z alone? | **Both measure X and compare.** Φ+ still agrees every time. The classical preparation agrees half the time on average. |
| 5 | After the pair is shared, what does Alice transmit for one two-bit message? One qubit, two qubits or two classical bits? | **One qubit.** Bob's half of the pair is already with him. He needs both halves for decoding. |
| 6 | Alice reports 01 in q0, q1 order. Which single correction works for all inputs, I, X or Z? | **X.** The two amplitudes exchanged positions. Z only changes a sign. |

## Exit ticket

1. Why do H–H and H–Z–H on zero have different outcomes even though their bars agree just before the final H?
2. A lab partner repeatedly measures one prepared qubit and reports 100 identical readings. What would you change to estimate the original probability?
3. Two detectors each report zero half the time. What further information would you ask for before describing their relationship?

Award one point per answer for a correct prediction or procedure and one for a physical reason, six points total. Look for relative phase and interference in question 1, fresh preparation and measurement back-action in question 2, and joint counts with a specified basis in question 3. If students struggle, revisit the corresponding experiment and ask for a second explanation.

### Optional extension assessment

Ask students to compare the two communication protocols. A complete answer identifies the shared Bell pair used in both, the one qubit transmitted for two classical bits in superdense coding, and the two classical bits transmitted to recover a quantum state in teleportation. Ask why Bob cannot learn the input before the message arrives and why Alice cannot keep a perfect copy.
