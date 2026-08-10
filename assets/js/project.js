/* ==========================================================================
   project.js - pagina de estudo de caso. Le ?p=slug e monta tudo de data.js.
   Adicionar um projeto novo em data.js ja cria a pagina dele.
   ========================================================================== */

(() => {
  "use strict";

  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );
  const pad = (n) => String(n).padStart(2, "0");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  let lang = initialLang();

  const slug = new URLSearchParams(location.search).get("p");
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[index];
  const prev = index > 0 ? PROJECTS[index - 1] : PROJECTS[PROJECTS.length - 1];
  const next = index < PROJECTS.length - 1 ? PROJECTS[index + 1] : PROJECTS[0];

  /* Mesmos icones da home, mantidos aqui para a pagina nao depender de main.js */
  const ICONS = {
    github:
      "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
    linkedin:
      "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
    instagram:
      "M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.9.423.422.682.82.9 1.382.166.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227a3.81 3.81 0 01-.899 1.382 3.744 3.744 0 01-1.38.899c-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421a3.716 3.716 0 01-1.379-.899 3.644 3.644 0 01-.9-1.38c-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.383.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678a6.162 6.162 0 100 12.324 6.162 6.162 0 100-12.324zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405a1.441 1.441 0 01-2.88 0 1.44 1.44 0 012.88 0z",
    x:
      "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
    mail:
      "M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z",
  };

  /* ======================================================== render */

  /* Barra lateral: avatar, icones sociais, relogio e copyright */
  function renderChrome() {
    const avatar = $("[data-avatar]");
    if (avatar && SITE.photos?.avatar) {
      avatar.style.backgroundImage = `url("${encodeURI(SITE.photos.avatar)}")`;
    }

    const box = $("[data-side-socials]");
    if (box) {
      box.innerHTML = SITE.socials
        .filter((s) => ICONS[s.icon])
        .map(
          (s) => `
          <a href="${esc(s.url)}"${/^https?:/.test(s.url) ? ' target="_blank" rel="noopener"' : ""}
             aria-label="${esc(s.label)}" title="${esc(s.label)}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[s.icon]}"/></svg>
          </a>`
        )
        .join("");
    }

    const year = new Date().getFullYear();
    $$("[data-year]").forEach((el) => (el.textContent = year));
    $$("[data-copyright]").forEach((el) => (el.textContent = `© ${year} ${SITE.name}`));
  }

  function renderNotFound() {
    $("[data-project-root]").innerHTML = `
      <section class="pj-head">
        <a class="pj-back" href="index.html#work">
          <span aria-hidden="true">←</span><span data-i18n="pj.back"></span>
        </a>
        <h1 class="pj-title" data-i18n="pj.notfound"></h1>
      </section>`;
  }

  function banner(p, num) {
    if (p.img) {
      return `<div class="pj-banner" data-reveal="slab"
        style="background-image:url('${esc(p.img)}');background-size:cover;background-position:center"></div>`;
    }
    return `<div class="pj-banner concrete" data-reveal="slab">
      <span class="big" aria-hidden="true">${num}</span>
    </div>`;
  }

  function links(p) {
    const out = [];
    if (p.links?.live) {
      out.push(
        `<a class="ul" href="${esc(p.links.live)}" target="_blank" rel="noopener">${esc(t("pj.live", lang))} ↗</a>`
      );
    }
    if (p.links?.repo) {
      out.push(
        `<a class="ul" href="${esc(p.links.repo)}" target="_blank" rel="noopener">${esc(t("pj.repo", lang))} ↗</a>`
      );
    }
    if (!out.length) return "";
    return `<div>
      <dt>${esc(t("pj.links", lang))}</dt>
      <dd>${out.join("<br>")}</dd>
    </div>`;
  }

  function render() {
    const num = pad(index + 1);
    const body = project.body[lang] || project.body.pt;
    const gallery = Number(project.gallery) || 0;

    document.title = `${pick(project.title, lang)} · ${SITE.name}`;
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";

    $("[data-project-root]").innerHTML = `
      <section class="pj-head">
        <a class="pj-back" href="index.html#work">
          <span aria-hidden="true">←</span><span>${esc(t("pj.back", lang))}</span>
        </a>
        <p class="num" style="padding-bottom:.9rem">${num} / ${pad(PROJECTS.length)}</p>
        <h1 class="pj-title">${esc(pick(project.title, lang))}</h1>
        <p class="pj-sub">${esc(pick(project.summary, lang))}</p>
      </section>

      ${banner(project, num)}

      <div class="pj-grid">
        <dl class="pj-meta">
          <div>
            <dt>${esc(t("pj.year", lang))}</dt>
            <dd>${esc(pick(project.year, lang))}</dd>
          </div>
          <div>
            <dt>${esc(t("pj.role", lang))}</dt>
            <dd>${esc(pick(project.role, lang))}</dd>
          </div>
          <div>
            <dt>${esc(t("pj.client", lang))}</dt>
            <dd>${esc(pick(project.client, lang))}</dd>
          </div>
          ${
            /* sem tecnologia informada, o bloco todo some em vez de mostrar vazio */
            project.stack?.length
              ? `<div>
            <dt>${esc(t("pj.stack", lang))}</dt>
            <dd>${project.stack.map(esc).join(" · ")}</dd>
          </div>`
              : ""
          }
          ${links(project)}
        </dl>

        <div class="pj-body" data-reveal>
          ${body.map((b) => `<h2>${esc(b.h)}</h2><p>${esc(b.p)}</p>`).join("")}
          ${
            gallery
              ? `<div class="pj-gallery">${Array.from(
                  { length: gallery },
                  () => `<div class="concrete"></div>`
                ).join("")}</div>`
              : ""
          }
        </div>
      </div>

      <nav class="pj-nav" aria-label="${esc(t("nav.work", lang))}">
        <a href="project.html?p=${encodeURIComponent(prev.slug)}">
          <span class="num">← ${esc(t("pj.prev", lang))}</span>
          <strong>${esc(pick(prev.title, lang))}</strong>
        </a>
        <a href="project.html?p=${encodeURIComponent(next.slug)}">
          <span class="num">${esc(t("pj.next", lang))} →</span>
          <strong>${esc(pick(next.title, lang))}</strong>
        </a>
      </nav>

      <footer class="foot mono">
        <span>© ${new Date().getFullYear()} ${esc(SITE.name)}</span>
        <span>${esc(t("foot.built", lang))}</span>
        <a class="ul" href="index.html#work">${esc(t("pj.back", lang))}</a>
      </footer>`;

    const railSlug = $("[data-project-slug]");
    if (railSlug) railSlug.textContent = `${num} · ${pick(project.title, lang)}`;

    initReveal();
  }

  /* ======================================================== idioma */

  function setLang(next_) {
    lang = next_;
    localStorage.setItem(LANG_KEY, next_);

    applyDict(lang);
    $$("[data-site]").forEach((el) => (el.textContent = pick(SITE[el.dataset.site], lang)));

    const pill = $("[data-lang-toggle]");
    if (pill) pill.dataset.on = lang;
    const label = $("[data-lang-label]");
    if (label) label.textContent = lang.toUpperCase();

    if (project) render();
    else applyDict(lang);
  }

  /* ======================================================== interacoes */

  function initReveal() {
    const items = $$("[data-reveal]");
    if (reduced || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );
    items.forEach((el) => io.observe(el));
  }

  function initClock() {
    const el = $("[data-clock]");
    if (!el) return;
    let fmt;
    try {
      fmt = new Intl.DateTimeFormat("pt-BR", {
        timeZone: SITE.timezone,
        hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
      });
    } catch {
      fmt = new Intl.DateTimeFormat("pt-BR", {
        hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
      });
    }
    const tick = () => (el.textContent = `${SITE.city} ${fmt.format(new Date())}`);
    tick();
    setInterval(tick, 1000);
  }

  function initScroll() {
    const bar = $("[data-progress]");
    let queued = false;
    const update = () => {
      queued = false;
      const max = document.documentElement.scrollHeight - innerHeight;
      const ratio = max > 0 ? Math.min(1, scrollY / max) : 0;
      if (bar) bar.style.transform = `scaleY(${ratio})`;
      document.body.classList.toggle("is-scrolled", scrollY > 24);
    };
    addEventListener("scroll", () => {
      if (!queued) { queued = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  function initMenu() {
    const btn = $("[data-menu-toggle]");
    const overlay = $("[data-overlay]");
    if (!btn || !overlay) return;
    const label = btn.querySelector("span");

    btn.setAttribute("aria-expanded", "false");
    btn.addEventListener("click", () => {
      const open = !overlay.classList.contains("is-open");
      overlay.classList.toggle("is-open", open);
      document.body.style.overflow = open ? "hidden" : "";
      btn.setAttribute("aria-expanded", String(open));
      if (label) label.dataset.i18n = open ? "nav.close" : "nav.menu";
      applyDict(lang, btn);
    });
    addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        overlay.classList.remove("is-open");
        document.body.style.overflow = "";
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  function initPointer() {
    if (!fine) return;
    const ring = $(".ring");
    if (!ring) return;

    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener("pointermove", (e) => {
      mx = e.clientX; my = e.clientY;
      ring.classList.add("is-on");
    }, { passive: true });
    addEventListener("pointerleave", () => ring.classList.remove("is-on"));

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);

    document.addEventListener("pointerover", (e) => {
      if (e.target.closest("a, button")) ring.classList.add("is-big");
    });
    document.addEventListener("pointerout", (e) => {
      if (e.target.closest("a, button")) ring.classList.remove("is-big");
    });
  }

  /* ======================================================== boot */

  renderChrome();

  if (!project) {
    renderNotFound();
    applyDict(lang);
  }

  $("[data-lang-toggle]")?.addEventListener("click", () => setLang(lang === "pt" ? "en" : "pt"));
  setLang(lang);

  initClock();
  initScroll();
  initMenu();
  initPointer();
})();
