# NightFuel — team web app

## Product
NightFuel helps people up late find and order food and drinks from spots that are still open near them.
<!-- TODO: replace with the one-sentence summary from our PRD. -->

## Files and owners

| File                           | What it is                         | Owner     |
|--------------------------------|------------------------------------|-----------|
| `index.html`                   | Home page, links to every page     | NightFuel |
| `landing.html`                 | Public landing page                | NightFuel |
| `home-screen.html`             | Signed-in home screen              | NightFuel |
| `company-screen-and-map.html`  | Company list + map                 | NightFuel |
| `settings-and-payments.html`   | Settings and payment methods       | NightFuel |
| `styles.css`                   | Shared styles for every page       | NightFuel |
| `data.js`                      | Sample records (`window.NIGHTFUEL`)| NightFuel |
| `CLAUDE.md`                    | This file                          | NightFuel |
| `notes/`                       | Anyone's own notes and plans       | Everyone  |

## Rules
1. Plain HTML, CSS and JavaScript only. No frameworks, no libraries, no build step.
2. Every page links `styles.css`, loads `data.js`, and uses the same nav bar (copy it exactly from `index.html`; only the `aria-current="page"` link changes).
3. Only edit your own file. Need a change elsewhere? Ask its owner.
4. Everyone may add their own files in `notes/`.

## Style
Newspaper look: serif headlines, small uppercase sans labels, thin grey rules, double rule under the nav.
Colors: black text, red for accents and primary buttons, blue for links. Buttons: flat, uppercase, small radius (`.btn`, `.btn.secondary`, `.btn.link`).
