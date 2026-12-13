# Personal Homepage

A clean, minimalist personal website inspired by modern academic homepages (like `al-folio`), designed for easy maintenance and free hosting on **GitHub Pages** (`https://<your-username>.github.io`).

No build tools, no Ruby/Jekyll headaches—just clean HTML, CSS, JavaScript, and Markdown.

## Folder Structure

```text
my-homepage/
├── index.html               # Home page (About, Selected Contributions, Recent Notes, Education, Honors)
├── contributions.html       # Full Contributions & Projects page with category filters
├── notes.html               # Blog / Notes archive with tag filter and search
├── post.html                # Markdown note reader
├── cv.html                  # Education, Skills, Honors & Print/PDF-ready CV
├── site-data.js             # <-- EDIT THIS FILE to customize your profile, projects, education & notes list
├── posts/                   # <-- PUT NEW MARKDOWN (.md) NOTES HERE
│   ├── welcome.md
│   └── first-contribution-note.md
├── assets/
│   ├── avatar.svg           # Replace with your own photo (e.g., assets/avatar.jpg)
│   ├── css/style.css        # Colors, typography, light/dark themes
│   └── js/
│       ├── app.js           # Renders all pages from site-data.js
│       └── markdown.js      # Zero-dependency Markdown renderer
└── preview.bat              # Double-click to preview locally on Windows
```

---

## 1. Preview Locally

Double-click **`preview.bat`** (uses Python's built-in server) and your browser will open `http://localhost:8000`.

Or run in PowerShell inside this folder:

```powershell
python -m http.server 8000
```

---

## 2. Customize Your Content

1. **Personal info, links, projects, education & honors**:
   Open `site-data.js` in VS Code (or any editor) and edit the fields inside `window.SITE_DATA`.
2. **Profile photo**:
   Copy your photo into `assets/` (for example `assets/avatar.jpg`) and set `avatar: "assets/avatar.jpg"` in `site-data.js`.
3. **Add a new note / blog post**:
   - Create a Markdown file in `posts/`, e.g. `posts/my-first-idea.md`.
   - Add a matching item at the top of `notes` in `site-data.js`:
     ```js
     {
       slug: "my-first-idea",
       title: "My First Idea",
       date: "2026-12-20",
       readingTime: "3 min read",
       tags: ["Learning"],
       excerpt: "A short one-sentence summary shown on the Notes page.",
       file: "posts/my-first-idea.md"
     }
     ```
4. **Optional PDF Resume**:
   You can click **Print / Save PDF** on `cv.html` to save a clean PDF directly, or drop an existing `cv.pdf` into `assets/` and set `cv.pdfUrl` to `"assets/cv.pdf"` in `site-data.js`.

---

## 3. Publish for Free on GitHub Pages

To get a URL just like `https://<your-username>.github.io/`:

1. Sign in to [GitHub](https://github.com/) and click **New repository**.
2. Name the repository **exactly** `<your-username>.github.io` (replace `<your-username>` with your actual GitHub username) and set it to **Public**.
3. Push the files inside `my-homepage/` to that repository:
   ```powershell
   cd d:\github\my-homepage
   git init
   git branch -M main
   git add .
   git commit -m "Initial personal homepage"
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```
   *(Beginner alternative: you can also click **uploading an existing file** on GitHub's web page and drag-and-drop all files from `my-homepage/` into the repository!)*
4. In your GitHub repository, open **Settings → Pages**, make sure **Source** is set to **Deploy from a branch** (`main`, `/ (root)`), and click **Save**.
5. Wait 1–2 minutes, then visit `https://<your-username>.github.io/` — your website is live!
