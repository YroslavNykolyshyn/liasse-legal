# Liasse App Legal Pages

This repository contains the public legal pages for Liasse App.

## Pages

- [Privacy Policy](privacy/)
- [Terms of Use](terms/)

The published pages are written in HTML. GitHub Pages can publish this repository directly from the `main` branch using the repository root as the publishing source.

## Demo

[![Home page](docs/screenshots/home.png)](docs/demo.mp4)

[Watch the demo video](docs/demo.mp4) (45 seconds): home page, app tour, Privacy Policy, Terms of Use, and jumping straight to a section.

![App tour on the home page](docs/screenshots/app-tour.png)

| Privacy Policy | Terms of Use | Dark theme |
| --- | --- | --- |
| ![Privacy Policy with section list](docs/screenshots/privacy-section.png) | ![Terms of Use](docs/screenshots/terms.png) | ![Home page in dark theme](docs/screenshots/home-dark.png) |

| Home on a phone | Section list on a phone |
| --- | --- |
| <img src="docs/screenshots/mobile-home.png" alt="Home page on a phone" width="300"> | <img src="docs/screenshots/mobile-contents.png" alt="Privacy Policy section list on a phone" width="300"> |

## Structure

- `index.html`, `privacy/index.html`, `terms/index.html`: page content
- `assets/style.css`: styles shared by every page, with light and dark colours from the app theme
- `assets/document.js`: reading progress and current-section highlight
- `assets/tour.js`: app tour on the home page. Each step's `data-start` is its time in seconds in `assets/app-demo.mp4`
- `assets/app-demo.mp4`: recording of the Android app with sample books
