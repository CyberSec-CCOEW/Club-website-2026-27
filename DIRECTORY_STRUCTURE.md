# Directory Structure

```text
.
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Loading.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── SectionTitle.jsx
│   │   ├── effects/
│   │   │   ├── GlowEffect.jsx
│   │   │   ├── GridBackground.jsx
│   │   │   └── ParticleBackground.jsx
│   │   └── layout/
│   │       ├── MainLayout.jsx
│   │       └── PageWrapper.jsx
│   ├── pages/
│   │   ├── About/
│   │   │   ├── About.css
│   │   │   └── About.jsx
│   │   ├── Contact/
│   │   │   ├── Contact.css
│   │   │   └── Contact.jsx
│   │   ├── Events/
│   │   │   ├── Events.css
│   │   │   └── Events.jsx
│   │   ├── Home/
│   │   │   ├── Home.css
│   │   │   └── Home.jsx
│   │   ├── Learn/
│   │   │   ├── Learn.css
│   │   │   └── Learn.jsx
│   │   ├── Team/
│   │   │   ├── Team.css
│   │   │   └── Team.jsx
│   │   └── PageScaffold.jsx
│   ├── routes/
│   │   └── AppRoutes.jsx
│   ├── styles/
│   │   ├── animations.css
│   │   ├── global.css
│   │   ├── utilities.css
│   │   └── variables.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── .gitignore
├── README.md
└── DIRECTORY_STRUCTURE.md
```

## Folder and file guide

- `src/pages/<Page>/` contains each page's JSX and page-specific CSS. Keep page-only components and styles with their page.
- `src/pages/PageScaffold.jsx` provides the shared template structure used by the content pages.
- `src/components/common/` contains reusable navigation, footer, button, section title, and loading UI.
- `src/components/layout/` provides the app-wide layout and page wrapper.
- `src/components/effects/` contains reusable background and glow effects.
- `src/routes/AppRoutes.jsx` maps `/`, `/about`, `/events`, `/learn`, `/contact`, and `/team` to their pages.
- `src/styles/variables.css` defines colors, fonts, spacing, radii, and shadows. `global.css` sets base styles, `utilities.css` contains shared layout and UI classes, and `animations.css` defines reusable motion.
- `src/App.jsx` connects the shared layout and routes. `src/main.jsx` mounts the app and imports global CSS.
- `index.html` is the Vite document entry point. The root configuration files set up Vite, Tailwind CSS, and PostCSS.

## Page workflow

Write page markup in its matching JSX file and page-specific styles in its matching CSS file. Shared components belong in `src/components/`; global theme changes belong in `src/styles/`. To add a page, create its folder and JSX/CSS pair, then register its route in `src/routes/AppRoutes.jsx` and navigation link in `src/components/common/Navbar.jsx`.
