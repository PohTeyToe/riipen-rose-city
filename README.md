# Rose City Distribution Group: Receiving & Intake Exception Workflow

Concept-level static demo built solo as a Riipen application artifact for the Backend Operations System Development project.

> Workflow, screens, and SOP are educated guesses about a generic small-distribution-business operation, not derived from Rose City Distribution Group's internal processes. Not affiliated with Rose City.

## What's in the bundle

Three artifacts in one static deploy:

1. **`index.html`**: receiving workflow flowchart with timing markers and color-coded exception branches.
2. **`exception-entry.html`**: tablet-friendly form for a clerk to log an intake exception.
3. **`sop-receiving-exceptions.html`** + **`SOP.md`**: one-to-two-page SOP in plain warehouse-floor language. Print-friendly stylesheet for save-as-PDF.

Plus:

- **`BRIEF.md`**: one-page concept brief covering problem framing, what's in the bundle, why this shape.
- **`data/shipments.json`**: mock shipment data for the autocomplete on the intake form.

## Stack

- Static HTML, plain CSS, vanilla JS. No framework, no build step.
- [Mermaid.js](https://mermaid.js.org/) loaded from CDN for the flowchart.
- Two stylesheets: `styles.css` (screen) and `print.css` (SOP print/PDF).

Deployable straight to Vercel; no `npm install`, no `npm run build`. Open `index.html` locally to verify.

## File tree

```
rose-city/
  index.html                      Landing + flowchart
  exception-entry.html            Intake form
  sop-receiving-exceptions.html   SOP web version
  styles.css                      Screen styles
  print.css                       SOP print / save-as-PDF styles
  app.js                          Form interactions, autocomplete, photo preview
  data/
    shipments.json                Mock autocomplete data + clerk names
  vercel.json                     Static deploy config
  README.md                       This file
  BRIEF.md                        Concept brief
  SOP.md                          Markdown version of the SOP
```

## Local preview

Open `index.html` in a browser. Everything is static; no server needed. The autocomplete on the intake form fetches `data/shipments.json` over `file://`, which works in Chrome and Firefox. If your browser blocks `file://` fetches, run any static server from this directory:

```
python -m http.server 8000
# then open http://localhost:8000
```

## Deploying to Vercel

```
vercel --prod
```

The included `vercel.json` configures it as a static site with no build step.

## Producing the SOP PDF

Two options:

1. **In the browser**: open `sop-receiving-exceptions.html`, click *Print or save as PDF*, choose "Save as PDF" in the print dialog. The bundled `print.css` handles letterhead, margins, and orphan/page-break rules.
2. **Markdown rendering**: `SOP.md` is the same SOP in plain Markdown, suitable for GitHub preview, Pandoc, or any Markdown-to-PDF tool.

## Voice notes

The SOP and the screen copy are written in plain warehouse-floor English. No SaaS jargon. Operational vocabulary throughout (receiving dock, pallet, bill of lading, BOL, RMA, LTL, parcel carrier, put-away, hold tag, receiving stage area). The voice target is "foreman explaining the procedure to a new clerk", not "engineering documentation".

## Honesty disclaimer

Each page carries a footer confirming the bundle is a concept-level mock, not derived from any internal Rose City source, and not affiliated with Rose City Distribution Group.
