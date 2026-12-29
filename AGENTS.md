# Working on Qubit Circles

This file applies to the whole repository. The aim is an introductory physics lab that students can use independently. Assume familiarity with fractions and percentages. Teach the meaning of each symbol before using it. Keep the circles central and the formal mathematics available on demand.

## Start here

1. Read [the README](README.md) and [the implementation plan](docs/implementation.md). Inspect the current files, outstanding changes and existing checks. The planning baseline is `d02dc18`, a single static `index.html`. Function names in the plan refer to that revision.
2. Read the relevant [student activities](docs/lessons.md) and [instructor notes and assessment key](docs/teaching-guide.md). Use the supplied copy for the corresponding screens. Keep answers, hints and implementation notes out of the initial prediction prompt.
3. Follow the scope in the user's request. For a general instruction to implement the plan, start with the earliest incomplete milestone and proceed in dependency order. Check actual behaviour before assuming an item is complete. Keep changes reviewable and verify each milestone before building on it. A request for one milestone only covers that milestone.
4. For the first implementation task, reproduce the checkpoint failure, duplicate quiz points, stale Playground timeout and Bell resampling. See M1 for expected behaviour. Avoid a large rewrite while fixing them.

## Constraints and conventions

- Preserve the static GitHub Pages deployment, relative asset paths under `/qubit/`, and the six existing activities. Prefer plain HTML, CSS, SVG and JavaScript. Keep the main activities usable if the font or equation renderer fails. No account or server is needed for a lesson.
- Display bits in wire order q0, q1, q2 from left to right. In prose and circuits list operations in time order. In a matrix product the rightmost operator acts first. Label the control and target explicitly.
- Use the physical state to generate the picture, predicted outcomes, scoring and feedback. Compare whole pure states up to a common phase. A sign on one term can affect interference. Never infer an entangled state from separate circle colours.
- Use short, concrete instructions, accessible labels and feedback that explains a reason. Keep a manual Continue action for assessed predictions. Preserve an unscored Explore route. Respect reduced motion, keyboard use and narrow screens.
- Keep the visual method credited in About and in the README. State the limits of the idealised model. Preserve the distinction between a prepared state, one measured outcome and many independent runs.

## Before handing back a change

- Serve the repo as described in the README. Run the relevant automated checks and exercise the affected flow in a browser. The baseline has no test runner. When adding tests, document exact commands and prerequisites. Do not claim unrun checks passed.
- Use the acceptance cases in the plan and the answer key as independent checks. Include a regression test for each corrected behaviour where feasible. Check keyboard navigation and a phone-sized viewport as well as desktop.
- Update the README's current feature list, classroom alternatives and milestone status to match verified behaviour. Report what changed, checks run, gaps and the next incomplete item. Keep optional projects separate from the core teaching path.
