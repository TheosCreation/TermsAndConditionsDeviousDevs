# Devious Devs website

Source of https://deviousdevs.co.nz, served by GitHub Pages from `main` (root). Push to `main` and Pages republishes.

| Page | File |
| --- | --- |
| Studio home (featured game, games grid, about, contact) | `index.html` |
| Game pages | `games/<game>/index.html` |
| Privacy Policy | `privacy.html` |
| Terms and Conditions | `terms.html` |
| Not found (GitHub Pages serves it for any missing URL, so it uses root-relative `/` links) | `404.html` |

All pages share `style.css`; images live in `assets/`.

## Adding a game

1. Copy `games/youre-here-again/` to `games/<new-game>/` and change the text, facts, store links and images. Its links use `../../`.
2. Add a card to the `.games` grid in `index.html` (a 16:9 key-art image, title, one line, platform tags). Replace or keep the "Something devious" teaser card.
3. To feature the new game at the top of the home page, change the `.feature` section.
4. Update `privacy.html` if the game uses new services or player data.
