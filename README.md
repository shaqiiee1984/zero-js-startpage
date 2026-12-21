# Zero-JS Startpage — Pure HTML & CSS Static Bookmark Dashboard

A fast, lightweight, privacy-first **static browser startpage and app launcher** built with **100% pure HTML and CSS — strictly zero JavaScript**.

Designed as a clean, modern replacement for bloated browser new-tab pages, **Zero-JS Startpage** gives you instant access to your favorite Work, Productivity, AI, and Social web apps with crisp local SVG icons, responsive tile cards, and **CSS-only category filtering**.

## Why Zero-JS Startpage?

- **Strictly Zero JavaScript** — No scripts, no frameworks, no trackers, no third-party CDNs, and no extension conflicts.
- **Instant Load Time** — Opens in milliseconds from `file://`, `localhost`, lighttpd/nginx, or GitHub Pages.
- **Pure CSS Category Tabs** — Filter between **All Apps**, **Work**, **Productivity**, and **Social** using native HTML radio inputs and CSS `:checked` selectors.
- **Native Links** — Every tile is a standard `<a href="..." target="_blank" rel="noopener noreferrer">` element, supporting middle-click, Ctrl/Cmd+click, right-click menus, and zero popup-blocker issues.
- **Crisp Local SVG Icons** — Brand icons are stored locally in `icons/` so they work reliably offline and never break.
- **Modern Responsive Grid** — Automatically adapts from 1 column on mobile up to 5 columns on wide desktop monitors.

## Quick Start

### Option 1: Open Locally (No Server Needed)
1. Clone or download this repository:
   ```bash
   git clone https://github.com/shaqiiee1984/zero-js-startpage.git
   ```
2. Open `index.html` in any browser and set it as your homepage or new tab page.

### Option 2: Self-Host (lighttpd / nginx / Apache / GitHub Pages)
- Serve the repository root directly (`index.html` and `index.lighttpd.html` are both included).
- Or enable **GitHub Pages** in your repository settings (`Settings → Pages → Deploy from branch → main`).

## Customizing Tiles

All tiles live directly in `index.html` as static HTML anchor elements. To add a new tile:

1. Drop an `.svg` icon into the `icons/` folder.
2. Add a tile block inside `.tiles-grid` in `index.html`:
   ```html
   <a class="tile theme-blue" href="https://example.com" target="_blank" rel="noopener noreferrer" data-category="work">
       <div class="tile-header">
           <div class="tile-icon"><img src="icons/example.svg" alt="Example icon" class="tile-icon-img"></div>
           <div class="tile-meta">
               <div class="tile-title">Example</div>
               <div class="tile-category">work</div>
           </div>
       </div>
       <div class="tile-footer">
           <span class="tile-domain">example.com</span>
           <span class="tile-open-badge" aria-hidden="true">&#8599;</span>
       </div>
   </a>
   ```
3. Available color themes in `style.css`: `theme-blue`, `theme-purple`, `theme-green`, `theme-orange`, `theme-teal`, `theme-indigo`, `theme-rose`, `theme-red`, `theme-slate`, `theme-amber`, `theme-cyan`.

## Project Structure

```text
.
├── index.html            # Main static startpage (zero JavaScript)
├── index.lighttpd.html   # Mirror for lighttpd servers
├── style.css             # Pure CSS layout, themes, and CSS-only filters
└── icons/                # Local brand SVG icons
```

## License

MIT — free to fork, customize, and self-host.
