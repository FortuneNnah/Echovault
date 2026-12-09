# EchoVault

EchoVault is a premium headphone product experience for **Vault One**, a fictional over-ear headphone designed around immersive sound, thoughtful controls, and refined materials.

Built as a polished single-page React website, it combines a cinematic product presentation with interactive music selection, finish switching, scroll animations, and a reservation form.

## Highlights

- Immersive hero featuring Vault One with an animated headline and rotating brand badge
- Interactive track showcase with nine fictional songs
- Custom music player controls for previous, next, play, and pause
- Product detail section highlighting the crown control, battery, drivers, and noise sampling
- Five selectable colorways with matching product imagery
- Feature breakdown for noise cancellation, spatial audio, and materials
- Reservation callout with email validation and confirmation state
- Responsive layout and reveal, ticker, floating, and parallax animations
- Reduced-motion support for accessible animation preferences

## Tech Stack

### Frontend

- React 19
- JavaScript ES6+
- HTML5
- CSS3
- React Hooks
- SVG icons and artwork

### Build and Tooling

- Vite
- ESLint
- npm

### Browser APIs

- Intersection Observer
- `requestAnimationFrame`
- Pointer Events
- CSS scroll and reveal behavior

## Page Sections

- **Hero:** Introduces EchoVault and Vault One
- **Track Experience:** Lets users browse a collection of fictional tracks
- **Crown Detail:** Presents the tactile control and product specifications
- **Colorways:** Displays Midnight, Lavender, Coral, Sky, and Cobalt finishes
- **Features:** Summarizes the headphone's key technologies and construction
- **Reservation:** Collects an email for a simulated product reservation
- **Footer:** Displays EchoVault branding and legal/support links

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
git clone <repository-url>
cd Reacttt
npm install
```

### Run Locally

```bash
npm run dev
```

Open the local address shown in the terminal, usually `http://localhost:5173`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create an optimized production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Project Structure

```text
Reacttt/
├── public/
├── src/
│   ├── assets/
│   │   ├── hero-headphone.jpg
│   │   ├── crown-detail.jpg
│   │   └── variant-*.jpg
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Interaction Notes

- Selecting a track updates the active song and player state.
- Previous and next controls cycle through the full track list.
- The play/pause button controls the visual player state.
- Choosing a finish updates the product image, finish name, description, and reservation button.
- The reservation form performs browser email validation and shows a confirmation when submitted.

> The reservation and track player are frontend demonstrations. They do not send emails, charge customers, or play audio files.

## Build for Production

```bash
npm run build
npm run preview
```

The production-ready files are generated in the `dist/` directory.
