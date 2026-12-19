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

  function socialLink(value, label, mark) {
    const href = safeHref(value);
    if (!href) return "";
    return `<a class="icon-link" href="${escapeHtml(href)}" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">${escapeHtml(mark)}</span></a>`;
  }

  function renderTags(tags) {
    if (!Array.isArray(tags) || tags.length === 0) return "";
    return `<div class="tag-list" aria-label="Technologies">${tags.map(function (tag) {
      return `<span class="tag">${escapeHtml(tag)}</span>`;
    }).join("")}</div>`;
  }

  function renderProject(project, index, featured) {
    const flow = Array.isArray(project.flow) ? project.flow : [];
    const imagePath = safeHref(project.image);
    const visualContent = imagePath
      ? `<img src="${escapeHtml(imagePath)}" alt="${escapeHtml(project.imageAlt || project.title)}" loading="lazy">`
      : `<div class="project-flow-label">Delivery flow</div><div class="project-flow">${flow.map(function (step, stepIndex) {
        return `<span class="project-flow-step"><b>${String(stepIndex + 1).padStart(2, "0")}</b>${escapeHtml(step)}</span>`;
      }).join("")}</div>`;
    const role = project.role ? `<p><strong>My role.</strong> ${escapeHtml(project.role)}</p>` : "";
    const flowList = flow.length
      ? `<p><strong>Delivery flow.</strong> ${flow.map(escapeHtml).join(" → ")}</p>`
      : "";
    const details = role || flowList
      ? `<details class="project-details"><summary>Read the case study</summary><div class="project-detail">${role}${flowList}</div></details>`
      : "";
    const link = project.link ? externalLink(project.link, "View project ↗", "text-link") : "";

    return `<article class="${featured ? "flagship-card" : "featured-project-card"}">
      <div class="project-media">${visualContent}</div>
      <div class="project-content">
        <div class="project-copy">
          <p class="project-kicker">${project.type === "poc" ? "AI & proof of concept" : featured ? "Featured project" : `Case study ${String(index + 1).padStart(2, "0")}`}</p>
          <h3>${escapeHtml(project.title)}</h3>
          <p class="project-summary">${escapeHtml(project.summary)}</p>
          ${renderTags(project.tags)}
        </div>
        <dl class="project-outcome">
          <div><dt>Business outcome</dt><dd>${escapeHtml(project.outcome)}</dd></div>
        </dl>
        ${details}
        ${link ? `<div class="project-links">${link}</div>` : ""}
      </div>
    </article>`;
  }

  function renderList(items, renderItem) {
    return Array.isArray(items) ? items.map(renderItem).join("") : "";
  }

  function renderHeader() {
    return `<header class="site-header">
      <nav class="navbar" aria-label="Main navigation">
        <a class="navbar-logo" href="#top" aria-label="${escapeHtml(site.name)} home">${escapeHtml(site.name)}</a>
        <div class="nav-panel" id="nav-panel">
          <div class="nav-links">
            <a href="#about">About</a><a href="#projects">Projects</a><a href="#expertise">Expertise</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
          </div>
        </div>
        <div class="navbar-right">
          <button class="theme-toggle" type="button" aria-label="Switch to dark theme" title="Switch theme">☾</button>
          ${socialLink(`mailto:${site.email}`, "Email", "✉")}
          ${socialLink(site.linkedin, "LinkedIn", "in")}
          ${socialLink(site.github, "GitHub", "GH")}
        </div>
        <button class="menu-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="nav-panel">☰</button>
      </nav>
    </header>`;
  }

  function renderAbout() {
    const cv = site.cv ? `<a class="button" href="${escapeHtml(safeHref(site.cv))}" download>Download CV <span aria-hidden="true">↓</span></a>` : "";
    return `<section class="about-me" id="top" aria-labelledby="hero-title">
      <div class="about-container" id="about">
        <div class="about-hero">
          <div class="about-intro">
            <p class="about-kicker">${escapeHtml(site.role)}</p>
            <h1 class="about-title" id="hero-title">${escapeHtml(site.headline)}</h1>
            <p class="about-lead">${escapeHtml(site.intro)}</p>
            <div class="about-cta-row">
              <a class="about-cta primary" href="#projects">View projects <span aria-hidden="true">↘</span></a>
              <a class="about-cta secondary" href="#contact">Get in touch</a>
              ${cv}
            </div>
          </div>
        </div>
        <div class="proof-grid" aria-label="Selected outcomes">
          ${renderList(site.results, function (item) {
            return `<article class="proof-card"><h3>${escapeHtml(item[0])}</h3><p>${escapeHtml(item[1])}</p></article>`;
          })}
        </div>
        <div class="about-details">
          <p>${escapeHtml(site.about)}</p>
          <p><strong>Focus:</strong> governed data platforms, analytics engineering and applied AI that turn complex data into useful decisions.</p>
        </div>
      </div>
    </section>`;
  }

  function renderArchitecture() {
    return `<section class="platform-section" id="platform">
      <div class="section-heading"><div><p class="section-kicker">Platform architecture</p><h2>One flow, governed end to end</h2></div><p>${escapeHtml(site.architecture.intro)}</p></div>
      <div class="architecture-grid">
        ${renderList(site.architecture.stages, function (stage, index) {
          return `<article class="architecture-card"><span class="architecture-index">${String(index + 1).padStart(2, "0")}</span><h3>${escapeHtml(stage.title)}</h3><p>${escapeHtml(stage.description)}</p></article>`;
        })}
      </div>
    </section>`;
  }

  function renderProjects() {
    const mainProjects = projects.filter(function (project) { return project.type === "project"; });
    const proofOfConcepts = projects.filter(function (project) { return project.type === "poc"; });
    const flagship = mainProjects.length ? renderProject(mainProjects[0], 0, true) : "";
    const featuredCards = mainProjects.slice(1).map(function (project, index) {
      return renderProject(project, index + 1, false);
    }).join("");
    const pocCards = proofOfConcepts.map(function (project, index) {
      return renderProject(project, mainProjects.length + index, false);
    }).join("");
    const moreWork = renderList(site.more, function (item) {
      return `<article class="more-card"><h3>${escapeHtml(item[0])}</h3><p>${escapeHtml(item[1])}</p></article>`;
    });
    return `<section class="project-list" id="projects">
      <h2>Projects</h2>
      <div class="project-intro">Selected work across data platforms, customer intelligence and reporting automation.</div>
      ${flagship ? `<div class="flagship-section">${flagship}</div>` : ""}
      ${featuredCards ? `<section class="featured-projects-section" aria-label="Selected case studies"><h3 class="featured-title">More case studies</h3><div class="featured-grid">${featuredCards}</div></section>` : ""}
      ${pocCards ? `<section class="other-projects-section"><h3 class="other-projects-title">AI &amp; proof of concept</h3><p class="other-projects-subtitle">Experiments exploring how applied AI can support better business decisions.</p><div class="featured-grid">${pocCards}</div></section>` : ""}
      ${moreWork ? `<section class="other-projects-section"><h3 class="other-projects-title">More work</h3><p class="other-projects-subtitle">Additional outcomes and applied machine-learning work.</p><div class="other-projects-grid">${moreWork}</div></section>` : ""}
    </section>`;
  }

  function renderExpertise() {
    return `<section class="content-section" id="expertise">
      <div class="section-heading"><div><p class="section-kicker">Toolkit</p><h2>Tools for the whole data lifecycle</h2></div><p>Cloud platforms, engineering, analytics and governance practices used to deliver and operate data products.</p></div>
      <div class="skills-columns">
        ${renderList(site.skills, function (skill) {
          const items = Array.isArray(skill.items) ? skill.items.map(escapeHtml).join(" · ") : "";
          return `<article class="skills-card"><h3>${escapeHtml(skill.category)}</h3><p>${items}</p></article>`;
        })}
      </div>
      ${site.planned && site.planned.length ? `<div class="roadmap-section"><h3 class="subsection-heading">On the roadmap</h3><div class="planned-grid">${renderList(site.planned, function (item) {
        return `<article class="planned-card"><span class="status-label">${escapeHtml(item.status)}</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p></article>`;
      })}</div></div>` : ""}
    </section>`;
  }

  function renderExperience() {
    return `<section class="content-section" id="experience">
      <div class="section-heading"><div><p class="section-kicker">Career</p><h2>Experience</h2></div></div>
      <ol class="timeline">${renderList(site.experience, function (item) {
        return `<li class="timeline-item"><time class="timeline-date">${escapeHtml(item[0])}</time><div class="timeline-content"><h3>${escapeHtml(item[1])}</h3></div></li>`;
      })}</ol>
    </section>`;
  }

  function renderContact() {
    return `<section class="content-section" id="contact">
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
      toggle.textContent = theme === "dark" ? "☼" : "☾";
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
    app.innerHTML = `${renderHeader()}<main class="page-shell" id="main">${renderAbout()}${renderArchitecture()}${renderProjects()}${renderExpertise()}${renderExperience()}${renderContact()}</main>${renderFooter()}`;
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
