# Tanzania National Parks

Tanzania National Parks is a static visitor guide to all 21 national parks in Tanzania.

It helps visitors compare parks, learn about wildlife, and find practical details for planning a trip.

## Features

- Browse 21 park guides with wildlife, attractions, activities, accommodation, and travel information.
- Search across the guide and switch between a park list and an interactive map with terrain filters.
- Read an illustrated elephant story and listen to recorded narration.
- Build a GitHub Pages copy with prefixed links and check guide sections, internal links, and packaged assets using Python.

## Tech stack and layout

| Path | Stack and role |
| --- | --- |
| `dist/index.html` and `dist/parks/` | HTML homepage and individual park guides |
| `dist/field.js` and `dist/home.js` | Park and wildlife data, search, filters, map, and navigation |
| `dist/home.css` and `dist/park.css` | Site and park guide styling |
| `dist/elephant/` and `dist/assets/` | Illustrated story, audio player, photos, maps, fonts, and credits |
| `scripts/build-pages.py` and `scripts/check-pages.py` | Python standard-library build and validation scripts |
| `.github/workflows/check-pages.yml` | GitHub Actions build checks on pull requests and pushes to `main` |

## Local setup

Install Python 3. The Python scripts use the standard library. The static site runs directly in the browser. Run these commands from the repository root.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:8000/`. Serving `dist` as the web root makes park and media paths resolve.

Run these commands to reproduce the CI build and validation in a temporary directory.

```sh
pages_build=$(mktemp -d)
python3 scripts/build-pages.py "$pages_build"
python3 scripts/check-pages.py "$pages_build"
```

## Hosting

The [live GitHub Pages guide](https://inoforge.github.io/TANAPA-NATIONAL-PARKS/) is served from the `gh-pages` branch. The [ChatGPT Sites version](https://tanzania-parks-wildlife.the-coolking.chatgpt.site/) serves `dist/` at the domain root. See the [contributing guide](CONTRIBUTING.md) for the Pages publishing workflow.

## Screenshots / Demo

- Screenshot — TODO
- Demo walkthrough — TODO

## Sources and credits

This is an independent design concept. Confirm travel, fees, and access information with [Tanzania National Parks](https://www.tanzaniaparks.go.tz/). Open **Photo credits** on the site for individual image sources and licences. See the [MIT licence](LICENSE) for the original code and [rights notice](NOTICE.md) for guide content and media. Use the [contributing guide](CONTRIBUTING.md) to report corrections.
