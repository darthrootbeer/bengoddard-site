# bengoddard.me

Source for Ben Goddard's personal site. Built with [Astro](https://astro.build).

- `src/styles/tokens.css`: every color, font, size and spacing value (dark by default, light follows the device).
- `src/styles/site.css`: page frame and components, using only the values above.
- `src/layouts/Base.astro`: shared header, footer and skip link.
- `src/content/work/`: one Markdown file per work story.

Run locally: `npm install`, then `npm run dev`. Build: `npm run build`.
