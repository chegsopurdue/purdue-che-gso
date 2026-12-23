# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three audiences, confirmed as equally important:

- **Current ChE graduate students** looking for events, the calendar, officers, and the feedback form.
- **Prospective and first-year students** getting a feel for the community and the support on offer.
- **Companies** learning about the annual Graduate Research Symposium and registering for it.

## Product Purpose

The website of the Chemical Engineering Graduate Student Organization (GSO) in Purdue University's Davidson School of Chemical Engineering.

Success means all of the following, with no single one ranked first:

- More students take part in GSO events.
- Visitors see what graduate life in the department is like.
- More companies register for the symposium.
- People quickly find the right contact, date, or link.

## Operating Context

- A new student board takes over each academic year and updates the content, following the checklist in `README.md`.
- Every push to `main` deploys the site to GitHub Pages.
- Events come from an embedded Google Calendar. Feedback goes to a Qualtrics form. Symposium registration happens on an external Purdue Conferences page.

## Capabilities and Constraints

- Next.js static export with CSS Modules; there is no server.
- Content must stay easy for each new board to update without touching design code. Officers, activities, navigation, and social links live in `data/site.js`; symposium details are currently edited in `pages/symposium.jsx`.
- Images and links must work under the production base path (`utils/prefix.js`).

## Brand Commitments

- Keep Purdue branding and the existing GSO logos (`public/images/gsoblackgold.png`, `public/images/gsowhitegold.png`).

## Evidence on Hand

- Real photos of officers, events, and past symposia in `public/images/`.
- Officer roster and activity descriptions in `data/site.js`.
- Use real GSO photos only; no stock or generated images.
- No testimonials, attendance figures, or sponsor list were found in the project. Do not invent them.

## Product Principles

1. Serve students, prospective students, and companies equally; do not let one crowd out the others.
2. Show the real community through its own people and photos.
3. Make contacts, dates, and links quick to find.
4. Keep yearly handover simple: content changes should not require design changes.

## Accessibility & Inclusion

Meet WCAG AA.
