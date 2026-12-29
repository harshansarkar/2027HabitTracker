# Daily Practice — 2027 habit tracker

An offline-first React tracker for the 2027 workbook. Your habit data is stored in this browser's local storage.

## Run locally

```sh
npm install
npm run dev
```

To make a production build, run `npm run build`. Vercel detects Vite automatically and serves the `dist` folder.

## Use it

- Start fresh or choose **Import file** to load the provided 2027 workbook.
- Tap a habit in the quick check-in or a date dot in the monthly grid.
- Export the tracker as `.xlsx`, or save and restore a JSON backup.
- Use `1` to check a focused dot, `0` or `Delete` to clear it, and arrow keys to navigate the habit grid.

The workbook import reads habit ticks from the existing habit rows. Export creates a workbook with all 12 monthly sheets and preserves the habit dots.

## Scoring

Scores follow the supplied brief, including Excel-style rounding for weekly target denominators. Mind and AI cap at 100%; Body and Career are uncapped. Green days count five checked habits and exclude AI Arsenal.

## Checks

`npm test` runs formula checks for 28-, 30-, and 31-day months. `npm run build` type-checks and creates the Vite production build.
