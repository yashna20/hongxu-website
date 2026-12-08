/* =========================================================
   Builds the menu, sidebar and footer, and fills the page.
   Papers, projects, awards and photos are read from the
   "content" folder (edited with Pages CMS, no code needed).
   You rarely need to edit this file.
   ========================================================= */
   {
    const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const $ = sel => document.querySelector(sel);
    const scaleById = id => SCALES.find(s => s.id === id);
    const fill = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };
  
    /* ---------- Top menu: scrolls to each section ---------- */
    const NAV = [
      ["about", "#about", "Home"],
      ["research", "#research", "Research"],
      ["publications", "#publications", "Projects & Publications"],
      ["cv", "#cv", "CV"],
      ["gallery", "gallery.html", "Gallery", true]
    ];
    $("#masthead").innerHTML = `
      <nav class="nav">
        <a class="site-title" href="#about">${esc(PROFILE.name)}</a>
        <button class="menu-btn" aria-expanded="false" aria-controls="nav-links">Menu</button>
        <ul id="nav-links" class="nav-links">
          ${NAV.map(([id, href, label, newTab]) => `<li><a href="${href}" data-sec="${id}"${newTab ? ' target="_blank" rel="noopener"' : ""}>${esc(label)}</a></li>`).join("")}
        </ul>
      </nav>`;
    const btn = $(".menu-btn");
    const navList = $("#nav-links");
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      navList.classList.toggle("open", !open);
    });
    navList.addEventListener("click", e => {
      if (e.target.closest("a")) { btn.setAttribute("aria-expanded", "false"); navList.classList.remove("open"); }
    });
    const setActive = id => document.querySelectorAll(".nav-links a[data-sec]").forEach(a => {
      if (a.dataset.sec === id) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    const sectionWatcher = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll(".page-section").forEach(sec => sectionWatcher.observe(sec));
    setActive("about");
  
    /* ---------- Left profile sidebar (re-drawn after content/profile.json loads) ---------- */
    const drawSidebar = () => {
      const initials = PROFILE.name.split(" ").map(w => w[0]).join("");
      const L = PROFILE.links;
      const links = [
        ["fa-solid fa-location-dot", PROFILE.location, null],
        ["fa-solid fa-envelope", PROFILE.email, "mailto:" + PROFILE.email],
        ["fa-solid fa-graduation-cap", "Google Scholar", L.scholar],
        ["fa-brands fa-linkedin", "LinkedIn", L.linkedin],
        ["fa-brands fa-orcid", "ORCID", L.orcid]
      ].filter(([, label, href]) => label && href !== "");
      $("#sidebar").innerHTML = `
        ${PROFILE.photo ? `<img class="avatar" src="${esc(PROFILE.photo)}" alt="${esc(PROFILE.name)}">` : `<div class="avatar" aria-hidden="true">${esc(initials)}</div>`}
        <p class="name">${esc(PROFILE.name)}</p>
        <p class="bio-line">${esc(PROFILE.title)}<br>${esc(PROFILE.org)}<br>${esc(PROFILE.university)}</p>
        <ul>${links.map(([icon, label, href]) => `<li><span aria-hidden="true"><i class="${icon}"></i></span>${href ? `<a href="${esc(href)}"${href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${esc(label)}</a>` : esc(label)}</li>`).join("")}</ul>`;
      document.querySelectorAll("[data-scholar]").forEach(el => { el.href = PROFILE.links.scholar; el.target = "_blank"; el.rel = "noopener"; });
      document.querySelectorAll("[data-cv]").forEach(el => { el.href = PROFILE.cv || "#"; if (PROFILE.cv) { el.target = "_blank"; el.rel = "noopener"; } });
    };
    drawSidebar();
  
    /* ---------- Footer ---------- */
    $("#footer").innerHTML = `<div>© ${new Date().getFullYear()} ${esc(PROFILE.name)} · ${esc(PROFILE.org)}</div>`;
  
    /* ---------- Education (from data.js) ---------- */
    fill("#education", EDUCATION.map(e => `<li><b>${esc(e.degree)}</b>, ${esc(e.place)}, ${esc(e.year)}</li>`).join(""));
  
    /* ---------- Reusable pieces ---------- */
    const tag = id => `<span class="tag s-${id}">${esc(scaleById(id)?.short)}</span>`;
    const byYear = list => [...list].sort((a, b) => Number(b.year) - Number(a.year));
    const STATUS = { ongoing: "Ongoing", completed: "Completed", future: "Future direction" };
  
    const pubItem = p => `
      <li>
        ${esc(p.authors)}${p.authors ? " " : ""}(${esc(p.year)}).
        <span class="t">${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : esc(p.title)}</span>.
        <span class="j">${esc(p.journal)}</span>${p.details ? `, ${esc(p.details)}` : ""}.
      </li>`;
  
    const projItem = (p, showScale) => `
      <li>
        ${STATUS[p.status] ? `<span class="status st-${p.status}">${STATUS[p.status]}</span>` : ""}${showScale && p.scale ? tag(p.scale) : ""}
        <span class="t">${esc(p.title)}</span>
        <span class="m">${[p.role, p.funder, p.years].filter(Boolean).map(esc).join(" · ")}</span>
      </li>`;
  
    /* ---------- Load the editable content, then fill the page ---------- */
    const load = file => fetch(`content/${file}`, { cache: "no-cache" }).then(r => r.ok ? r.json() : null).catch(() => null);
  
    Promise.all([
      load("publications.json"), load("projects.json"), load("awards.json"), load("research-photos.json"), load("profile.json")
    ]).then(([pubsData, projData, awardsData, photos, profile]) => {
      /* Profile edits from Pages CMS override data.js (empty boxes are ignored, except ORCID/CV which may be cleared) */
      if (profile) {
        if (profile.photo) PROFILE.photo = profile.photo;
        if (profile.title) PROFILE.title = profile.title;
        if (profile.email) PROFILE.email = profile.email;
        if (profile.scholar) PROFILE.links.scholar = profile.scholar;
        if (profile.linkedin) PROFILE.links.linkedin = profile.linkedin;
        PROFILE.links.orcid = profile.orcid || "";
        PROFILE.cv = profile.cv || "";
        drawSidebar();
      }
  
      const PUBLICATIONS = Array.isArray(pubsData) ? pubsData : [];
      const PROJECTS = Array.isArray(projData) ? projData : [];
      const AWARDS = Array.isArray(awardsData) ? awardsData : [];
  
      /* Research card photos: replace the "Photo" box when a photo is set */
      if (photos) {
        document.querySelectorAll("[data-photo]").forEach(slot => {
          const src = photos[slot.dataset.photo];
          if (src) {
            const img = document.createElement("img");
            img.src = src;
            img.alt = slot.dataset.alt || "";
            slot.replaceWith(img);
          }
        });
      }
  
      /* Projects & Publications, grouped by scale */
      fill("#pp-areas", SCALES.map(s => {
        const projs = PROJECTS.filter(p => p.scale === s.id && p.status !== "future")
          .sort((a, b) => (a.status === "ongoing" ? 0 : 1) - (b.status === "ongoing" ? 0 : 1));
        const pubs = byYear(PUBLICATIONS.filter(p => (p.scales || []).includes(s.id)));
        return `
          <h3 id="${s.id}">${esc(s.name)} - ${esc(s.focus)}</h3>
          <p class="area-desc">${esc(s.summary)} <span class="area-ex">Examples: ${esc(s.examplesText)}.</span></p>
          <h4>Projects</h4>
          <ul class="projects">${projs.length ? projs.map(p => projItem(p, false)).join("") : `<li class="empty">Projects coming soon.</li>`}</ul>
          <h4>Publications</h4>
          ${pubs.length ? `<ol class="pubs">${pubs.map(pubItem).join("")}</ol>` : `<p class="empty">Publications in progress.</p>`}`;
      }).join(""));
      fill("#pp-future", PROJECTS.filter(p => p.status === "future").map(p => projItem(p, true)).join(""));
  
      /* CV: grants and awards */
      fill("#grants", PROJECTS.filter(p => p.role).map(p => projItem(p, true)).join(""));
      fill("#awards", AWARDS.map(a => `<li><span class="d">${esc(a.year)}</span><span>${esc(a.text)}</span></li>`).join(""));
    });
  }