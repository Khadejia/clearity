<div align="center">

# Clearity

**An accessibility toolkit for designers and developers to check color contrast, explore readable typography, and understand how color palettes appear to people with different types of color vision.**

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)

[**Live demo**](#) · [Report a bug](../../issues)

![Clearity home page](docs/screenshot-homepage.png)

</div>

## Table of Contents

* [Why I Built This](#why-i-built-this)
* [Features](#features)
* [Screenshots](#screenshots)
* [Tech Stack](#tech-stack)
* [Getting Started](#getting-started)
* [Repository Structure](#repository-structure)
* [How It Works](#how-it-works)
* [Accessibility Decisions](#accessibility-decisions)
* [Future Improvements](#future-improvements)
* [Limitations](#limitations)
* [Author](#author)

## Why I Built This

Clearity brings several accessibility tools together in one place, helping designers and developers evaluate color combinations, experiment with typography, and identify potential readability issues.

The project was inspired by the idea that accessibility goes beyond color contrast. Typography, spacing, and visual presentation can also affect how comfortably someone reads and interacts with a website.

Understanding the everyday friction users face with suboptimal typography and layout settings, Clearity explores ways to make these adjustments easier to test and apply through a single interface.

## Features

### 🎨 Color Contrast Checker
* WCAG contrast ratio calculation for text and background pairs, with explicit AA and AAA compliance badges for normal and large text.
* Plain-language explainers detailing what compliance thresholds mean in practice.
* Automated fix suggestions: algorithmically nudges text colors until meeting AA or AAA standards with a one-click **Use this text color** utility.
* Shade scale generator ($50$ to $900$) derived from base colors with click-to-copy hex formats.
* Native pickers combined with quick-pick visual swatches.

### 📖 Typography Readability Lab
* Four readability presets: Default, Dyslexia-friendly, Low vision, and High contrast.
* Variable web fonts (Lexend, Atkinson Hyperlegible, Andika, System UI) paired with fine controls for text size, line height, letter spacing, and line width limits.
* Background and foreground controls linked to real-time previews.
* Production-ready CSS code generator for custom reader configurations.

### 👁️ Color Vision Simulator
* Palette preview mapping across normal vision, protanopia, deuteranopia, and tritanopia.
* Automatic detection of hard-to-distinguish pairs based on perceptual color space differences.
* Fully dynamic, user-editable palette inputs.

### ⚙️ Global Reading Controls
* Persistent top-navigation settings drawer allowing font, size, and line spacing adjustments site-wide.
* Global application using root CSS variables persisted to `localStorage`.

## Screenshots

### Contrast Checker
![Contrast Checker Preview](docs/screenshot-contrast.png)

### Typography Lab
![Typography Lab Preview](docs/screenshot-typography.png)

### Vision Simulator
![Vision Simulator Preview](docs/screenshot-vision.png)

## Tech Stack

| Layer | Used For |
| --- | --- |
| **React 18** | UI, color state engine, and shared reading-settings store |
| **TypeScript 5** | Strict color math logic and application settings validation |
| **React Router 6** | Page routing using hash navigation for static hosting |
| **Vite 5** | Development server and static asset compilation |
| **CSS Variables** | Dynamic site-wide theme and accessibility style injection |

## Getting Started

### Prerequisites
* [Node.js](https://nodejs.org) version 18 or higher.

### Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/khadejia/clearity.git
cd clearity

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open the local development address printed in your terminal (typically `http://localhost:5173`).

## Repository Structure

```text
clearity/
├── index.html                  # Main entry point (fonts, meta tags)
├── package.json                # Project scripts & dependencies
├── tsconfig.json               # Strict TypeScript configuration
├── vite.config.ts              # Build setup
├── README.md
├── docs/                       # Screenshots and visual documentation assets
│   ├── screenshot-contrast.png
│   ├── screenshot-typography.png
│   └── screenshot-vision.png
└── src/
    ├── main.tsx                # React entry
    ├── App.tsx                 # Base layout, skip link, navigation header
    ├── settings.tsx            # Global reading settings provider & CSS variable engine
    ├── styles.css              # Baseline design tokens built on custom properties
    ├── lib/
    │   └── color.ts            # Math library: contrast ratios, conversion, simulator matrices
    ├── components/
    │   ├── Badge.tsx           # Compliance indicators
    │   ├── ColorField.tsx      # Color picker, manual hex input, quick selection
    │   ├── Range.tsx           # Accessible inputs with label bounds
    │   └── ReadingSettings.tsx # Site-wide accessibility settings modal
    └── pages/
        ├── Home.tsx            # Tool landing overview
        ├── Colors.tsx          # Contrast evaluation suite
        ├── Typography.tsx      # Typography and line spacing laboratory
        └── ColorBlindness.tsx  # Vision variance simulator
```

## How It Works

All mathematical logic lives in [`src/lib/color.ts`](src/lib/color.ts) as vanilla TypeScript functions without external library dependencies.

* **Contrast Ratios:** Calculated using WCAG 2.x relative luminance equations, producing output bounds from $1:1$ to $21:1$. Passes evaluate against AA ($4.5:1$ standard, $3:1$ large) and AAA ($7:1$ standard, $4.5:1$ large).
* **Automated Color Fixes:** Interpolates original RGB colors incrementally toward pure black or white until meeting standard targets while preserving original hue characteristics.
* **Color Vision Simulation:** Applies published Machado et al. (2009) transformation matrices across linear RGB values at full severity.
* **Perceptual Difference:** Flagging relies on CIE76 color distance evaluation. Pair values falling below $20$ display distinct separation warnings.
* **Dynamic Themes:** `SettingsProvider` monitors user properties, syncing settings to root CSS variables (`--font-family`, `--line-height`, `--letter-spacing`, etc.) instantly.

## Accessibility Decisions

* **Skip Navigation:** Explicit skip links bypass navigation bars directly to primary main containers.
* **Focus States:** High-visibility outline rings styled dynamically to stay visible across custom background color selections.
* **Touch Target Sizes:** Interactive touch boundaries maintain minimum dimensions of $44\times44\text{ px}$.
* **Dual Indicators:** Never relies on visual color indicators alone; text labels accompany pass/fail status elements.
* **Reduced Motion:** Standard media queries deactivate smooth scrolling and complex transitions when `prefers-reduced-motion` is detected.
* **Semantic HTML:** Utilizes native `<dialog>` elements for modal controls, handling key focus traps and `Escape` key listeners naturally.

## Future Improvements

* [ ] Add motion check tools to detect fast-flashing screen content.
* [ ] Build automated touch target size overlay checkers.
* [ ] Implement unit test coverage (Vitest) for color transformation matrices.
* [ ] Support color vision simulation across user-uploaded images.
* [ ] Export color palettes directly to Tailwind configuration files or CSS variables.

## Limitations

* Color vision matrix transforms represent mathematical approximations; human color vision variance differs individually.
* Automated contrast validation covers color parameters, but does not substitute manual auditing with screen readers.
* The CIE76 color difference cutoff ($20$) serves as an approximation guideline rather than a hard regulatory standard.

## Author

**Khadejia Viveros** · [Portfolio](#) · [LinkedIn](https://www.linkedin.com/in/khadejiaviveros/)