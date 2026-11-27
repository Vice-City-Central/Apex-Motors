# Apex Motors

A responsive dealership website portfolio demo for a fictional independent
automobile dealership. Sample listings and contact details are illustrative;
perspective copy is not a real customer or dealer endorsement.

## Run the public website locally

Install Node.js 26 or newer. From the project root, run:

```sh
npm start
```

Then open <http://localhost:8000>. The server uses Node's built-in HTTP, crypto,
and SQLite modules; there are no third-party runtime dependencies. The first
run initializes `data/apex.sqlite` from the sample inventory.

## Set up the private dealer dashboard

Before using the dashboard, create its first owner account from a local
terminal:

```sh
npm run setup:admin
```

Follow the prompts to set an email and a unique password. The password is
entered without echo and stored only as a salted scrypt hash. Do not reuse a
personal password. Open <http://localhost:8000/admin.html> and sign in.

The dashboard can add, edit, and archive vehicles and review inquiries saved in
the local SQLite database. An archive hides a vehicle from shoppers but keeps
its record. Customer inquiries are stored in that database and are visible only
to an authenticated dashboard user; **they are not emailed or sent to a CRM**.
Use fictional contact details while testing.

## Inventory and inquiry behavior

- `data/vehicles.json` is the seed data for a new local database. After seeding,
  SQLite is the local server's source of truth and dashboard edits persist
  across restarts.
- Customer forms validate on the server, apply an in-memory rate limit, and
  save to the private inquiry inbox. Form submissions do not claim delivery to
  email or a CRM.
- The hosted GitHub Pages site is a static portfolio preview. It can show the
  sample inventory but cannot run Node, store submissions, or use the dashboard
  until the API is deployed to a separate Node host and the site is configured
  to use that API.
- SQLite is suitable for this single-instance demo, not a multi-instance
  dealership production deployment. Add a managed database, backups, TLS,
  monitoring, email/CRM integration, and a production privacy/retention policy
  before launch. The in-memory rate limiter is also intended for this
  single-process demo; production rate limits should be enforced at the host or
  backed by shared storage.

## Pages and functionality

- `index.html` — homepage and featured demo vehicles.
- `inventory.html` — searchable, condition-filterable, sortable sample inventory.
- `vehicle.html?id=...` — data-driven vehicle details and image gallery.
- `about.html` — fictional business introduction and values.
- `contact.html` — inquiry form and clearly fictional contact details.
- `admin.html` — authenticated local owner dashboard for vehicles and leads.
- `dealer.html` — dealership-owner product and capability overview.
- `server.mjs` — same-origin API, security controls, and SQLite persistence.

The seed inventory is in `data/vehicles.json` and contains 40 illustrative records. Demo prices, mileage, condition
labels, and contact details are not current real-world stock. Verify every
vehicle's specifications, condition, images, and price before using real
inventory. The owner-only review note flags the existing Ridgeline trim label
for confirmation. Shared styles and page behavior are in `css/style.css` and `js/`.

Image and typeface licensing notes are in `docs/asset-licenses.md`.

## Backend hosting notes

The local server binds to `127.0.0.1`. A trusted deployment host will need
`HOST=0.0.0.0`, a persistent writable database volume, and HTTPS. If a trusted
TLS reverse proxy terminates HTTPS, set `APEX_TRUST_PROXY=1` only when that
proxy overwrites `X-Forwarded-Proto` and `X-Forwarded-Host` itself. Do not expose
the local SQLite database or trust client-supplied forwarding headers.

## Share for feedback

For code feedback, share the project folder or public repository with a coding
assistant. For visual feedback, share screenshots or the hosted static preview.
The `localhost` address works only on your computer.
