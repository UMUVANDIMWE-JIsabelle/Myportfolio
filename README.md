
# J'Isabelle Umuvandimwe - Personal Portfolio

A single-page personal portfolio and online CV, built with HTML, CSS, and Bootstrap.

**Live site:** https://umuvandimwe-jisabelle.github.io/Myportfolio/

---

## Overview

This portfolio presents my background, education, skills, experience, and projects. It's built as a static site - no framework, no build step — with Bootstrap handling layout and components, and a custom design system layered on top for typography, color, and interaction.

## Sections

| Section | Contents |
|---|---|
| About | Bio, brand statement, bio-data table |
| Education | Qualification table, key coursework |
| Skills | Programming, data, software development, soft skills |
| Experience | Internships and leadership roles |
| Projects | Filterable project cards, each opening a detail modal with description, key features, tech stack, and a GitHub link |
| Hobbies & Interests | Photos and interest tags |
| Contact | Contact details and a message form |

## Built with

- **HTML5** : semantic structure (`header`, `nav`, `main`, `section`, `article`, `figure`, `footer`)
- **CSS3** : custom design system for color, typography, and spacing
- **Bootstrap** : grid system, navbar and collapse, modal component
- **JavaScript** : theme toggle, typing effect, project filtering, back-to-top button,and populating project details in the popup modal
- **Google Fonts** : Fraunces and Work Sans

## Features

- Dark and light mode, with the preference remembered between visits
- Fully responsive layout, including a mobile navigation menu
- Project filtering by category
- Project detail modals with a GitHub link, or a private-project notice where the repository isn't public
- Keyboard-accessible navigation with a skip-to-content link

## Project structure

```
Myportfolio/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    ├── img/
    │   ├── profile.jpg
    │   ├── basketball.jpg
    │   └── hiking.jpg
    └── resume.pdf
```

## Running locally

Open `index.html` directly in a browser. No build step or dependencies required. For live reload while editing, VS Code's Live Server extension works well.

## Deployment

Hosted on GitHub Pages, deployed from the `main` branch at the repository root. Changes pushed to `main` go live within a few minutes.

## Credits

Photography: GIPHY; basketball photograph by Edouard M.
Fonts: Fraunces and Work Sans, via Google Fonts.
Icons: hand-coded inline SVG.
