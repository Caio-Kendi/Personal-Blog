/* ==========================================================================
   main.js - render do conteudo, idioma e interacoes da home.
   Sem dependencias. Ordem de carregamento: data.js > i18n.js > main.js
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

  /* Icones da barra lateral. A chave vem de `icon` em data.js. */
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

  function renderHeadline() {
    const h1 = $("[data-headline]");
    if (!h1) return;
    const lines = SITE.headline[lang] || SITE.headline.pt;
    h1.innerHTML = lines
      .map(
        (l, i) =>
          `<span class="line"><span style="--d:${0.1 + i * 0.1}s">${esc(l)}</span></span>`
      )
      .join("");
  }

  function renderIdentity() {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";

    $$("[data-site]").forEach((el) => {
      el.textContent = pick(SITE[el.dataset.site], lang);
    });

    /* o valor ja vem com a unidade, evita "1 anos" */
    const years = $("[data-years]");
    if (years) years.textContent = pick(SITE.experience, lang);

    /* e-mail: no hero e na secao de contato */
    $$("[data-mail], [data-mail-inline]").forEach((el) => {
      el.textContent = SITE.email;
      el.href = `mailto:${SITE.email}`;
    });

    const gh = $("[data-github]");
    const ghSocial = SITE.socials.find((s) => /github/i.test(s.label));
    if (gh && ghSocial) gh.href = ghSocial.url;

    /* fotos: o CSS aplica mix-blend-mode:screen e apaga o fundo preto */
    const photos = SITE.photos || {};
    const setBg = (sel, src) => {
      const el = $(sel);
      if (el && src) el.style.backgroundImage = `url("${encodeURI(src)}")`;
    };
    setBg("[data-hero-photo]", photos.hero);
    setBg("[data-avatar]", photos.avatar);
    setBg("[data-about-mark]", photos.avatar); // silhueta da secao Sobre mim

    const year = new Date().getFullYear();
    $$("[data-year]").forEach((el) => (el.textContent = year));
    $$("[data-copyright]").forEach((el) => (el.textContent = `© ${year} ${SITE.name}`));
  }

  function renderIntro() {
    const box = $("[data-intro]");
    if (!box) return;
    const lines = (SITE.intro && (SITE.intro[lang] || SITE.intro.pt)) || [];
    box.innerHTML = lines.map((p) => `<p>${esc(p)}</p>`).join("");
  }

  function renderSideSocials() {
    const box = $("[data-side-socials]");
    if (!box) return;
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

  const linhaProjeto = (p, i) => `
    <a class="row" href="project.html?p=${encodeURIComponent(p.slug)}"
       data-num="${pad(i + 1)}" data-img="${p.img ? esc(p.img) : ""}"
       aria-label="${esc(pick(p.title, lang))} · ${esc(t("work.open", lang))}">
      <span class="row__num">${pad(i + 1)}</span>
      <h3 class="row__title">${esc(pick(p.title, lang))}</h3>
      <span class="row__tags">${p.tags.map((tg) => `<span>${esc(tg)}</span>`).join("")}</span>
      <span class="row__year">${esc(pick(p.year, lang))}</span>
      <span class="row__arrow" aria-hidden="true">↗</span>
    </a>`;

  function renderProjects() {
    /* `estudo: true` sai do índice: "Projetos" fica só com entrega.
       Os dois continuam em PROJECTS, então as páginas de caso seguem valendo. */
    const entregas = PROJECTS.filter((p) => !p.estudo);
    const estudos = PROJECTS.filter((p) => p.estudo);

    const box = $("[data-projects]");
    if (box) box.innerHTML = entregas.map(linhaProjeto).join("");

    const bloco = $("[data-estudos]");
    if (bloco) {
      bloco.innerHTML = estudos
        .map((p, i) => linhaProjeto(p, entregas.length + i))
        .join("");
    }

    const count = $("[data-projects-count]");
    if (count) count.textContent = `${pad(entregas.length)} ${t("work.count", lang)}`;
  }

  function renderNotas() {
    const box = $("[data-notas]");
    if (!box || typeof NOTAS === "undefined") return;
    box.innerHTML = NOTAS.map(
      (n, i) => `
      <li class="nota" data-reveal style="--d:${i * 0.06}s">
        <h3 class="nota__t">${esc(pick(n.t, lang))}</h3>
        <p class="nota__d">${esc(pick(n.d, lang))}</p>
      </li>`
    ).join("");
  }

  function renderAbout() {
    const lede = $('[data-about="lede"]');
    if (lede) lede.textContent = pick(SITE.about.lede, lang);

    const body = $("[data-about-body]");
    if (body) {
      body.innerHTML = (SITE.about.paragraphs[lang] || SITE.about.paragraphs.pt)
        .map((p) => `<p>${esc(p)}</p>`)
        .join("");
    }

    const facts = $("[data-about-facts]");
    if (facts) {
      facts.innerHTML = SITE.about.facts
        .map(
          (f) => `<div>
            <dt>${esc(pick(f.label, lang))}</dt>
            <dd>${esc(pick(f.value, lang))}</dd>
          </div>`
        )
        .join("");
    }
  }

  function renderStack() {
    const marquee = $("[data-marquee]");
    if (marquee) {
      const once = MARQUEE.map((m) => `<span>${esc(m)}</span>`).join("");
      marquee.innerHTML = once + once; // duplicado para o loop ser continuo
    }

    const grid = $("[data-stack]");
    if (!grid) return;
    grid.innerHTML = STACK.map(
      (g, i) => `
      <div class="stack-cell">
        <h3><b>${pad(i + 1)}</b>${esc(pick(g.title, lang))}${
          g.nota ? `<em>${esc(pick(g.nota, lang))}</em>` : ""
        }</h3>
        <ul>
          ${g.items
            .map(
              (it) =>
                `<li><span>${esc(pick(it.name, lang))}</span>${
                  it.level ? `<i>${esc(pick(it.level, lang))}</i>` : ""
                }</li>`
            )
            .join("")}
        </ul>
      </div>`
    ).join("");
  }

  const linhaCV = (e) => `
    <div class="cv__row">
      <span class="cv__when">${esc(pick(e.when, lang))}</span>
      <div>
        <h3 class="cv__role">${esc(pick(e.role, lang))}</h3>
        <p class="cv__org">${esc(pick(e.org, lang))}</p>
      </div>
      <div class="cv__desc">
        <ul>${(e.bullets[lang] || e.bullets.pt).map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
      </div>
    </div>`;

  function renderCV() {
    const box = $("[data-cv]");
    if (box) box.innerHTML = EXPERIENCE.map(linhaCV).join("");

    /* bloco separado, fora da trajetória profissional */
    const extra = $("[data-extra]");
    if (extra) extra.innerHTML = (typeof EXTRA !== "undefined" ? EXTRA : []).map(linhaCV).join("");
  }

  function renderSocials() {
    const box = $("[data-socials]");
    if (!box) return;
    box.innerHTML = SITE.socials
      .map(
        (s) => `
        <a href="${esc(s.url)}"${/^https?:/.test(s.url) ? ' target="_blank" rel="noopener"' : ""}>
          <span>${esc(s.label)}</span><i>${esc(s.handle)}</i>
        </a>`
      )
      .join("");
  }

  /* ======================================================== fundo animado */

  /* Toca um clipe por vez em duas camadas empilhadas. Todo clipe termina no
     mesmo quadro em que comeca, entao a troca e um CORTE SECO no fim exato de
     um e no comeco do outro, sem nenhuma transicao.

     A camada de tras fica carregada e parada no quadro 0, que e exatamente o
     quadro em que a da frente vai terminar. Por isso, mesmo que o play() leve
     alguns milissegundos, a imagem na tela e a mesma: nao ha salto nem piscada.

     Se o proximo ainda nao estiver pronto na virada, o clipe atual recomeca do
     zero. Como o fim e igual ao comeco, reiniciar tambem nao aparece, e e isso
     que garante que o fundo nunca pare.

     So um clipe baixa por vez: o proximo e pedido depois que o atual comecou,
     nao junto com a pagina. */
  function initHeroMotion() {
    const box = $("[data-hero-media]");
    const cfg = SITE.heroMotion;
    if (!box || !cfg) return;

    if (cfg.poster) {
      box.style.setProperty("--hero-poster", `url("${encodeURI(cfg.poster)}")`);
    }

    const clips = Array.isArray(cfg.clips) ? cfg.clips : [];
    if (!clips.length) return;

    /* quem pediu menos movimento, ou esta economizando dados, fica no poster */
    const conn = navigator.connection || navigator.mozConnection;
    const frugal =
      !!conn && (conn.saveData === true || /(^|-)2g$/.test(conn.effectiveType || ""));
    if (reduced || frugal) return;

    const intro = Number(cfg.intro) || 800;

    const layers = [0, 1].map(() => {
      const v = document.createElement("video");
      v.className = "hero__clip";
      v.loop = false; // o fim de cada clipe e o gatilho da troca
      v.muted = true;
      v.defaultMuted = true;
      v.playsInline = true;
      v.preload = "auto";
      v.disablePictureInPicture = true;
      v.setAttribute("muted", "");
      v.setAttribute("playsinline", "");
      v.setAttribute("aria-hidden", "true");
      if (cfg.poster) v.poster = encodeURI(cfg.poster);
      box.appendChild(v);
      return v;
    });

    /* sorteia sem repetir o clipe que acabou de tocar */
    let last = -1;
    let seq = -1;
    const pickNext = () => {
      if (clips.length < 2) return 0;
      if (cfg.shuffle === false) return (seq = (seq + 1) % clips.length);
      let n;
      do {
        n = Math.floor(Math.random() * clips.length);
      } while (n === last);
      return (last = n);
    };

    const kick = (v) => {
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    };

    const cue = (v, n) => {
      v.src = encodeURI(clips[n]);
      v.load(); // fica parado no quadro 0, pronto para entrar no corte
    };

    let front = 0;

    const handoff = () => {
      const cur = layers[front];
      const nxt = layers[1 - front];

      /* proximo nao esta pronto: recomeca o atual, que e igualmente invisivel */
      if (clips.length < 2 || !nxt.getAttribute("src") || nxt.readyState < 3) {
        cur.currentTime = 0;
        kick(cur);
        return;
      }

      front = 1 - front;
      nxt.currentTime = 0;
      nxt.style.zIndex = "1";
      cur.style.zIndex = "0";
      nxt.classList.add("is-on");
      kick(nxt);
      cur.classList.remove("is-on");
      cur.pause();

      /* o que saiu carrega o proximo, com um clipe inteiro de folga */
      cue(cur, pickNext());
    };

    layers.forEach((v) =>
      v.addEventListener("ended", () => {
        if (v === layers[front]) handoff();
      })
    );

    /* primeira aparicao: so aqui entra um fade, saindo do poster */
    layers[0].addEventListener(
      "loadeddata",
      () => {
        layers[0].style.zIndex = "1";
        layers[0].style.transition = `opacity ${intro}ms linear`;
        layers[0].classList.add("is-on");
        kick(layers[0]);
        setTimeout(() => (layers[0].style.transition = ""), intro + 100);
      },
      { once: true }
    );

    cue(layers[0], pickNext());
    if (clips.length > 1) setTimeout(() => cue(layers[1], pickNext()), 2200);

    /* rede de seguranca: o fundo nao pode parar. Se o navegador pausar o video
       (volta de aba em segundo plano, politica de autoplay, troca de rede),
       volta a tocar. Em video terminado, play() reinicia do zero. */
    const revive = () => {
      const v = layers[front];
      if (v && v.paused && v.getAttribute("src")) kick(v);
    };
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) revive();
    });
    setInterval(revive, 3000);
  }

  /* ======================================================== idioma */

  function setLang(next) {
    lang = next;
    localStorage.setItem(LANG_KEY, next);

    applyDict(lang);
    renderIdentity();
    renderHeadline();
    renderIntro();
    renderSideSocials();
    renderProjects();
    renderAbout();
    renderStack();
    renderCV();
    renderNotas();
    renderSocials();

    const pill = $("[data-lang-toggle]");
    if (pill) pill.dataset.on = lang;
    const label = $("[data-lang-label]");
    if (label) label.textContent = lang.toUpperCase();
  }

  function initLang() {
    $("[data-lang-toggle]")?.addEventListener("click", () =>
      setLang(lang === "pt" ? "en" : "pt")
    );
    setLang(lang);
  }

  /* ======================================================== relogio */

  function initClock() {
    const el = $("[data-clock]");
    if (!el) return;

    let fmt;
    try {
      fmt = new Intl.DateTimeFormat("pt-BR", {
        timeZone: SITE.timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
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

  /* ======================================================== scroll */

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

    addEventListener(
      "scroll",
      () => {
        if (!queued) {
          queued = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }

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

  function initActiveNav() {
    const links = $$(".side__nav a");
    const map = new Map(
      links.map((a) => [a.getAttribute("href").slice(1), a]).filter(([id]) => id)
    );
    const sections = [...map.keys()].map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((a) => a.classList.remove("is-active"));
            map.get(entry.target.id)?.classList.add("is-active");
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
  }

  /* ======================================================== menu mobile */

  function initMenu() {
    const btn = $("[data-menu-toggle]");
    const overlay = $("[data-overlay]");
    if (!btn || !overlay) return;

    const label = btn.querySelector("span");
    const close = () => {
      overlay.classList.remove("is-open");
      document.body.style.overflow = "";
      btn.setAttribute("aria-expanded", "false");
      if (label) label.dataset.i18n = "nav.menu";
      applyDict(lang, btn);
    };

    btn.setAttribute("aria-expanded", "false");
    btn.addEventListener("click", () => {
      const open = !overlay.classList.contains("is-open");
      overlay.classList.toggle("is-open", open);
      document.body.style.overflow = open ? "hidden" : "";
      btn.setAttribute("aria-expanded", String(open));
      if (label) label.dataset.i18n = open ? "nav.close" : "nav.menu";
      applyDict(lang, btn);
    });

    overlay.addEventListener("click", (e) => {
      if (e.target.closest("a")) close();
    });
    addEventListener("keydown", (e) => e.key === "Escape" && close());
  }

  /* ======================================================== cursor + previa */

  function initPointer() {
    if (!fine) return;

    const ring = $(".ring");
    const preview = $("[data-preview]");
    const previewNum = $("[data-preview-num]");
    const previewInner = $(".preview__inner");

    let mx = innerWidth / 2, my = innerHeight / 2;
    let rx = mx, ry = my, px = mx, py = my;

    addEventListener(
      "pointermove",
      (e) => {
        mx = e.clientX;
        my = e.clientY;
        ring?.classList.add("is-on");
      },
      { passive: true }
    );
    addEventListener("pointerleave", () => ring?.classList.remove("is-on"));

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      px += (mx - px) * 0.09;
      py += (my - py) * 0.09;

      if (ring) ring.style.transform = `translate(${rx}px, ${ry}px)`;
      if (preview) {
        const tilt = (mx - px) * 0.04;
        preview.style.transform =
          `translate(${px}px, ${py}px) translate(-50%, -50%) rotate(${tilt.toFixed(2)}deg)` +
          (preview.classList.contains("is-on") ? " scale(1)" : " scale(0.94)");
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);

    /* anel cresce sobre elementos clicaveis */
    document.addEventListener("pointerover", (e) => {
      if (e.target.closest("a, button")) ring?.classList.add("is-big");
    });
    document.addEventListener("pointerout", (e) => {
      if (e.target.closest("a, button")) ring?.classList.remove("is-big");
    });

    /* previa do projeto sob o cursor */
    const list = $("[data-projects]");
    if (!list || !preview) return;

    list.addEventListener("pointerover", (e) => {
      const row = e.target.closest(".row");
      if (!row) return;
      if (previewNum) previewNum.textContent = row.dataset.num;
      if (previewInner) {
        previewInner.querySelector("img")?.remove();
        if (row.dataset.img) {
          const img = document.createElement("img");
          img.src = row.dataset.img;
          img.alt = "";
          previewInner.appendChild(img);
        }
      }
      preview.classList.add("is-on");
    });
    list.addEventListener("pointerleave", () => preview.classList.remove("is-on"));
  }

  /* ======================================================== boot */

  function initPrint() {
    $("[data-print]")?.addEventListener("click", () => window.print());
  }

  /* largura da barra de rolagem: o CSS usa para o fundo do hero encostar
     exatamente na borda da janela sem sobrar nada para fora */
  document.documentElement.style.setProperty(
    "--sbw",
    `${innerWidth - document.documentElement.clientWidth}px`
  );

  initLang();
  initHeroMotion();
  initClock();
  initScroll();
  initReveal();
  initActiveNav();
  initMenu();
  initPointer();
  initPrint();
})();
