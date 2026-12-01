# GNEST305 AI & DS — Interactive Presentations

Cinematic 3D interactive web presentations covering **KTU GNEST305 (Introduction to AI & Data Science)** across Modules 1, 2, 3, and 4, built with Three.js and Tailwind CSS.

## Project Structure

```text
.
├── public/
│   ├── index.html              # Module Hub landing page (/ -> mod1/ .. mod4/)
│   ├── mod1/                   # Module 1: Foundations of ML & Neural Networks
│   │   ├── index.html
│   │   ├── css/styles.css
│   │   └── js/
│   │       ├── tailwind.config.js
│   │       └── app.js
│   ├── mod2/                   # Module 2: Linear Algebra, SVD & Dimensionality Reduction
│   │   ├── index.html
│   │   ├── css/styles.css
│   │   └── js/
│   │       ├── tailwind.config.js
│   │       └── app.js
│   ├── mod3/                   # Module 3: Probability, Bayes' Theorem & Estimation
│   │   ├── index.html
│   │   ├── css/styles.css
│   │   └── js/
│   │       ├── tailwind.config.js
│   │       └── app.js
│   └── mod4/                   # Module 4: Data Science Lifecycle, Modelling & Big Data
│       ├── index.html
│       ├── css/styles.css
│       └── js/
│           ├── tailwind.config.js
│           └── app.js
├── .gitignore
├── vercel.json                 # Static output directory, trailingSlash & redirects
└── README.md
```

## Live Deployment

- **Hub:** https://gnest305-ai-ds-mod1.vercel.app/
- **Module 1:** https://gnest305-ai-ds-mod1.vercel.app/mod1/
- **Module 2:** https://gnest305-ai-ds-mod1.vercel.app/mod2/
- **Module 3:** https://gnest305-ai-ds-mod1.vercel.app/mod3/
- **Module 4:** https://gnest305-ai-ds-mod1.vercel.app/mod4/
- **Repository:** https://github.com/Janeferdinant/gnest305-ai-ds-mod1

## Local Preview

Serve `public/` with any static file server:

```bash
npx serve public
```
