# Site critique, December 23, 2026

Score: 15/28 (acceptable). Heuristics 7, 9 and 10 were not scored: the site has no forms, errors or expert workflows.
Checked: home, about, symposium, prospective and social pages, at 1440px and 390px wide.

P1 = fix before anything else, P2 = next pass, P3 = polish.

| ID | P | H | Where | What | Fix |
|---|---|---|---|---|---|
| F1 | P1 | 1, 5 | `pages/symposium.jsx` | Still asks companies to sign up by August 14, 2026 for an event that has passed | Add an "after the event" state; move yearly details to `data/site.js` |
| F2 | P1 | 8 | `styles/globals.css` and most modules | Gold text on white is 2.2:1 and white on gold is 2.2:1. AA needs 4.5:1, or 3:1 for large text | Black text on white or gold; use gold as a fill, or as text on black only |
| F3 | P1 | 6 | `components/Navbar.jsx`, phone | The menu has no calendar link; the calendar sits about 3,600px down the home page | Calendar button first in the menu; events directly under the hero |
| F4 | P1 | 1, 6 | `components/CalendarEmbed.jsx`, phone | The month grid cuts event names ("10am ("). In quiet months it is simply empty | A dated event list with a clear empty state |
| F5 | P1 | 4 | `components/Gallery.jsx` | Photos are clickable `div`s: no keyboard access, no Escape, and alt text is "Photo 1" | Buttons, a `dialog`, and a real description for each photo |
| F6 | P2 | 4 | `components/Navbar.jsx`, desktop | Activities opens on mouse hover only; keyboard users cannot open it | A button with `aria-expanded` |
| F7 | P2 | 3 | `components/Navbar.jsx`, phone | Menu ignores Escape and does not announce open or closed | `aria-expanded`, Escape, focus return |
| F8 | P2 | 5 | `components/CalendarEmbed.jsx` | "Add to Google Calendar" opens the same page as "Open in Google Calendar" | One subscribe link and one honestly named Google link |
| F9 | P2 | 8 | `public/images` | Photos ship at full size: 46 MB for the social page, 18 MB for outreach. One photo is 16.8 MB | Resize to about 1600px before adding, or at build time |
| F10 | P2 | 6 | Phone, all pages | Tap targets are small: footer links 19px, social icons 30px, menu button 30x24px | At least 44px |
| F11 | P2 | 8 | About, symposium, prospective | Bios are 12px; emails, advisors and schedule times are 11px | 16px body, 15px minimum |
| F12 | P2 | 8 | About, phone | Thirteen stacked cards make an 8,475px page | Compact rows with expandable bios |
| F13 | P2 | 8 | Home | No people in any photo; the page is icon cards. Hero gives no next step | Real event photos; one path for each audience |
| F14 | P2 | 4 | `components/SymposiumBanner.jsx`, symposium page | The registration link is the third bullet in the middle card | A register button at the top |
| F15 | P2 | 2 | Home, prospective section | First-year reps are named with no way to contact them | Faces and email links |
| F16 | P3 | 4 | Home, phone | Section links wrap to three lines beside the heading | Put them below the heading |
| F17 | P3 | 4 | Navbar and footer | The wide logo is squeezed into a 36px square, so it shows about 16px tall | Show it at its real proportions |
| F18 | P3 | 1 | Navbar | The current page is not marked | `aria-current` and an underline |
| F19 | P3 | 2 | `data/site.js` | Typos: "Coffe", "undergradate", "undergaduate", "optimiztion", "Rekalitis" (elsewhere "Reklaitis") | Correct them |
| F20 | P3 | 4 | `pages/_document.jsx` | Weights 600 and 700 are used but not loaded, so the browser fakes the bold | Load DM Sans 600 |
| F21 | P3 | 4 | Symposium and about | Phin is "Industry Liaison Head" on one page and "Vice President" on the other | List both roles, or pick one |
| F22 | P3 | 8 | Cards on all pages | Emoji icons and gold edge bars make every section look alike | Photos and plain rules |

The design detector agreed on F2, F11 and F22. It missed F1, F3 to F9 and F12 to F15, which came from using the pages.
