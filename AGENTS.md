# Working on Qubit Circles

This file applies to the whole repository. The aim is an introductory physics lab that students can use independently. Assume familiarity with fractions and percentages. Teach the meaning of each symbol before using it. Keep the circles central and the formal mathematics available on demand.

## Start here

1. Read [the README](README.md) and inspect the current source, outstanding changes and tests. The original M1–M4 milestones in [the implementation plan](docs/implementation.md) are implemented. Their baseline references describe the earlier single-file app.
2. **For the next lesson update, follow [the six-lesson revision brief](docs/lesson-revision.md).** Review all six lessons in context before editing. Apply the agreed Lesson 2 script, move Check before the optional Challenge throughout, and revise lessons 1 and 3–6 using the review prompts. Report the outcome for each lesson.
3. Compare [the app copy](js/lessons.mjs), [student activities](docs/lessons.md) and [instructor notes](docs/teaching-guide.md). For this revision use the brief where it differs from the existing text. Keep answers, hints and implementation notes out of the initial prediction prompt.
4. Follow the scope of the user's request. Verify the affected behaviour as you go. Keep optional projects separate from the lesson revision.

## Constraints and conventions

- Preserve the static GitHub Pages deployment, relative asset paths under `/qubit/`, and the six existing activities. Prefer plain HTML, CSS, SVG and JavaScript. Keep the main activities usable if the font or equation renderer fails. No account or server is needed for a lesson.
- Display bits in wire order q0, q1, q2 from left to right. In prose and circuits list operations in time order. In a matrix product the rightmost operator acts first. Label the control and target explicitly.
- Use the physical state to generate the picture, predicted outcomes, scoring and feedback. Compare whole pure states up to a common phase. A sign on one term can affect interference. Never infer an entangled state from separate circle colours.
- Use short, concrete instructions, accessible labels and feedback that explains a reason. Keep a manual Continue action for assessed predictions. Preserve an unscored Explore route. Respect reduced motion, keyboard use and narrow screens.
- Keep the visual method credited in About and in the README. State the limits of the idealised model. Preserve the distinction between a prepared state, one measured outcome and many independent runs.

## Before handing back a change

- Serve the repo as described in the README. Run the relevant automated checks and exercise the affected flow in a browser. Use the numerical and browser test commands in the README. When adding tests, document exact commands and prerequisites. Do not claim unrun checks passed.
- Use the acceptance cases in the plan and the answer key as independent checks. Include a regression test for each corrected behaviour where feasible. Check keyboard navigation and a phone-sized viewport as well as desktop.
- Update the README's current feature list, classroom alternatives and milestone status to match verified behaviour. Report what changed, checks run, gaps and the next incomplete item. Keep optional projects separate from the core teaching path.
