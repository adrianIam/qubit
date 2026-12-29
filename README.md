# Qubit Circles

[Open the interactive app](https://adrianiam.github.io/qubit/) · [Student activities](docs/lessons.md) · [Teaching guide](docs/teaching-guide.md) · [Development plan](docs/implementation.md)

**Can a change you can't see in the measurement probabilities change the final result?**

Try this in the Playground. You only need a few minutes and some familiarity with percentages. No previous quantum mechanics or programming is assumed.

1. Reset to |0⟩, the solid black circle. Choose **H**, predict the result, and wait for the new circle. Choose **H** again. Record the final colour.
2. Reset to |0⟩. This time choose **H**, then **Z**, then **H**. Make a prediction at each step. What changed just before the last H?
3. Compare the two final circles. Which part of the picture would you miss if you only counted black and white regions?

<details>
<summary>Check your reasoning</summary>

The first sequence returns black (0). The second ends white (1). Z changes a relative sign on the split circle. Both split circles give a 50% chance of 0 if measured immediately. The last H combines the two contributions and turns the sign difference into a difference you can measure. This is interference.

</details>

## For students and instructors

The app is an introduction to quantum circuits for undergraduate physics students. Start with single qubits, practise distinguishing preparation from measurement, then use pairs to investigate correlations. Superdense coding and teleportation are extension activities.

The [lesson scripts](docs/lessons.md) include predictions, worked examples, explanations and optional mathematics. The [teaching guide](docs/teaching-guide.md) provides a class plan, assessment prompts and answer keys.

**Current app.** The published version at the start of this project has a gate Playground, two Bell states, two guided communication protocols, quizzes and an About tab. The lesson scripts also describe planned controls. Until those ship, use the classroom alternatives in the teaching guide. In particular, treat each Bell **Measure** click as a fresh preparation and use the written questions if a checkpoint stalls.

## Run locally

The app is a static page. ES modules need HTTP. Run the following from the repository root with Python 3.

```sh
python3 -m http.server 8010 --bind 127.0.0.1
```

Visit [localhost:8010](http://localhost:8010/). The current page requests a web font and MathJax from external services. The font and typeset mathematics may be unavailable offline.

## For contributors

Start with [AGENTS.md](AGENTS.md). The [implementation plan](docs/implementation.md) separates correctness fixes, guided learning and later extensions. Run `node --test` with Node 22+ for the numerical checks. With the local server running, install Playwright for Node (`npm install --no-save --no-package-lock playwright` and `npx playwright install chromium`) and run `node checks/browser.cjs`. Set `CHROMIUM` to use a system Chromium path and `URL` to test another local deployment. No build or dependency installation is needed to serve the lab.

## Credits and further reading

The circle notation builds on [Serkan Akkoyun’s schematic representation method](https://arxiv.org/abs/2503.15535). The colours and signs are teaching aids. The mathematical state determines predictions.

For the formal treatment, see IBM Quantum Learning on [single systems](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information), [multiple systems](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information), [superdense coding](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/superdense-coding) and [teleportation](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/quantum-teleportation). Check wire order when comparing different sources. Here q0 is the leftmost displayed bit.
