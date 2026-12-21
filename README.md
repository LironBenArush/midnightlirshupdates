# Midnight Lirsh - news

The posts for **midnightlirsh.com/news/**. The site reads this repo live from GitHub
(`raw.githubusercontent.com`), so a push here shows up on the site in about 5 minutes,
**with no Netlify deploy**.

**This repo is public.** Anything pushed here can be read by anyone, even before its date.
Keep secret announcements on your own computer until they're ready.

## Add a post

1. Create `posts/<game>-<yyyy-mm-dd>.md` (file name = the URL: `midnightlirsh.com/news/<file name>/`).
   Two posts for the same game on the same day: add a word, e.g. `kablob-2026-12-24-steam-fest`.
2. Start it with front matter:

   ```
   ---
   title: Kablob! Devlog
   date: 2026-12-24
   game: kablob
   type: devlog
   summary: One or two sentences for the card and for Google.
   cover: images/kablob-2026-12-24.webp
   ---

   The text, in Markdown. ## for headings, - for lists, **bold**, [links](https://...).
   ![alt text](images/some-screenshot.webp)

   https://www.youtube.com/watch?v=XXXXXXXXXXX
   ```

   - `game`: an `id` from `games.json` (kablob, after-state, slime-unchained, studio).
   - `type`: an `id` from `games.json` (devlog, announcement, update, event).
   - `cover`: optional. `images/...` = a file in this repo, `/assets/...` = a file on the website.
   - `draft: true`: keeps the post off the site (but it's still public on GitHub once pushed).
   - A `date` in the future = scheduled: the site shows it from that day (UTC) on.
   - A YouTube link alone on its own line becomes an embedded video.
3. Images go in `images/`, as WebP, at most ~1600px wide.
4. Run `node tools/build-index.mjs`. It checks the posts and rewrites `index.json`, which is the list the site reads.
5. Commit and push.

Preview a post before it's listed (draft or future date): `midnightlirsh.com/news/<file name>/?preview`.

## New game or type

Add it to `games.json` (`id`, `name`; `page` and `theme` if the game has a page on the site;
`links` = the buttons under its posts), run the build script, push. The filters on the site
only show games and types that have at least one post.

## Copy rules

English only. Short hyphen "-" only, never long dashes (the build script checks). Dates, not devlog numbers.
