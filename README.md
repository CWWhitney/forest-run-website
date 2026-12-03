# Forest Run website

Source for [forestrun.org](https://forestrun.org): the icosahedron build, the sauna (a contact path, no storefront) and Forest Run, the non-profit for fitness and wellness, in Camden, Maine. Hugo site, built by Netlify (`hugo --gc --minify`).

- Setup: `git submodule update --init` (theme), then `hugo server`.
- Pages are Markdown in `content/`: `build/` (journal, drawings, photos), `sauna.md`, `forest-run.md`, `contact.md`. Navigation is in `config.toml`.
- Owner placeholders: wrapped in `{{< todo >}}...{{< /todo >}}`. They are hidden on the live site; set `showTodo = true` in `config.toml` to see them.

## Photos
Put web-sized photos (about 1400px, from `scripts/process-photos.py`) in `assets/images/<collection>/`. Keep originals outside the repo. Hugo makes responsive WebP sizes at build time.

- Single: `{{< img src="house/file.jpg" alt="..." caption="..." >}}`
- Gallery: `{{< gallery dir="house" >}}` with one `file.jpg | alt text | caption` per line (`class="contain"` for drawings).
- Click opens a lightbox; images are lazy-loaded.

## Video
Never commit video. Host on YouTube or Vimeo and use `{{< video id="VIDEOID" title="..." poster="house/poster.jpg" >}}` (`provider="vimeo"` for Vimeo). The embed loads only when clicked.

The "how we built this" story video on The Build page is driven by `buildVideo` in `config.toml` (a YouTube ID or URL, e.g. an unlisted upload). While it is empty nothing is shown. Its poster is `assets/images/story-poster.jpg`.

## Forms
Netlify forms: `contact`, `sauna-enquiry`, `forest-run-updates` (shortcode `form`).
