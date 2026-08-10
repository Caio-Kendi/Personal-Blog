/* ==========================================================================
   Dicionário da interface (rótulos fixos).
   Textos longos - bio, projetos, experiência - ficam em data.js.
   No HTML: <span data-i18n="nav.work"></span>
            <a data-i18n-attr="aria-label:a11y.top">
   ========================================================================== */

const DICT = {
  /* Navegação */
  "nav.home":       { pt: "Home",       en: "Home" },
  "nav.work":       { pt: "Projetos",   en: "Work" },
  "nav.about":      { pt: "Sobre",      en: "About" },
  "nav.stack":      { pt: "Stack",      en: "Stack" },
  "nav.experience": { pt: "Trajetória", en: "Experience" },
  "nav.notes":      { pt: "Notas",      en: "Notes" },
  "nav.contact":    { pt: "Contato",    en: "Contact" },
  "nav.menu":       { pt: "Menu",       en: "Menu" },
  "nav.close":      { pt: "Fechar",     en: "Close" },

  /* Trilhos e chrome */
  "rail.scroll":    { pt: "Role para ver", en: "Scroll to explore" },

  /* Hero */
  "hero.intro":     { pt: "Apresentação", en: "Intro" },
  "hero.business":  { pt: "Para contato profissional, escreva para", en: "For business inquiries, email me at" },
  "hero.loc":       { pt: "Localização",  en: "Location" },
  "hero.exp":       { pt: "Experiência",  en: "Experience" },
  "hero.status":    { pt: "Status",       en: "Status" },
  "hero.focus":     { pt: "Foco atual",   en: "Current focus" },

  /* Projetos */
  "work.title":     { pt: "Projetos principais", en: "Main work" },
  "work.note":      { pt: "Abra para ler o estudo de caso", en: "Open for the case study" },
  "work.count":     { pt: "projetos",  en: "projects" },
  "work.studying":  { pt: "Em estudo", en: "In progress" },
  "work.all":       { pt: "Tudo no GitHub", en: "Everything on GitHub" },
  "work.open":      { pt: "Abrir projeto", en: "Open project" },

  /* Sobre */
  "about.title":    { pt: "Sobre mim",  en: "About me" },
  "about.note":     { pt: "Quem escreve o código", en: "Who writes the code" },

  /* Stack */
  "stack.title":    { pt: "Ferramentas", en: "Toolkit" },
  "stack.note":     { pt: "O que uso quando o problema pede", en: "What I reach for when the problem asks" },

  /* Experiência */
  "cv.title":       { pt: "Trajetória", en: "Experience" },
  "cv.note":        { pt: "Currículo em ordem inversa", en: "Résumé, most recent first" },
  "cv.extra":       { pt: "Extra profissional", en: "Beyond work" },
  "cv.print":       { pt: "Ver currículo", en: "View résumé" },
  "cv.printHint":   { pt: "Documento próprio, pronto para PDF", en: "A proper document, ready for PDF" },

  /* Notas */
  "notes.title":    { pt: "Notas",      en: "Notes" },
  "notes.note":     { pt: "Decisões técnicas, uma por parágrafo", en: "Technical decisions, one per paragraph" },

  /* Contato */
  "contact.title":  { pt: "Contato",    en: "Contact" },
  "contact.note":   { pt: "Resposta em até 24h", en: "Reply within 24h" },
  "contact.lede":   { pt: "Tem um projeto, uma vaga ou só uma ideia solta?", en: "Got a project, a role, or just a loose idea?" },
  "contact.lede.em":{ pt: "Escreva.",   en: "Write to me." },

  /* Rodapé */
  "foot.built":     { pt: "Feito à mão com HTML, CSS e JavaScript", en: "Handmade with HTML, CSS and JavaScript" },
  "foot.top":       { pt: "Voltar ao topo", en: "Back to top" },

  /* Página de projeto */
  "pj.back":        { pt: "Todos os projetos", en: "All work" },
  "pj.year":        { pt: "Ano",        en: "Year" },
  "pj.role":        { pt: "Papel",      en: "Role" },
  "pj.client":      { pt: "Contexto",   en: "Context" },
  "pj.stack":       { pt: "Stack",      en: "Stack" },
  "pj.links":       { pt: "Links",      en: "Links" },
  "pj.live":        { pt: "Ver ao vivo", en: "View live" },
  "pj.repo":        { pt: "Código",     en: "Source" },
  "pj.prev":        { pt: "Anterior",   en: "Previous" },
  "pj.next":        { pt: "Próximo",    en: "Next" },
  "pj.notfound":    { pt: "Projeto não encontrado", en: "Project not found" },

  /* Acessibilidade */
  "a11y.skip":      { pt: "Pular para o conteúdo", en: "Skip to content" },
  "a11y.lang":      { pt: "Trocar idioma para inglês", en: "Switch language to Portuguese" },
  "a11y.avatar":    { pt: "Foto de perfil", en: "Profile photo" },
};

const LANG_KEY = "pf.lang";

/* Idioma inicial: escolha salva > idioma do navegador > pt */
function initialLang() {
  const saved = localStorage.getItem(LANG_KEY);
  if (saved === "pt" || saved === "en") return saved;
  return (navigator.language || "pt").toLowerCase().startsWith("pt") ? "pt" : "en";
}

function t(key, lang) {
  const entry = DICT[key];
  if (!entry) return key;
  return entry[lang] ?? entry.pt;
}

/* Resolve um campo de data.js que pode ser bilíngue ou texto simples */
function pick(field, lang) {
  if (field && typeof field === "object" && !Array.isArray(field)) {
    return field[lang] ?? field.pt ?? "";
  }
  return field ?? "";
}

/* Aplica o dicionário em todo elemento marcado dentro de root */
function applyDict(lang, root = document) {
  root.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n, lang);
  });
  root.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    el.dataset.i18nAttr.split(";").forEach((pair) => {
      const [attr, key] = pair.split(":").map((s) => s.trim());
      if (attr && key) el.setAttribute(attr, t(key, lang));
    });
  });
}
