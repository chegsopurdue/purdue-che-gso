# Purdue ChE GSO Website

Website for the Chemical Engineering Graduate Student Organization at Purdue University.

Built with **Next.js 16** (static export) + plain CSS Modules. No Tailwind, no heavy dependencies.

---

## Getting Started

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint        # ESLint (eslint-config-next)
npm run build       # production build, outputs static export to out/ and shrinks its photos
```

---

## Annual Update Checklist

This is the list a new board should work through at the start of each academic year. Everything here is a content edit — no component code needs to change. After editing, run `npm run dev` to preview, then commit and push to `main` to deploy (see [Deployment](#deployment)).

1. **Officers** — edit the `officers` array in `data/site.js` (names, roles, emails, advisors, bios, photos). Add new officer photos to `public/images/board/` first, then point each officer's `photo` field at the new file. See [Updating Officers](#updating-officers-data-sitejs).
2. **About page title** — `pages/about.jsx` has a hardcoded board year, `title="2026–2027 GSO Board"`. Update the year range.
3. **Symposium** — edit the `symposium` object in `data/site.js` (ordinal, date, deadline, registration link, cost, contact, schedule, topics). See [Symposium](#symposium-datasitejs). Its photos are listed at the top of `pages/symposium.jsx`.
4. **Activity photos** — drop new event photos into the matching `public/images/<activity>/` folder and add each file name with a short description to the list at the top of that `pages/activities/*.jsx` file. See [Activity galleries](#activity-galleries).
5. **Prospective page** — `pages/prospective.jsx` event descriptions (Block Party, Ice Cream Social, Exam Treats) are evergreen and rarely need edits; only touch them if the events themselves change. Its gallery photos live in `public/images/firstyear/`.
6. **Nav/footer links and socials** — only if the org's activities, Qualtrics form, calendar, meeting minutes folder, or Instagram/LinkedIn URLs change — edit `activities`, `feedbackForm`, `meetingMinutes`, `calendar`, and `social` in `data/site.js`. The menus and footer follow. The general contact email is `gsoEmail`, the GSO's shared inbox, so it stays the same from year to year.

**During the year**, add events to the GSO Google Calendar. The home page picks them up within a day. See [Events](#events-google-calendar).

The footer copyright year (`© {currentYear} ...` in `components/Footer.jsx`) updates itself automatically — nothing to do there.

---

## Pages

| Route                       | File                                  | Purpose                              |
|------------------------------|----------------------------------------|---------------------------------------|
| `/`                          | `pages/index.jsx`                     | Home — photo header, links for each audience, feedback link, upcoming events, activities, symposium, prospective section |
| `/about`                     | `pages/about.jsx`                     | Officer bios, meeting minutes link |
| `/symposium`                 | `pages/symposium.jsx`                 | Symposium info page |
| `/prospective`               | `pages/prospective.jsx`               | Info for prospective students |
| `/activities/safety`         | `pages/activities/safety.jsx`         | Activity sub-page (uses `ActivityLayout` + `Gallery`) |
| `/activities/social`         | `pages/activities/social.jsx`         | Activity sub-page |
| `/activities/co-curricular`  | `pages/activities/co-curricular.jsx`  | Activity sub-page |
| `/activities/sustainability` | `pages/activities/sustainability.jsx` | Activity sub-page |
| `/activities/sports`         | `pages/activities/sports.jsx`         | Activity sub-page |
| `/activities/outreach`       | `pages/activities/outreach.jsx`       | Activity sub-page |

Each activity page follows the same pattern: wrap content in `<ActivityLayout title intro photo>` and pass a photo list to `<Gallery>`.

---

## Photos

Add photos at any size. `npm run build` shrinks the copies in `out/` (see `scripts/optimize-images.mjs`), and the originals in `public/images/` stay as they are.

### Large photos

- **Home page** — `mainPhoto` at the top of `pages/index.jsx`.
- **Symposium band on the home page** — `components/SymposiumBanner.jsx`.
- **Activity cards on the home page** — `photo` and `alt` for each entry in `activities`, in `data/site.js`.
- **Top of each activity page** — the `photo` prop, picked from that page's gallery.

Landscape photos of people work best.

### Activity galleries

Each `pages/activities/*.jsx` file lists its photos at the top, with the folder name first:

```jsx
const gallery = photos('sports', [
  ['basketball.JPEG', 'Six players with basketballs under the hoop'],
])
```

The second value describes the photo. It is not shown on the page. It is the photo's alt text, which screen readers and search engines use, so say what is happening rather than "Photo 1".

---

## Events (Google Calendar)

The home page reads its events from the public GSO Google Calendar when the site is built. Add, change, or delete events in the calendar only. There is no list to edit here.

- The site rebuilds every morning (about 4 to 5 AM in West Lafayette) and on every push to `main`, so a change can take up to a day to show.
- To update sooner: GitHub → **Actions** → **Deploy to GitHub Pages** → **Run workflow**.
- Everything on the calendar appears on the home page, including deadlines. The event title, time, and the first part of the location are shown. Descriptions are not.
- Repeating, all-day, and multi-day events work. Past events drop off by themselves.
- With nothing coming up, the page says so and shows the three most recent events.
- The calendar must stay public. If Google cannot be reached, the build stops with a message and the live site stays as it was.
- GitHub pauses the morning rebuild after 60 days with no commits to the repo, for example over the summer. If that happens, turn it back on from the **Actions** tab.

If the GSO moves to a different Google account, update `calendar` in `data/site.js`. The code that reads the calendar is in `utils/calendar.js`.

---

## Updating Officers (`data/site.js`)

Officer roster, activity descriptions, nav links, footer links, and social links all live in one file:

```
data/site.js
```

- `officers` — array of officer objects (`initials`, `name`, `role`, `email`, `advisor`, `photo`, `bio`). Each officer is its own `const` (e.g. `president`, `vicePresident`) collected into the `officers` array at the bottom of the file — add a new `const` block and add it to that array for a new role, or remove one to drop a role. The About page renders them in the order they appear in this array.
  - `photo` should point at a file in `public/images/board/` via the `prefix` helper, e.g. `` `${prefix}/images/board/dany5.jpeg` ``.
  - `bio` and `advisor` are optional — the About page only renders them if present.
- `activities` — cards shown in the homepage activities grid. `href` should match one of the `pages/activities/*.jsx` routes. The menu and footer read from this list too.
- `navLinks` / `footerLinks` — top nav and footer link structure.
- `social` — contact email (mailto link), Instagram, LinkedIn.

Just update the `officers` array (and add new photos to `public/images/board/`) at the start of each academic year. No need to touch any component files.

---

## Symposium (`data/site.js`)

Edit the `symposium` object each year. The symposium page and the home page both read from it.

- `ordinal`, `date`, `deadline` — dates are `YYYY-MM-DD`.
- `registerUrl`, `cost` — registration link and price.
- `contact` — an officer from the same file, plus their symposium title and phone number. `email` is the GSO's shared inbox (`gsoEmail`).
- `schedule`, `includes`, `topics`, `venue` — page content.

The page changes by itself: a register button until `deadline`, "registration closed" until `date`, then a link to ask about the next symposium. When the next dates are set, update them and the register button comes back.

---

## Deployment

The site is hosted on **GitHub Pages** and auto-deploys on every push to `main`.

### Auto-deploy workflow

Every push to `main` triggers `.github/workflows/deploy.yml`, which:
1. Checks out the repo and installs dependencies (`npm ci`)
2. Runs `npm run lint`
3. Runs `npm run build` → static export to `out/` (via `output: 'export'` in `next.config.js`), then `postbuild` shrinks the photos in `out/`
4. Uploads `out/` as a Pages artifact and deploys it via `actions/deploy-pages`

No manual steps needed after the initial GitHub Pages setup (Settings → Pages → Source: **GitHub Actions**).

### Manual build (local preview only)

```bash
npm run build
```

This generates the `out/` folder locally. Useful for checking the production build before pushing.

### Base path

`next.config.js` sets `basePath`/`assetPrefix` to `/purdue-che-gso` in production, and `utils/prefix.js` exposes the same value (via `NEXT_PUBLIC_BASE_PATH` in `.env.production`) for use in image paths and data files. If the GitHub Pages repo name ever changes, update both `next.config.js` and `.env.production` to match.

### Environment variables

| File                | Variable                  | Value                  |
|---------------------|----------------------------|-------------------------|
| `.env.development`  | `NEXT_PUBLIC_BASE_PATH`    | *(empty)*               |
| `.env.production`   | `NEXT_PUBLIC_BASE_PATH`    | `/purdue-che-gso`       |

No secrets are required. GitHub Pages deployment uses the built-in `GITHUB_TOKEN` via the Actions permissions block in the workflow file.

---

## Project Structure

```
purduechegsoweb/
├── components/
│   ├── Layout.jsx                        ← page title, menu, footer
│   ├── Navbar.jsx / Footer.jsx
│   ├── PageHeader.jsx                    ← top of every page
│   ├── AudiencePaths.jsx                 ← home: links for each audience
│   ├── EventList.jsx                     ← home: events from Google Calendar
│   ├── ActivitiesGrid.jsx                ← home: activity photos
│   ├── SymposiumBanner.jsx               ← home: symposium
│   ├── ProspectiveSection.jsx            ← home: prospective students
│   ├── FeedbackBand.jsx                  ← home: feedback form link
│   ├── ContactCard.jsx                   ← board page: pop-up card with bio
│   ├── MinutesBand.jsx                   ← board page: meeting minutes link
│   ├── FirstYearReps.jsx                 ← first-year rep contacts
│   ├── ActivityLayout.jsx                ← shared layout for /activities/* pages
│   └── Gallery.jsx                       ← photo grid and viewer
├── data/
│   └── site.js                           ← officers, activities, symposium, links
├── pages/
│   ├── _app.jsx
│   ├── _document.jsx                     ← font preconnect/stylesheet links
│   ├── index.jsx                         ← home, set the main photo here
│   ├── about.jsx                         ← officer bios
│   ├── symposium.jsx
│   ├── prospective.jsx
│   └── activities/
│       ├── safety.jsx
│       ├── social.jsx
│       ├── co-curricular.jsx
│       ├── sustainability.jsx
│       ├── sports.jsx
│       └── outreach.jsx
├── public/
│   └── images/                           ← board/, safety/, social/, sports/, etc.
├── styles/
│   ├── globals.css                       ← design tokens (colors, fonts)
│   ├── About.module.css
│   └── Symposium.module.css
├── scripts/
│   └── optimize-images.mjs               ← shrinks photos in out/ after a build
├── utils/
│   ├── calendar.js                       ← reads events from Google Calendar
│   ├── dates.js                          ← date formatting, symposium status
│   ├── photos.js                         ← builds a gallery list
│   └── prefix.js                         ← exposes NEXT_PUBLIC_BASE_PATH for asset paths
└── next.config.js
```