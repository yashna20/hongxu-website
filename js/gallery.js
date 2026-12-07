/* Gallery: reads photos from content/gallery.json (edited with Pages CMS)
   and groups them by year, newest year first. */
   {
    const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    fetch("content/gallery.json", { cache: "no-cache" })
      .then(r => r.ok ? r.json() : [])
      .catch(() => [])
      .then(photos => {
        if (!Array.isArray(photos) || !photos.length) return;
        const years = [...new Set(photos.map(p => Number(p.year)))].sort((a, b) => b - a);
        document.getElementById("gallery").innerHTML = years.map(y => `
          <section class="g-year">
            <h2>${esc(y)}</h2>
            <div class="g-grid">
              ${photos.filter(p => Number(p.year) === y).map(p => `
                <figure class="g-item">
                  <img src="${esc(p.photo)}" alt="${esc(p.caption)}" loading="lazy">
                  ${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ""}
                </figure>`).join("")}
            </div>
          </section>`).join("");
      });
  }