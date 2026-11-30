# NightFuel — team web app

## Product
NightFuel helps people up late find and order food and drinks from spots that are still open near them.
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
| `screen-1.html`   | Screen 1: signed-in home screen        | Screen owner A     |
| `screen-2.html`   | Screen 2: company list + map           | Screen owner B     |
| `screen-3.html`   | Screen 3: settings and payment methods | Screen owner C     |

## Rules
1. Plain HTML, CSS and JavaScript only. No frameworks, no libraries, no build step.
2. Every page links `styles.css`, loads `data.js`, and uses the same nav bar (copy it exactly from `index.html`; only the `aria-current="page"` link changes).
3. Only edit your own file. Need a change elsewhere? Ask its owner.
4. Everyone may add their own files in `notes/`.

## Style
Newspaper look: serif headlines, small uppercase sans labels, thin grey rules, double rule under the nav.
Colors: black text, red for accents and primary buttons, blue for links. Buttons: flat, uppercase, small radius (`.btn`, `.btn.secondary`, `.btn.link`).
