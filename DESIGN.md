---
name: YMT Auto Repair
description: A light, low-friction talyer site built from the YMT logo's red, black and white, with a three-tap booking ticket as the hero.
---

# Design: YMT Auto Repair (concept demo)

## Principle
A familiar talyer layout, built so booking, calling and finding the shop take as few taps as possible (Jam's rule for client sites). The hero is a booking ticket, not a photo banner.

## Colour (60 / 30 / 10)
| Role | Token | Value | Use |
|---|---|---|---|
| 60 page | `--bg` | `#f4f4f3` | Page background |
| 60 band | `--band` | `#ebebe9` | Alternating section (location) |
| 60 surface | `--surface` | `#ffffff` | Raised cards, header, booking ticket |
| 30 graphite | `--ink` | `#141517` | Dashboard bands (services, closing call), selected chips, step numbers |
| 30 raised | `--ink-2` | `#1e2023` | Cards on graphite |
| 10 action | `--accent` | `#d3121b` | Logo red. **Only on pressable things:** buttons, the dock's Book button, focus rings, arrows inside links |
| meaning | `--amber` | `#f5a524` | Warning-light glyphs on graphite only |
| meaning | `--ok` | `#138a46` | "Open now" dot only |

Text uses 3 levels: `--t1` 100%, `--t2` 74%, `--t3` 64% (headings' quiet part). All are checked at AA or better.

## Type
- Headings: **Schibsted Grotesk** 700–800, tracking -0.03em to -0.01em.
- Body: **Figtree** 400–600, 16–17px, line height 1.6.
- Both are self-hosted in `assets/fonts/`.
- Two-tone headings: the heading is `--t3`, and one phrase is `--t1` (`.em`).

## Components
- **Header:** white, sticky, with the full YMT logo (transparent PNG) + "Auto Repair / Lucena City". Desktop: nav + red phone button. Phone: logo, red Call, round menu button.
- **Booking ticket (`.ticket`):** white card with `--lift-hi`, dashed dividers, numbered steps. Chips are 44px pills; a selected chip turns graphite with a white tick. The primary action is "Send booking by text" (an `sms:` link with the message pre-written). Secondary: Messenger (the message is copied to the clipboard first) and Call. At least one problem is required.
- **Dashboard band (`.dash`):** graphite section. Two feature cards (photo, lamp + title row, checklist, "Book" link) and four lamp rows. Each "Book" button ticks the matching problem in the ticket and scrolls to it.
- **Lamp (`.lamp`):** a 48px dark tile with an amber dashboard glyph drawn in one 1.75 stroke set. Signature motion: when the band enters view, the lamps flash bright together, like an ignition self-test, then settle.
- **Cards:** 16px radius, shadow only (no border), lift 4px on hover.
- **Phone dock (`.dock`):** fixed bottom bar under 860px: Call / **Book** (red) / Directions.
- **Patterns from the site-kit:** chevron to arrow, skeleton shimmer on images and the map, the heading slide-in, and FAQ `details` with a plus that becomes a minus.

## Spacing and shape
A 4px scale (`--s-1` … `--s-24`). Sections are 80–128px tall. Radius: cards 16px, ticket 20px, inputs 10px, pills for chips and buttons.

## Don'ts
No red for information or decoration. No amber outside the graphite bands. No photo behind the hero text. No invented prices, reviews or numbers. No 2021 estimate prices.
