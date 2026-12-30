# Qubit Circles

[Open the interactive app](https://adrianiam.github.io/qubit/) · [Student activities](docs/lessons.md) · [Teaching guide](docs/teaching-guide.md) · [Development plan](docs/implementation.md)

**Can a change you can't see in the measurement probabilities change the final result?**

Choose **Explore** to open the Playground. You only need a few minutes and some familiarity with percentages. No previous quantum mechanics or programming is assumed.

1. Reset to |0⟩, the solid black circle. Predict what **H** will do, then choose it. Choose **H** again. Record the final colour.
2. Reset to |0⟩. This time choose **H**, then **Z**, then **H**. Make a prediction before each step. What changed just before the last H?
3. Compare the two final circles. Which part of the picture would you miss if you only counted black and white regions?

<details>
<summary>Check your reasoning</summary>

The first sequence returns black (0). The second ends white (1). Z changes a relative sign on the split circle. Both split circles give a 50% chance of 0 if measured immediately. The last H combines the two contributions and turns the sign difference into a difference you can measure. This is interference.

</details>

## For students and instructors

The app is an introduction to quantum circuits for undergraduate physics students. Start with single qubits, practise distinguishing preparation from measurement, then use pairs to investigate correlations. Superdense coding and teleportation are extension activities.

The [lesson scripts](docs/lessons.md) include predictions, worked examples, explanations and optional mathematics. The [teaching guide](docs/teaching-guide.md) provides a class plan, assessment prompts and answer keys.

Choose **Start here** for six guided lessons. Predict, try the experiment, explain what happened, tackle a challenge and check your understanding. **Continue** commits a predicted gate. **Explore** applies gates directly. The Qubit Circles logo replays the introduction. Progress and notes stay in the page until you reload it.

- **Playground** shows a circuit, circle history, probabilities, Undo and Redo. Measure once or run up to 1,000 independent trials. An immediate second measurement repeats the recorded bit. Fresh trials replay the preparation, resampling intermediate meters.
- **Bell states** compares all four entangled pairs, independent plus states and a shared random bit in Z and X. Use **Prepare another pair** to start a new trial.
- **Superdense coding** lets you choose the encoder independently of the message. **Teleportation** lets you sample or inspect Alice’s bits, send them, then test a correction.
- **Quiz** includes review links and a six-point, self-assessed exit ticket. The three pair and communication activities also have short checkpoints. **About** contains the gate and protocol reference.

The model has one to three ideal qubits, with no detector errors or noise. A split circle means both outcomes are possible. The bars give their probabilities, including unequal weights. Local circles alone cannot establish entanglement. Reading a diagram does not measure the system.

**Without devices**, use the [record sheet and classroom alternatives](docs/teaching-guide.md). Keep a recorded bit for an immediate repeat. Toss again only for a fresh preparation. Coin tosses can model counts in one setting, but cannot explain interference.

## Run locally

The app is a static page. ES modules need HTTP. Run the following from the repository root with Python 3.

```sh
python3 -m http.server 8010 --bind 127.0.0.1
```

Visit [localhost:8010](http://localhost:8010/). The site uses relative paths and works under `/qubit/`. It needs no build, account, web fonts, equation service or external network once served locally.

## For contributors

The [next lesson revision](docs/lesson-revision.md) is planned. It includes a review of all six lessons, revised Lesson 2 text and a move to Check before the optional Challenge.

Start with [AGENTS.md](AGENTS.md) and the [implementation plan](docs/implementation.md). M1 (feedback), M2 (shared simulator), M3 (first lab) and M4 (pairs, communication and assessment) are implemented. The outstanding release check is a classroom pilot with a first-time learner.

Run the numerical tests from the repository root with Node 22 or later.

```sh
node --test
```

The tests cover complex phases, wire order, projection, deterministic draws and the teaching guide’s protocol cases. Pure states agree when the squared magnitude of their inner product differs from 1 by at most 10⁻⁹. Only the display removes a shared phase and rounds coefficients.

For browser checks, leave the Python server running. In a second terminal with Node and npm, run the following from the repository root.

```sh
npm install --no-save --no-package-lock playwright
npx playwright install chromium
node checks/browser.cjs
```

Set `CHROMIUM` to use an existing Chromium executable. Set `URL` to test a different deployment, including a subdirectory. The browser checks exercise keyboard and pointer input, themes, 320 px, reduced motion, zoom layouts, checkpoints, review links, snapshots and protocol controls. They block external HTTPS resources. Playwright is only needed for these checks.

## Credits and further reading

The circle notation builds on [Serkan Akkoyun’s schematic representation method](https://arxiv.org/abs/2503.15535). The colours and signs are teaching aids. The mathematical state determines predictions.

For the formal treatment, see IBM Quantum Learning on [single systems](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information), [multiple systems](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information), [superdense coding](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/superdense-coding) and [teleportation](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/quantum-teleportation). Check wire order when comparing different sources. Here q0 is the leftmost displayed bit.
