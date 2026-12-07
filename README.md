# Hongxu Zhou — personal website

Plain HTML/CSS/JS academic site (sidebar profile + pages). No template, no Jekyll.

## Folder structure

```
hongxu-website/
├── index.html          Home: title, vision, 3 scale cards, framework, news
├── research.html       Research overview: scales, How/Where/When, TEA+LCA, all projects
├── laboratory.html     Laboratory scale page (its projects + papers)
├── field.html          Field scale page
├── landscape.html      Landscape scale page
├── publications.html   All papers, with filter buttons by scale
├── cv.html             Education, positions, research areas, grants, awards, CV PDF
├── contact.html        Email, office, note for students/collaborators
├── css/style.css       All styling (colours are at the top)
├── js/data.js          ALL CONTENT LIVES HERE (papers, projects, news, awards)
├── js/main.js          Builds the menu/footer and fills pages from data.js
├── assets/images/      Put photos here (headshot.jpg, lab.jpg, field.jpg, landscape.jpg)
└── .nojekyll           Tells GitHub Pages to serve the files as-is
```

## 1. Set up your laptop (one time)

1. Install **VS Code**: https://code.visualstudio.com
2. In VS Code, open Extensions (Ctrl/Cmd+Shift+X), install **Live Server** (by Ritwick Dey).
3. Install **Git**: https://git-scm.com/downloads (Mac: run `git --version` in Terminal and it will offer to install).

## 2. Run it locally

1. Unzip `hongxu-website.zip` somewhere easy (e.g. Documents).
2. VS Code → File → Open Folder → pick `hongxu-website`.
3. Right-click `index.html` → **Open with Live Server**.
4. It opens at `http://127.0.0.1:5500`. Every time you save a file, the browser refreshes.

(No VS Code? Double-clicking `index.html` also works.)

## 3. Everyday edits

| To change… | Edit |
|---|---|
| Add a paper | `js/data.js` → `PUBLICATIONS` (copy a line, change it). `scales: ["lab"]`, `["field"]`, `["landscape"]`, or several. |
| Add a project / change status | `js/data.js` → `PROJECTS`, `status: "ongoing" / "completed" / "future"` |
| News on home page | `js/data.js` → `NEWS` |
| Email, Scholar, LinkedIn, ORCID, photo | `js/data.js` → `PROFILE` |
| Colours / fonts | top of `css/style.css` |
| Page wording | the matching `.html` file |

Photos: drop files in `assets/images/`, then replace the dashed "Photo goes here" box in each scale page
(the exact `<img>` line is in a comment right above each one).
Headshot: save as `assets/images/headshot.jpg` and set `photo: "assets/images/headshot.jpg"` in `js/data.js`.
CV: save his CV as `assets/cv.pdf`.

## 4. Before going live — confirm with Dr. Zhou

- [ ] Which scale each paper belongs to (current tags are a first guess)
- [ ] DOI links for each paper (`link: "https://doi.org/..."`)
- [ ] Google Scholar + LinkedIn URLs, and that hongxu@illinois.edu is the right email
- [ ] Show all 5 questions (What/How/Where/When/Cost) or just How/Where/When?
- [ ] Headshot, CV PDF, and photos for lab / field / landscape

## 5. Put it on his GitHub (when ready)

1. He creates a free account at github.com and a **public** repo named exactly
   `HISUSERNAME.github.io`, then adds you: repo → Settings → Collaborators → Add people.
2. In VS Code, open a terminal (Terminal → New Terminal) inside the folder and run:

```bash
git init
git add .
git commit -m "First version of website"
git branch -M main
git remote add origin https://github.com/HISUSERNAME/HISUSERNAME.github.io.git
git push -u origin main
```

3. On GitHub: repo → Settings → Pages → Source: **Deploy from a branch**, Branch: **main**, folder **/ (root)** → Save.
4. After 1–2 minutes the site is live at `https://HISUSERNAME.github.io`.

Later updates: edit, then
```bash
git add .
git commit -m "Add new paper"
git push
```
