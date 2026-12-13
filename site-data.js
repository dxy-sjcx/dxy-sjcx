/**
 * ============================================================================
 *  YOUR PERSONAL WEBSITE DATA (Edit this file to customize almost everything!)
 * ============================================================================
 *  Tip for beginners:
 *  - Keep the quotes ("...") and commas (,) intact when editing.
 *  - Replace placeholder text with your own details whenever you're ready.
 *  - To change your profile photo, drop your image into `assets/` (e.g.
 *    `assets/avatar.jpg`) and update `profile.avatar` below.
 */

window.SITE_DATA = {
  profile: {
    name: "Xinyan Du",
    nativeName: "杜鑫研", // Leave as "" if you prefer English only
    tagline: "Southeast University | Computer Science Undergraduate",
    location: "Nanjing, China",
    avatar: "assets/avatar.jpg", // Replace with "assets/avatar.jpg" after adding your photo
    email: "dxy-sjcx@seu.edu.cn",
    bio: [
      "Hi! I am an undergraduate student majoring in Computer Science at Southeast University. I enjoy exploring and writing down interesting things I learn along the way.",
      "This homepage serves as a small digital notebook for my research or just personal projects, and some notes. Feel free to reach out if anything here sparks a conversation!"
    ],
    interests: [
      "Machine Learning",
      "Embodied Intelligence",
      "Uncertainty Quantification"
    ],
    socials: [
      { label: "Email", url: "dxy-sjcx@seu.edu.cn", icon: "mail" },
      { label: "GitHub", url: "https://github.com/dxy-sjcx", icon: "github" },
      // Uncomment any of these when you want to show them:
      // { label: "Google Scholar", url: "https://scholar.google.com/", icon: "scholar" },
      // { label: "LinkedIn", url: "https://www.linkedin.com/", icon: "linkedin" },
      { label: "CV", url: "cv.html", icon: "cv" }
    ]
  },

  /**
   * RESEARCH & PROJECTS
   * --------------------------------------------------------------------------
   * Highlight your papers, research, and projects.
   * `featured: true` items appear on the Home page; all items appear on `Research.html`.
   */
  Research: [
    {
      venue: "VI-EDL",
      badge: "arXiv preprint",
      year: "2026",
      category: "Research",
      image: "assets/images/VIEDL.png",
      title: "Variational Inference for Evidential Deep Learning",
      summary:
        "Implemented a variational inference framework for evidential deep learning, addressing the issue of excessive evidence growth and improving uncertainty quantification in deep neural networks.",
      //myContribution:
      //  "",
      tags: ["Variational Inference", "Evidential Deep Learning", "Uncertainty Quantification", "Machine Learning"],
      featured: true,
      abstract:
        "Evidential deep learning (EDL) offers a promising approach to quantify uncertainty in deep neural networks. However, EDL often suffers from excessive evidence growth, leading to overconfident predictions and poor generalization. In this work, we propose a novel variational inference framework for EDL that effectively mitigates the issue of excessive evidence growth. Our approach introduces a regularization term that encourages the model to learn more calibrated uncertainty estimates, resulting in improved performance on various benchmark datasets. Experimental results demonstrate that our method outperforms existing EDL techniques in terms of both predictive accuracy and uncertainty quantification.",
      links: [
        // { label: "Pull Request", url: "https://github.com/dxy-sjcx" },
        { label: "arXiv", url: "https://arxiv.org/abs/2605.26477v1" }
      ]
    }
    // ========================================================================
    // EXAMPLE WITH PICTURE, AUTHORS & COLLAPSIBLE ABSTRACT (remember to add a
    // comma `,` after the `}` above when you uncomment this block!):
    // ========================================================================
    // ,{
    //   venue: "arXiv preprint",            // Shown above the picture (falls back to `badge` if omitted)
    //   badge: "PREPRINT",
    //   year: "2026",
    //   category: "Research",
    //   image: "assets/images/paper-fig.png", // Put your image in `assets/images/` and point here
    //   title: "Your Paper or Project Title Goes Here",
    //   authors: "Co-Author A*, **Xinyan Du***, Co-Author B", // Wrap your own name in **...** to bold it
    //   summary:
    //     "A concise 1–2 sentence overview of what this work achieves and why it matters.",
    //   abstract:
    //     "Paste your full abstract here. On the webpage, it stays neatly collapsed behind a clickable '▸ Abstract' toggle so the page remains clean and easy to scan.",
    //   tags: ["Machine Learning", "Uncertainty"],
    //   featured: true,
    //   links: [
    //     { label: "arXiv", url: "https://arxiv.org/abs/xxxx.xxxxx" },
    //     { label: "Project", url: "https://github.com/your-username/your-repo" },
    //     { label: "Code", url: "https://github.com/your-username/your-repo" }
    //   ]
    // }
    // {
    //   badge: "SYS",
    //   year: "2026",
    //   category: "Course Project",
    //   title: "Mini Operating System Lab & Shell",
    //   summary:
    //     "Implemented core OS primitives including process scheduling, virtual memory page tables, and a Unix-like interactive shell.",
    //   myContribution:
    //     "Designed the copy-on-write fork handler, built automated grading scripts, and wrote step-by-step lab reflection notes.",
    //   tags: ["C", "RISC-V", "Operating Systems"],
    //   featured: true,
    //   links: [
    //     { label: "Code", url: "https://github.com/your-username" }
    //   ]
    // },
    // {
    //   badge: "APP",
    //   year: "2025",
    //   category: "Personal Project",
    //   title: "Campus Study Helper / Personal Tool",
    //   summary:
    //     "A lightweight web utility built to organize coursework deadlines, share class notes, and practice full-stack development.",
    //   myContribution:
    //     "Built the frontend UI and backend API from scratch and deployed it for classmates to use.",
    //   tags: ["JavaScript", "HTML/CSS", "Node.js"],
    //   featured: false,
    //   links: [
    //     { label: "Code", url: "https://github.com/your-username" },
    //     { label: "Demo", url: "#" }
    //   ]
    // }
  ],

  /**
   * BLOG / NOTES
   * --------------------------------------------------------------------------
   * Write your articles as Markdown (.md) files inside the `posts/` folder,
   * then add an entry below. Newest notes go at the top.
   */
  notes: [
    {
      slug: "welcome",
      title: "Welcome to My Homepage (How to Write New Notes)",
      date: "2026-12-13",
      readingTime: "2 min read",
      tags: ["Meta", "Guide"],
      excerpt:
        "A quick starter note showing how this website works and how easy it is to publish new thoughts in Markdown.",
      file: "posts/welcome.md",
      // Optional fallback so the starter post still works if you double-click index.html locally:
      fallbackMarkdown: `# Welcome to My Homepage

This is your first note! Writing things down is one of the best ways to clarify your thinking and keep track of what you have learned.

## How to add a new note

1. Create a new Markdown file inside the \`posts/\` folder, for example \`posts/my-new-idea.md\`.
2. Add one entry to the \`notes\` list in \`site-data.js\`.
3. Preview locally with \`preview.bat\` (or push to GitHub Pages), and your note is live!

## What you can write in Markdown

- **Ideas & Reflections**: Interesting papers, talks, or weekend experiments.
- **Debugging Logs**: That tricky bug you spent 4 hours solving—future you will thank you.
- **Course Notes**: Clean summaries of algorithms, operating systems, or machine learning topics.

> "The faintest ink is more powerful than the strongest memory."

\`\`\`python
def hello_world():
    print("Hello from my new personal website!")
\`\`\`

Feel free to edit or delete this post once you write your own!`
    },
    {
      slug: "dex-hand",
      title: "Dex-hand paper reading",
      date: "2026-11-28",
      readingTime: "5 min read",
      tags: ["Embodied Intelligence", "Robotics"],
      excerpt:
        "Recording about the feeling that disscuss with GPT 6.3",
      file: "posts/dex-hand.md",
//       fallbackMarkdown: `# How I Tracked Down My First Open-Source Bug

// This is a sample post demonstrating how you can document an engineering contribution or an interesting technical discovery.

// ## 1. The Problem

// While using an open-source library for a class project, I noticed that repeated runs gradually increased memory usage until the script slowed down.

// ## 2. Investigating the Root Cause

// Instead of guessing, I wrote a tiny 10-line reproduction script and checked what objects stayed alive between iterations:

// \`\`\`python
// import tracemalloc

// tracemalloc.start()
// for step in range(5):
//     run_worker_once()
//     current, peak = tracemalloc.get_traced_memory()
//     print(f"step={step}: current={current / 1024:.1f} KiB, peak={peak / 1024:.1f} KiB")
// \`\`\`

// ### What I Measured

// | Version | After 1 Run | After 5 Runs | Result |
// | --- | --- | --- | --- |
// | Before fix | 124 KiB | 618 KiB | Unbounded growth |
// | After fix | 120 KiB | 122 KiB | Stable memory |

// ## 3. Takeaways

// 1. Always start with a **minimal reproducible example**.
// 2. Keep pull requests small, focused, and backed by a regression test.
// 3. Writing a short postmortem helps solidify what you learned and makes your work easy to share.`
    }
  ],

  /**
   * EDUCATION
   */
  education: [
    {
      period: "2023 – 2027 (Expected)",
      degree: "B.S. in Computer Science and Technology",
      institution: "southeast University",
      detail: "Relevant Coursework: Data Structures & Algorithms, Computer Systems (CSAPP), Operating Systems, Machine Learning."
    }
  ],

  /**
   * HONORS & AWARDS
   */
  honors: [
    {
      year: "2026",
      title: "University Academic Excellence Scholarship",
      note: "Top 5% in the Department of Computer Science"
    },
    {
      year: "2025",
      title: "ICPC Regional Programming Contest",
      note: "In Wuhan Regional Contest, gold medal"
    },
    {
      year: "2025",
      title: "ICPC East-Aisa Final Programming Contest",
      note: "silver medal"
    }
  ],

  /**
   * SKILLS (Shown on the CV page)
   */
  skills: [
    {
      category: "Languages",
      items: "Python, C / C++, JavaScript, SQL, Shell"
    },
    {
      category: "Tools & Systems",
      items: "Git, Linux, Docker, VS Code, LaTeX"
    },
    {
      category: "Areas of Interest",
      items: "Operating Systems, Deep Learning, Web Development"
    }
  ],

  /**
   * FOOTER & CV OPTIONS
   */
  footer: {
    copyrightName: "Xinyan Du",
    note: "Hosted on GitHub Pages · Built with clean HTML, CSS & JS"
  },
  cv: {
    // Optional: if you have a PDF resume, put it in `assets/cv.pdf` and set this to "assets/cv.pdf"
    pdfUrl: "assets/cv.pdf"
  }
};
