# Namma Market

A touch-first virtual neighbourhood supermarket built with React, TypeScript, and Vite. The shop is a pannable 2.5D scene: drag to move through the aisles, pinch or use the controls to zoom, and tap any product to add it to your basket. Shelf displays are decorative and never deplete.

## Run locally

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

The 20-item catalogue and illustrative INR prices live in `src/data/products.ts`. The basket is stored in browser local storage. Billing is simulated; the receipt can be printed or downloaded as a PDF, and no payment or tax invoice is generated.
