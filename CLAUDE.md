# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Hound** - A persistent task tracker with attitude. Sends notifications every 30-90 minutes until tasks are done.

## Tech Stack

- Single `index.html` file containing all HTML, CSS, and JavaScript
- Zero dependencies - vanilla JS only
- PWA-enabled (manifest.json + service worker)
- Web Notifications API for reminders

## Architecture

```
index.html        # Entire app in one file
manifest.json     # PWA manifest (icons, theme, standalone mode)
sw.js             # Service worker for caching + notification click handling
icon-*.png        # PWA installation icons
```

### Key Patterns

- **State**: `tasks` array + `checked` object stored in localStorage
- **Screens**: Two views (`#input-screen`, `#progress-screen`) toggled via CSS classes
- **Notification cycle**: `scheduleNext()` sets random 30-90min timeout, fires `fireNotif()`, recurses
- **B waking hours**: Notifications only fire between 08:00-22:00 local time
- **Messages**: Dynamic based on completed/remaining count via `messages()` function

## Commands

```bash
# Run locally (Python)
python3 -m http.server 8000

# Run locally (Node.js)
npx serve .

# Generate PWA icons (requires ImageMagick)
convert -density 300 -background none icon.svg -resize 192x192 icon-192.png
convert -density 300 -background none icon.svg -resize 512x512 icon-512.png
```

## Design System

- Background: `#0f0f0f` (near-black)
- Text: `#F0EDE8` (off-white)
- Accent: `#E8A020` (amber)
- Font: Barlow Condensed (headers), Barlow (body)
- No rounded corners, no gradients (except icon)
- Single decoration: paw print 🐾

## Extending

- **Capacitor wrapper**: `npm install @capacitor/core @capacitor/cli` then `npx cap init`
- **Native notifications**: Add `@capacitor/push-notifications` and swap browser Notification calls
- **New messages**: Add to `messages()` function in index.html
