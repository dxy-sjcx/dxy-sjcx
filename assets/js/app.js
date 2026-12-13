/**
 * Shared UI renderer and page logic for the personal website.
 * Reads content from `window.SITE_DATA` defined in `site-data.js`.
 */
(function () {
  const data = window.SITE_DATA;
  if (!data) return;

  const ICONS = {
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.58 2 12.24c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.24C22 6.58 17.52 2 12 2Z"/></svg>`,
    scholar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
    cv: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg>`,
    pin: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    menu: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`
  };

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isExternal(url) {
    return /^https?:\/\//i.test(url || "");
  }

  /* ---------- Theme Management ---------- */
  function getTheme() {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
      btn.title = theme === "dark" ? "Light mode" : "Dark mode";
    }
  }

  /* ---------- Header & Footer ---------- */
  function renderHeader(activePage) {
    const header = document.getElementById("site-header");
    if (!header) return;

    const navItems = [
      { id: "home", label: "About", href: "index.html" },
      { id: "Research", label: "Research", href: "Research.html" },
      { id: "notes", label: "Notes", href: "notes.html" },
      { id: "cv", label: "CV", href: "cv.html" }
    ];

    header.innerHTML = `
      <div class="container nav-inner">
        <a class="site-brand" href="index.html">
          <span>${esc(data.profile.name)}</span>
          ${data.profile.nativeName ? `<span class="brand-sub">${esc(data.profile.nativeName)}</span>` : ""}
        </a>
        <div class="nav-right">
          <ul class="nav-links" id="nav-links">
            ${navItems
              .map(
                (item) =>
                  `<li><a href="${item.href}" class="${item.id === activePage ? "active" : ""}">${item.label}</a></li>`
              )
              .join("")}
          </ul>
          <button id="theme-toggle" class="icon-btn" type="button" aria-label="Toggle theme"></button>
          <button id="menu-toggle" class="icon-btn menu-toggle" type="button" aria-label="Open menu">${ICONS.menu}</button>
        </div>
      </div>
    `;

    applyTheme(getTheme());

    document.getElementById("theme-toggle").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      localStorage.setItem("theme", next);
      applyTheme(next);
    });

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const year = new Date().getFullYear();
    footer.innerHTML = `
      <div class="container footer-inner">
        <span>&copy; ${year} ${esc(data.footer.copyrightName || data.profile.name)}</span>
        <span>${esc(data.footer.note)}</span>
      </div>
    `;
  }

  /* ---------- Shared Card Renderers ---------- */
  function formatInlineBold(str) {
    return esc(str).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }

  function renderContributionCard(item) {
    const linksHtml = (item.links || [])
      .map((l) => {
        const ext = isExternal(l.url) ? ' target="_blank" rel="noopener noreferrer"' : "";
        return `<a class="btn-pill" href="${esc(l.url)}"${ext}>${esc(l.label)}</a>`;
      })
      .join("");

    const tagsHtml = (item.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("");

    const hasImage = Boolean(item.image);
    const venueLabel = item.venue || item.badge || "PRJ";

    const leftColumnHtml = hasImage
      ? `
        <div class="contrib-media-col">
          <div class="contrib-venue-row">
            <span class="contrib-venue">${esc(venueLabel)}</span>
            ${item.year ? `<span class="contrib-year">${esc(item.year)}</span>` : ""}
          </div>
          <a class="contrib-thumb-wrap" href="${esc(item.image)}" target="_blank" rel="noopener noreferrer" title="Click to view full image">
            <img class="contrib-thumb" src="${esc(item.image)}" alt="${esc(item.imageAlt || item.title)}" loading="lazy" />
          </a>
        </div>
      `
      : `
        <div class="contrib-badge">
          <span class="contrib-badge-code">${esc(item.badge || "PRJ")}</span>
          <span class="contrib-badge-year">${esc(item.year)}</span>
        </div>
      `;

    const authorsHtml = item.authors
      ? `<p class="contrib-authors">${formatInlineBold(item.authors)}</p>`
      : "";

    const abstractHtml = item.abstract
      ? `
        <details class="contrib-abstract">
          <summary>Abstract</summary>
          <div class="contrib-abstract-body"><p>${esc(item.abstract)}</p></div>
        </details>
      `
      : "";

    return `
      <article class="contrib-card${hasImage ? " has-media" : ""}">
        ${leftColumnHtml}
        <div>
          <div class="contrib-top">
            <h3 class="contrib-title">${esc(item.title)}</h3>
            ${item.category ? `<span class="contrib-category">${esc(item.category)}</span>` : ""}
          </div>
          ${authorsHtml}
          <p class="contrib-summary">${esc(item.summary)}</p>
          ${
            item.myContribution
              ? `<p class="contrib-role"><strong>My contribution:</strong> ${esc(item.myContribution)}</p>`
              : ""
          }
          <div class="contrib-footer">
            <div class="tag-row">${tagsHtml}</div>
            <div class="link-row">${linksHtml}</div>
          </div>
          ${abstractHtml}
        </div>
      </article>
    `;
  }

  function renderNoteRow(note) {
    const tagsHtml = (note.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("");
    return `
      <a class="note-item" href="post.html?slug=${encodeURIComponent(note.slug)}">
        <span class="note-date">${esc(note.date)}</span>
        <div>
          <h3 class="note-title">${esc(note.title)}</h3>
          <p class="note-excerpt">${esc(note.excerpt)}</p>
          <div class="tag-row">${tagsHtml}</div>
        </div>
      </a>
    `;
  }

  function renderEducationList(targetEl) {
    if (!targetEl) return;
    targetEl.innerHTML = (data.education || [])
      .map(
        (ed) => `
        <div class="timeline-item">
          <span class="timeline-period">${esc(ed.period)}</span>
          <div>
            <h3 class="timeline-title">${esc(ed.degree)}</h3>
            <p class="timeline-org">${esc(ed.institution)}</p>
            ${ed.detail ? `<p class="timeline-detail">${esc(ed.detail)}</p>` : ""}
          </div>
        </div>
      `
      )
      .join("");
  }

  function renderHonorsList(targetEl) {
    if (!targetEl) return;
    targetEl.innerHTML = (data.honors || [])
      .map(
        (h) => `
        <li>
          <span class="honor-year">${esc(h.year)}</span>
          <div>
            <strong>${esc(h.title)}</strong>
            ${h.note ? `<span class="honor-note"> — ${esc(h.note)}</span>` : ""}
          </div>
        </li>
      `
      )
      .join("");
  }

  /* ---------- Page Initializers ---------- */
  function initHomePage() {
    document.title = `${data.profile.name} — Personal Homepage`;

    const heroEl = document.getElementById("hero-section");
    if (heroEl) {
      const p = data.profile;
      const socialsHtml = (p.socials || [])
        .map((s) => {
          const ext = isExternal(s.url) ? ' target="_blank" rel="noopener noreferrer"' : "";
          return `<a class="social-pill" href="${esc(s.url)}"${ext}>${ICONS[s.icon] || ""}${esc(s.label)}</a>`;
        })
        .join("");

      const interestsHtml = (p.interests || [])
        .map((i) => `<span class="interest-chip">${esc(i)}</span>`)
        .join("");

      heroEl.innerHTML = `
        <div>
          <h1 class="hero-name">
            ${esc(p.name)}
            ${p.nativeName ? `<span class="hero-native-name">${esc(p.nativeName)}</span>` : ""}
          </h1>
          <p class="hero-tagline">${esc(p.tagline)}</p>
          <div class="hero-bio">
            ${(p.bio || []).map((para) => `<p>${esc(para)}</p>`).join("")}
          </div>
          ${interestsHtml ? `<div class="hero-interests">${interestsHtml}</div>` : ""}
          <div class="social-links">${socialsHtml}</div>
        </div>
        <div class="hero-photo-wrap">
          <img class="hero-photo" src="${esc(p.avatar)}" alt="${esc(p.name)}" />
          ${p.location ? `<span class="hero-location">${ICONS.pin} ${esc(p.location)}</span>` : ""}
        </div>
      `;
    }

    const contribEl = document.getElementById("featured-Research") || document.getElementById("featured-contributions");
    if (contribEl) {
      const items = data.Research || data.research || data.contributions || [];
      const featured = items.filter((c) => c.featured);
      const list = featured.length ? featured : items.slice(0, 3);
      contribEl.innerHTML = list.map(renderContributionCard).join("");
    }

    const notesEl = document.getElementById("recent-notes");
    if (notesEl) {
      const recent = (data.notes || []).slice(0, 4);
      notesEl.innerHTML = recent.map(renderNoteRow).join("");
    }

    renderEducationList(document.getElementById("home-education"));
    renderHonorsList(document.getElementById("home-honors"));
  }

  function initResearchPage() {
    document.title = `Research — ${data.profile.name}`;
    const listEl = document.getElementById("all-Research") || document.getElementById("all-contributions");
    const filtersEl = document.getElementById("contrib-filters");
    if (!listEl || !filtersEl) return;

    const all = data.Research || data.research || data.contributions || [];
    const categories = ["All", ...Array.from(new Set(all.map((c) => c.category)))];
    let currentCat = "All";

    function render() {
      filtersEl.innerHTML = categories
        .map(
          (cat) =>
            `<button type="button" class="filter-pill ${cat === currentCat ? "active" : ""}" data-cat="${esc(
              cat
            )}">${esc(cat)}</button>`
        )
        .join("");

      const filtered = currentCat === "All" ? all : all.filter((c) => c.category === currentCat);
      listEl.innerHTML = filtered.length
        ? filtered.map(renderContributionCard).join("")
        : `<div class="empty-state">No entries in this category yet.</div>`;

      filtersEl.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          currentCat = btn.getAttribute("data-cat");
          render();
        });
      });
    }

    render();
  }

  function initNotesPage() {
    document.title = `Notes — ${data.profile.name}`;
    const listEl = document.getElementById("all-notes");
    const filtersEl = document.getElementById("notes-filters");
    const searchEl = document.getElementById("notes-search");
    if (!listEl || !filtersEl) return;

    const all = data.notes || [];
    const tags = ["All", ...Array.from(new Set(all.flatMap((n) => n.tags || [])))];
    let activeTag = "All";
    let query = "";

    function render() {
      filtersEl.innerHTML = tags
        .map(
          (t) =>
            `<button type="button" class="filter-pill ${t === activeTag ? "active" : ""}" data-tag="${esc(
              t
            )}">${esc(t)}</button>`
        )
        .join("");

      const q = query.trim().toLowerCase();
      const filtered = all.filter((n) => {
        const matchTag = activeTag === "All" || (n.tags || []).includes(activeTag);
        const matchQuery =
          !q ||
          n.title.toLowerCase().includes(q) ||
          (n.excerpt || "").toLowerCase().includes(q) ||
          (n.tags || []).some((t) => t.toLowerCase().includes(q));
        return matchTag && matchQuery;
      });

      listEl.innerHTML = filtered.length
        ? filtered.map(renderNoteRow).join("")
        : `<div class="empty-state">No matching notes found.</div>`;

      filtersEl.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeTag = btn.getAttribute("data-tag");
          render();
        });
      });
    }

    if (searchEl) {
      searchEl.addEventListener("input", (e) => {
        query = e.target.value;
        render();
      });
    }

    render();
  }

  function attachCopyHandlers(container) {
    container.querySelectorAll(".copy-code-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.nextElementSibling ? btn.nextElementSibling.textContent : "";
        if (navigator.clipboard) {
          navigator.clipboard.writeText(code).then(() => {
            btn.textContent = "Copied!";
            setTimeout(() => (btn.textContent = "Copy"), 1500);
          });
        }
      });
    });
  }

  async function initPostPage() {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const note = (data.notes || []).find((n) => n.slug === slug) || (data.notes || [])[0];

    const headerEl = document.getElementById("post-header");
    const bodyEl = document.getElementById("post-body");
    if (!headerEl || !bodyEl) return;

    if (!note) {
      headerEl.innerHTML = `<h1 class="page-title">Note not found</h1>`;
      bodyEl.innerHTML = `<p>Please return to the <a href="notes.html">Notes</a> page.</p>`;
      return;
    }

    document.title = `${note.title} — ${data.profile.name}`;
    const tagsHtml = (note.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("");
    headerEl.innerHTML = `
      <h1 class="page-title">${esc(note.title)}</h1>
      <div class="article-meta">
        <span>${esc(note.date)}</span>
        ${note.readingTime ? `<span>· ${esc(note.readingTime)}</span>` : ""}
        <div class="tag-row">${tagsHtml}</div>
      </div>
    `;

    let markdownText = "";
    try {
      const response = await fetch(note.file);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      markdownText = await response.text();
    } catch (err) {
      if (note.fallbackMarkdown) {
        markdownText = note.fallbackMarkdown;
      } else {
        bodyEl.innerHTML = `
          <div class="notice-box">
            <strong>Local preview tip:</strong> Browsers block reading external <code>.md</code> files when opened via <code>file://</code>.
            Double-click <code>preview.bat</code> (or publish to GitHub Pages) to view <code>${esc(note.file)}</code> cleanly!
          </div>
        `;
        return;
      }
    }

    // Remove duplicate top H1 if the Markdown file starts with "# Title"
    const cleaned = markdownText.replace(/^\s*#\s+[^\n]+\n+/, "");
    bodyEl.innerHTML = window.renderMarkdown(cleaned);
    attachCopyHandlers(bodyEl);

    // Render inline ($...$) and display ($$...$$) LaTeX math when KaTeX is loaded
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(bodyEl, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }

  function initCvPage() {
    document.title = `CV — ${data.profile.name}`;
    const titleEl = document.getElementById("cv-name");
    const subEl = document.getElementById("cv-subtitle");
    const actionsEl = document.getElementById("cv-actions");

    if (titleEl) {
      titleEl.textContent = data.profile.nativeName
        ? `${data.profile.name} (${data.profile.nativeName})`
        : data.profile.name;
    }
    if (subEl) {
      subEl.textContent = `${data.profile.tagline} · ${data.profile.email}`;
    }
    if (actionsEl) {
      const pdfBtn =
        data.cv && data.cv.pdfUrl
          ? `<a class="btn-pill" href="${esc(data.cv.pdfUrl)}" target="_blank" rel="noopener noreferrer">Download PDF</a>`
          : "";
      actionsEl.innerHTML = `
        ${pdfBtn}
        <button type="button" class="btn-primary" id="print-cv-btn">Print / Save PDF</button>
      `;
      document.getElementById("print-cv-btn").addEventListener("click", () => window.print());
    }

    renderEducationList(document.getElementById("cv-education"));
    renderHonorsList(document.getElementById("cv-honors"));

    const contribEl = document.getElementById("cv-Research") || document.getElementById("cv-contributions");
    if (contribEl) {
      const items = data.Research || data.research || data.contributions || [];
      contribEl.innerHTML = items.map(renderContributionCard).join("");
    }

    const skillsEl = document.getElementById("cv-skills");
    if (skillsEl) {
      skillsEl.innerHTML = (data.skills || [])
        .map(
          (s) => `
          <div class="skill-card">
            <h3>${esc(s.category)}</h3>
            <p>${esc(s.items)}</p>
          </div>
        `
        )
        .join("");
    }
  }

  /* ---------- Bootstrap ---------- */
  const page = document.body.getAttribute("data-page") || "home";
  renderHeader(page);
  renderFooter();

  if (page === "home") initHomePage();
  else if (page === "Research" || page === "contributions") initResearchPage();
  else if (page === "notes") initNotesPage();
  else if (page === "post") initPostPage();
  else if (page === "cv") initCvPage();
})();
