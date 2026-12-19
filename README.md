# Dipesh Pokhrel Portfolio

This is a static, GitHub Pages-friendly portfolio. The page layout and styles live in `app.js` and `styles.css`; portfolio copy and section data live in `content.js`.

## Updating content

- Edit the profile, outcomes, architecture, skills, roadmap and experience in `content.js`.
- Each project has its own file in `projects/`. Edit its title, summary, role, delivery flow, outcome and tags there.
- To add a project, copy `projects/_template.js`, save it under a new name, then add that filename (without `.js`) to `SITE.projectFiles` in `content.js`.
- Optional project images can be placed in `images/` and referenced with a relative path such as `images/project-diagram.png`.
- Set a project's `link` to a public demo or repository when one is available; leave it empty otherwise.

The site includes responsive layouts, keyboard-visible focus states, reduced-motion support, expandable case studies, a mobile navigation menu and a persisted light/dark theme preference.
