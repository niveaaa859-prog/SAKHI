## Detailed README

**Overview:**

SAKHI is a small static web project aimed at helping handmade sellers with quick branding and toolkit resources. It uses a slider interface to present onboarding, registration, a digital toolkit, and a premium offer.

## Structure

- `index.html` — Main single-page slider layout with four slides: Home, Register, Digital Toolkit, Premium.
- `style.css` — Styling and full-screen slider layout.
- `script.js` — Slide navigation, Brand Name Generator, simple `localStorage` save helper, image preview, and a file download helper.
- `images/` — Background images referenced by the slides. Ensure these files exist: `adc.jpg`, `ggh.jpg`, `rabits.jpg`, `nnn.jpg`.
- `toolkit/` — Subfolders for downloadable assets (social, business, packaging). Note: UI buttons reference `toolkits/...` paths; confirm the folder name matches (`toolkit` vs `toolkits`).

## Notable points & recommendations

- The UI disables page scrolling (`overflow: hidden`) and uses a slider width of `400vw` to display 4 slides. This works on desktop; test on mobile viewports and smaller screens.
- `script.js` includes functions that reference form element IDs (`name`, `contact`, `address`, `email`, `product`, `productImage`, `imagePreview`, `formMessage`) that are not present in the current `index.html`. Either add the corresponding form inputs or remove/update those functions.
- Download buttons call `downloadFile('toolkits/...')` while the workspace folder is `toolkit/`. Fix the mismatch by renaming the folder to `toolkits/` or updating the paths in `index.html` to `toolkit/...`.
- Improve file downloads by using anchor tags with `download` or by serving the app via a local static server for consistent behavior across browsers.
- Add input validation and sanitize data before saving to `localStorage`.

## How to run locally

1. Open `index.html` in a modern browser (Chrome, Edge, Firefox).
2. To test downloads reliably, serve the directory with a simple static server (recommended). Examples:

```powershell
# from project root
npx http-server -c-1 .
```

or

```powershell
python -m http.server 8000
```

Then open the served address in your browser (default ports vary: `8080` for `http-server`, `8000` for Python).

## Suggested next improvements

- Fix the `toolkit` vs `toolkits` path mismatch.
- Add or update the registration form to match `script.js` or remove unused functions.
- Improve accessibility (keyboard navigation, ARIA attributes, focus management).
- Replace `downloadFile` with semantic anchor downloads and error handling.
- Add a `LICENSE` and a `CONTRIBUTING.md` if you plan to accept contributions.
- Add linting: `eslint` for JS, `stylelint` for CSS, and `htmlhint` for markup.

## License

Add a license file (for example, `LICENSE` with the MIT license) if you intend to publish this project.
