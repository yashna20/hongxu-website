# Hongxu Zhou — personal website

A one-page academic website (Home · Research · Projects & Publications · CV) plus a separate Gallery page.
Plain HTML/CSS/JavaScript, hosted for free on GitHub Pages.

**Live site:** https://HISUSERNAME.github.io  ← replace with the real address

---

## For Dr. Zhou: how to update the website (no code)

All updates are made through **Pages CMS**, a simple form-based editor.

1. Go to **https://app.pagescms.org** and click **Sign in with GitHub**.
2. Open this website's repository.
3. Choose what to update from the left menu, edit or click **Add**, then click **Save**.
4. Wait **1–2 minutes** and refresh the website. Your change is live.

| To update… | Open in Pages CMS |
|---|---|
| Profile photo, job title, email, Google Scholar / LinkedIn / ORCID links, CV (PDF) | **Profile** |
| Add or edit a paper (choose Laboratory, Field and/or Landscape) | **Publications** |
| Add or edit a project or grant (Ongoing / Completed / Future direction) | **Projects & Grants** |
| Add an award | **Honors & Awards** |
| Add photos to the Gallery (grouped by year) | **Gallery photos** |
| Add photos to the six Research cards | **Research page photos** |

**Tips**
- Use **JPG** for photos and **PNG** for figures or maps. Avoid iPhone **HEIC** files.
- Keep photos under about **1600 px wide / 500 KB** so the site loads quickly.
- Every save is recorded, so any change can be undone.

---

## For developers

### Folder structure
```
hongxu-website/
├── index.html            The whole one-page site (Home, Research, Projects & Publications, CV)
├── gallery.html          Gallery page (opens in a new tab, dark theme)
├── .pages.yml            Pages CMS settings: which forms appear in the editor
├── content/              Everything editable in Pages CMS (do not rename these files)
│   ├── profile.json          photo, title, email, links, CV
│   ├── publications.json     papers (scales: lab / field / landscape)
│   ├── projects.json         projects and grants (status: ongoing / completed / future)
│   ├── awards.json           honors and awards
│   ├── gallery.json          gallery photos (year, photo, caption)
│   └── research-photos.json  photos for the six Research cards
├── js/data.js            Fixed info: name, organization, research scale text, education
├── js/main.js            Builds the menu, sidebar and footer, and fills the page from content/
├── js/gallery.js         Builds the Gallery from content/gallery.json
├── css/style.css         All styling
├── assets/images/        Images (uploads from Pages CMS also land here)
└── .nojekyll             Tells GitHub Pages to serve the files as-is
```

### Where to change what (in code)
| To change… | Edit |
|---|---|
| Intro title, tagline, vision paragraph | `index.html` → `#about` section |
| Research card text, How/Where/When text | `index.html` → `#research` section |
| Positions, research areas (CV) | `index.html` → `#cv` section |
| Scale descriptions (under each scale heading) | `js/data.js` → `SCALES` |
| Education | `js/data.js` → `EDUCATION` |
| Colors, fonts, spacing | `css/style.css` |
| Fields shown in Pages CMS | `.pages.yml` |

### Run it locally
1. Open the folder in **VS Code**.
2. Right-click `index.html` → **Open with Live Server** (extension by Ritwick Dey).

Double-clicking `index.html` will not load papers or awards, because the page reads the `content/` files and needs a local server.

### Updating the code safely
Pages CMS saves changes directly to GitHub, so **always pull first**:
```
git pull
# ...make your changes...
git add .
git commit -m "Describe the change"
git push
```
If a push is rejected, run `git pull --no-rebase --no-edit` and push again.

### Publishing settings
GitHub repo → **Settings → Pages** → Source: **Deploy from a branch**, Branch: **main**, folder **/ (root)**.