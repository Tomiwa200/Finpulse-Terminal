# Project Overview

## Fintech Dashboard
FinPulse Terminal is an institutional wealth management and portfolio analytics engine designed for financial trading desks. The application processes and visualizes high-density datasets containing over 25,000 algorithmic transaction entries, tracking historical performance, risk exposure metrics (Value at Risk - VaR), and asset concentration across five primary vehicle classes (Equities, Fixed Income, Crypto, Commodities, and FX).

The primary business objective of this application is to give fund managers immediate, real-time insights into their macro positionings and live transaction profiles with absolute arithmetic precision, zero layout shifting, and a sub-second interactive response time.

##  Senior-Level Engineering Strategies

**Multi-Threaded Offloading via HTML5 Web Workers**
In a standard JavaScript environment, heavy data calculations block the main thread, causing frame drops and unresponsive user interfaces.
* **The Strategy:** FinPulse isolates all raw data mutations, range-based timestamp calculations, and mathematical aggregation equations inside a dedicated background HTML5 Web Worker thread
* **The Result:** The main UI thread is completely offloaded. It handles only component layout rendering, remaining at a locked, fluid 60 frames per second (FPS) even during heavy calculation tasks.

**Canvas-Driven Data Visualization Lifecycle**
Traditional SVG charting solutions introduce thousands of active layout elements directly into the browser's Document Object Model (DOM), which quickly crashes the browser when rendering dense financial data timelines.
* **The Strategy:** The system implements an abstracted Apache ECharts core wrapper component configured to use a dedicated HTML5 Canvas rendering engine.
* **The Result:** The dashboard compresses and projects massive granular arrays down into lightweight hourly/daily time buckets. It handles strict execution cleanups (chart.dispose()) inside React's unmounting cycle to eliminate any potential memory leaks.


# Folder Structure
```
src/
├── assets/             # Static files, global fonts, logos
├── components/         # Reusable design-system atoms/molecules
│   └── charts/         # Base Apache ECharts wrapper components
├── hooks/              # Global application hooks (e.g., useWorker)
├── store/              # Global Zustand UI & configuration state
├── workers/            # Pure JS/TS computation files running in background
├── App.tsx             # Main layout orchestrator
└── main.tsx            # Application mounting root

```

# Installation

First, run the development server:

```bash
npm install- to install node modules
npm run dev - to open project on browser
```

# Tech Stack Used
### Reactjs Framework
* Uses JSX to render the dashboard UI
* Used to create reusable components

### Native HTML5 Web Workers
* Used to write scripts for heavy background calculation.

### Typescript Language
* Enforces strict, type-safe development across the codebase.
* It catches coding and type errors during compilation before your code is ever built or deployed.

### Zustand
* Manages global client state.

### Tanstack Query
  *  Manages remote server data
  *  It fetches, caches, auto-refetches, and updates remote data from the database.

### TailwindCSS
 * It is used to style components directly in the TSX files using pre-defined classes.

### Google Fonts
* It is used to implement optimized web fonts.


```

