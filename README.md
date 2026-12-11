# AREC | Alliance for Robotics Education and Competition

Static site for the AREC robotics competition, which runs free classes in
Alberta and British Columbia. It is deployed to GitHub Pages by
`.github/workflows/static.yml`. Push to `main` and it goes live.

There is no build step, no framework and no external fonts. A small
`assets/js/site.js` handles the staff-links waffle menu, and
`assets/js/consent.js` handles the cookie notice, Microsoft Clarity and ad
loading. Edit a file, push, done.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Home. What AREC is, the competition at a glance, classes, how to start |
| `league.html` | The competition. Who can enter, how a season works, events, dates, cost |
| `classes.html` | The free classes and workshops in Alberta and BC, and how to sign up |
| `robot.html` | The WiFi rule, the size/weight/power limits, what parts you can use |
| `register.html` | Registration steps, what to have ready, common questions |
| `faq.html` | Common questions about cost, age, teams, mentors, robots, classes, events and sponsorship |
| `volunteer.html` | Ways to help, how to start, what to expect |
| `privacy.html` | What the site does with data, analytics, cookies, ads, accounts and hosting |
| `404.html` | Page not found, with links to the main pages |
| `sitemap.xml` | Page list for search engines |
| `robots.txt` | Crawler rules and the sitemap location |
| `assets/css/styles.css` | The whole stylesheet |
| `assets/css/consent.css` | Cookie notice styles, kept separate from the main stylesheet |
| `assets/js/site.js` | Small script for the staff-links waffle menu |
| `assets/js/consent.js` | Cookie notice, consent storage, Clarity loader and ad loader |
| `assets/social-card.png` | 1200 by 630 social preview image |
| `assets/game-element.stl` | The game piece model, linked from the competition page |

`nfc.html` is a standalone tool page. It is not part of the main navigation or
the sitemap.

## Editing

- Every page carries its own copy of the header and footer. If you change the
  nav, the brand, the staff waffle links or the footer links, change all main
  pages and `404.html`.
- Keep the copy plain and specific. Short sentences, real numbers, no startup
  vocabulary. Say "robot", not "platform".
- Do not use em dashes. Use a hyphen, a comma or a new sentence.
- Do not promise a personal reply or that a person answers every message.
  State what to do and where to go.
- The layout is one column. Use `.shell` for the page width, `.box` or `.note`
  for a callout, and plain tables for the details. Keep JavaScript to the
  small site and consent scripts.
- Every page includes `assets/css/consent.css` and `assets/js/consent.js`.
  Add both to any new page. Use `/assets/...` paths in `404.html`.

## SEO, social and search

The main pages have a canonical URL, Open Graph tags, Twitter card tags and a
1200 by 630 image at `assets/social-card.png`. The home page also carries
Organization JSON-LD, and `faq.html` carries FAQPage JSON-LD. The favicons and
`theme-color` tags cover light and dark browser chrome.

`robots.txt` points to `sitemap.xml`. When a page is added, add it to the
sitemap and add the same header and footer block. `404.html` is served by
GitHub Pages automatically and is marked `noindex`. It uses root-relative
paths such as `/assets/css/styles.css` because GitHub Pages serves it at the
missing URL. Keep those paths absolute.

## Dark mode and print

The stylesheet uses CSS variables. `@media (prefers-color-scheme: dark)` swaps
the neutrals and lifts the red for contrast. The consent notice follows the
same preference. Print styles hide the header, the waffle, the ad and the
consent notice, flatten shadows, print external link URLs, and force FAQ
answers to show. Use the same variables for new components so both modes keep
working.

## Sponsors

`league.html` has a sponsor section with Community, Event and Season cards.
Change the card copy when the tiers are final, and add confirmed logos inside
the cards. The sponsor CTA points to `join@arecrobotics.com` and the public HCB
donation page.

## Privacy, cookies and ads

`privacy.html` explains data handling, Microsoft Clarity, local storage, the
AdFoc.us frame and accounts. The site does not set its own cookies. The consent
notice is injected by `assets/js/consent.js` and styled by
`assets/css/consent.css`. It appears on every page, including `nfc.html` and
`404.html`.

The notice stores the choice in `localStorage` under `arec-cookie-choice` with
`accepted` or `declined`.

- Accept: load Microsoft Clarity tag `zrailhvehg` and fill any ad frame from
  its `data-cookie-src`.
- Decline: load neither Clarity nor the ad frame. No analytics or ad request
  starts on page load. The ad box also has a plain link that works without the
  frame.
- Change choice: `privacy.html#cookies` has a `data-cookie-settings` link. It
  reopens the notice. Declining after accepting reloads the page so the
  already-loaded tracking stops.

Do not add a Clarity snippet, preconnect or preload to the HTML. Keep the
loader in `consent.js` so it only runs after Accept.

The ad frame is labeled, lazy-loaded, sandboxed, hidden on small screens and
links to the privacy page. It uses `data-cookie-src` rather than `src` so the
browser makes no request before consent, and an IntersectionObserver loads it
only when the ad box nears the viewport.

## Things to check before publishing

The class city lists and the season dates are placeholders. Update them when
they are confirmed:

- Class cities: Edmonton, Calgary, Red Deer, Lethbridge, Vancouver, Surrey,
  Victoria and Kelowna. Edit the "Where the classes run" table on
  `classes.html`, and the matching line on `index.html`.
- Season dates: `league.html` says registration is open now, the rulebook is
  out January 1, 2027, and events run January to April 2027. Update that table
  and the "Season" row on `index.html` together.
- Fees: team registration is $40 USD and classes are free. Keep
  `index.html`, `league.html` and `register.html` in step if this changes.

## Teams

- All team members must be 13 or older. 14 or older is recommended.
- Teams have one to six students.
- School and club teams that name their school or club at registration can
  compete without a mentor.
- Independent teams need an adult mentor, 18 or older, registered on the team
  dashboard (`tms.arecrobotics.com`).
- Every team needs a parent or guardian as its adult contact.
- An adult, 18 or older, must be with the team at events. It does not have to
  be the team's mentor.
- A parent or guardian pays the $40 USD team fee and signs any forms. Teams
  where every member is 18 or older can pay and sign for themselves.

This copy appears on `index.html` (the "Who" row), `league.html` ("Who can
enter" and "Events"), `register.html` (steps, table and FAQ) and `faq.html`.
Update those together.

## Robot rules

The rule that shapes every robot: it is driven over WiFi from a laptop or
tablet with the AREC driver app, and no other communication link is allowed.
That includes Bluetooth, radio and any cable used for driving or data.

Any off-the-shelf board with WiFi is allowed. The ESP32 family, or an Arduino
Uno, Nano or Mega with a WiFi shield or module.

| Limit | Value |
| --- | --- |
| Maximum size | 18 inches on any side |
| Maximum weight | 30 pounds, ready to compete |
| Maximum voltage | 12 volts |

## Accounts and links

| What | Where |
| --- | --- |
| Team dashboard | `tms.arecrobotics.com` |
| Account | `auth.albt.qzz.io` |
| Webmail | `mail.arecrobotics.com` |
| Finances | `hcb.hackclub.com/arec` |
| Instagram | `@join.arec` |

Creating a team on the dashboard is the registration. Team registration is
$40 USD. Classes are free.

## Assets

`logo.png` is the brand mark in the header. The favicons and the 1200 by 630
social card are in `assets/`. `refdocs/` holds the old design files and is not
used by the site.
