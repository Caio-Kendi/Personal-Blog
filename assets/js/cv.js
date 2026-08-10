/* ==========================================================================
   cv.js - monta o currículo a partir do MESMO data.js que alimenta o site.
   Uma fonte de conteúdo, dois formatos de saída.

   O documento é montado para passar por triagem automática, então:
   - coluna única, na ordem que os leitores esperam
   - cargo, empresa e período em texto separado, nunca dentro de imagem
   - competências em lista de palavras, que é o que a busca por palavra-chave lê
   - as empresas próprias entram em Experiência, e não só em Projetos: para um
     currículo linear, fundar e tocar uma empresa é experiência de trabalho
   ========================================================================== */

(() => {
  "use strict";

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );

  let lang = initialLang();

  /* ---- rótulos do documento ------------------------------------------- */
  const ROTULO = {
    "cv.summary": { pt: "Resumo profissional", en: "Professional summary" },
    "cv.exp":     { pt: "Experiência profissional", en: "Professional experience" },
    "cv.proj":    { pt: "Projetos e estudos", en: "Projects and studies" },
    "cv.skills":  { pt: "Competências técnicas", en: "Technical skills" },
    "cv.edu":     { pt: "Formação acadêmica", en: "Education" },
    "cv.lang":    { pt: "Idiomas", en: "Languages" },
    "cv.extra":   { pt: "Atividades complementares", en: "Additional activities" },
    "cv.save":    { pt: "Salvar em PDF", en: "Save as PDF" },
    "cv.site":    { pt: "Voltar ao site", en: "Back to the site" },
  };
  const r = (k) => (ROTULO[k] ? ROTULO[k][lang] || ROTULO[k].pt : k);

  /* ---- quais projetos entram como experiência de trabalho -------------- */
  const COMO_EXPERIENCIA = ["vorn-management", "parallel-studios", "vault-ghost-production"];

  const item = ({ cargo, org, quando, bullets }) => `
    <article class="item">
      <div class="item__topo">
        <h3 class="item__cargo">${esc(cargo)}</h3>
        <span class="item__quando">${esc(quando)}</span>
      </div>
      ${org ? `<p class="item__org">${esc(org)}</p>` : ""}
      ${
        bullets && bullets.length
          ? `<ul>${bullets.filter(Boolean).map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`
          : ""
      }
    </article>`;

  /* ======================================================== montagem */

  function cabecalho() {
    $("[data-nome]").textContent = SITE.name;
    $("[data-cargo]").textContent = pick(SITE.tagline, lang);

    const cidade = pick(SITE.about.facts[0].value, lang);
    const partes = [
      esc(cidade),
      `<a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>`,
    ];
    SITE.socials
      .filter((s) => /^https?:/.test(s.url))
      .forEach((s) => {
        const limpo = s.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
        partes.push(`<a href="${esc(s.url)}">${esc(limpo)}</a>`);
      });
    $("[data-contato]").innerHTML = partes.join(" &nbsp;·&nbsp; ");
  }

  function resumo() {
    const linhas = SITE.intro[lang] || SITE.intro.pt;
    $("[data-resumo]").innerHTML = linhas.map((p) => `<p>${esc(p)}</p>`).join("");
  }

  function experiencia() {
    /* vínculo formal primeiro, depois as empresas próprias */
    const formal = EXPERIENCE.filter((e) => !/^(FEI|UAM)$/.test(pick(e.org, lang))).map((e) =>
      item({
        cargo: pick(e.role, lang),
        org: pick(e.org, lang),
        quando: pick(e.when, lang),
        bullets: e.bullets[lang] || e.bullets.pt,
      })
    );

    const proprios = COMO_EXPERIENCIA.map((slug) => PROJECTS.find((p) => p.slug === slug))
      .filter(Boolean)
      .map((p) =>
        item({
          cargo: pick(p.role, lang),
          org: pick(p.title, lang),
          quando: pick(p.year, lang),
          bullets: [pick(p.summary, lang), ...(p.cv ? p.cv[lang] || p.cv.pt : [])],
        })
      );

    $("[data-exp]").innerHTML = formal.concat(proprios).join("");
  }

  function projetos() {
    const usados = new Set(COMO_EXPERIENCIA);
    $("[data-proj]").innerHTML = PROJECTS.filter((p) => !usados.has(p.slug))
      .map((p) =>
        item({
          cargo: pick(p.title, lang),
          org: pick(p.role, lang),
          quando: pick(p.year, lang),
          bullets: [pick(p.summary, lang)],
        })
      )
      .join("");
  }

  function competencias() {
    /* lista corrida de palavras, separada por grupo: é o formato que a busca
       por palavra-chave da triagem consegue casar com a vaga */
    $("[data-skills]").innerHTML = STACK.map((g) => {
      const nota = g.nota ? ` (${pick(g.nota, lang)})` : "";
      const itens = g.items.map((i) => pick(i.name, lang)).join(", ");
      return `<p class="skill"><b>${esc(pick(g.title, lang))}${esc(nota)}:</b> <span>${esc(itens)}</span></p>`;
    }).join("");
  }

  function formacao() {
    $("[data-edu]").innerHTML = EXPERIENCE.filter((e) => /^(FEI|UAM)$/.test(pick(e.org, lang)))
      .map((e) =>
        item({
          cargo: pick(e.role, lang),
          org: pick(e.org, lang),
          quando: pick(e.when, lang),
          bullets: e.bullets[lang] || e.bullets.pt,
        })
      )
      .join("");
  }

  function idiomas() {
    $("[data-idiomas]").textContent = pick(SITE.about.facts[2].value, lang);
  }

  function extra() {
    $("[data-extra]").innerHTML = (typeof EXTRA !== "undefined" ? EXTRA : [])
      .map((e) =>
        item({
          cargo: pick(e.role, lang),
          org: pick(e.org, lang),
          quando: pick(e.when, lang),
          bullets: e.bullets[lang] || e.bullets.pt,
        })
      )
      .join("");
  }

  /* ======================================================== idioma */

  function aplicaRotulos() {
    $$("[data-i18n]").forEach((el) => (el.textContent = r(el.dataset.i18n)));
  }

  function setLang(prox) {
    lang = prox;
    localStorage.setItem(LANG_KEY, prox);
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.title =
      (lang === "pt" ? "Currículo" : "Résumé") + " · " + SITE.name;

    aplicaRotulos();
    cabecalho();
    resumo();
    experiencia();
    projetos();
    competencias();
    formacao();
    idiomas();
    extra();

    const botao = $("[data-lang-toggle]");
    if (botao) botao.dataset.on = lang;
    const rot = $("[data-lang-label]");
    if (rot) rot.textContent = lang.toUpperCase();
  }

  /* ======================================================== boot */

  $("[data-lang-toggle]")?.addEventListener("click", () =>
    setLang(lang === "pt" ? "en" : "pt")
  );
  $("[data-print]")?.addEventListener("click", () => window.print());

  setLang(lang);
})();
