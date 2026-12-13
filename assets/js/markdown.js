/**
 * Lightweight, zero-dependency Markdown renderer for personal notes.
 * Supports ATX & Setext headings, paragraphs, hard line breaks, bold/italic/strike,
 * inline & display math preservation (for KaTeX), inline code, fenced code blocks,
 * links, images (with no-referrer & inline LaTeX SVG support), blockquotes, lists,
 * responsive tables, and horizontal rules.
 */
(function (global) {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeUrl(url) {
    const trimmed = String(url || "").trim();
    if (/^(https?:|mailto:|\/|\.{1,2}\/|#|[a-zA-Z0-9_-]+\.[a-zA-Z0-9._/?#=&%-]+)/.test(trimmed)) {
      return escapeHtml(trimmed);
    }
    return "#";
  }

  function isMathSvgUrl(url) {
    return /\/__latex\//i.test(url) || (/latex/i.test(url) && /\.svg(\?|$)/i.test(url));
  }

  function renderInline(text) {
    // Store protected HTML/code/math tokens so bold/italic rules never corrupt URLs or math
    const tokens = [];
    const stash = (html) => {
      const idx = tokens.length;
      tokens.push(html);
      return `\u0000TOK${idx}\u0000`;
    };

    let safe = escapeHtml(text);

    // 1. Protect inline code spans
    safe = safe.replace(/`([^`]+)`/g, (_, code) => stash(`<code>${code}</code>`));

    // 2. Protect display & inline LaTeX math ($...$ and $$...$$) for KaTeX
    safe = safe.replace(/\$\$([^$]+)\$\$/g, (m) => stash(m));
    safe = safe.replace(/(^|[^\\$])\$([^\s$](?:[^$]*?[^\s$])?)\$/g, (_, prefix, body) => {
      return prefix + stash(`$${body}$`);
    });

    // 3. Protect images: ![alt](url) — add referrerpolicy="no-referrer" for external CDNs like Yuque
    safe = safe.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, rawUrl) => {
      const url = sanitizeUrl(rawUrl);
      const cls = isMathSvgUrl(rawUrl) ? ' class="math-svg"' : "";
      return stash(
        `<img src="${url}" alt="${alt}"${cls} loading="lazy" referrerpolicy="no-referrer" />`
      );
    });

    // 4. Protect links: [label](url)
    safe = safe.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, rawUrl) => {
      const href = sanitizeUrl(rawUrl);
      const isExternal = /^https?:/.test(href);
      const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
      return stash(`<a href="${href}"${attrs}>${label}</a>`);
    });

    // 5. Bold, italic, strikethrough (now completely safe from URLs & code!)
    safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    safe = safe.replace(/__([^_]+)__/g, "<strong>$1</strong>");
    safe = safe.replace(/~~([^~]+)~~/g, "<del>$1</del>");
    safe = safe.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, "$1<em>$2</em>");

    // 6. Restore all stashed tokens
    safe = safe.replace(/\u0000TOK(\d+)\u0000/g, (_, idx) => tokens[Number(idx)]);
    return safe;
  }

  function isSetextUnderline(line) {
    if (typeof line !== "string") return 0;
    if (/^\s*={3,}\s*$/.test(line)) return 2; // Title === -> <h2>
    if (/^\s*-{3,}\s*$/.test(line)) return 3; // Title --- -> <h3>
    return 0;
  }

  function isTableStart(lines, idx) {
    return (
      idx + 1 < lines.length &&
      lines[idx].includes("|") &&
      /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(lines[idx + 1])
    );
  }

  function isBlockBoundary(lines, idx) {
    const line = lines[idx];
    if (/^\s*$/.test(line)) return true;
    if (/^(#{1,6}\s+|```|\$\$|>\s?|\s*[-*+]\s+|\s*\d+\.\s+|(\s*[-*_]\s*){3,}$)/.test(line)) {
      return true;
    }
    if (isTableStart(lines, idx)) return true;
    // Next line is a Setext underline (=== or ---), so current line starts a heading!
    if (idx + 1 < lines.length && isSetextUnderline(lines[idx + 1]) && !/^\s*$/.test(line)) {
      return true;
    }
    return false;
  }

  function renderMarkdown(md) {
    const lines = String(md || "").replace(/\r\n?/g, "\n").split("\n");
    const out = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Blank line
      if (/^\s*$/.test(line)) {
        i++;
        continue;
      }

      // Fenced code block
      const fenceMatch = line.match(/^```([\w-]*)\s*$/);
      if (fenceMatch) {
        const lang = fenceMatch[1] ? ` data-lang="${escapeHtml(fenceMatch[1])}"` : "";
        const codeLines = [];
        i++;
        while (i < lines.length && !/^```\s*$/.test(lines[i])) {
          codeLines.push(lines[i]);
          i++;
        }
        i++; // skip closing fence
        out.push(
          `<pre${lang}><button class="copy-code-btn" type="button">Copy</button><code>${escapeHtml(
            codeLines.join("\n")
          )}</code></pre>`
        );
        continue;
      }

      // Multi-line display math block ($$ ... $$)
      if (/^\s*\$\$\s*$/.test(line)) {
        const mathLines = [];
        i++;
        while (i < lines.length && !/^\s*\$\$\s*$/.test(lines[i])) {
          mathLines.push(lines[i]);
          i++;
        }
        i++; // skip closing $$
        out.push(`<p class="math-block">$$\n${escapeHtml(mathLines.join("\n"))}\n$$</p>`);
        continue;
      }

      // Setext heading: "Title" followed by "====" or "----"
      if (i + 1 < lines.length && isSetextUnderline(lines[i + 1])) {
        const level = isSetextUnderline(lines[i + 1]);
        out.push(`<h${level}>${renderInline(line.trim())}</h${level}>`);
        i += 2;
        continue;
      }

      // Horizontal rule
      if (/^(\s*[-*_]\s*){3,}$/.test(line)) {
        out.push("<hr />");
        i++;
        continue;
      }

      // ATX headings (# to ######)
      const headingMatch = line.match(/^(#{1,6})\s+(.*)$/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        out.push(`<h${level}>${renderInline(headingMatch[2].trim())}</h${level}>`);
        i++;
        continue;
      }

      // Blockquote
      if (/^>\s?/.test(line)) {
        const quoteLines = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) {
          quoteLines.push(lines[i].replace(/^>\s?/, ""));
          i++;
        }
        out.push(`<blockquote>${renderMarkdown(quoteLines.join("\n"))}</blockquote>`);
        continue;
      }

      // Markdown table (header + separator row)
      if (isTableStart(lines, i)) {
        const splitRow = (row) =>
          row
            .trim()
            .replace(/^\|/, "")
            .replace(/\|$/, "")
            .split("|")
            .map((cell) => cell.trim());

        const headers = splitRow(line);
        i += 2; // skip header & separator
        const bodyRows = [];
        while (i < lines.length && lines[i].includes("|") && !/^\s*$/.test(lines[i])) {
          bodyRows.push(splitRow(lines[i]));
          i++;
        }

        const thead = `<thead><tr>${headers
          .map((h) => `<th>${renderInline(h)}</th>`)
          .join("")}</tr></thead>`;
        const tbody = `<tbody>${bodyRows
          .map(
            (r) =>
              `<tr>${headers
                .map((_, idx) => `<td>${renderInline(r[idx] || "")}</td>`)
                .join("")}</tr>`
          )
          .join("")}</tbody>`;
        out.push(`<div class="table-wrap"><table>${thead}${tbody}</table></div>`);
        continue;
      }

      // Unordered list
      if (/^\s*[-*+]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
          items.push(lines[i].replace(/^\s*[-*+]\s+/, ""));
          i++;
        }
        out.push(`<ul>${items.map((it) => `<li>${renderInline(it)}</li>`).join("")}</ul>`);
        continue;
      }

      // Ordered list
      if (/^\s*\d+\.\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          items.push(lines[i].replace(/^\s*\d+\.\s+/, ""));
          i++;
        }
        out.push(`<ol>${items.map((it) => `<li>${renderInline(it)}</li>`).join("")}</ol>`);
        continue;
      }

      // Paragraph (accumulate consecutive plain lines; preserve two-space hard line breaks)
      const paraLines = [];
      while (i < lines.length && !isBlockBoundary(lines, i)) {
        paraLines.push(lines[i]);
        i++;
      }

      let rendered = "";
      for (let k = 0; k < paraLines.length; k++) {
        const raw = paraLines[k];
        const hasHardBreak = /  $/.test(raw);
        rendered += renderInline(raw.trim());
        if (k < paraLines.length - 1) {
          rendered += hasHardBreak ? "<br />" : " ";
        }
      }

      // If a standalone paragraph contains only a single math SVG formula, center it cleanly
      const isStandaloneMathSvg = /^\s*<img\b[^>]*class="math-svg"[^>]*>\s*$/.test(rendered);
      out.push(isStandaloneMathSvg ? `<p class="math-block">${rendered}</p>` : `<p>${rendered}</p>`);
    }

    return out.join("\n");
  }

  global.renderMarkdown = renderMarkdown;
})(window);
