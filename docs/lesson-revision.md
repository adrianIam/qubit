# Guided lesson revision

**Status · Implemented.** This is the original revision brief following M1–M4 at [cab8099](https://github.com/adrianIam/qubit/tree/cab809935ddb7a342d70b0413d7a3d3ab003474c). The [completed teaching review](../AGENTS.md) takes precedence where the wording differs, including the shorter Lesson 2 Check and Challenge hint. The [student scripts](lessons.md) and [teaching guide](teaching-guide.md) reflect the implemented lessons. See the [verification record](implementation.md#guided-lesson-revision) for results and the outstanding first-time learner pilot.

Assume undergraduate physics students who know fractions and percentages and may be new to quantum mechanics. Preserve the black and white circles and the credit to Akkoyun. Introduce symbols where students first need them. Let the experiment motivate the mathematics. Keep the essential explanation short enough to read beside the simulator.

## One progression for all six lessons

| Step | Purpose | Interaction |
| --- | --- | --- |
| 1. Predict | Introduce the preparation and invite a prediction. | Give enough context to reason. Reveal the answer after an attempt. |
| 2. Try | Let students investigate. | Use the actual control names. Offer a hint about what to compare. |
| 3. Explain | Connect what happened to the physics. | Give a short explanation. Keep equations under **Show the maths**. |
| 4. Check | Confirm one idea already taught. | Ask one straightforward multiple-choice question, give immediate explanatory feedback and allow retries. |
| 5. Challenge | Apply the idea to a new problem. | Keep the simulator available. Offer a separate optional hint and a worked solution under **Compare my findings**. |

The Check should be easier than the Challenge. After a Check attempt, allow retry or continuation. Let students leave the Challenge via **Next lesson** or **Finish** without revealing a hint or solution. Count the lesson as completed when they advance. Keep a skipped challenge distinct from a reviewed one. Preserve the independent Quiz, protocol checkpoints, Explore mode and final exit ticket.

## Lesson 2 — One detector reading or a hundred experiments?

Use the following student-facing wording. Keep the teaching notes outside the student interface.

### 1. Predict

> Start with a qubit in state |0⟩ (black). Applying the Hadamard gate (H) creates an equal superposition of |0⟩ and |1⟩ called the **plus state**, written |+⟩.
>
> The circle is half black and half white. Each outcome has a 50% chance when we measure. If we prepare and measure a fresh qubit ten times, what can we predict?

Keep the three existing choices and the feedback about six zeros and four ones. The correct choice is “Either bit is possible, and the count can vary.”

**Prediction hint**

> If a coin is fair, does every group of ten tosses have to contain exactly five heads?

### 2. Try

1. Reset to |0⟩ and apply H. Choose **Measure this qubit**. Record the bit. Choose **Measure this qubit** again without using Undo, resetting or applying another gate. Does the reading change?
2. Choose **Run fresh trials** for 10, then 100, then 1,000 trials. Record the percentage of zeros in each batch. How close is each percentage to 50%?

**Experiment hint**

> **Simulator tip.** Undo takes you back to an earlier simulated state. In a real experiment, you cannot simply undo a measurement to recover an unknown superposition.
>
> Ten tosses of a fair coin might give seven heads and three tails. With more tosses, the percentage of heads usually gets closer to 50%, although it can move further away in any one batch. Do you see a similar pattern in your fresh trials?

Use the analogy only for independent trials in this setting. Compare percentages, since the absolute difference between counts can grow. Avoid implying that earlier results change the next trial's chances.

**Caption for the fresh trials panel when replaying |0⟩ followed by H**

> Each trial starts with a fresh qubit in |0⟩ (black). We apply H and measure once, recording 0 (black) or 1 (white). Compare the results with the predicted 50% chance of each outcome.

Keep this caption accurate if the student changes the starting state or circuit, especially when testing X in the Challenge. Generate it from the actual preparation and replayed operations. Omit “Z reading” and “Intermediate meters are sampled again” from this simple exercise. Where a circuit really contains an intermediate measurement, explain in plain language that each trial takes that measurement afresh. Keep the separate single-run display intact.

### 3. Explain

> **One qubit — Why did the reading stay the same?**
>
> Before the first measurement, the qubit was in a superposition with a 50% chance of each outcome. Measuring it leaves it in the state corresponding to the result. This is called **wavefunction collapse**.
>
> For example, if you read 0, the qubit is now in |0⟩ (black). As long as the state and detector setting stay the same, every further measurement gives 0.
>
> **Fresh qubits — Why did the results vary?**
>
> Each fresh trial starts at |0⟩ and applies H again. That restores the 50% chance of each outcome. Six zeros in ten trials give an observed frequency of 60%, even though the probability of 0 is still 50%.
>
> Over many independent trials, the percentage of zeros tends towards 50%. This is the **law of large numbers**. An individual batch can still be further from 50% than the previous one.
>
> **Key takeaway.** Measuring one qubit 100 times and measuring 100 identically prepared qubits once each are different experiments.

**Show the maths**

> For a qubit prepared as in this experiment, we can write its state as
>
> $$
> \lvert\psi\rangle=a\lvert0\rangle+b\lvert1\rangle.
> $$
>
> The symbol ψ (psi) names the state. The numbers $a$ and $b$ are **probability amplitudes**. Squaring their magnitudes gives the probability of each outcome.
>
> For the **plus state** $\lvert+\rangle$ from Step 1, both amplitudes are $1/\sqrt{2}$.
>
> $$
> P(0)=P(1)=\left(\frac{1}{\sqrt{2}}\right)^2=\frac{1}{2}=50\%.
> $$
>
> Together the two probabilities add up to 100%.

**Optional disclosure inside the maths panel — Why 1/√2?**

> Each outcome needs a probability of ½. Which positive number gives ½ when squared? It is √(½) = 1/√2, about 0.707. If both amplitudes were ½, the probabilities would add up to only ¼ + ¼ = ½.

Use readable, accessible equations with spacing and a plain-text fallback. Preserve offline use. The Markdown here illustrates layout. The revised maths panel uses separate paragraphs, equations with spoken labels and a nested optional disclosure.

### 4. Check

> You measure a qubit and obtain 0. Without applying a gate or resetting, you immediately measure it again with the same detector setting. What do you expect?

Choices are **0**, **1**, **Either result is equally likely**. The correct answer is **0**.

**Feedback after an attempt**

> The first measurement left the qubit in |0⟩. The same detector will read 0 again. To repeat the original 50/50 experiment, prepare the plus state again.

### 5. Challenge — The mystery qubit

> A physicist uses the same method for every fresh preparation. Each qubit starts in |0⟩. Method A applies X. Method B applies H. You measure one qubit and get 1 (white).
>
> Can you tell which method the physicist used? Test each method in the simulator with 1, 10 and 100 fresh trials. Reset to |0⟩ before switching methods.
>
> 1. Which observation would identify the method with certainty?
> 2. If all 100 readings were 1, could you be absolutely certain?
> 3. Would measuring the same qubit 100 times give you the same evidence?

**Optional hint**

> List the possible results for each method. Which outcomes are impossible, and which are simply unlikely?

**Compare my findings**

> Both methods can produce a 1. Even one 0 rules out A in this ideal experiment. A always gives 1.
>
> A hundred ones from fresh trials strongly favour A. With B, the chance of that sequence is $(1/2)^{100}$, tiny but still possible.
>
> Repeating the measurement on the same qubit after the first 1 keeps giving 1 with either method. Only the first reading gives new evidence about the preparation.

The probability above is for the data given B. It does not give the probability of B given the data. Students can compare the two known circuits using the existing simulator. A hidden random source is unnecessary.

## Review and improve the other five lessons

Read the full flow in student order, including feedback, hints, labels, worked answers and review links. Check for undefined terms, answers revealed too early, sudden jumps in difficulty and challenges solved by repeating the Check. Use the following review prompts to guide edits.

| Lesson | What to review | What the Challenge should add |
| --- | --- | --- |
| 1. Reversibility | Introduce black and white, X, I and the circuit reading direction before relying on them. Keep the Check to tracing one short sequence. | Find multiple valid circuits and explain why an odd number of flips works. |
| 3. Interference | Connect plus and minus to Lesson 2. Distinguish the Z gate from measuring 0 or 1. Explain how a relative sign affects the last H. | Compare H–H with and without a measurement between the gates. Ask why reading the diagram alone has no such effect. |
| 4. Pairs | Introduce Z and X as detector settings here in detail. Define q0/q1 order and CNOT. Contrast local percentages with joint outcomes. | Compare Bell pairs across settings. Explain why agreement in one setting alone cannot establish entanglement. |
| 5. Superdense coding | Trace who holds each qubit, the shared pair and the separate decoding and measurement steps. | Omit the final H, predict which bit remains readable and explain the observed distribution. |
| 6. Teleportation | Separate Alice's bits, Bob's conditional state and the preparation record. Explain why the record is no surviving copy. | Test an omitted correction with equal-looking probabilities. Select a detector setting that exposes the error and explain why. |

## Build and verify

- [x] Update [lesson data](../js/lessons.mjs) and [guide rendering](../js/guide.mjs). Give Predict, Try and Challenge distinct hint support. Replace assumptions about step numbers in question selection, answer storage, retry, status, comparison, progression and completion. Prefer shared stage names.
- [x] Update [app routing](../js/app.mjs). The original zero-based `[0,4]` showed static artwork on Predict and the old Check. Keep artwork on Predict and Check and the interactive experiment on Challenge. Preserve Previous, revisit links, focus and progress on returning.
- [x] Update the contextual wording in [Playground](../js/play.mjs). Test |0⟩ with H, |0⟩ with X, a different initial state, immediate repeated readings and H–measurement–H. Verify the text, actual replay and theory agree. Keep the existing physics model.
- [x] Update the [student scripts](lessons.md), [teaching guide](teaching-guide.md) and [README](../README.md) alongside the app. Keep challenge solutions separate from prompts and align the answer keys. Record implementation and test status in the [plan](implementation.md).
- [x] Extend [browser checks](../checks/browser.cjs) for all six lessons. Test both a wrong answer followed by retry and a correct first attempt. Exercise hint, solution, skipping, review and final exit-ticket navigation. Confirm the simulator is usable in every Challenge and a skipped solution is never shown as reviewed.
- [x] Follow the [README test commands](../README.md#for-contributors), including `node --test` and `node checks/browser.cjs`. Test keyboard use and narrow layouts with maths expanded. Never require a random sample to get closer to 50% on every run. Report checks actually run and any remaining limitations.
