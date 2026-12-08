/* =========================================================
   Gelaí — scripts do site
   >>> EDITE AQUI os contatos: valem para o site inteiro <<<
   ========================================================= */
const GELAI = {
  instagram: "gelai_oficial",
  // WhatsApp: só números, com DDI 55 + DDD. Ex.: "5541999999999"
  whatsapp: "5541984824382", // Gelaí Comercial · (41) 98482-4382
  whatsappMsg: "Olá, Gelaí! Vim pelo site e gostaria de mais informações sobre os copos de gelo.",
  cidade: "Pinhais · PR",
};

const LINKS = {
  insta: `https://www.instagram.com/${GELAI.instagram}/`,
  whats: `https://wa.me/${GELAI.whatsapp}?text=${encodeURIComponent(GELAI.whatsappMsg)}`,
};

const ICON = {
  insta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  whats: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm5.8 14.03c-.24.68-1.42 1.3-1.95 1.35-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.92-4.66-4.1-.13-.18-1.11-1.48-1.11-2.82 0-1.34.7-2 .95-2.28.25-.27.54-.34.72-.34h.52c.17 0 .39-.06.61.47.23.54.77 1.88.84 2.02.07.13.11.3.02.47-.09.18-.13.29-.27.45-.13.16-.28.35-.4.47-.13.13-.27.28-.12.54.16.27.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.17 1.34.27.13.43.11.58-.07.16-.18.67-.78.85-1.05.18-.27.36-.22.61-.13.25.09 1.58.75 1.85.88.27.14.45.2.52.31.07.12.07.66-.17 1.34Z"/></svg>',
};

/* ---------- Header, rodapé e botão flutuante (iguais em todas as páginas) ---------- */
const PAGES = [
  { id: "home", href: "index.html", label: "Início", short: "Início",
    icon: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/>' },
  { id: "sobre", href: "sobre.html", label: "Quem somos", short: "Quem somos",
    icon: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6.5 6.5 0 0 1 3.5 6"/>' },
  { id: "produtos", href: "produtos.html", label: "Produtos", short: "Produtos",
    icon: '<path d="M6 4h12l-1.6 16.2a2 2 0 0 1-2 1.8H9.6a2 2 0 0 1-2-1.8Z"/><path d="M6.4 8.5h11.2"/>' },
  { id: "especificacoes", href: "especificacoes.html", label: "Informações técnicas", short: "Ficha técnica",
    icon: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>' },
];

function socialButtons(cls = "icon-btn") {
  return `
    <a class="${cls}" href="${LINKS.insta}" target="_blank" rel="noopener" aria-label="Instagram da Gelaí">${ICON.insta}</a>
    <a class="${cls}" href="${LINKS.whats}" target="_blank" rel="noopener" aria-label="Fale com a Gelaí no WhatsApp">${ICON.whats}</a>`;
}

function renderChrome() {
  const page = document.body.dataset.page;
  const nav = PAGES.map(p => `<a href="${p.href}"${p.id === page ? ' aria-current="page"' : ""}>${p.label}</a>`).join("");

  const header = document.createElement("header");
  header.className = "header";
  header.innerHTML = `
    <div class="container header__inner">
      <a class="header__logo" href="index.html" aria-label="Gelaí — página inicial">
        <img class="logo-white" src="assets/img/logo-white.png" alt="Gelaí" width="180" height="111">
        <img class="logo-blue" src="assets/img/logo-blue.png" alt="" width="180" height="111">
      </a>
      <nav class="nav" id="nav" aria-label="Principal">
        ${nav}
        <div class="nav__social">${socialButtons("btn btn--sun")}</div>
      </nav>
      <div class="header__social">${socialButtons()}</div>
      <button class="menu-toggle" aria-label="Abrir menu" aria-controls="nav" aria-expanded="false"><span></span><span></span><span></span></button>
    </div>
    <nav class="mnav container" aria-label="Navegação">
      ${PAGES.map(p => `<a href="${p.href}"${p.id === page ? ' aria-current="page"' : ""}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p.icon}</svg><span>${p.short}</span></a>`).join("")}
    </nav>`;
  document.body.prepend(header);

  // Texto dos botões no menu mobile
  header.querySelectorAll(".nav__social a").forEach((a, i) => a.insertAdjacentText("beforeend", i ? " WhatsApp" : " Instagram"));

  const footer = document.createElement("footer");
  footer.className = "footer";
  footer.innerHTML = `
    <div class="container">
      <div class="footer__grid">
        <div>
          <img class="footer__logo" src="assets/img/logo-white.png" alt="Gelaí" width="170" height="105">
          <p style="margin:0;max-width:32ch">Copos de gelo saborizados, prontos para servir. Refrescando a vida real desde ${GELAI.cidade}.</p>
          <div class="footer__social">${socialButtons()}</div>
        </div>
        <div>
          <h4>Navegue</h4>
          <ul>${PAGES.map(p => `<li><a href="${p.href}">${p.label}</a></li>`).join("")}</ul>
        </div>
        <div>
          <h4>Sabores</h4>
          <ul>
            <li><a href="especificacoes.html#coco">Água de Coco</a></li>
            <li><a href="especificacoes.html#maca">Maçã Verde</a></li>
            <li><a href="especificacoes.html#maracuja">Maracujá</a></li>
            <li><a href="especificacoes.html#melancia">Melancia</a></li>
            <li><a href="especificacoes.html#morango">Morango</a></li>
            <li><a href="especificacoes.html#laranja">Laranja</a></li>
          </ul>
        </div>
        <div>
          <h4>Fale com a gente</h4>
          <ul>
            <li><a href="${LINKS.whats}" target="_blank" rel="noopener">WhatsApp</a></li>
            <li><a href="${LINKS.insta}" target="_blank" rel="noopener">@${GELAI.instagram}</a></li>
            <li>${GELAI.cidade}</li>
          </ul>
        </div>
      </div>
      <div class="footer__bottom">
        <span>© ${new Date().getFullYear()} Gelaí · CNPJ 63.094.836/0001-12</span>
        <span>Calor? Relaxa, Gelaí.</span>
      </div>
    </div>`;
  document.body.append(footer);

  const fab = document.createElement("a");
  fab.className = "float-whats";
  fab.href = LINKS.whats; fab.target = "_blank"; fab.rel = "noopener";
  fab.setAttribute("aria-label", "Conversar no WhatsApp");
  fab.innerHTML = ICON.whats;
  document.body.append(fab);

  // Links marcados no HTML
  document.querySelectorAll("[data-link]").forEach(el => {
    const k = el.dataset.link;
    el.href = LINKS[k]; el.target = "_blank"; el.rel = "noopener";
    if (!el.querySelector("svg") && ICON[k]) el.insertAdjacentHTML("afterbegin", ICON[k]);
  });

  // Header sólido ao rolar
  const onScroll = () => header.classList.toggle("is-solid", window.scrollY > 40);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  // Menu mobile
  const toggle = header.querySelector(".menu-toggle");
  toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    toggle.setAttribute("aria-expanded", open);
  });
  header.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", () => document.body.classList.remove("menu-open")));
  document.addEventListener("click", e => {
    if (document.body.classList.contains("menu-open") && !header.contains(e.target)) {
      document.body.classList.remove("menu-open"); toggle.setAttribute("aria-expanded", false);
    }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") document.body.classList.remove("menu-open"); });
}

/* ---------- Animações de entrada ---------- */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("is-in")); return; }
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
  }), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
  els.forEach(e => io.observe(e));
}

/* ---------- Cubos de gelo decorativos ---------- */
function initCubes() {
  document.querySelectorAll(".cubes").forEach(box => {
    const n = +box.dataset.count || 7;
    for (let i = 0; i < n; i++) {
      const c = document.createElement("i");
      const s = 22 + Math.random() * 46;
      Object.assign(c.style, {
        width: s + "px", height: s + "px",
        left: Math.random() * 100 + "%", top: Math.random() * 100 + "%",
        opacity: .35 + Math.random() * .5,
      });
      // "important" para valer mesmo com animações reduzidas no sistema
      c.style.setProperty("animation-delay", -Math.random() * 14 + "s", "important");
      c.style.setProperty("animation-duration", 12 + Math.random() * 10 + "s", "important");
      // profundidade do parallax: cubos maiores andam mais (parecem mais perto)
      c.dataset.depth = (0.08 + (s - 22) / 46 * 0.32).toFixed(3) * (Math.random() < .5 ? 1 : -1);
      box.append(c);
    }
  });
  initCubesParallax();
}

/* Parallax: os cubos ficam presos à sua seção, mas sobem/descem conforme a rolagem */
function initCubesParallax() {
  const boxes = [...document.querySelectorAll(".cubes")];
  if (!boxes.length) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = innerHeight;
    boxes.forEach(box => {
      const r = box.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return; // fora da tela: não calcula
      const offset = (r.top + r.height / 2) - vh / 2;   // distância do centro da seção ao centro da tela
      box.querySelectorAll("i").forEach(c => { c.style.translate = `0 ${(offset * c.dataset.depth).toFixed(1)}px`; });
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  update();
}

document.addEventListener("DOMContentLoaded", () => {
  renderChrome();
  initCubes();
  initReveal();
});
