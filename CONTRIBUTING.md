# Contributing to the Tanzania parks guide

Inolex Technologies Company Limited maintains this repository and handles reports through the channels below.

Choose the [park data form](https://github.com/inoforge/tanapa-national-parks/issues/new?template=park_data_fix.yml), [bug form](https://github.com/inoforge/tanapa-national-parks/issues/new?template=bug_report.yml) or [photo credit template](https://github.com/inoforge/tanapa-national-parks/issues/new?template=photo_credit.md) for a public report. Follow the [security and reporting guide](SECURITY.md) for sensitive reports and the [code of conduct](CODE_OF_CONDUCT.md) in all discussions.

## Preview a change

Start a branch from the latest `main` in your fork or checkout. The tracked [dist/](dist/) directory is the source website. The preview and build checks use Python 3 and its standard library.

From the repository root, run

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [the homepage](http://127.0.0.1:8000/), [a park guide](http://127.0.0.1:8000/parks/serengeti/) and [the elephant story](http://127.0.0.1:8000/elephant/). Use Ctrl+C to stop the server. Serving the repository root breaks site-relative URLs. If a preview port is in use, choose a free port and change it in both the command and the URL.

## Update a park guide

1. Check the [TANAPA directory](https://www.tanzaniaparks.go.tz/nationalparks) and the park’s current visitor information. Record the exact source URL and date checked in the pull request. Distinguish seasonal advice from year-round guidance.
2. Edit `dist/parks/<id>/index.html`. Keep the title, description, social preview, introduction, images and source links consistent. Preserve `data-guide` and the section IDs `wildlife`, `attractions`, `activities`, `accommodation` and `getting-there`.
3. Update the corresponding entry in [dist/field.js](dist/field.js) wherever the change affects the directory, search, map or wildlife links. Each park row holds the official slug, name, terrain, longitude, latitude, summary, highlight and optional image key and caption. Map points are approximate. A wildlife entry’s `park` value uses the lowercase ID.
4. Keep TANAPA’s exact slug spelling in official URLs. For example, `Serengeti` maps to the local ID `serengeti` and [dist/parks/serengeti/index.html](dist/parks/serengeti/index.html). Check the homepage, previous and next park links, and the directory on the guide. The build copies these pages, so edits to `field.js` alone cannot update their static text.
5. For a new or renamed park, update the static directories on the homepage and guides, related links and any affected [elephant guide](dist/elephant/guide.js) entries. If the official park count changes, update the documented count and [build check](scripts/check-pages.py) together.

Use root paths such as `/parks/serengeti/` in the source. The build adds the GitHub Pages prefix. Check new dynamically constructed links under both hosting paths.

## Credit media

- Verify the original file page, creator, licence version and permissions before adding media. Choose a different asset if you cannot establish permission to distribute it.
- Put shared assets in [dist/assets/](dist/assets/) and park photographs in [dist/assets/guides/](dist/assets/guides/). Write meaningful alt text for informative images. Identify illustrative photos taken elsewhere.
- Update the [credit table](NOTICE.md#wikimedia-commons-files) and the visible **Photo credits** panel on every affected page. For the homepage, add `label`, `source`, `author`, `license` and `licenseURL` to a `credits` entry in `dist/field.js`. For a park, edit the list with `id="attributions"` in its HTML, including any next-park teaser image.
- Link the original file and licence, record resizing, conversion, cropping or other changes, and meet ShareAlike requirements where applicable. Keep existing credits with reused assets. See the [rights notice](NOTICE.md).

## Test the GitHub Pages build

Run these commands from the repository root in a second terminal. The builder requires an output directory and leaves existing files in place. Use an empty temporary directory for each test.

```sh
preview="$(mktemp -d)"
python3 scripts/build-pages.py "$preview/TANAPA-NATIONAL-PARKS"
python3 scripts/check-pages.py "$preview/TANAPA-NATIONAL-PARKS"
python3 -m http.server 8001 --bind 127.0.0.1 --directory "$preview"
```

The check compares the file lists and copied assets, verifies `.nojekyll`, and checks local HTML links, section anchors, sharing images and selected JavaScript routes. It checks the source site and the generated site offline. Visit [the Pages preview](http://127.0.0.1:8001/TANAPA-NATIONAL-PARKS/), follow a park link, refresh the nested page and return home. Stop the server with Ctrl+C.

## Submit a pull request

Review `git status --short` and `git diff --check`. Include only your intended changes and keep generated publishing files out of `main`. Target `main`, explain the change, link sources and report which checks passed. For visual changes, include narrow and wide screenshots and try keyboard navigation and reduced motion.

The [GitHub Actions workflow](.github/workflows/ci.yml) checks pull requests and pushes to `main`. Publishing to GitHub Pages is a separate step.

Contribute only material you have the right to submit. Original code contributions use the [MIT License](LICENSE). State the applicable permissions and attribution for guide text and media in your pull request.

## Publish to GitHub Pages

GitHub Pages serves the root of `gh-pages`. After checking the build on `main`, use a separate worktree to review the generated files.

```sh
git fetch origin gh-pages
git worktree add --detach ../tanapa-pages origin/gh-pages
python3 scripts/build-pages.py ../tanapa-pages
git -C ../tanapa-pages status --short
```

If the publishing worktree already exists, check that it is clean and up to date before rebuilding there. Review the changes and remove obsolete generated files from the publishing worktree. Commit the reviewed changes there and run `git -C ../tanapa-pages push origin HEAD:gh-pages`.

The project path is case-sensitive. After deployment, open [the homepage](https://inoforge.github.io/TANAPA-NATIONAL-PARKS/), select Arusha from the directory and refresh [the Arusha guide](https://inoforge.github.io/TANAPA-NATIONAL-PARKS/parks/arusha/). If the repository name changes, match the prefix in both Python scripts to the new Pages URL, update previews and links, and publish a fresh build.
