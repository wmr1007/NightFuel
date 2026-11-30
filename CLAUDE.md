# NightFuel — team web app

## Product
NightFuel fuels service companies' trucks and equipment overnight at their own lot, so crews roll out at 6 a.m. already fueled and nobody is paid to stand at a gas pump.
Customers: southern NH landscaping, snow removal and cleaning companies (10–100 vehicles at one lot). Billing: fuel at our cost + $40 per vehicle per month.
<!-- TODO: replace with the one-sentence summary from our PRD. -->

## Files and owners

| File              | What it is                             | Owner              |
|-------------------|----------------------------------------|--------------------|
| `CLAUDE.md`       | This file                              | Integrator         |
| `index.html`      | Home page, links to every page         | Integrator         |
| `styles.css`      | Shared styles for every page           | Integrator         |
| `data.js`         | Sample records (`window.NIGHTFUEL`)    | Data & QA          |
| `notes/`          | Your notes and plan                    | Everyone           |
| `landing.html`    | Public landing page                    | Landing page owner |
| `screen-1.html`   | Screen 1: tonight's fills (ops manager)| Screen owner A     |
| `screen-2.html`   | Screen 2: driver run sheet (phone)     | Screen owner B     |
| `screen-3.html`   | Screen 3: 6 a.m. report + invoice      | Screen owner C     |

## Rules
1. Plain HTML, CSS and JavaScript only. No frameworks, no libraries, no build step.
2. Every page links `styles.css`, loads `data.js`, and uses the same nav bar (copy it exactly from `index.html`; only the `aria-current="page"` link changes).
3. Only edit your own file. Need a change elsewhere? Ask its owner.
4. Everyone may add their own files in `notes/`.

## Style
Newspaper look: serif headlines, small uppercase sans labels, thin grey rules, double rule under the nav.
Colors: black text, red for accents and primary buttons, blue for links. Buttons: flat, uppercase, small radius (`.btn`, `.btn.secondary`, `.btn.link`).
