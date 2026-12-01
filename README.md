# Muhammad Talha Khan — Portfolio

A static portfolio for selected civil engineering, CAD, GIS, and front-end projects.

## Run locally

Open `index.html` in a browser. The site uses plain HTML, CSS, and JavaScript and does not need a build step or package installation.

## Features

- Responsive layout with mobile navigation
- Light and dark themes, with the selected theme saved in the browser
- Project cards with category filters and a details dialog
- Email link and copy-email button

## Project files

- `index.html` — page content and layout
- `css/variables.css` — theme colors, fonts, and shared values
- `css/style.css` — page and responsive styles
- `js/projects-data.js` — project titles, descriptions, images, and links
- `js/main.js` — navigation, theme, filters, dialog, and contact interactions
- `assets/images/` — project previews
- `assets/drawings/` — downloadable drawing files

## Update a project

Edit the matching entry in `js/projects-data.js`. Place its preview in `assets/images/` and update the `image` and `imageAlt` values. Add a `link` and `linkLabel` when you want visitors to open or download a file or repository.

## Publish

This is a static site. It can be hosted from the repository root with GitHub Pages or another static hosting service; no build command is required.
