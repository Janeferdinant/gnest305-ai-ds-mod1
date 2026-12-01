# GNEST305 AI & DS — Module 1 Interactive Presentation

Cinematic 3D interactive web presentation covering **KTU GNEST305 (Introduction to AI & Data Science) — Module 1**, built with Three.js and Tailwind CSS.

## Project Structure

```text
.
├── public/
│   ├── index.html             # Presentation markup and UI overlays
│   ├── css/
│   │   └── styles.css         # Custom HUD, glassmorphism, and layout styles
│   └── js/
│       ├── tailwind.config.js # Tailwind theme and font configuration
│       └── app.js             # Three.js scenes, narration, and controls
├── .gitignore
├── vercel.json                # Static output directory & clean URLs config
└── README.md
```

## Live Deployment

- **Production:** https://gnest305-ai-ds-mod1.vercel.app
- **Repository:** https://github.com/Janeferdinant/gnest305-ai-ds-mod1

## Local Preview

Open `public/index.html` directly in a browser or serve `public/` with any static file server:

```bash
npx serve public
```
