/* =========================================================
   Gelaí — fichas técnicas (dados dos rótulos oficiais)
   Para adicionar um sabor, copie um bloco e preencha os campos.
   nutri: [nome, por 100 g, por porção, %VD, subitem?]
   ========================================================= */
const BASE_LIGA = "liga neutra (açúcar, espessantes: goma guar (INS 412), carboximetilcelulose (INS 466), goma tara (INS 417))";
const CONSERVACAO = "Conservar a -5 °C. Após aberto, consumir imediatamente.";

const PRODUTOS = [
  {
    id: "coco", nome: "Água de Coco", linha: "Gelo sabor", c: "#8FB8D6", c2: "#C7DDEB", darkText: true,
    foto: "assets/img/copo-coco.png", recorte: true,
    peso: "190 g", ean: "7 898996 730802",
    ingredientes: `Água potável, mistura para gelados comestíveis sabor água de coco (açúcar, amido de milho, sal, aromatizante sintético idêntico ao natural, antiumectante dióxido de silício (INS 551)), ${BASE_LIGA}.`,
    alergicos: [["Contém sulfito", false], ["Não contém glúten", true]],
    nutri: [
      ["Valor energético (kcal)", "12", "23", "1"],
      ["Carboidratos (g)", "3", "5,6", "2"],
      ["Açúcares totais (g)", "2,5", "4,8", "", true],
      ["Açúcares adicionados (g)", "2,5", "4,8", "10", true],
      ["Proteínas (g)", "0", "0", "0"],
      ["Gorduras totais (g)", "0", "0", "0"],
      ["Gorduras saturadas (g)", "0", "0", "0", true],
      ["Gorduras trans (g)", "0", "0", "", true],
      ["Fibras alimentares (g)", "0,1", "0,1", "0"],
      ["Sódio (mg)", "52", "99", "5"],
    ],
  },
  {
    id: "maca", nome: "Maçã Verde", linha: "Gelo sabor", c: "#4FAE1C", c2: "#93D94E",
    foto: "assets/img/sabor-maca.jpg", fotoPos: "center 55%",
    peso: "190 g", ean: "7 898996 730819",
    ingredientes: `Água potável, mistura para gelados comestíveis sabor maçã verde (açúcar, amido de milho, regulador de acidez ácido fumárico (INS 297), aromatizante sintético idêntico ao natural, antiumectante dióxido de silício (INS 551), corantes tartrazina (INS 102) e indigotina (INS 132)), ${BASE_LIGA}.`,
    alergicos: [["Contém sulfito", false], ["Contém corante tartrazina", false], ["Não contém glúten", true]],
    nutri: [
      ["Valor energético (kcal)", "12", "24", "1"],
      ["Carboidratos (g)", "3,1", "5,8", "2"],
      ["Açúcares totais (g)", "2,8", "5,4", "", true],
      ["Açúcares adicionados (g)", "2,8", "5,4", "11", true],
      ["Proteínas (g)", "0", "0", "0"],
      ["Gorduras totais (g)", "0", "0", "0"],
      ["Gorduras saturadas (g)", "0", "0", "0", true],
      ["Gorduras trans (g)", "0", "0", "", true],
      ["Fibras alimentares (g)", "0,1", "0,2", "0"],
      ["Sódio (mg)", "0", "0", "0"],
    ],
  },
  {
    id: "maracuja", nome: "Maracujá", linha: "Gelo sabor", c: "#E9A400", c2: "#FFC83A", darkText: true,
    foto: "assets/img/sabor-maracuja.jpg", fotoPos: "center 55%",
    peso: "190 g", ean: "7 898996 730826",
    ingredientes: `Água potável, mistura para gelados comestíveis sabor maracujá (açúcar, amido de milho, regulador de acidez ácido fumárico (INS 297), acidulante ácido cítrico (INS 330), aromatizante sintético idêntico ao natural, antiumectante dióxido de silício (INS 551), corantes amarelo crepúsculo FCF (INS 110) e tartrazina (INS 102)), ${BASE_LIGA}.`,
    alergicos: [["Contém sulfito", false], ["Contém corante tartrazina", false], ["Não contém glúten", true]],
    nutri: [
      ["Valor energético (kcal)", "12", "22", "1"],
      ["Carboidratos (g)", "2,9", "5,5", "2"],
      ["Açúcares totais (g)", "2,3", "4,3", "", true],
      ["Açúcares adicionados (g)", "2,3", "4,3", "9", true],
      ["Proteínas (g)", "0,0", "0,0", "0"],
      ["Gorduras totais (g)", "0", "0", "0"],
      ["Gorduras saturadas (g)", "0", "0", "0", true],
      ["Gorduras trans (g)", "0", "0", "", true],
      ["Fibras alimentares (g)", "0,1", "0,2", "0"],
      ["Sódio (mg)", "0", "0", "0"],
    ],
  },
  {
    id: "melancia", nome: "Melancia", linha: "Gelo sabor", c: "#E3263E", c2: "#FF6B6B",
    foto: "assets/img/copo-melancia.png", recorte: true,
    peso: "190 g", ean: "7 898996 730833",
    ingredientes: `Água potável, mistura para gelados comestíveis sabor melancia (açúcar, amido de milho, regulador de acidez ácido fumárico (INS 297), acidulante ácido cítrico (INS 330), antiumectante fosfato tricálcico (INS 341iii), aromatizante sintético idêntico ao natural, corantes amaranto (INS 123) e amarelo crepúsculo FCF (INS 110)), ${BASE_LIGA}.`,
    alergicos: [["Contém sulfito", false], ["Não contém glúten", true]],
    nutri: [
      ["Valor energético (kcal)", "13", "25", "1"],
      ["Carboidratos (g)", "3,3", "6,2", "2"],
      ["Açúcares totais (g)", "2,4", "4,6", "", true],
      ["Açúcares adicionados (g)", "2,4", "4,6", "9", true],
      ["Proteínas (g)", "0,0", "0,0", "0"],
      ["Gorduras totais (g)", "0", "0", "0"],
      ["Gorduras saturadas (g)", "0", "0", "0", true],
      ["Gorduras trans (g)", "0", "0", "", true],
      ["Fibras alimentares (g)", "0,1", "0,2", "0"],
      ["Sódio (mg)", "0", "0", "0"],
    ],
  },
  { id: "morango", nome: "Morango", linha: "Gelo sabor", c: "#D0103A", c2: "#FF4D6D", novo: true,
    foto: "assets/img/copos-trio.jpg", fotoPos: "88% 50%", peso: "190 g", pendente: true },
  { id: "laranja", nome: "Laranja", linha: "Gelo sabor", c: "#E58400", c2: "#FFA41B", novo: true,
    foto: "assets/img/copo-laranja.png", recorte: true, peso: "190 g", pendente: true },
  {
    id: "tradicional", nome: "Tradicional", linha: "Copo de gelo", c: "#0040FF", c2: "#00AAF8",
    foto: "assets/img/copo-natural.jpg", fotoPos: "center 50%", ilustrativa: true,
    peso: "300 g",
    ingredientes: "Água potável.",
    alergicos: [["Não contém glúten", true]],
    extra: [["Embalagem", "PP (polipropileno) · reciclável, símbolo 05. Descarte no lixo reciclável."], ["Uso", "Própria para consumo humano."]],
  },
];

const el = (h) => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstElementChild; };

function renderSpec(p) {
  const facts = `
    <div class="facts">
      <div class="fact"><b>${p.peso}</b><span>peso líquido</span></div>
      <div class="fact"><b>${p.id === "tradicional" ? "Copo" : "770 ml"}</b><span>${p.id === "tradicional" ? "lacrado" : "capacidade do copo"}</span></div>
      <div class="fact"><b>12 meses</b><span>validade</span></div>
      <div class="fact"><b>-5 °C</b><span>conservação</span></div>
    </div>`;

  const aside = `
    <aside class="spec__aside">
      <div class="spec__hero${p.darkText ? " is-dark-text" : ""}" style="--c:${p.c};--c2:${p.c2}">
        <small>${p.linha}${p.novo ? " · Novo" : ""}</small>
        <h2>${p.nome}</h2>
        ${facts}
      </div>
      <div class="spec__photo${p.recorte ? " spec__photo--recorte" : ""}${p.recorte || p.ilustrativa ? " ilustrativa" : ""}" style="--c:${p.c};--c2:${p.c2}"><img src="${p.foto}" alt="Copo Gelaí ${p.nome}" style="object-position:${p.fotoPos || "center"}" loading="lazy"></div>
    </aside>`;

  let body;
  if (p.pendente) {
    body = `
      <div>
        <div class="panel pending">
          <h3 class="h3" style="justify-content:center">Ficha técnica em atualização</h3>
          <p>O sabor ${p.nome} acabou de chegar à família Gelaí. Ingredientes e tabela nutricional serão publicados aqui em breve.</p>
          <div class="btn-row" style="justify-content:center"><a class="btn btn--whats" data-link="whats">Pedir informações</a></div>
        </div>
      </div>`;
  } else {
    const nutri = p.nutri ? `
      <div class="panel">
        <h3>Informação nutricional</h3>
        <div style="overflow-x:auto">
        <table class="nutri">
          <caption>Porções por embalagem: 1 · Porção: ${p.peso} (1 copo)</caption>
          <thead><tr><th scope="col">Nutriente</th><th scope="col">100 g</th><th scope="col">${p.peso.replace(" ", "")}</th><th scope="col">%VD*</th></tr></thead>
          <tbody>${p.nutri.map(r => `<tr${r[4] ? ' class="sub"' : ""}><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("")}</tbody>
        </table>
        </div>
        <p class="footnote">*Percentual de valores diários fornecidos pela porção.</p>
      </div>` : "";
    const extra = (p.extra || []).map(([t, d]) => `<div class="panel"><h3>${t}</h3><p>${d}</p></div>`).join("");
    body = `
      <div>
        <div class="panel"><h3>Ingredientes</h3><p>${p.ingredientes}</p></div>
        <div class="panel"><h3>Alérgicos e avisos</h3>
          <div class="alerts">${p.alergicos.map(([t, ok]) => `<span class="alert${ok ? " alert--ok" : ""}">${t.toUpperCase()}</span>`).join("")}</div>
        </div>
        <div class="panel"><h3>Conservação e validade</h3><p>${CONSERVACAO} Validade: 12 meses. Fabricação e lote: vide embalagem.</p></div>
        ${nutri}
        ${extra}
        ${p.ean ? `<div class="panel"><h3>Código de barras (EAN-13)</h3><p style="font-variant-numeric:tabular-nums;letter-spacing:.06em">${p.ean}</p></div>` : ""}
      </div>`;
  }

  return el(`<div class="spec" role="tabpanel" id="panel-${p.id}" aria-labelledby="tab-${p.id}" hidden>${aside}${body}</div>`);
}

document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.getElementById("spec-tabs");
  const panels = document.getElementById("spec-panels");

  PRODUTOS.forEach(p => {
    const t = el(`<button class="tab" role="tab" id="tab-${p.id}" aria-controls="panel-${p.id}" aria-selected="false" style="--dot:${p.c}"><i></i>${p.linha === "Copo de gelo" ? "Copo tradicional" : p.nome}</button>`);
    t.addEventListener("click", () => select(p.id, true));
    tabs.append(t);
    panels.append(renderSpec(p));
  });

  // links do WhatsApp dentro das fichas
  if (typeof LINKS !== "undefined") panels.querySelectorAll("[data-link]").forEach(a => {
    a.href = LINKS[a.dataset.link]; a.target = "_blank"; a.rel = "noopener";
    if (typeof ICON !== "undefined" && ICON[a.dataset.link]) a.insertAdjacentHTML("afterbegin", ICON[a.dataset.link]);
    a.removeAttribute("data-link");
  });

  function select(id, push) {
    if (!PRODUTOS.some(p => p.id === id)) id = PRODUTOS[0].id;
    tabs.querySelectorAll(".tab").forEach(t => t.setAttribute("aria-selected", t.id === `tab-${id}`));
    panels.querySelectorAll(".spec").forEach(s => s.hidden = s.id !== `panel-${id}`);
    if (push) history.replaceState(null, "", `#${id}`);
  }

  // navegação por teclado entre abas
  tabs.addEventListener("keydown", e => {
    if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
    const list = [...tabs.children]; const i = list.indexOf(document.activeElement);
    const n = list[(i + (e.key === "ArrowRight" ? 1 : -1) + list.length) % list.length];
    n.focus(); n.click();
  });

  select(location.hash.slice(1), false);
  window.addEventListener("hashchange", () => select(location.hash.slice(1), false));
});
