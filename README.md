# Dipesh Pokhrel Portfolio

This is a static, GitHub Pages-friendly portfolio. The page layout and styles live in `app.js` and `styles.css`; portfolio copy and section data live in `content.js`.

## Updating content

- Edit the profile, outcomes, architecture, skills, roadmap and experience in `content.js`.
- Each project has its own file in `projects/`. Edit its title, summary, role, delivery flow, outcome and tags there.
- Each project card opens `case-study.html?project=<project-filename>`. Edit the `caseStudy` fields in that project's file to fill in the detail-page sections.
- To add a project, copy `projects/_template.js`, save it under a new name, then add that filename (without `.js`) to `SITE.projectFiles` in `content.js`.
- Optional project images can be placed in `images/` and referenced with a relative path such as `images/project-diagram.png`.
- Set a project's `link` to a public demo or repository when one is available; leave it empty otherwise.

The page follows the reference structure: profile and highlights, organizations and toolkit, flagship and featured projects, tabbed additional work, contact and footer. The contact form opens the visitor's default email application; it does not require a separate form service. A persisted light/dark theme is available on the home and case-study pages.
