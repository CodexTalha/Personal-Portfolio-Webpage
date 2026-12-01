# Muhammad Talha Khan | Portfolio

**Civil Engineering · CAD & GIS · Front-end Development**

A collection of selected engineering and web projects, bringing technical drawings, terrain analysis, and interactive interfaces together in one portfolio.

<p align="center">
  <img src="assets/images/Screenshot%202026-12-01%20153528.png" alt="Portfolio homepage with a CAD-inspired hero design" width="100%">
</p>

## Portfolio previews

<table>
  <tr>
    <td align="center"><strong>Featured projects</strong></td>
    <td align="center"><strong>Services</strong></td>
  </tr>
  <tr>
    <td><img src="assets/images/Screenshot%202026-12-01%20153546.png" alt="Portfolio project gallery" width="100%"></td>
    <td><img src="assets/images/Screenshot%202026-12-01%20153605.png" alt="Portfolio services section" width="100%"></td>
  </tr>
</table>

## What’s inside

- **Engineering:** AutoCAD residential drafting and QGIS terrain and contour analysis.
- **Web development:** responsive interfaces and JavaScript applications.
- **Project details:** filter projects by category and open each card for its description, tools, and available files.
- **Accessible controls:** keyboard-friendly project dialog, mobile navigation, and visible focus styles.
- **Theme and contact tools:** light and dark themes, an email link, and a copy-email button.

## Run locally

No installation or build step is needed. Download or clone the repository, then open `index.html` in a browser.

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html` | Page content and structure |
| `css/variables.css` | Theme colors, fonts, and shared values |
| `css/style.css` | Layout, components, and responsive styles |
| `js/projects-data.js` | Project titles, descriptions, images, and links |
| `js/main.js` | Theme, navigation, filters, dialog, and contact interactions |
| `assets/images/` | Project previews and portfolio screenshots |
| `assets/drawings/` | Downloadable drawing files |

## Add or update a project

Edit an entry in `js/projects-data.js`. Add the preview image under `assets/images/`, then update the entry’s `image` and `imageAlt` values. For a project visitors can open or download, include a `link` and `linkLabel`.

## Publish

The site is static and can be hosted from the repository root with GitHub Pages or another static hosting provider. There is no build command.
