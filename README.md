# OhMyGrid

> A visual bento grid designer. Design, customize and export production-ready layouts as React TSX or standalone HTML.

OhMyGrid is a browser-only bento grid designer. You draw cells directly on a canvas, choose from seven cell types, apply a full brand system, and export the result as a self-contained React component or a plain HTML file that needs no build step. Layouts, cells and brand tokens are auto-saved to `localStorage`, so nothing leaves your machine.

## Features

### Layout engine

- **Free mode** — drag on the canvas to draw cells at any position and size
- **Template mode** — start from one of 5 built-in templates, or save and reload your own
- **Overlap protection** — every geometry change is validated before it is applied

### Cell types

| Type              | Description                                                     |
| ----------------- | --------------------------------------------------------------- |
| Text Block        | Heading, subheading, body copy with alignment and size controls |
| Image             | Any URL or uploaded file, configurable object-fit and position  |
| Stat Card         | Large metric value with label and directional trend indicator   |
| Feature Card      | Emoji icon + title + description                                |
| Tag Cloud         | Editable pill-tag list                                          |
| Code Snippet      | Monospace code block with language label                        |
| Banner / Logo     | CSS gradient background with optional brand logo overlay        |

### Branding system

- Full color token set (primary, secondary, accent, background, surface, text)
- Typography: font family, base size, type scale ratio
- Border radius scale (sharp / soft / pill)
- Spacing scale (compact / default / relaxed)
- Logo upload (stored as base64)
- Custom Google Fonts URL — paste any `fonts.googleapis.com` link; the family name is auto-detected
- Brand presets — save, name and reload complete brand configurations

### Export and import

- **React TSX** — copy or download a self-contained component with inline styles
- **HTML/CSS** — standalone file with CSS custom properties, no build step needed
- **Import** — drag-and-drop or file-picker import of previously exported `.tsx` or `.html` files, with a live preview (cell count, grid dimensions) before confirming

### Persistence

All state (layout, cells, brand tokens) is auto-saved to `localStorage` and restored on reload.

## Tech stack

- React 19 + TypeScript
- Vite
- TailwindCSS v4 via `@tailwindcss/vite`
- State managed with a single reducer (`useReducer`) and `localStorage` persistence
- OxLint + OxFMT, Husky + Commitlint

## Getting started

Requires [Bun](https://bun.sh).

```bash
bun install
bun dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

| Script              | Description                     |
| ------------------- | ------------------------------- |
| `bun dev`           | Start the Vite dev server       |
| `bun run build`     | Production build to `dist/`     |
| `bun run lint`      | Run OxLint                      |
| `bun run fmt`       | Run OxFMT                       |

## License

Apache-2.0

---

Part of the OhMy suite: OhMyForms, OhMyDocs, OhMyMail, OhMyGrid, OhMyCharts, OhMyGantt. A family of small, focused web tools with a browser-only philosophy.
