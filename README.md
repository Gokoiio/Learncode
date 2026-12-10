# Learn Code

Learn to Code. Build Your Future.

A free, beginner-friendly landing page for learning to code right in the browser — with short interactive lessons, coding challenges, and real projects. No downloads and no setup required to get started.

## What's inside

- **Hero with interactive editor preview** — a live “Run code” demo showing a Python variables lesson, with progress and XP feedback
- **Courses built for beginners**, each starting from zero:
  - **Python** — variables, loops, functions, and your first scripts
  - **JavaScript** — interactive pages and web apps
  - **HTML & CSS** — build and style web pages
  - **C++** — core programming fundamentals
- **Course filters** — browse by beginner-friendly, web development, or core programming
- **How it works** — learn the idea → practice instantly → build something real
- **Daily coding challenges** with XP / progress tracking

## View the site

Just open `https://gokoiio.github.io/Learncode/index.html` in a browser — no build step or dependencies to install (aside from Google Fonts, loaded from CDN).

Or serve it locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Project structure

| File | Description |
| --- | --- |
| `index.html` | The entire site — markup, styles, and JavaScript are all inline in this single file |
| `README.md` | This file |

## Tech

- Single-file static HTML/CSS/JavaScript — no framework, no build tools
- Inline CSS in a `<style>` block and vanilla JS at the end of the document
- Google Fonts: Inter, Space Grotesk, and JetBrains Mono

## Editing

Everything lives in `index.html`:

- Course cards are in the `#courses` section (search for `course-card`)
- The hero editor demo and its run/progress logic are near the top of `<main>` and in the `<script>` at the end of the file
- Colours and spacing are CSS variables under `:root` at the top of the `<style>` block — change them there to re-theme the page
