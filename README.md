# Apex Motors

A responsive, frontend-only dealership website demo for a fictional independent
automobile dealership. All vehicle listings, contact details, and perspective
copy are illustrative and do not represent a real business or customer endorsements.

## Run locally

The site has no build step or package dependencies. From the project root, run:

```powershell
py -m http.server 8000
```

Then open <http://localhost:8000>. (If the Python launcher is unavailable, use
`python -m http.server 8000`.) A local HTTP server is recommended instead of
opening the HTML files directly so browser navigation, query-string vehicle
details, and scripts behave consistently.

## Pages and functionality

- `index.html` — homepage and featured demo vehicles.
- `inventory.html` — searchable, condition-filterable, sortable sample inventory.
- `vehicle.html?id=...` — data-driven vehicle details and image gallery.
- `about.html` — fictional business introduction and values.
- `contact.html` — locally validated inquiry form and clearly fictional contact
  details.

Inventory content lives in `data/vehicles.js`; the added 2023 records link to
EPA specifications, and demo prices and mileage are fictional. The 20 New and
20 Pre-owned condition labels are also illustrative demo classifications. A
`REVIEW` comment flags the existing Ridgeline trim label for confirmation. Shared
styles and page behavior are in `css/style.css` and `js/`. There is no backend: inquiry forms do not
send or store submissions. A production launch would need a secure server-side
form/API integration, real inventory and contact details, and dealership review.

Image and typeface licensing notes are in `docs/asset-licenses.md`.

## Share for feedback

For code feedback, share the extracted `apex-motors` folder or the public
repository with a coding assistant. For a visual preview, extract the package,
open a terminal in the project folder, and run the local server command above.
The `localhost` address only works on your computer; share screenshots or use a
hosted preview if someone else needs to open the site in their browser.
