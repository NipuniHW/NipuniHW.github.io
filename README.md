# Nipuni Hansika Wijesinghe - Personal Website

**Live site:** https://nipunihw.github.io

A multi-page personal website covering my background, research, experience, education, publications, and projects as a PhD candidate in Human-Robot Interaction at the University of Canberra. Design: dark theme with purple and cyan accents, button-style navigation menu (collapses to a ☰ menu on phones).

## Contents

- `index.html` - homepage (profile, research pillars, skills)
- `experience.html` - professional experience
- `education.html` - educational background
- `publications.html` - publications and conference presentations
- `media.html` - media appearances (news articles, features, TV)
- `projects.html` - research and personal projects
- `style.css` - shared stylesheet used by every page
- `script.js` - shared script: mobile menu, scroll progress bar, reveal animations, robot companion
- `NHW.jpg` - profile photo
- `NHW_CV.pdf` - CV, opened by the Resume button in the menu

## Adding your photo

The photo is `NHW.jpg`, in the same folder as `index.html`. To change it, replace that file with a new one of the same name, or open `index.html`, find this line in the `<header class="hero">` section, and update the `src`:

```html
<img class="profile-photo" src="NHW.jpg" alt="Photo of Nipuni Wijesinghe" onerror="this.style.display='none'">
```

If no photo is present, the circle is simply hidden rather than showing a broken image icon.

## Updating your CV

The **Resume** button in the top menu opens `NHW_CV.pdf` in a new tab. To update it, replace `NHW_CV.pdf` with the new file under the same name. If you use a different filename, update the Resume link (`<a href="NHW_CV.pdf" class="nav-cta" ...>`) in the menu of every page.

## Viewing locally

Either double-click `index.html` to open it in your browser, or run a small local server from this folder:

```bash
cd site
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser (press Ctrl+C in the terminal to stop the server). Keep all files in the same folder, because every page links to `style.css` and `script.js`.

## Publishing with GitHub Pages

This site is already published from the `main` branch of this repository (`NipuniHW.github.io`). To update the live site, commit your changes and push to `main`; GitHub Pages rebuilds within a few minutes:

```bash
git add .
git commit -m "Describe your change"
git push
```

To set up the same thing in a new repository:


1. Create a new repository, for example `username.github.io` (replace `username` with your GitHub username) for a root-level site, or any repo name for a project site.
2. Add all files (the HTML pages, `style.css`, `script.js`, `NHW.jpg`, `NHW_CV.pdf`) to the root of the repository and push.
3. In the repository, go to Settings > Pages.
4. Under "Build and deployment", set the source to "Deploy from a branch", choose the `main` branch and the `/ (root)` folder, then save.
5. GitHub will publish the site at `https://username.github.io` (or `https://username.github.io/repo-name` for a project repo) within a few minutes.

## Updating content

- Each page is plain HTML; sections are clearly labelled (Profile, Experience, Education, Publications, Projects).
- Each job, degree, publication, project, and media appearance sits in its own block (`.entry`, `.pub`, `.project-card`, or `.media-card`), so you can copy an existing block and edit it to add a new entry, or delete a block to remove one.
- Navigation links and footer links appear on every page; if you add a new page, copy the nav and footer from an existing page and add `class="active"` to the matching menu link (this shows it as the highlighted button).
- Each menu item is a plain `<a>` inside `<div class="nav-links">`; the button look comes from `style.css`. The Resume link uses `class="nav-cta"` for its highlighted style.
- Colours, fonts, and corner rounding are controlled centrally in `style.css` under `:root` at the top of the file (for example `--purple`, `--cyan`, `--bg`).

## Notes

- The publication list was sourced from my CV as of June 2026. Cross-check against my Google Scholar profile for anything more recent: https://scholar.google.com/citations?user=nkmKtdkAAAAJ&hl=en
