# Rohit Kumar — Professional Portfolio (Frontend)

A modern, minimalistic, and fully responsive React portfolio showcasing Rohit Kumar’s background, skills, projects, and experience.

## Features
- Personal introduction (Hero)
- About & Skills
- Projects showcase (cards)
- Experience timeline
- Contact form (client-only demo)
- Downloadable resume link
- Fully responsive design
- Light theme using palette:
  - primary: `#1976d2`
  - secondary: `#424242`
  - accent: `#ffb300`

## Quick Start
- `npm install`
- `npm start` (open http://localhost:3000)

## Customization
- Update sections and data in `src/App.js`.
- Global styles in `src/App.css`.
- Base resets in `src/index.css`.

## Assets
- Resume: place a file named `resume.pdf` in the `public/` folder so the header “Resume ⤓” link works out of the box.
- Profile image (optional): the hero uses an RK avatar placeholder. To use a profile image, replace the `.rk-avatar` block with an `<img src="/profile.jpg" alt="Rohit Kumar" />` and add `public/profile.jpg`.

## Notes
- The contact form is for demo use and does not submit to a backend. Hook it up to a service (e.g., Formspree) or your API as needed.
