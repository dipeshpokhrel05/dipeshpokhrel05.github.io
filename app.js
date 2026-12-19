(function () {
  "use strict";

  const site = window.SITE;
  const projects = [];
  const app = document.getElementById("app");

  if (!site || !app) {
    throw new Error("Portfolio setup is incomplete: SITE data or #app is missing.");
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[character];
    });
  }

  function safeHref(value) {
    const href = String(value || "").trim();
    if (/^(https?:|mailto:)/i.test(href)) return href;
    if (href && !/^[a-z][a-z\d+.-]*:/i.test(href) && !href.startsWith("//") && !href.includes("\\")) {
      return href;
    }
    return "";
  }

  function externalLink(value, label, className) {
    const href = safeHref(value);
    if (!href) return "";
    const external = /^https?:/i.test(href);
    return `<a class="${escapeHtml(className || "")}" href="${escapeHtml(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${escapeHtml(label)}</a>`;
  }

  function iconLink(value, label, icon) {
    const href = safeHref(value);
    if (!href) return "";
    return `<a class="icon-link" href="${escapeHtml(href)}" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">${escapeHtml(icon)}</span></a>`;
  }

  function renderTags(tags, className) {
    if (!Array.isArray(tags) || tags.length === 0) return "";
    return `<div class="${escapeHtml(className || "tag-list")}">${tags.map(function (tag) {
      return `<span class="tag">${escapeHtml(tag)}</span>`;
    }).join("")}</div>`;
  }

  function renderProject(project, index, featured) {
    const imagePath = safeHref(project.image);
    const image = imagePath
      ? `<img class="${featured ? "flagship-image" : "featured-project-image"}" src="${escapeHtml(imagePath)}" alt="${escapeHtml(project.imageAlt || project.title)}" loading="lazy">`
      : "";
    const tags = renderTags(project.tags, featured ? "flagship-tags" : "featured-project-tags");
    const caseStudyLink = externalLink(`case-study.html?project=${encodeURIComponent(project.slug)}`, "Read the case study", "project-link");
    const projectLink = project.link ? externalLink(project.link, "Project link →", "project-link") : "";
    const label = project.type === "poc" ? "Proof of concept" : featured ? "Featured project" : `Project ${String(index + 1).padStart(2, "0")}`;

    return `<article class="${featured ? "flagship-card" : "featured-project-card"}">
      ${image}
      <div class="${featured ? "flagship-body" : "featured-project-content"}">
        <div class="project-copy">
          <p class="project-kicker">${escapeHtml(label)}</p>
          <h3>${escapeHtml(project.title)}</h3>
          <p class="project-summary">${escapeHtml(project.summary)}</p>
          ${tags}
        </div>
        <dl class="project-metrics">
          <div class="project-metric"><dt>Outcome</dt><dd>${escapeHtml(project.outcome)}</dd></div>
        </dl>
        <div class="project-links">${caseStudyLink}${projectLink}</div>
      </div>
    </article>`;
  }

  function renderMoreCard(item) {
    const status = item.status ? `<span class="status-label">${escapeHtml(item.status)}</span>` : "";
    const tags = renderTags(item.tags, "other-tags");
    const hidden = item.category === "data" ? "" : " hidden";
    const link = item.slug ? externalLink(`case-study.html?project=${encodeURIComponent(item.slug)}`, "Read the case study →", "other-link") : "";
    return `<article class="other-project-card" data-work-category="${escapeHtml(item.category)}"${hidden}>
      ${status}<h4>${escapeHtml(item.title)}</h4><p>${escapeHtml(item.description)}</p>${tags}${link ? `<div class="other-links">${link}</div>` : ""}
    </article>`;
  }

  function renderHeader(isCaseStudy) {
    const home = isCaseStudy ? "index.html#top" : "#top";
    return `<header class="navbar">
      <a class="navbar-logo" href="${home}" aria-label="${escapeHtml(site.name)} home">${escapeHtml(site.name)}</a>
      <div class="navbar-right">
        <button class="theme-toggle" type="button" aria-label="Switch to dark mode" title="Switch theme">☾</button>
        ${iconLink(`mailto:${site.email}`, "Email", "✉")}
        ${iconLink(site.linkedin, "LinkedIn", "in")}
        ${iconLink(site.github, "GitHub", "GH")}
      </div>
    </header>`;
  }

  function renderAbout() {
    const companies = Array.from(new Set(site.experience.map(function (item) {
      return item[1].split(",").pop().trim().replace(/\s+BI Team$/, "");
    })));
    const flow = site.architecture.stages.map(function (stage) {
      return `<span>${escapeHtml(stage.title)}</span>`;
    }).join('<span class="flow-arrow" aria-hidden="true">→</span>');

    return `<section class="about-me" id="top">
      <div class="about-container">
        <div class="about-hero">
          <div class="about-intro">
            <p class="about-kicker">${escapeHtml(site.role)}</p>
            <h1 class="about-title">${escapeHtml(site.headline)}</h1>
            <p class="about-lead">${escapeHtml(site.intro)}</p>
            <div class="about-cta-row">
              <a class="about-cta primary" href="#projects">View projects</a>
              <a class="about-cta secondary" href="#contact">Get in touch</a>
            </div>
          </div>
        </div>
        <div class="proof-grid">
          ${site.results.map(function (result) {
            return `<article class="proof-card"><h3>${escapeHtml(result[0])}</h3><p>${escapeHtml(result[1])}</p></article>`;
          }).join("")}
        </div>
        <div class="about-details">
          <p>${escapeHtml(site.about)}</p>
          <div class="platform-summary">
            <p><strong>Platform architecture:</strong> ${escapeHtml(site.architecture.intro)}</p>
            <div class="architecture-flow" aria-label="Platform stages">${flow}</div>
          </div>
        </div>
        <div class="companies-strip">
          <p class="companies-title">Experience includes</p>
          <div class="companies-grid">${companies.map(function (company) {
            return `<div class="company-logo-card">${escapeHtml(company)}</div>`;
          }).join("")}</div>
        </div>
        <div class="experience-strip">
          <h3>Experience</h3>
          <ul class="experience-list">${site.experience.map(function (item) {
            return `<li><span>${escapeHtml(item[0])}</span><strong>${escapeHtml(item[1])}</strong></li>`;
          }).join("")}</ul>
        </div>
        <div class="skills-columns">
          ${site.skills.map(function (skill) {
            return `<article class="skills-card"><h4>${escapeHtml(skill.category)}</h4><p>${skill.items.map(escapeHtml).join(", ")}.</p></article>`;
          }).join("")}
        </div>
      </div>
    </section>`;
  }

  function renderMoreWork() {
    const work = site.more.map(function (item) {
      return {
        title: item.title,
        description: item.description,
        category: item.category,
        slug: item.slug,
        role: item.role,
        outcome: item.outcome,
        flow: item.flow,
        caseStudy: item.caseStudy,
        tags: item.tags
      };
    });

    projects.filter(function (project) { return project.type === "poc"; }).forEach(function (project) {
      work.push({
        title: project.title,
        description: project.summary,
        category: "ai",
        slug: site.projectFiles[projects.indexOf(project)],
        tags: project.tags
      });
    });

    site.planned.forEach(function (item) {
      work.push({
        title: item.title,
        description: item.description,
        category: "ai",
        status: item.status,
        tags: []
      });
    });

    return `<div class="other-projects-section">
      <h3 class="other-projects-title">More Work</h3>
      <p class="other-projects-subtitle">Additional projects and experiments.</p>
      <div class="project-tabs" aria-label="Project areas">
        <button class="project-tab active" type="button" aria-pressed="true" data-work-filter="data">Data &amp; Analytics</button>
        <button class="project-tab" type="button" aria-pressed="false" data-work-filter="ai">AI &amp; Experiments</button>
      </div>
      <div class="other-projects-grid">${work.map(renderMoreCard).join("")}</div>
    </div>`;
  }

  function renderProjects() {
    const mainProjects = projects.map(function (project, index) {
      return Object.assign({ slug: site.projectFiles[index] }, project);
    }).filter(function (project) { return project.type === "project"; });
    const flagship = mainProjects.length ? renderProject(mainProjects[0], 0, true) : "";
    const featured = mainProjects.slice(1).map(function (project, index) {
      return renderProject(project, index + 1, false);
    }).join("");

    return `<section class="project-list" id="projects">
      <h2>Projects</h2>
      ${flagship}
      ${featured ? `<div class="featured-projects-section"><h3 class="featured-title">Featured Projects</h3><div class="featured-grid">${featured}</div></div>` : ""}
      ${renderMoreWork()}
    </section>`;
  }

  function renderContact() {
    return `<section class="contact-section" id="contact">
      <h2>Contact Me</h2>
      <form class="contact-form" id="contact-form">
        <label for="contact-name">Your Name</label>
        <input id="contact-name" name="name" autocomplete="name" required>
        <label for="contact-email">Your Email</label>
        <input id="contact-email" name="email" type="email" autocomplete="email" required>
        <label for="contact-message">Your Message</label>
        <textarea id="contact-message" name="message" rows="5" required></textarea>
        <button class="contact-submit" type="submit">Send Message</button>
        <p class="contact-status" id="contact-status" role="status"></p>
        <p>Prefer direct email? ${externalLink(`mailto:${site.email}`, site.email, "contact-email")}</p>
      </form>
    </section>`;
  }

  function renderFooter() {
    return `<footer class="footer"><div class="footer-inner">© ${new Date().getFullYear()} ${escapeHtml(site.name)}</div></footer>`;
  }

  function caseStudyContent(value, fallback) {
    const content = value || fallback;
    if (Array.isArray(content)) {
      return `<ul>${content.map(function (item) { return `<li>${escapeHtml(item)}</li>`; }).join("")}</ul>`;
    }
    return `<p>${escapeHtml(content)}</p>`;
  }

  function findCaseStudy(slug) {
    const index = site.projectFiles.indexOf(slug);
    if (index >= 0 && projects[index]) {
      return Object.assign({ slug: slug }, projects[index]);
    }
    const moreItem = site.more.find(function (item) { return item.slug === slug; });
    if (moreItem) {
      return {
        slug: slug,
        title: moreItem.title,
        summary: moreItem.description,
        outcome: moreItem.outcome || moreItem.description,
        role: moreItem.role || "Add your role and responsibilities.",
        tags: moreItem.tags || [],
        flow: moreItem.flow || [],
        caseStudy: moreItem.caseStudy || {}
      };
    }
    return null;
  }

  function renderCaseStudy() {
    const slug = new URLSearchParams(window.location.search).get("project");
    const project = slug ? findCaseStudy(slug) : null;
    if (!project) {
      return `<main class="page-template" id="main"><p><a href="index.html#projects">← Back to Projects</a></p><h1 class="page-title">Case study not found</h1><p>Choose a project from the portfolio to view its case study.</p></main>`;
    }

    const details = project.caseStudy || {};
    const stack = Array.isArray(project.tags) && project.tags.length ? project.tags.join(", ") : "[Add the tools and technologies used.]";
    const context = details.context || "[Add the business context, stakeholders, and scope of this work.]";
    const approach = Array.isArray(project.flow) && project.flow.length
      ? `<ol class="case-study-steps">${project.flow.map(function (step) { return `<li>${escapeHtml(step)}</li>`; }).join("")}</ol>`
      : caseStudyContent(details.approach, "[Describe the approach and the key decisions made.]");
    const sections = [
      { id: "problem", title: "The Problem", content: caseStudyContent(details.problem, "[Describe the problem, who it affected, and why it mattered.]") },
      { id: "approach", title: "The Approach", content: approach },
      { id: "implementation", title: "Implementation", content: caseStudyContent(details.implementation, "[Describe the architecture, tools, and important technical decisions.]") },
      { id: "results", title: "Results", content: caseStudyContent(details.results || project.outcome, "[Add measured outcomes and supporting evidence.]") },
      { id: "limitations", title: "Limitations", content: caseStudyContent(details.limitations, "[Document constraints, trade-offs, and what did not work.]") },
      { id: "takeaways", title: "What I Took Away", content: caseStudyContent(details.takeaways, "[Add lessons learned and possible next steps.]") }
    ];
    const detailText = Object.keys(details).map(function (key) {
      return Array.isArray(details[key]) ? details[key].join(" ") : details[key];
    }).join(" ");
    const words = `${project.summary} ${project.role} ${project.outcome} ${stack} ${context} ${detailText} ${(project.flow || []).join(" ")}`.split(/\s+/).length;
    const readingTime = Math.max(1, Math.ceil(words / 200));
    const metadata = [
      ["ROLE", project.role || "[Add your role.]"],
      ["STACK", stack],
      ["CONTEXT", context],
      ["OUTCOME", project.outcome || "[Add the outcome.]"]
    ];

    return `<main class="page-template" id="main">
      <section>
        <header class="page-header">
          <a class="back-link" href="index.html#projects">← Back to Projects</a>
          <p class="reading-time">${readingTime} min read</p>
          <h1 class="page-title">${escapeHtml(project.title)}</h1>
          <div class="project-meta">${metadata.map(function (item) {
            return `<article class="project-meta-item"><strong>${escapeHtml(item[0])}</strong><p>${escapeHtml(item[1])}</p></article>`;
          }).join("")}</div>
        </header>
        <div class="content-layout">
          <aside class="table-of-contents">
            <h2>Contents</h2>
            <nav aria-label="Case study contents">${sections.map(function (section) {
              return `<a href="#${section.id}">${escapeHtml(section.title)}</a>`;
            }).join("")}</nav>
          </aside>
          <article class="page-content">
            <p class="case-study-summary">${escapeHtml(project.summary)}</p>
            ${sections.map(function (section) {
              return `<section id="${section.id}"><h2>${escapeHtml(section.title)}</h2>${section.content}</section>`;
            }).join("")}
          </article>
        </div>
        <footer class="page-footer">
          <div class="case-study-cta"><h2>Interested in this kind of work?</h2><p>Get in touch to discuss data platforms, analytics engineering, or applied AI.</p>${externalLink(`mailto:${site.email}`, "Contact me →", "contact-email")}</div>
          <div class="page-navigation"><a href="index.html#projects">← Back to Projects</a></div>
        </footer>
        <button class="scroll-to-top" type="button" aria-label="Scroll to top">↑</button>
      </section>
    </main>`;
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const toggle = document.querySelector(".theme-toggle");
    if (toggle) {
      const nextTheme = theme === "dark" ? "light" : "dark";
      toggle.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
      toggle.setAttribute("title", `Switch to ${nextTheme} mode`);
      toggle.textContent = theme === "dark" ? "☼" : "☾";
    }
  }

  function setupInteractions() {
    const toggle = document.querySelector(".theme-toggle");
    toggle.addEventListener("click", function () {
      const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(theme);
      try {
        localStorage.setItem("portfolio-theme", theme);
      } catch (error) {
        console.warn("Theme preference could not be saved in this browser.", error);
      }
    });

    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
      contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const formData = new FormData(contactForm);
        const name = String(formData.get("name") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const message = String(formData.get("message") || "").trim();
        const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
        document.getElementById("contact-status").textContent = "Opening your email application. If it does not open, email me directly.";
        window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      });
    }

    const scrollToTop = document.querySelector(".scroll-to-top");
    if (scrollToTop) {
      const updateScrollButton = function () {
        scrollToTop.classList.toggle("visible", window.scrollY > 400);
      };
      window.addEventListener("scroll", updateScrollButton, { passive: true });
      scrollToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      updateScrollButton();
    }

    document.querySelectorAll(".project-tab").forEach(function (button) {
      button.addEventListener("click", function () {
        const category = button.dataset.workFilter;
        document.querySelectorAll(".project-tab").forEach(function (tab) {
          const selected = tab === button;
          tab.classList.toggle("active", selected);
          tab.setAttribute("aria-pressed", String(selected));
        });
        document.querySelectorAll(".other-project-card").forEach(function (card) {
          card.hidden = card.dataset.workCategory !== category;
        });
      });
    });
  }

  function render() {
    const isCaseStudy = document.body.dataset.page === "case-study";
    if (isCaseStudy) {
      const slug = new URLSearchParams(window.location.search).get("project");
      const project = slug ? findCaseStudy(slug) : null;
      document.title = project ? `${project.title} | ${site.name}` : `Case study | ${site.name}`;
      app.innerHTML = `${renderHeader(true)}${renderCaseStudy()}${renderFooter()}`;
    } else {
      document.title = `${site.name} | ${site.role}`;
      app.innerHTML = `${renderHeader(false)}<main id="main">${renderAbout()}${renderProjects()}${renderContact()}</main>${renderFooter()}`;
    }
    setupInteractions();
  }

  window.addProject = function (project) {
    const currentScript = document.currentScript;
    const index = Number(currentScript && currentScript.dataset.index);
    if (!Number.isInteger(index) || index < 0 || !project || !project.title) {
      throw new Error("A project file must be loaded with an index and provide a title.");
    }
    projects[index] = project;
  };

  function loadProjects() {
    return Promise.all(site.projectFiles.map(function (file, index) {
      return new Promise(function (resolve, reject) {
        const script = document.createElement("script");
        script.src = `projects/${encodeURIComponent(file)}.js`;
        script.dataset.index = String(index);
        script.onload = function () {
          if (!projects[index]) {
            reject(new Error(`Project file "${file}" did not register a project.`));
            return;
          }
          resolve();
        };
        script.onerror = function () {
          reject(new Error(`Could not load project file "${file}".`));
        };
        document.body.appendChild(script);
      });
    }));
  }

  try {
    const savedTheme = localStorage.getItem("portfolio-theme");
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(savedTheme || (prefersDark ? "dark" : "light"));
  } catch (error) {
    console.warn("Saved theme preference is unavailable; using the default theme.", error);
  }

  Promise.resolve().then(loadProjects).then(render).catch(function (error) {
    console.error("Portfolio could not be rendered.", error);
    app.innerHTML = `<p class="load-error" role="alert">Some portfolio content could not be loaded. Please check the project files and refresh the page.</p>`;
  });
}());
