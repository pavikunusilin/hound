# HOUND

**It won't let you forget.**

A persistent task tracker that sends you attitude-filled notifications until your list is done.

## Features

- Add tasks with a single input
- Lock your list and unleash Hound
- Receives notifications every 30-90 minutes (randomized) between 8am-10pm
- Dynamic messages based on your progress
- Check off tasks as you complete them
- Progress bar tracking
- All tasks done = Hound is satisfied (and stops)
- Works offline via service worker
- Installable as a PWA on Android/iOS

## Quick Start

Open `index.html` in a browser. For PWA features, serve over HTTPS or localhost:

```bash
# Simple local server
python3 -m http.server 8000

# Or with Node.js
npx serve .
```

## Tech Stack

- Single `index.html` file
- Vanilla JavaScript, zero dependencies
- Web Notifications API
- Service Worker for offline support
- PWA manifest for installability

## Project Structure

```
hound/
  index.html        # Main app (HTML + CSS + JS)
  manifest.json     # PWA manifest
  sw.js             # Service worker
  icon-192.png      # PWA icon
  icon-512.png      # PWA icon
  icon.svg          # Source icon
```
