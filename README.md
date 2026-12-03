# AREC | Alliance for Robotics Education and Competition

Static site for the AREC robotics competition, which runs free classes in
Alberta and British Columbia. It is deployed to GitHub Pages by
`.github/workflows/static.yml`. Push to `main` and it goes live.

There is no build step, no framework and no external fonts. A small
`assets/js/site.js` handles the staff-links waffle menu. Edit a file, push,
done.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Home. What AREC is, the competition at a glance, classes, how to start |
| `league.html` | The competition. Who can enter, how a season works, events, dates, cost |
| `classes.html` | The free classes and workshops in Alberta and BC, and how to sign up |
| `robot.html` | The WiFi rule, the size/weight/power limits, what parts you can use |
| `register.html` | Registration steps, what to have ready, common questions |
| `volunteer.html` | Ways to help, how to start, what to expect |
| `assets/css/styles.css` | The whole stylesheet |
| `assets/js/site.js` | Small script for the staff-links waffle menu |
| `assets/game-element.stl` | The game piece model, linked from the competition page |

## Editing

- Every page carries its own copy of the header and footer. If you change the
  nav, the brand, the staff waffle links or the footer links, change all six
  pages.
- Keep the copy plain and specific. Short sentences, real numbers, no startup
  vocabulary. Say "robot", not "platform".
- The layout is one column. Use `.shell` for the page width, `.box` or `.note`
  for a callout, and plain tables for the details. Keep JavaScript to the
  small site script.

## Things to check before publishing

The class city lists and the season dates are placeholders. Update them when
they are confirmed:

- Class cities: Edmonton, Calgary, Red Deer, Lethbridge, Vancouver, Surrey,
  Victoria and Kelowna. Edit the "Where the classes run" table on
  `classes.html`, and the matching line on `index.html`.
- Season dates: `league.html` says registration is open now, the rulebook is
  out December 1, 2026, and events run January to April 2027. Update that table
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
enter" and "Events") and `register.html` (steps, table and FAQ). Update those
together.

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

`logo.png` is the brand mark in the header. The favicons are in `assets/`.
`refdocs/` holds the old design files and is not used by the site.
