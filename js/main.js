/* =========================================================
   Builds the whole page from the files in the "content" folder.
   Those files are edited in Pages CMS (app.pagescms.org), so
   you rarely need to touch this file.
   ========================================================= */
   {
    const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const $ = sel => document.querySelector(sel);
    const fill = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };
    const text = (sel, value) => { const el = $(sel); if (el) el.textContent = value ?? ""; };
    const items = data => (data && Array.isArray(data.items)) ? data.items : [];
    const extLink = href => /^https?:/.test(href || "") ? ' target="_blank" rel="noopener"' : "";
  
    const load = file => fetch(`content/${file}`, { cache: "no-cache" })
      .then(r => r.ok ? r.json() : null).catch(() => null);
  
    Promise.all([
      "profile.json", "home.json", "sections.json", "research.json", "news.json",
      "areas.json", "publications.json", "projects.json", "cv.json", "awards.json", "gallery.json"
    ].map(load)).then(([profile, home, sections, research, news, areas, pubs, projects, cv, awards, gallery]) => {
      const P = profile || {};
      const S = sections || {};
      const AREAS = items(areas);
      const areaName = id => (AREAS.find(a => a.id === id) || {}).name || id;
      const STATUS = { ongoing: "Ongoing", completed: "Completed", future: "Future direction" };
      const tag = id => id ? `<span class="tag s-${esc(id)}">${esc(areaName(id).replace(/ scale$/i, ""))}</span>` : "";
      const onGallery = document.body.dataset.page === "gallery";
      const toSection = id => onGallery ? `index.html#${id}` : `#${id}`;
      document.title = onGallery ? `${S.gallery || "Gallery"} | ${P.name || ""}` : (P.name || document.title);
  
      /* ---------- Top menu (scrolls to each section) ---------- */
      const NAV = [
        ["about", "Home"], ["research", S.research],
        ["publications", S.publications], ["cv", S.cv], ["news", S.news], ["gallery", S.gallery]
      ];
      fill("#masthead", `
        <nav class="nav">
          <a class="site-title" href="${toSection("about")}">${esc(P.name)}</a>
          <button class="menu-btn" aria-expanded="false" aria-controls="nav-links">Menu</button>
          <ul id="nav-links" class="nav-links">
            ${NAV.map(([id, label]) => `<li><a href="${id === "gallery" ? "gallery.html" : toSection(id)}" data-sec="${id}">${esc(label || id)}</a></li>`).join("")}
          </ul>
        </nav>`);
      if (!onGallery) {
        const btn = $(".menu-btn"), navList = $("#nav-links");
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
        setActive(onGallery ? "gallery" : "about");
      }
  
      /* ---------- Sidebar ---------- */
      const initials = (P.name || "").split(" ").map(w => w[0]).join("");
      const links = [
        ["fa-solid fa-location-dot", P.location, null],
        ["fa-solid fa-envelope", P.email, P.email ? "mailto:" + P.email : null],
        ["fa-solid fa-graduation-cap", P.scholar ? "Google Scholar" : "", P.scholar],
        ["fa-brands fa-linkedin", P.linkedin ? "LinkedIn" : "", P.linkedin]
      ].filter(([, label]) => label);
      fill("#sidebar", `
        ${P.photo ? `<img class="avatar" src="${esc(P.photo)}" alt="${esc(P.name)}">` : `<div class="avatar" aria-hidden="true">${esc(initials)}</div>`}
        <p class="name">${esc(P.name)}</p>
        <p class="bio-line">${[P.title, P.organization, P.university].filter(Boolean).map(esc).join("<br>")}</p>
        <ul>${links.map(([icon, label, href]) => `<li><span aria-hidden="true"><i class="${icon}"></i></span>${href ? `<a href="${esc(href)}"${extLink(href)}>${esc(label)}</a>` : esc(label)}</li>`).join("")}</ul>`);
      fill("#footer", `<div>© ${new Date().getFullYear()} ${esc(P.name)}${P.organization ? " · " + esc(P.organization) : ""}</div>`);
  
      /* ---------- Section titles ---------- */
      document.querySelectorAll("[data-title]").forEach(el => { el.textContent = S[el.dataset.title] || ""; });
      text("#g-title", `${(S.gallery || "Gallery").toUpperCase()} - ${P.name || ""}`);
  
      /* ---------- Home ---------- */
      const H = home || {};
      text("#home-title", H.title);
      text("#home-tagline", H.tagline);
      text("#home-vision", H.vision);
  
      /* ---------- Research diagram ---------- */
      const R = research || {};
      const photo = (src, alt) => src ? `<img src="${esc(src)}" alt="${esc(alt)}">` : `<div class="photo-slot">Photo</div>`;
      text("#scales-title", R.scales_title);
      fill("#scale-cards", (R.scales || []).map(c => `
        <article class="fcard s-${esc(c.area)}">
          ${photo(c.photo, c.title)}
          <h3>${esc(c.title)}</h3>
          ${c.subtitle ? `<p class="sub">${esc(c.subtitle)}</p>` : ""}
          <p>${esc(c.text)}</p>
        </article>`).join(""));
      text("#arrow1", R.arrow1);
      text("#questions-title", R.questions_title);
      fill("#question-cards", (R.questions || []).map(q => `
        <article class="fcard q">
          ${photo(q.photo, "")}
          <h3><b>${esc(q.word)}</b> ${esc(q.label)}</h3>
          <p>${esc(q.text)}</p>
        </article>`).join(""));
      text("#arrow2", R.arrow2);
      text("#outcome", R.outcome);
  
      /* ---------- News ---------- */
      const NEWS = items(news);
      fill("#news-list", NEWS.length ? NEWS.map(n => `
        <li class="news-item${n.image ? " has-img" : ""}">
          ${n.image ? `<img class="news-img" src="${esc(n.image)}" alt="">` : ""}
          <div>
            <p class="news-meta">${n.type ? `<span class="news-type">${esc(n.type)}</span>` : ""}${esc(n.date)}${n.outlet ? ` · ${esc(n.outlet)}` : ""}</p>
            <p class="news-title">${n.link ? `<a href="${esc(n.link)}"${extLink(n.link)}>${esc(n.title)}</a>` : esc(n.title)}</p>
            ${n.summary ? `<p class="news-sum">${esc(n.summary)}</p>` : ""}
          </div>
        </li>`).join("") : `<li class="empty">News coming soon.</li>`);
  
      /* ---------- Projects & Publications (order = order in Pages CMS) ---------- */
      const PUBS = items(pubs), PROJ = items(projects);
      const pubItem = p => `
        <li>
          ${esc(p.authors)}${p.authors ? " " : ""}(${esc(p.year)}).
          <span class="t">${p.link ? `<a href="${esc(p.link)}"${extLink(p.link)}>${esc(p.title)}</a>` : esc(p.title)}</span>.
          <span class="j">${esc(p.journal)}</span>${p.details ? `, ${esc(p.details)}` : ""}.
        </li>`;
      const projItem = (p, showScale) => `
        <li>
          ${STATUS[p.status] ? `<span class="status st-${p.status}">${STATUS[p.status]}</span>` : ""}${showScale ? tag(p.scale) : ""}
          <span class="t">${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : esc(p.title)}</span>
          <span class="m">${[p.role, p.funder, p.years].filter(Boolean).map(esc).join(" · ")}</span>
        </li>`;
      fill("#pp-areas", AREAS.map(a => {
        const projs = PROJ.filter(p => p.scale === a.id && p.status !== "future");
        const list = PUBS.filter(p => (p.scales || []).includes(a.id));
        return `
          <h3 id="area-${esc(a.id)}">${esc(a.name)}${a.focus ? ` - ${esc(a.focus)}` : ""}</h3>
          <p class="area-desc">${esc(a.summary)}${a.examples ? ` <span class="area-ex">Examples: ${esc(a.examples)}.</span>` : ""}</p>
          <h4>Projects</h4>
          <ul class="projects">${projs.length ? projs.map(p => projItem(p, false)).join("") : `<li class="empty">Projects coming soon.</li>`}</ul>
          <h4>Publications</h4>
          ${list.length ? `<ol class="pubs">${list.map(pubItem).join("")}</ol>` : `<p class="empty">Publications in progress.</p>`}`;
      }).join(""));
      /* Future research directions: heading + intro (Projects & Grants form) + future projects */
      const PR = projects || {}, PU = pubs || {};
      const FUT = PROJ.filter(p => p.status === "future");
      const futIntro = PR.future_intro || "";
      text("#future", PR.future_title || S.future || "Future research directions");
      text("#future-intro", futIntro);
      if ($("#future-intro")) $("#future-intro").hidden = !futIntro;
      fill("#pp-future", FUT.map(p => projItem(p, true)).join(""));
      if ($("#future-block")) $("#future-block").hidden = !futIntro && !FUT.length;
      const scholarNote = $("#scholar-note");
      if (scholarNote) {
        const noteText = PU.scholar_note ?? S.scholar_note ?? "";
        scholarNote.textContent = noteText;
        scholarNote.parentElement.hidden = !noteText;
        if (P.scholar) { scholarNote.href = P.scholar; scholarNote.target = "_blank"; scholarNote.rel = "noopener"; }
      }
  
      /* ---------- CV ---------- */
      const C = cv || {};
      const cvFile = C.pdf || P.cv;
      const cvLink = $("[data-cv]");
      if (cvLink && cvFile) { cvLink.href = cvFile; cvLink.setAttribute("download", ""); cvLink.target = "_blank"; cvLink.rel = "noopener"; }
      else if ($("#cv-download")) { $("#cv-download").hidden = true; }
      fill("#education", (C.education || []).map(e => `<li><b>${esc(e.degree)}</b>${e.place ? `, ${esc(e.place)}` : ""}${e.year ? `, ${esc(e.year)}` : ""}</li>`).join(""));
      fill("#positions", (C.positions || []).map(p => `<li><b>${esc(p.title)}</b>${p.place ? `, ${esc(p.place)}` : ""}${p.years ? `, ${esc(p.years)}` : ""}</li>`).join(""));
      fill("#research-areas", (C.research_areas || []).map(r => `<li>${esc(r)}</li>`).join(""));
      fill("#grants", PROJ.filter(p => p.role).map(p => projItem(p, true)).join(""));
      fill("#awards", items(awards).map(a => `<li><span class="d">${esc(a.year)}</span><span>${esc(a.text)}</span></li>`).join(""));
  
      /* ---------- Gallery (grouped by year, newest first) ---------- */
      /* newest year first; within a year, the order set in Pages CMS */
      const PHOTOS = items(gallery).filter(g => g.photo)
        .map((g, i) => ({ ...g, _i: i }))
        .sort((a, b) => (Number(b.year) - Number(a.year)) || (a._i - b._i));
      if (PHOTOS.length) {
        const years = [...new Set(PHOTOS.map(g => Number(g.year)))].sort((a, b) => b - a);
        fill("#gallery-years", years.map(y => `
          <div class="g-year">
            <h3>${esc(y)}</h3>
            <div class="g-grid">
              ${PHOTOS.map((g, i) => Number(g.year) === y ? `
                <figure class="g-item">
                  <button type="button" class="g-open" data-index="${i}" aria-label="Open photo${g.caption ? ": " + esc(g.caption) : ""}">
                    <img src="${esc(g.photo)}" alt="${esc(g.caption)}" loading="lazy">
                  </button>
                  ${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ""}
                </figure>` : "").join("")}
            </div>
          </div>`).join(""));
      }
  
      /* ---------- Photo viewer with zoom (gallery page only) ---------- */
      const lb = $("#lightbox"), stage = $("#lb-stage"), img = $("#lb-img");
      if (!lb) return;
      let current = 0, scale = 1, x = 0, y = 0, lastFocus = null;
      const pointers = new Map();
      let pinchStart = 0, pinchScale = 1, dragStart = null;
      const apply = () => {
        img.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
        stage.classList.toggle("zoomed", scale > 1);
      };
      const setScale = s => { scale = Math.min(5, Math.max(1, s)); if (scale === 1) { x = 0; y = 0; } apply(); };
      const show = i => {
        current = (i + PHOTOS.length) % PHOTOS.length;
        const g = PHOTOS[current];
        img.src = g.photo; img.alt = g.caption || "";
        $("#lb-caption").textContent = [g.caption, g.year].filter(Boolean).join(" · ");
        scale = 1; x = 0; y = 0; apply();
        const many = PHOTOS.length > 1;
        $("#lb-prev").hidden = !many; $("#lb-next").hidden = !many;
      };
      const openLb = i => { lastFocus = document.activeElement; show(i); lb.hidden = false; document.body.classList.add("lb-open"); $("#lb-close").focus(); };
      const closeLb = () => { lb.hidden = true; document.body.classList.remove("lb-open"); if (lastFocus) lastFocus.focus(); };
  
      $("#gallery-years").addEventListener("click", e => {
        const b = e.target.closest(".g-open");
        if (b) openLb(Number(b.dataset.index));
      });
      $("#lb-close").addEventListener("click", closeLb);
      $("#lb-prev").addEventListener("click", () => show(current - 1));
      $("#lb-next").addEventListener("click", () => show(current + 1));
      $("#lb-in").addEventListener("click", () => setScale(scale * 1.5));
      $("#lb-out").addEventListener("click", () => setScale(scale / 1.5));
      $("#lb-reset").addEventListener("click", () => setScale(1));
      lb.addEventListener("click", e => { if (e.target === lb || e.target === stage) closeLb(); });
      document.addEventListener("keydown", e => {
        if (lb.hidden) return;
        if (e.key === "Escape") closeLb();
        else if (e.key === "ArrowLeft") show(current - 1);
        else if (e.key === "ArrowRight") show(current + 1);
        else if (e.key === "+" || e.key === "=") setScale(scale * 1.5);
        else if (e.key === "-") setScale(scale / 1.5);
      });
      stage.addEventListener("wheel", e => { e.preventDefault(); setScale(scale * (e.deltaY < 0 ? 1.15 : 1 / 1.15)); }, { passive: false });
      img.addEventListener("dblclick", () => setScale(scale > 1 ? 1 : 2.5));
      /* drag to move when zoomed; two fingers to pinch-zoom on phones */
      img.addEventListener("pointerdown", e => {
        img.setPointerCapture(e.pointerId);
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointers.size === 2) {
          const [a, b] = [...pointers.values()];
          pinchStart = Math.hypot(a.x - b.x, a.y - b.y); pinchScale = scale;
        } else { dragStart = { px: e.clientX, py: e.clientY, x, y }; }
      });
      img.addEventListener("pointermove", e => {
        if (!pointers.has(e.pointerId)) return;
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointers.size === 2 && pinchStart) {
          const [a, b] = [...pointers.values()];
          setScale(pinchScale * Math.hypot(a.x - b.x, a.y - b.y) / pinchStart);
        } else if (dragStart && scale > 1) {
          x = dragStart.x + e.clientX - dragStart.px; y = dragStart.y + e.clientY - dragStart.py; apply();
        }
      });
      const endPointer = e => { pointers.delete(e.pointerId); if (pointers.size < 2) pinchStart = 0; if (!pointers.size) dragStart = null; };
      img.addEventListener("pointerup", endPointer);
      img.addEventListener("pointercancel", endPointer);
    });
  }