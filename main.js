// ─── State ────────────────────────────────────────────────────────────────────
let currentLang = localStorage.getItem("lang") || "es";

// ─── DOM helpers ──────────────────────────────────────────────────────────────
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

// ─── Page detection ───────────────────────────────────────────────────────────
const isCase = document.body.classList.contains("page-case");
const caseId = isCase ? new URLSearchParams(location.search).get("id") : null;

// ─── Language ─────────────────────────────────────────────────────────────────
function setLang(lang) {
  currentLang = lang;
  localStorage.setItem("lang", lang);
  document.documentElement.lang = lang;
  render();
}

// ─── Shared header i18n ───────────────────────────────────────────────────────
function renderHeader(t) {
  // Static nav links
  const about = $("[data-i18n='nav.about']");
  const cv    = $("[data-i18n='nav.downloadCV']");
  if (about) about.textContent = t.nav.about;
  if (cv)    cv.textContent    = t.nav.downloadCV;

  // Works dropdown
  const worksWrap = $("#nav-works-wrap");
  if (worksWrap) {
    const activeCaseId = isCase ? caseId : null;
    const casePrefix = isCase ? "" : ""; // links always go to case.html
    const itemsHTML = t.cases.map((c) => {
      const label = caseImages[c.id].menuLabel;
      const isActive = c.id === activeCaseId;
      return `<a href="case.html?id=${c.id}"${isActive ? ' class="active"' : ''}>${label}</a>`;
    }).join("");

    worksWrap.innerHTML = `
      <button class="nav-dropdown-trigger" aria-haspopup="true" aria-expanded="false">
        ${t.nav.works}
        <svg viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M1 1l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      <div class="nav-dropdown-menu" role="menu">
        ${itemsHTML}
      </div>
    `;
  }

  // Lang switch — shows current lang, clicking toggles
  const langSwitch = $("#lang-switch");
  if (langSwitch) {
    langSwitch.textContent = currentLang.toUpperCase();
  }
}

function renderFooter(t) {
  const conf = $("[data-i18n='footer.confidential']");
  if (conf) conf.textContent = t.footer.confidential;
}

// ─── Index page ───────────────────────────────────────────────────────────────
function renderIndex(t) {
  $("[data-i18n='about.heading']").textContent = t.about.heading;
  $("[data-i18n='about.p1']").textContent      = t.about.p1;
  $("[data-i18n='about.p2']").textContent      = t.about.p2;
  $("[data-i18n='works.heading']").textContent = t.works.heading;

  const grid = $("#works-grid");
  grid.innerHTML = "";

  t.cases.forEach((c) => {
    const imgs = caseImages[c.id];
    const card = document.createElement("article");
    card.className = "work-card";
    card.innerHTML = `
      <a href="case.html?id=${c.id}" class="work-card__link">
        <div class="work-card__img-wrap">
          <img src="${imgs.cover}" alt="${c.title}" loading="lazy">
        </div>
        <div class="work-card__body">
          <span class="work-card__eyebrow">${c.eyebrow}</span>
          <h2 class="work-card__title">${c.title}</h2>
          <span class="work-card__year">${c.year}</span>
        </div>
      </a>
    `;
    grid.appendChild(card);
  });
}

// ─── Case page ────────────────────────────────────────────────────────────────
function renderCase(t) {
  const caseList = t.cases;
  const idx      = caseList.findIndex((c) => c.id === caseId);

  if (idx === -1) {
    // Unknown id — redirect home
    location.href = "index.html";
    return;
  }

  const c       = caseList[idx];
  const nextIdx = (idx + 1) % caseList.length;
  const nextC   = caseList[nextIdx];
  const imgs    = caseImages[c.id];

  // Update page title
  document.title = `${c.title} — Román Paparella`;

  // Build sections + interleaved images
  const sectionImgs = imgs.images.slice(1); // skip cover
  let sectionsHTML = "";

  c.sections.forEach((s, si) => {
    sectionsHTML += `
      <div class="case-section">
        <h3>${s.heading}</h3>
        <p>${s.body}</p>
      </div>
    `;
    if (sectionImgs[si]) {
      sectionsHTML += `
        <figure class="case-img">
          <img src="${sectionImgs[si]}" alt="${s.heading}" loading="lazy">
        </figure>
      `;
    }
  });

  // Remaining images after sections
  sectionImgs.slice(c.sections.length).forEach((src) => {
    sectionsHTML += `
      <figure class="case-img">
        <img src="${src}" alt="" loading="lazy">
      </figure>
    `;
  });

  const container = $("#case-content");
  container.innerHTML = `
    <div class="case-study__inner">
      <div class="case-study__header">
        <span class="case-eyebrow">${c.eyebrow}</span>
        <h1 class="case-title">${c.title}</h1>
        <p class="case-intro">${c.intro}</p>
      </div>
      <figure class="case-img case-img--first">
        <img src="${imgs.cover}" alt="${c.title}" loading="lazy">
      </figure>
      ${sectionsHTML}
      <div class="case-next">
        <a href="case.html?id=${nextC.id}" class="case-next__link">
          <span class="case-next__label">${t.nextCase}</span>
          <span class="case-next__title">${nextC.title}</span>
        </a>
      </div>
    </div>
  `;
}

// ─── Main render ──────────────────────────────────────────────────────────────
function render() {
  const t = translations[currentLang];
  renderHeader(t);
  renderFooter(t);
  if (isCase) {
    renderCase(t);
  } else {
    renderIndex(t);
  }
}

// ─── Smooth scroll (index only) ───────────────────────────────────────────────
function initSmoothScroll() {
  if (isCase) return;
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href^='#']");
    if (!a) return;
    const target = document.getElementById(a.getAttribute("href").slice(1));
    if (!target) return;
    e.preventDefault();
    const headerH = $("header").offsetHeight;
    const top = target.getBoundingClientRect().top + window.scrollY - headerH - 32;
    window.scrollTo({ top, behavior: "smooth" });
  });
}

// ─── Header scroll shadow ─────────────────────────────────────────────────────
function initHeaderScroll() {
  const header = $("header");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 8);
  }, { passive: true });
}

// ─── Lang switch ──────────────────────────────────────────────────────────────
function initLangToggle() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("#lang-switch");
    if (!btn) return;
    setLang(currentLang === "es" ? "en" : "es");
  });
}

// ─── Init ─────────────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.lang = currentLang;
  render();
  initSmoothScroll();
  initHeaderScroll();
  initLangToggle();
});
