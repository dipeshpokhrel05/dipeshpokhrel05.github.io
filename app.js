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

  function renderTags(tags) {
    if (!Array.isArray(tags) || tags.length === 0) return "";
    return `<div class="tag-list" aria-label="Technologies">${tags.map(function (tag) {
      return `<span class="tag">${escapeHtml(tag)}</span>`;
    }).join("")}</div>`;
  }

  function renderProject(project, index) {
    const flow = Array.isArray(project.flow) ? project.flow : [];
    const imagePath = safeHref(project.image);
    const visualContent = imagePath
      ? `<img src="${escapeHtml(imagePath)}" alt="${escapeHtml(project.imageAlt || project.title)}" loading="lazy">`
      : `<p class="project-visual-label">Delivery flow</p>${flow.map(function (step) {
        return `<div class="project-step">${escapeHtml(step)}</div>`;
      }).join("")}`;
    const role = project.role ? `<p><strong>My role.</strong> ${escapeHtml(project.role)}</p>` : "";
    const flowList = flow.length
      ? `<p><strong>How it works.</strong> ${flow.map(escapeHtml).join(" → ")}</p>`
      : "";
    const details = role || flowList
      ? `<details class="project-extra"><summary>Explore the case study</summary><div class="project-detail">${role}${flowList}</div></details>`
      : "";
    const link = project.link ? externalLink(project.link, "View project ↗", "text-link") : "";

    return `<article class="project-card">
      <div>
        <p class="project-kicker">${project.type === "poc" ? "Proof of concept" : `Case study ${String(index + 1).padStart(2, "0")}`}</p>
        <h3>${escapeHtml(project.title)}</h3>
        <p class="project-summary">${escapeHtml(project.summary)}</p>
        <div class="project-outcome">${escapeHtml(project.outcome)}</div>
        ${renderTags(project.tags)}
      </div>
      <div class="project-visual">${visualContent}</div>
      ${details}
      ${link ? `<div class="project-links">${link}</div>` : ""}
    </article>`;
  }

  function renderList(items, renderItem) {
    return Array.isArray(items) ? items.map(renderItem).join("") : "";
  }

  function renderHeader() {
    const github = externalLink(site.github, "GitHub", "icon-link");
    const linkedin = externalLink(site.linkedin, "LinkedIn", "icon-link");
    return `<header class="site-header">
      <div class="nav-wrap">
        <a class="brand" href="#top" aria-label="${escapeHtml(site.name)} home"><span class="brand-mark">DP</span>${escapeHtml(site.name)}</a>
        <button class="menu-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="nav-panel">☰</button>
        <div class="nav-panel" id="nav-panel">
          <nav class="nav-links" aria-label="Main navigation">
            <a href="#about">About</a><a href="#projects">Projects</a><a href="#expertise">Expertise</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
          </nav>
          <div class="nav-actions">
            ${github}${linkedin}
            <button class="theme-toggle" type="button" aria-label="Switch to dark theme" title="Switch theme">◐</button>
          </div>
        </div>
      </div>
    </header>`;
  }

  function renderHero() {
    const cv = site.cv ? `<a class="button" href="${escapeHtml(safeHref(site.cv))}" download>Download CV <span aria-hidden="true">↓</span></a>` : "";
    return `<section class="hero" id="top" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow">${escapeHtml(site.role)}</p>
        <span class="availability">Data platforms · Analytics · Applied AI</span>
        <h1 id="hero-title">${escapeHtml(site.headline)}</h1>
        <p class="hero-lead">${escapeHtml(site.intro)}</p>
        <div class="hero-actions">
          <a class="button primary" href="#projects">Explore my work <span aria-hidden="true">↘</span></a>
          ${cv}
          ${externalLink(site.github, "GitHub ↗", "button")}
        </div>
      </div>
      <aside class="hero-art" aria-label="Data platform workflow illustration">
        <div class="art-topline"><span>Platform overview</span><span class="art-live">Business-ready</span></div>
        <h2 class="art-title">From data sources to decisions</h2>
        <div class="data-flow">
          <div class="flow-node"><span class="flow-node-number">01</span><span><strong>Connect</strong><small>ERP · APIs · files</small></span></div>
          <div class="flow-node"><span class="flow-node-number">02</span><span><strong>Engineer</strong><small>Azure · Databricks · Delta</small></span></div>
          <div class="flow-node"><span class="flow-node-number">03</span><span><strong>Activate</strong><small>Trusted reporting · AI</small></span></div>
        </div>
      </aside>
    </section>`;
  }

  function renderResults() {
    return `<section class="section" aria-label="Selected outcomes"><div class="proof-grid">
      ${renderList(site.results, function (item) {
        return `<article class="proof-card"><p class="proof-value">${escapeHtml(item[0])}</p><p class="proof-label">${escapeHtml(item[1])}</p></article>`;
      })}
    </div></section>`;
  }

  function renderAbout() {
    return `<section class="section" id="about">
      <div class="section-heading"><div><p class="section-kicker">Profile</p><h2>Engineering for outcomes</h2></div></div>
      <div class="about-grid">
        <p class="about-copy">${escapeHtml(site.about)}</p>
        <aside class="about-note"><h3>How I work</h3><p>Build reliable data foundations, make information useful to teams, and connect technical decisions to measurable business impact.</p></aside>
      </div>
    </section>`;
  }

  function renderArchitecture() {
    return `<section class="section" id="platform">
      <div class="section-heading"><div><p class="section-kicker">Platform architecture</p><h2>One flow, governed end to end</h2></div><p>${escapeHtml(site.architecture.intro)}</p></div>
      <div class="architecture">
        ${renderList(site.architecture.stages, function (stage, index) {
          return `<article class="architecture-card"><span class="architecture-index">STAGE ${String(index + 1).padStart(2, "0")}</span><h3>${escapeHtml(stage.title)}</h3><p>${escapeHtml(stage.description)}</p></article>`;
        })}
      </div>
    </section>`;
  }

  function renderProjects() {
    const mainProjects = projects.filter(function (project) { return project.type === "project"; });
    const proofOfConcepts = projects.filter(function (project) { return project.type === "poc"; });
    const mainCards = mainProjects.map(renderProject).join("");
    const pocCards = proofOfConcepts.map(function (project, index) {
      return renderProject(project, mainProjects.length + index);
    }).join("");
    const moreWork = renderList(site.more, function (item) {
      return `<article class="more-card"><h3>${escapeHtml(item[0])}</h3><p>${escapeHtml(item[1])}</p></article>`;
    });
    return `<section class="section" id="projects">
      <div class="section-heading"><div><p class="section-kicker">Selected work</p><h2>Projects with measurable impact</h2></div><p>Case studies from data platforms, customer intelligence and reporting automation.</p></div>
      <div class="project-list">${mainCards}</div>
      ${pocCards ? `<h3 class="subsection-heading">AI &amp; proof of concept</h3><div class="project-list">${pocCards}</div>` : ""}
      ${moreWork ? `<h3 class="subsection-heading">More work</h3><div class="more-grid">${moreWork}</div>` : ""}
    </section>`;
  }

  function renderExpertise() {
    return `<section class="section" id="expertise">
      <div class="section-heading"><div><p class="section-kicker">Toolkit</p><h2>Tools for the whole data lifecycle</h2></div><p>Cloud platforms, engineering, analytics and governance practices used to deliver and operate data products.</p></div>
      <div class="skills-grid">
        ${renderList(site.skills, function (skill) {
          const items = Array.isArray(skill.items) ? skill.items.map(escapeHtml).join(" · ") : "";
          return `<article class="skills-card"><h3>${escapeHtml(skill.category)}</h3><p>${items}</p></article>`;
        })}
      </div>
      ${site.planned && site.planned.length ? `<h3 class="subsection-heading">On the roadmap</h3><div class="planned-grid">${renderList(site.planned, function (item) {
        return `<article class="planned-card"><span class="status-label">${escapeHtml(item.status)}</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p></article>`;
      })}</div>` : ""}
    </section>`;
  }

  function renderExperience() {
    return `<section class="section" id="experience">
      <div class="section-heading"><div><p class="section-kicker">Career</p><h2>Experience</h2></div></div>
      <ol class="timeline">${renderList(site.experience, function (item) {
        return `<li class="timeline-item"><time class="timeline-date">${escapeHtml(item[0])}</time><div class="timeline-content"><h3>${escapeHtml(item[1])}</h3></div></li>`;
      })}</ol>
    </section>`;
  }

  function renderContact() {
    return `<section class="section" id="contact">
      <div class="contact-panel">
        <div><p class="section-kicker">Contact</p><h2>Let’s build something useful.</h2><p>Reach out to discuss data platforms, analytics engineering, or applied AI.</p></div>
        <div class="contact-actions">
          ${externalLink(`mailto:${site.email}`, "Email me ↗", "button primary")}
          ${externalLink(site.linkedin, "LinkedIn ↗", "button")}
        </div>
      </div>
    </section>`;
  }

  function renderFooter() {
    return `<footer class="site-footer"><div class="footer-inner">
      <span>© ${new Date().getFullYear()} ${escapeHtml(site.name)} · Built for impact.</span>
      <div class="footer-links">${externalLink(site.github, "GitHub ↗", "")}${externalLink(site.linkedin, "LinkedIn ↗", "")}</div>
    </div></footer>`;
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const toggle = document.querySelector(".theme-toggle");
    if (toggle) {
      const nextTheme = theme === "dark" ? "light" : "dark";
      toggle.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
      toggle.setAttribute("title", `Switch to ${nextTheme} theme`);
    }
  }

  function setupInteractions() {
    const toggle = document.querySelector(".theme-toggle");
    const menuButton = document.querySelector(".menu-toggle");
    const navPanel = document.querySelector(".nav-panel");

    applyTheme(document.documentElement.dataset.theme || "light");
    toggle.addEventListener("click", function () {
      const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(theme);
      try {
        localStorage.setItem("portfolio-theme", theme);
      } catch (error) {
        console.warn("Theme preference could not be saved in this browser.", error);
      }
    });

    menuButton.addEventListener("click", function () {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
      menuButton.textContent = isOpen ? "☰" : "×";
      navPanel.classList.toggle("is-open", !isOpen);
    });

    navPanel.querySelectorAll("a[href^='#']").forEach(function (link) {
      link.addEventListener("click", function () {
        navPanel.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
        menuButton.textContent = "☰";
      });
    });
  }

  function render() {
    document.title = `${site.name} | ${site.role}`;
    app.innerHTML = `${renderHeader()}<main class="page-shell" id="main">${renderHero()}${renderResults()}${renderAbout()}${renderArchitecture()}${renderProjects()}${renderExpertise()}${renderExperience()}${renderContact()}</main>${renderFooter()}`;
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
