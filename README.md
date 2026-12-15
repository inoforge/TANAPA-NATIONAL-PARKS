# Tanzania National Parks

**[Visit the live website ↗](https://tanzania-parks-wildlife.the-coolking.chatgpt.site/)**

Explore Tanzania’s 21 national parks through photography, an interactive map and a narrated elephant story. Each park guide covers wildlife, attractions, activities, accommodation and how to get there.

[![Elephant among acacias in the savanna. Open the Tanzania National Parks website.](dist/assets/savanna.jpg)](https://tanzania-parks-wildlife.the-coolking.chatgpt.site/)

## Explore the guide

[Find a park](https://tanzania-parks-wildlife.the-coolking.chatgpt.site/#parks) · [Meet the wildlife](https://tanzania-parks-wildlife.the-coolking.chatgpt.site/#wildlife) · [Listen to the elephant story](https://tanzania-parks-wildlife.the-coolking.chatgpt.site/elephant/) · [Plan a visit](https://tanzania-parks-wildlife.the-coolking.chatgpt.site/#visit)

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

ChatGPT Sites hosts the live website. Changes pushed to GitHub require a separate deployment to update the live site.

## Sources and credits

This is an independent design concept. For current fees, permits and visitor guidance, see [Tanzania National Parks](https://www.tanzaniaparks.go.tz/). Open **Photo credits** in the footer of the homepage or a park guide for image sources, licences and details about illustrative photography.
