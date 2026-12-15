# Tanzania National Parks

**[Visit the website on GitHub Pages ↗](https://inoforge.github.io/tanapa-national-parks/)** · [Open on ChatGPT Sites](https://tanzania-parks-wildlife.the-coolking.chatgpt.site/)

Explore Tanzania’s 21 national parks through photography, an interactive map and a narrated elephant story. Each park guide covers wildlife, attractions, activities, accommodation and how to get there.

[![Elephant among acacias in the savanna. Open the Tanzania National Parks website.](dist/assets/savanna.jpg)](https://inoforge.github.io/tanapa-national-parks/)

## Explore the guide

[Find a park](https://inoforge.github.io/tanapa-national-parks/#parks) · [Meet the wildlife](https://inoforge.github.io/tanapa-national-parks/#wildlife) · [Listen to the elephant story](https://inoforge.github.io/tanapa-national-parks/elephant/) · [Plan a visit](https://inoforge.github.io/tanapa-national-parks/#visit)

## Run locally

With Python 3 installed, run this command from the repository root.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [the local website](http://127.0.0.1:8000/). The site uses plain HTML, CSS and JavaScript. Serve `dist` as the web root so the park links and asset paths resolve correctly.

## Project files

| Path | Contents |
| --- | --- |
| [dist/index.html](dist/index.html) | Homepage |
| [dist/parks/](dist/parks/) | Individual guides for all 21 parks |
| [dist/elephant/](dist/elephant/) | Illustrated elephant story and audio player |
| [dist/assets/](dist/assets/) | Photographs, maps, icons, fonts, font licences and audio |
| [dist/field.js](dist/field.js) | Park and wildlife data and homepage photo credits |
| [dist/home.js](dist/home.js) | Animations, search, map and navigation |
| [dist/home.css](dist/home.css) and [dist/park.css](dist/park.css) | Shared styles and park layouts |
| [.openai/hosting.json](.openai/hosting.json) | ChatGPT Sites hosting configuration |

## Hosting

GitHub Pages serves the root of the [gh-pages branch](https://github.com/inoforge/tanapa-national-parks/tree/gh-pages) over HTTPS. ChatGPT Sites serves `dist` at the domain root. Publishing to either host is a separate step from updating `main`.

To prepare an update for GitHub Pages, use [the build script](scripts/build-pages.py) from `main`. It adds the project prefix to internal links, preserves the media files and generates a `.nojekyll` marker. For example, to build into a fresh checkout of the publishing branch, run the following from the repository root.

```sh
git fetch origin gh-pages
git worktree add --detach ../tanapa-pages origin/gh-pages
python3 scripts/build-pages.py ../tanapa-pages
git -C ../tanapa-pages status --short
```

Review the generated files and remove any obsolete pages or media from the publishing checkout before committing. After committing, run `git -C ../tanapa-pages push origin HEAD:gh-pages` to publish the update.

## Sources and credits

This is an independent design concept. For current fees, permits and visitor guidance, see [Tanzania National Parks](https://www.tanzaniaparks.go.tz/). Open **Photo credits** in the footer of the homepage or a park guide for image sources, licences and details about illustrative photography.
