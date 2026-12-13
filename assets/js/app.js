(function () {
  "use strict";

  const STORAGE_THEME = "ks_portfolio_theme";
  const STORAGE_LANG = "ks_portfolio_lang";

  const data = window.PROFILE_DATA;
  if (!data) return;

  const root = document.documentElement;
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

  let currentTheme = localStorage.getItem(STORAGE_THEME) || (prefersDark ? "dark" : "dark");
  let currentLang = localStorage.getItem(STORAGE_LANG) || "pt";
  if (currentLang !== "pt" && currentLang !== "en") currentLang = "pt";
  let earlierExpanded = false;

  const esc = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  function applyTheme(theme) {
    currentTheme = theme === "light" ? "light" : "dark";
    root.setAttribute("data-theme", currentTheme);
    localStorage.setItem(STORAGE_THEME, currentTheme);
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      const t = data[currentLang].controls;
      themeBtn.textContent = currentTheme === "dark" ? `☀ ${t.themeLight}` : `☾ ${t.themeDark}`;
      themeBtn.setAttribute("aria-label", t.themeAria);
    }
  }

  function render() {
    const t = data[currentLang];
    const shared = data.shared;

    root.setAttribute("lang", t.langCode);
    document.title = t.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t.metaDescription);

    // Navigation labels
    const navMap = {
      "nav-summary": t.nav.summary,
      "nav-pillars": t.nav.pillars,
      "nav-experience": t.nav.experience,
      "nav-architecture": t.nav.architecture,
      "nav-initiatives": t.nav.initiatives,
      "nav-credentials": t.nav.credentials,
      "nav-connect": t.nav.connect
    };
    Object.entries(navMap).forEach(([id, label]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = label;
    });

    // Controls
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.textContent = currentLang === "pt" ? "EN" : "PT-BR";
      langBtn.setAttribute("aria-label", t.controls.langAria);
    }
    const printBtn = document.getElementById("print-btn");
    if (printBtn) printBtn.textContent = t.controls.print;
    const menuBtn = document.getElementById("menu-toggle");
    if (menuBtn) menuBtn.setAttribute("aria-label", t.controls.menuAria);

    applyTheme(currentTheme);

    // Hero
    document.getElementById("hero-eyebrow").textContent = t.hero.eyebrow;
    document.getElementById("hero-title").textContent = t.hero.headline;
    document.getElementById("hero-role").textContent = t.hero.role;
    document.getElementById("hero-subrole").textContent = t.hero.subrole;
    document.getElementById("hero-lead").textContent = t.hero.lead;
    document.getElementById("cta-linkedin").textContent = t.hero.ctaPrimary;
    document.getElementById("cta-email").textContent = t.hero.ctaSecondary;
    document.getElementById("cta-github").textContent = t.hero.ctaTertiary;

    document.getElementById("highlights-grid").innerHTML = t.highlights
      .map(
        (h) => `
        <div class="highlight-card">
          <div class="highlight-value">${esc(h.value)}</div>
          <div class="highlight-label">${esc(h.label)}</div>
        </div>`
      )
      .join("");

    // Executive Summary
    document.getElementById("summary-title").textContent = t.summary.title;
    document.getElementById("summary-subtitle").textContent = t.summary.subtitle;
    document.getElementById("summary-grid").innerHTML = t.summary.paragraphs
      .map((p) => `<article class="summary-card"><p style="margin:0">${esc(p)}</p></article>`)
      .join("");

    // Leadership Pillars
    document.getElementById("pillars-title").textContent = t.pillars.title;
    document.getElementById("pillars-subtitle").textContent = t.pillars.subtitle;
    document.getElementById("pillars-grid").innerHTML = t.pillars.items
      .map(
        (item) => `
        <article class="pillar-card">
          <span class="pillar-code">${esc(item.code)}</span>
          <h3 class="pillar-title">${esc(item.title)}</h3>
          <p class="pillar-desc">${esc(item.description)}</p>
        </article>`
      )
      .join("");

    // Career Trajectory
    document.getElementById("experience-title").textContent = t.experience.title;
    document.getElementById("experience-subtitle").textContent = t.experience.subtitle;
    document.getElementById("experience-timeline").innerHTML = t.experience.featured
      .map(
        (exp) => `
        <article class="exp-card">
          <div class="exp-company-row">
            <h3 class="exp-company">${esc(exp.company)}</h3>
            <span class="exp-meta">${esc(exp.location)} · ${esc(exp.totalTenure)}</span>
          </div>
          ${exp.roles
            .map(
              (r) => `
            <div class="exp-role-block">
              <div class="exp-role-header">
                <h4 class="exp-role-title">${esc(r.title)}</h4>
                <span class="exp-role-period">${esc(r.period)}</span>
              </div>
              <ul class="exp-bullets">
                ${r.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
              </ul>
            </div>`
            )
            .join("")}
        </article>`
      )
      .join("");

    const earlierBtn = document.getElementById("earlier-toggle");
    const earlierPanel = document.getElementById("earlier-panel");
    earlierBtn.textContent = earlierExpanded
      ? t.experience.earlierToggleHide
      : t.experience.earlierToggleShow;
    earlierBtn.setAttribute("aria-expanded", String(earlierExpanded));
    earlierPanel.hidden = !earlierExpanded;

    document.getElementById("earlier-title").textContent = t.experience.earlierTitle;
    document.getElementById("earlier-grid").innerHTML = t.experience.earlier
      .map(
        (item) => `
        <div class="earlier-item">
          <div class="earlier-item-head">
            <span class="earlier-company">${esc(item.company)}</span>
            <span class="earlier-period">${esc(item.period)}</span>
          </div>
          <div class="earlier-role">${esc(item.role)}</div>
          <p class="earlier-summary">${esc(item.summary)}</p>
        </div>`
      )
      .join("");

    // Architecture & Tech Stack
    document.getElementById("architecture-title").textContent = t.architecture.title;
    document.getElementById("architecture-subtitle").textContent = t.architecture.subtitle;
    document.getElementById("stack-grid").innerHTML = t.architecture.groups
      .map(
        (g) => `
        <article class="stack-card">
          <h3 class="stack-group-title">${esc(g.name)}</h3>
          <ul class="tag-list">
            ${g.items.map((tag) => `<li class="tag">${esc(tag)}</li>`).join("")}
          </ul>
        </article>`
      )
      .join("");

    // Initiatives
    document.getElementById("initiatives-title").textContent = t.initiatives.title;
    document.getElementById("initiatives-subtitle").textContent = t.initiatives.subtitle;
    document.getElementById("initiatives-grid").innerHTML = t.initiatives.items
      .map(
        (repo) => `
        <article class="initiative-card">
          <div>
            <div class="initiative-stack">${esc(repo.stack)}</div>
            <h3 class="initiative-title">${esc(repo.name)}</h3>
            <p class="initiative-desc">${esc(repo.description)}</p>
          </div>
          <a class="initiative-link" href="${esc(repo.url)}" target="_blank" rel="noopener noreferrer">
            ${esc(t.initiatives.viewRepo)} →
          </a>
        </article>`
      )
      .join("");

    // Credentials
    document.getElementById("credentials-title").textContent = t.credentials.title;
    document.getElementById("credentials-subtitle").textContent = t.credentials.subtitle;
    document.getElementById("education-title").textContent = t.credentials.educationTitle;
    document.getElementById("education-list").innerHTML = t.credentials.education
      .map(
        (ed) => `
        <li class="edu-item">
          <div>
            <div class="edu-degree">${esc(ed.degree)}</div>
            <div class="edu-inst">${esc(ed.institution)}</div>
          </div>
          <span class="edu-period">${esc(ed.period)}</span>
        </li>`
      )
      .join("");

    document.getElementById("certifications-title").textContent = t.credentials.certificationsTitle;
    document.getElementById("certifications-list").innerHTML = t.credentials.certifications
      .map((c) => `<li>${esc(c)}</li>`)
      .join("");

    document.getElementById("languages-title").textContent = t.credentials.languagesTitle;
    document.getElementById("languages-list").innerHTML = t.credentials.languages
      .map(
        (l) => `
        <li class="lang-item">
          <span>${esc(l.name)}</span>
          <span class="lang-level">${esc(l.level)}</span>
        </li>`
      )
      .join("");

    // Connect & Footer
    document.getElementById("connect-title").textContent = t.connect.title;
    document.getElementById("connect-subtitle").textContent = t.connect.subtitle;
    document.getElementById("connect-linkedin").textContent = t.connect.linkedinLabel;
    document.getElementById("connect-email").textContent = t.connect.emailLabel;
    document.getElementById("connect-github").textContent = t.connect.githubLabel;

    document.getElementById("footer-copy").textContent = `© ${new Date().getFullYear()} ${shared.name}`;
    document.getElementById("footer-note").textContent = t.footer.note;
  }

  function bindEvents() {
    document.getElementById("theme-toggle").addEventListener("click", () => {
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });

    document.getElementById("lang-toggle").addEventListener("click", () => {
      currentLang = currentLang === "pt" ? "en" : "pt";
      localStorage.setItem(STORAGE_LANG, currentLang);
      render();
    });

    document.getElementById("print-btn").addEventListener("click", () => {
      window.print();
    });

    document.getElementById("earlier-toggle").addEventListener("click", () => {
      earlierExpanded = !earlierExpanded;
      render();
    });

    const menuBtn = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function setupReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    elements.forEach((el) => observer.observe(el));
  }

  render();
  bindEvents();
  setupReveal();
})();
