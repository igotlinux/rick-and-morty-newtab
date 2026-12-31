# Rick and Morty — Interdimensional Chrome New Tab Dashboard

A production-ready Chrome Extension (Manifest V3) that replaces Chrome's default New Tab page with an interactive Rick and Morty interdimensional portal console built in vanilla HTML5, CSS3, and JavaScript.

![Rick and Morty Interdimensional New Tab Dashboard](assets/image.png)

## Features

- **Interdimensional Space Backdrop**: Dark sci-fi nebula (`#07120F`), drifting galaxy layer, floating planets, lightweight GPU-composited starfield particles, and portal-green (`#97FF4A`) glassmorphism UI.
- **Animated Portal Hero**: Rotating multi-ring CSS & vortex portal behind transparent Rick and Morty artwork, personalized time-of-day greeting, `WUBBA LUBBA DUB DUB!` headline, and dynamic dimension subtitle.
- **Live Clock & Stardate**: Real-time digital clock (12h/24h + seconds toggle) and formatted date in the top navigation bar.
- **Google Search Bar**: Functional Google search (with optional DuckDuckGo and Bing switching in Settings), neon focus glow, clear button, and global `/` keyboard shortcut to focus instantly.
- **Customizable Portal Bookmarks**: Preloaded with YouTube, Gmail, College MIS, ChatGPT, GitHub, and Spotify — plus full **Add, Edit, and Delete** modal controls persisted via `chrome.storage.local` with automatic site icons and neon monogram fallbacks.
- **Interdimensional Travel Console**:
  - **Random Dimension Generator**: Warps between canon dimensions (`C-137`, `35-C`, `C-500A`, `J19ζ7`, `D-99`, `K-83`, etc.) and procedural coordinates with portal warp animations, shifting galaxy nebulae, and an option to randomize dimensions on every new tab.
  - **Multiverse Quotes**: Random Rick and Morty quotes with next-quote cycling and one-click clipboard copy.
  - **Interdimensional Cable**: Random episode recommendations with episode code, synopsis, and quick Google details link.
  - **Atmospheric Scan (Weather)**: Optional live local weather via Open-Meteo (city lookup or GPS location, persisted locally, no API key needed).
- **Portal Calibration (Settings Drawer)**: Customize traveler display name, portal fluid color theme (C-137 Green, Citadel Cyan, Gold Portal, Nebula Rose), clock format, search engine, background style (presets, custom URL, or local image upload), and reduced-motion accessibility.
- **Manifest V3 & Accessibility Ready**: Zero inline scripts, semantic HTML, keyboard navigation, `prefers-reduced-motion` support, and graceful image fallbacks.

## Project Structure

```text
rick-and-morty/
├── manifest.json
├── index.html
├── css/
│   ├── style.css
│   └── animations.css
├── js/
│   ├── app.js
│   ├── clock.js
│   ├── search.js
│   ├── shortcuts.js
│   └── quotes.js
├── assets/
│   ├── background.jpg
│   ├── portal.png
│   ├── rick.png
│   ├── morty.png
│   ├── favicon.png
│   └── image.png
└── README.md
```

## Installation in Google Chrome

1. Open Google Chrome and navigate to `chrome://extensions`.
2. Toggle **Developer mode** ON in the top-right corner.
3. Click **Load unpacked**.
4. Select this project folder (`rick-and-morty`).
5. Open a **New Tab** (`Cmd+T` / `Ctrl+T`) — your Rick and Morty Interdimensional Dashboard will load immediately.

> **Tip:** To update your College MIS link, hover over the **College MIS** shortcut card and click the pencil (Edit) icon to enter your institution's exact portal URL.

## Keyboard Shortcuts

- `/` — Focus the search bar from anywhere on the dashboard.
- `Esc` — Clear/blur search or close any open modal/settings drawer.
