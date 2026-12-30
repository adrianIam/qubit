# Implementation plan

[Agent instructions](../AGENTS.md) · [Lesson copy](lessons.md) · [Teaching and assessment](teaching-guide.md)

**Outcome.** A student can predict an outcome, test it, explain a surprising result and connect the circle to a circuit and an equation. The first useful experiment should take less than five minutes. A student should be able to complete the core path without reading About.

The tasks below were open at the planning baseline [d02dc18](https://github.com/adrianIam/qubit/blob/d02dc185c93db0e270857d40ef36d67744bdef3d/index.html). The implementation keeps each milestone in its own commit. See the [README](../README.md#for-contributors) for test commands.

## Guided lesson revision

- [x] Implement the [six-lesson revision brief](lesson-revision.md) and the [completed teaching decisions](../AGENTS.md). The stage order is **Predict → Try → Explain → Check → Challenge**. The milestone descriptions below document the original build.

| Lesson | Review finding and change | Verification |
| --- | --- | --- |
| 1 | Name both solid circles and trace two flips before introducing identity. Ask for a completeness argument. | Enumerated all eight X/I triples. XII, IXI, IIX and XXX alone turn white to black. Ran all four in the Playground. |
| 2 | Separate the repeat from a new preparation. Generate replay captions from the circuit. | Checked both starts, X versus H, immediate repeats and all batch sizes. Fixed draws yielded six zeros in ten with a 50% prediction. Expanded the nested square-root explanation at 320 px. |
| 3 | Prompt the pause before H and distinguish it from an actual meter. | H–H and H–Z–H ended at 0 and 1. H–meter–H replayed the meter and gave 50/50 theory. |
| 4 | Teach the 00 + 11 count before asking students to identify a pair. | Compared six preparations in Z and X. Only Ψ+ always disagreed in Z and agreed in X. Checked that setting changes clear counts. |
| 5 | Separate the worked 10 example from the actual encoder and readout. | I decoded as 00 for a requested 10. With H omitted, 01 and 11 both had 50% for each of 01 and 11. Restoring H decoded each with certainty. |
| 6 | Work through 01 first and let students choose the Challenge detector. | X restored 75% from 25%. For plus and 10, X readings of fresh reference and output were 0 and 1 after I, then 0 and 0 after Z. |

The Node suite includes deterministic checks in `test/lessons.test.mjs`. `checks/browser.cjs` runs the six-lesson traversal in `checks/guided.cjs` and the standalone activities. Checks cover first attempts, retries, continuing after an error, previous stages, separate hints, optional solutions, skipped and reviewed status, live challenges, returning through review links and **Finish** opening the exit ticket. These automated checks do not replace the first-time learner pilot.

## Verification record

| Milestone | Evidence |
| --- | --- |
| M1 | Reproduced the empty class exception, two points for one click pair, a delayed X overriding Reset and a 00 → 11 Bell resample on the baseline. The Chromium regression checks cover manual Continue, focus, scoring and stored readings. |
| M2 | `test/physics.test.mjs` checks phases, norm, gates, unequal weights, wire order, projection and impossible branches. |
| M3 | `test/trials.test.mjs` uses fixed draws. `checks/browser.cjs` exercises both routes, history, measurement, all four batch sizes and interference. |
| M4 | `test/protocols.test.mjs` checks 12 joint distributions, all encodings, skipped H, 24 input and branch combinations, alternate corrections and omitted gates. Browser checks include wrong encodings, delayed disclosure, score review and the exit ticket. |

The browser runs used Chromium with local HTTP under `/qubit/`, blocked external HTTPS, pointer and keyboard input, light and dark themes, 320 px and desktop layouts, reduced motion, 200% CSS zoom and a half-width viewport. The student pilot remains open.

## M1 — Restore trustworthy feedback

Work in the existing handlers first. Capture reproductions before refactoring.

- [x] **Checkpoints.** In `openCheckpoint`, `classList.add('')` throws for unmarked choices. Add a class only for the correct and selected wrong options. Disable all controls for that question after the first answer, reveal a reason and show Next. Supply a visible Close button, Escape handling, focus management and return focus to the opener.
- [x] **One answer per question.** In `renderQuiz`, visual options are clickable divs. Use native buttons for all choices, including `predictGate`. Store the selected answer by question ID for the current attempt. Derive the score from those answers so a double-click, key repeat or tab switch cannot award extra points. Preserve feedback on return. Restart clears the attempt.
- [x] **Playground.** Remove the 700 ms delayed mutation in `predictGate`. Show the previous state, prediction and computed result until Continue. Apply the selected gate once. Reset, a new experiment or a change of activity must discard pending actions. Keep feedback available long enough to read.
- [x] **Bell measurement.** In `renderBell`, sample once, store the two bits, draw solid measured circles and replace the entanglement caption. A second measurement in the same basis with no intervening operation returns the stored result. Offer **Prepare another pair** for a new trial. Reset and state selection clear the record.
- [x] **Correct the explanations.** Replace the claim in `CHECKPOINTS.dense` that H collapses a state. H is reversible. Measurement provides the readout. Replace the suggestion that teleportation evades no-cloning with the explanation in lesson 6. In `deriveGlyph` and `predictGate` stop grading a common phase as a different physical answer. Do not force three options if only two distinct answers are available.

**Pass when** each checkpoint can finish all four questions with any mix of right and wrong answers. A double-click on the first correct quiz circle earns one point. Switching away and back keeps it answered. Reset during a prediction still shows the requested initial state a second later. The recorded Bell pair survives immediate remeasurement. Try every case by keyboard as well as pointer.

## M2 — Give every view the same physics

- [x] Extract reusable, pure functions for complex arithmetic, state preparation, gate application, probabilities, measurement and equivalence. Keep SVG rendering, UI state and lesson content separate. Split files as useful. Retain the static site and update local run instructions if module loading changes.
- [x] Support one to three ideal qubits. Store a normalised vector of 2ⁿ complex amplitudes in ascending binary order, q0 most significant. Initialise the all-zero state. Apply I, X, Y, Z and H to a specified wire and CNOT to distinct control and target wires. Preserve precision between operations. Round only for display.
- [x] Compute a basis probability as the squared magnitude of its amplitude. Sum over unobserved bits for a marginal distribution. For measurement, sample from these probabilities, zero incompatible amplitudes and renormalise the retained branch. Accept a deterministic random source for tests. For inspection of an explicitly selected branch, reject zero-probability outcomes.
- [x] For normalised pure states compare the squared magnitude of the inner product with 1 within a documented tolerance, e.g. 10⁻⁹. Keep relative phases within a joint vector. Remove at most one shared phase from the whole vector for display. Avoid separate phase normalisation of entangled branches.
- [x] Generate ket text, circles, probability bars, histograms, prediction options and answers from the same state. Replace fixed halves and fallback equal-weight kets in `deriveGlyph` for unequal inputs. For unequal probabilities use labelled bars and a schematic circle, or compute accurate sector areas. A vertical cut at 25% of the diameter does not shade 25% of a disc.
- [x] Replace stored decoded values in `denseData` and the copied input in `renderTel` with gate and measurement results. Keep the table in the teaching guide as a test oracle. Never use a target message or desired final state to paint the answer.
- [x] Add small, repeatable numerical tests. One option is Node's built-in test runner for pure JavaScript, with `node --test` documented once it works. Use a separate browser smoke test or a precise manual checklist for DOM flows.

**Numerical checks**

| Preparation and operation | Expected result |
| --- | --- |
| Apply each of I, X, Y, Z and H twice on several inputs | Original state, norm 1 within tolerance |
| Y on 0 and on 1 | i times 1 and −i times 0 in ket notation, respectively |
| H then H, or H then Z then H, starting at 0 | 0 or 1 respectively, each with certainty |
| Compare a state with its negative, then compare plus with minus | Equivalent in the first comparison only |
| Prepare amplitudes √3/2 and 1/2 | Probabilities 0.75 and 0.25, with accurate labels |
| CNOT on 00, 01, 10, 11 with q0 controlling | 00, 01, 11, 10 respectively |
| Measure q0 of Φ+ with random draws on opposite sides of 0.5 | One branch per draw on fresh pairs. q1 matches q0 in each branch |

## M3 — Build the first independent lab

- [x] On first use offer **Start here** and **Explore**. Make the short introduction replayable. Show the legend, an explicit current task and the gate names on touch and keyboard focus. Introduce X and H first. Add Z for interference. Leave I and Y available with explanations.
- [x] Implement lessons 1–3 with **Predict**, **Try**, **Explain** and optional **Show the maths**. Add a named challenge after each. Explore applies gates directly. Guided mode asks for a prediction before revealing the result. Hide hints until requested. Offer retry without a penalty.
- [x] Draw a left-to-right circuit and a history of previous circles. Highlight the current gate and show the ket and P(0), P(1). Provide Undo, Redo and Reset. Record outcomes in snapshots so replay does not silently resample. A new operation after Undo clears the redo branch. Describe Undo across measurement as revisiting a simulation snapshot.
- [x] Add **Measure this qubit** and **Run fresh trials** for 1, 10, 100 or 1,000 independent preparations. For each trial repeat preparation and the chosen circuit up to the measurement. Include intermediate measurements in the recorded circuit for the lesson 3 challenge. Resample those measurements on each fresh run. Retain a separate single-run state. Show observed counts, frequencies, theoretical probabilities and sample size in a labelled chart and text table. Clear or separate results when the preparation, gates or basis change.
- [x] Add Previous, Next, step count, challenge status and a way to review missed concepts. Use a short optional transition between states. A static before/after view must convey the same change.

**Pass when** a first-time visitor can find both routes, complete H–H and H–Z–H, explain why intermediate bars agree, and distinguish remeasurement from 100 fresh trials. Counts sum to the requested number. A fair sample need not be exactly balanced. Test sampling with fixed draws, without flaky statistical thresholds.

## M4 — Make correlations and communication visible

- [x] **Lesson 4.** Prepare all four Bell states. Compare with independent plus states and a classical mixture of 00 and 11. Label this mixture as a random choice of preparation per trial. Show the joint probabilities in order 00, 01, 10, 11, a pair connection for known entangled preparations and the joint ket for pure states. Individual circles show local outcome probabilities only. Include Z and X measurement settings, using H before readout for X. For repeated X measurements account for the basis change when storing the post-measurement state, or label the final state explicitly in the rotated frame.
- [x] **Lesson 5.** Let the student choose a message and Alice's operation. Track who holds each wire. After handoff Bob holds both. Step through CNOT, H and a separate measurement. Allow the student to skip H for the challenge. Compare decoded bits with the requested message, even when the student chose an incorrect encoder.
- [x] **Lesson 6.** Label the slider `P(0)` and show both probabilities. Prepare real non-negative amplitudes √p and √(1−p) for the slider, with additional plus, minus and complex-phase presets. Show a reference input diagram labelled as a preparation record. Run the circuit. Include an option to measure the recovered state in X or Z on a fresh run for the challenge. Offer **Sample Alice’s result** or **Inspect a possible result**. Explain that branch inspection is a simulator feature. Reveal the classical bits, Bob’s conditional state, the student's correction and the actual resulting state. Hide the conditional preview from Bob's perspective until the message arrives.
- [x] Map lessons 1–3 to Playground, 4 to Bell states, 5 to Superdense coding and 6 to Teleportation. Retain About as a reference. Link every missed item in Quiz to its experiment. Incorporate the guided questions, feedback, optional mathematics and final assessment. Keep quizzes reachable independently. Use the [teaching guide](teaching-guide.md) for expected outcomes and alternative answers. When assessing a general correction, test the rule across inputs. When assessing recovery of one specified state, accept any allowed sequence that recovers that state up to global phase.

**Pass when** all Bell distributions match the guide in both bases. All four dense messages round-trip, and a wrong encoding can produce a different message. Test every teleportation branch for 0, 1, plus, minus, unequal weights and a relative i phase. Each branch has probability 1/4 and the correct recovery gives unit overlap squared. On a generic unequal input, omitting a required X changes the probabilities. Omitting a required Z can leave those probabilities unchanged while reducing the overlap.

## Release checks across milestones

- Navigate by Tab, Shift+Tab, Enter and Space. Give each visual option a descriptive label such as “black left, white right, minus on white”. Avoid giving away the answer in the label. Announce results in a polite live region and use text or icons alongside colour. Provide a text equivalent for every circuit and chart.
- Check light and dark themes, reduced motion, a 320 px wide screen, desktop and 200% zoom. Keep navigation, large equations and quiz controls reachable. Verify the first lesson with external font and maths requests blocked.
- Preserve Playground, Bell states, Superdense coding, Teleportation, Quiz and About. Check reset, previous step, activity switching, score review and repeated visits. Confirm the app loads from a subdirectory without console errors.
- [ ] Pilot with a student unfamiliar with qubits. Ask them to explain the H–Z–H result and what the trial count means. Record points of confusion and revise the instructions.

## Later extensions

After the core path works, consider a small circuit builder, a synchronised Bloch sphere for pure single qubits, shareable experiments, optional Qiskit export with explicit bit ordering, a noise demonstration, printable exercises and instructor controls. Keep these separate from the introductory requirements.
