# 🎬 Multi-Page Movie Search & Discovery App

A multi-page, client-side-routed movie search application built with **vanilla HTML, CSS and JavaScript**, powered by the [OMDb API](https://www.omdbapi.com/). Built as a Week 4 Front-End Internship capstone project.

**No frameworks. No build step. No full page reloads.**

---

## ✨ Features

- 🔎 **Home / Search page** — search bar, animated loading spinner, empty-result handling, graceful API-error messages, results shown as poster + title + release year cards
- 🎞️ **Movie Detail page** — full details (plot, genre, cast, director, runtime, IMDb rating, box office, etc.)
- ⭐ **Favorites page** — dedicated page listing all bookmarked movies, with a one-click remove option
- 🧭 **Client-side routing** — hash-based router (`#/`, `#/movie/:id`, `#/favorites`) — navigating between pages never reloads the browser tab
- 💾 **Session-persisted favorites** — stored in `sessionStorage`, so favorites survive navigation but clear when the browser tab is closed
- 📱 **Fully responsive** — mobile-first layout, tested from 320px phones up to desktop
- 🛡️ **Robust error handling** — network failures, invalid API key, and "no results found" are all handled with clear on-screen messages instead of a broken UI
- 🧹 **Clean, modular, well-commented code** — one responsibility per file (API layer, favorites store, router, and one file per page)

---

## 📁 File Structure

```
movie-search-app/
├── index.html              # Single HTML shell — all pages render inside #app
├── css/
│   └── style.css           # All styling (responsive, mobile-first)
├── js/
│   ├── config.js            # OMDb API key & base URL
│   ├── api.js                # All fetch() calls to OMDb, in one place
│   ├── favorites.js          # sessionStorage favorites CRUD + pub/sub
│   ├── router.js             # Minimal hash-based client-side router
│   ├── main.js                # Registers routes, boots the app
│   └── pages/
│       ├── home.js           # Search page logic & rendering
│       ├── detail.js         # Movie detail page logic & rendering
│       └── favorites.js      # Favorites page logic & rendering
└── README.md
```

**Why this structure?** Each file has exactly one job — the API layer knows nothing about the DOM, the router knows nothing about OMDb, and each page module only renders its own markup. This makes the code easy to read, test, and extend (e.g. adding a 4th page is just one new file + one `Router.register(...)` line).

### How the routing works (no full page reload)

`index.html` is the **only** HTML file. `js/router.js` listens for the browser's `hashchange` event and swaps the contents of the `<main id="app">` element based on the current URL hash:

| URL Hash | Page rendered |
|---|---|
| `#/` | Home / Search |
| `#/movie/tt1375666` | Movie Detail (for that IMDb ID) |
| `#/favorites` | Favorites |

Because only `#app`'s inner HTML changes, the browser never reloads the page — it behaves like a single-page app while still being three distinct, linkable, bookmarkable "pages."

---

## 🚀 Setup Instructions

### 1. Get a free OMDb API key
1. Go to **https://www.omdbapi.com/apikey.aspx**
2. Select the **FREE** tier (1,000 requests/day)
3. Enter your email and verify it via the confirmation email
4. Copy the API key you receive

### 2. Add your key to the project
Open `js/config.js` and replace the placeholder:

```js
const CONFIG = {
  OMDB_API_KEY: 'YOUR_API_KEY_HERE', // <-- paste your real key here
  OMDB_BASE_URL: 'https://www.omdbapi.com/'
};
```

### 3. Run it locally
No build tools or `npm install` needed — it's plain HTML/CSS/JS.

**Option A — just open the file:**
Double-click `index.html` (works because the app uses classic scripts, not ES modules).

**Option B — use a local server (recommended):**
```bash
# using VS Code's "Live Server" extension, or:
npx serve .
# or
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.


---

## 📸 Screenshots to Include in Your Submission

Capture these for your submission report / portfolio:

1. **Home page — empty state** (before any search)
2. **Home page — loading spinner** mid-search
3. **Home page — search results grid** (posters + titles + years)
4. **Home page — empty-result message** (search something like `asdkfjhaskdf`)
5. **Home page — API error message** (temporarily break the API key to capture this, then restore it)
6. **Movie Detail page** — full details view
7. **Detail page — "Add to Favorites" button** before and after clicking (★ vs ☆ state)
8. **Favorites page — with items** saved
9. **Favorites page — empty state** (before adding anything)
10. **Mobile view** (DevTools responsive mode, ~375px width) of the Home page and Detail page

---

## 🗂️ GitHub Repo Tips

- Repo name suggestion: `movie-search-discovery-app`
- Add a `.gitignore` (included) so editor/OS junk files aren't committed
- Write a good commit history, e.g.:
  - `feat: add hash router and page scaffolding`
  - `feat: implement OMDb search with loading/error states`
  - `feat: add movie detail page`
  - `feat: add favorites with sessionStorage`
  - `style: responsive layout for mobile`
  - `docs: add README`
- **Do not commit your real API key** if the repo is public — instead:
  - Keep `config.js` with the placeholder in the repo
  - Add a note in the README (like this one) telling reviewers to add their own key
- Add topics/tags on GitHub: `javascript`, `omdb-api`, `spa`, `vanilla-js`, `frontend-internship`
- Pin the repo on your GitHub profile and link it from your resume/portfolio

---

## 🌐 Deployment Guide

Since this is a fully static site (no server/backend), you can deploy it for free in minutes.

### Option A — GitHub Pages (simplest)
1. Push this project to a GitHub repository
2. Go to **Settings → Pages**
3. Under "Build and deployment", set **Source: Deploy from a branch**
4. Choose branch `main` and folder `/ (root)` → **Save**
5. Your app will be live at:
   `https://<your-username>.github.io/<repo-name>/`

### Option B — Netlify
1. Go to **https://app.netlify.com** → **Add new site → Import an existing project**
2. Connect your GitHub repo
3. Build command: *(leave empty)* — Publish directory: `.` (project root)
4. Click **Deploy site**

### Option C — Vercel
1. Go to **https://vercel.com/new** and import your GitHub repo
2. Framework preset: **Other**
3. Click **Deploy**

> ⚠️ Remember: since the OMDb API key is embedded in `js/config.js`, anyone can view it in the browser's DevTools once deployed. This is fine for OMDb's free tier (rate-limited, not billing-linked), but for production apps with paid/sensitive API keys, proxy the request through a backend instead.

---

## 🧰 Tech Stack

- HTML5, CSS3 (custom properties, Flexbox, Grid)
- Vanilla JavaScript (ES6+, IIFE modules, `fetch`, `sessionStorage`)
- [OMDb API](https://www.omdbapi.com/) for movie data
- No frameworks, no bundler — deploy-anywhere static site

---

## 📄 License
Free to use for educational and portfolio purposes.
