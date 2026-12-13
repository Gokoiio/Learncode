# Learn Code

Learn to Code. Build Your Future.

A beginner-friendly learning site with interactive HTML, CSS and JavaScript courses. Lessons include explanations, practice exercises, quizzes and projects that save progress in the browser.

## What's inside

- **Interactive beginner courses**
  - **HTML** — document structure, forms and a personal website project
  - **CSS** — selectors, layout, responsive design and a website project
  - **JavaScript** — a 120-minute, seven-lesson course with exercises, a final quiz and an interactive counter project
  - **Python and C++** — catalogue entries for future courses
- **Course filters** — browse by beginner-friendly, web development, or core programming

## View the site

Open `https://gokoiio.github.io/Learncode/index.html` in a browser. This static site has no build step or package dependencies (Google Fonts load from a CDN).

## Project structure

| File | Description |
| --- | --- |
| `index.html`, `courses.html`, `about.html`, `contact.html` | Site pages and course catalogue |
| `course-html.html`, `course-css.html`, `course-js.html` | Dedicated interactive course pages |
| `assets/style.css` | Shared responsive design system and course styles |
| `assets/*.js` | Site navigation, catalogue interactions and course content/logic |
| `README.md` | This file |

## Tech

- Static multi-page HTML, CSS and JavaScript — no framework or build tools
- Shared stylesheet and vanilla JavaScript files under `assets/`
- Google Fonts: Inter, Space Grotesk, and JetBrains Mono

## Editing

Course cards are in the `#courses` section of `courses.html`. The JavaScript course content and interactions live in `assets/javascript-course.js`, and its page structure is in `course-js.html`. Shared colors and spacing are CSS variables at the top of `assets/style.css`.
