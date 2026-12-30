# Henry Brooks Remodeling and Design: website notes

Live site: https://hbbremodeling.com

Plain HTML, CSS and JavaScript. Nothing to install or build. GitHub Pages puts up whatever is on `main`, usually within a minute or two.

**This file is public.** Never put anything private in it: no names of other people, no plans, no personal email.

## Putting changes live

Henry runs these himself, one at a time:

```
git pull
git add .
git commit -m "What changed"
git push
```

For Claude: give Henry the commands, don't commit or push for him. After he pushes, check that the live site matches.

## Where things are

| File | What it is |
|---|---|
| `index.html` | Homepage: headline, intro, services, estimate form |
| `work.html` | Our Work page. The projects themselves are in `script.js` |
| `about.html` | About Henry |
| `404.html` | "Page not found" page |
| `script.js` | The project list (`PROJECTS`, near the top), photo viewer, menu and form |
| `style.css` | Colors, fonts and layout. The colors are at the top |
| `gallery.html`, `best-shots.html`, `videos.html` | Old addresses that forward to Our Work. Keep them |

The menu and footer are repeated on all four main pages, so change them in every one.

## Adding photos or a project

1. Put before and after photos in `images/before-after/project-name/`, named `before1.jpg` and `after1.jpg`, `before2.jpg` and `after2.jpg`, and so on. The numbers have to match.
2. Put photos that are only "after" in `images/best-shots/project-name/`.
3. Shrink each photo to about 1800 pixels wide and remove its location data. Phone photos can include the home's GPS location.
4. Make a small copy, 1000 pixels at the longest side, in the same folder under `images/thumbs/`. It always ends in `.jpg`.
5. Add the photos to `PROJECTS` in `script.js`. The notes above the list explain each part.
6. Videos go in `Videos/`: an `.mp4`, plus a `.jpg` with the same name for the preview picture.

If `style.css` or `script.js` changed since the last push, raise the number in `?v=12` on all four main pages. Otherwise visitors may keep seeing the old version.

## Wording

- Simple, friendly and short. Henry talks as "I".
- Work on wording together. Offer a few options and wait for his pick before changing the page.
- When he asks for a small change, make just that change.
- The area is "Chicagoland", or "Chicagoland, out to DeKalb and Sycamore". Don't list towns.
- Say "tradespeople" and "mock-ups".
- Only say things Henry has confirmed. Never make up reviews, numbers or project details.

## Photos

- Keep before and after pairs together. Ask Henry before taking one off the site.
- One photo of Henry per page, with nobody else in it: dark blue suit on the homepage, black suit on About.
- No suit collages, cutouts or color bars.

## Don't touch

- `originals/` holds full-size photos and videos. They are only on Henry's computer, not on GitHub, and may be the only copies. Never delete or change them.
- `CNAME` connects the site to hbbremodeling.com.

## Before saying it's done

- Look at the page at computer size and phone size (390 and 320 pixels wide).
- Check for broken photos and for anything running off the side of the screen.
- Don't send real test requests through the estimate form without asking. The free plan has a monthly limit.
