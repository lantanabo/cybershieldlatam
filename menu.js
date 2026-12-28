// Buscador y filtros del catálogo. Todo ocurre en el navegador; no se envía ni se guarda nada.
(() => {
  const list = document.getElementById("tarjetas"); if (!list) return;
  const cards = [...list.children], input = document.getElementById("buscar"), clear = document.getElementById("borrar"), count = document.querySelector("#cuenta strong"), empty = document.getElementById("vacio"), filters = document.getElementById("filtros"), active = document.getElementById("filtros-activos"), state = { area: "", level: "", kind: "" };
  const plain = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const apply = () => {
    const words = plain(input.value).split(/\s+/).filter(Boolean); let n = 0;
    for (const c of cards) { const ok = (!state.area || c.dataset.area.split(" ").includes(state.area)) && (!state.level || c.dataset.level === state.level) && (!state.kind || c.dataset.kind === state.kind) && words.every((w) => c.dataset.text.includes(w)); c.hidden = !ok; if (ok) n++; }
    const selected = Object.values(state).filter(Boolean).length;
    active.hidden = selected === 0;
    active.textContent = selected === 1 ? active.dataset.one : selected + active.dataset.many;
    document.querySelector(".catalog-feedback").classList.toggle("has-active", Boolean(state.area || state.level || state.kind || words.length));
    count.textContent = n; empty.hidden = n > 0; clear.hidden = !(state.area || state.level || state.kind || words.length);
    for (const g of document.querySelectorAll("[data-filter]")) for (const b of g.querySelectorAll("button")) b.setAttribute("aria-pressed", String(b.dataset.value === state[g.dataset.filter]));
  };
  const showResults = () => {
    filters.open = false;
    const target = empty.hidden ? list : empty;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "start", behavior: "instant" });
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return; const g = b.closest("[data-filter]");
    if ("showResults" in b.dataset) { showResults(); }
    else if (g) { state[g.dataset.filter] = b.dataset.value; apply(); }
    else if (b === clear) { state.area = state.level = state.kind = input.value = ""; apply(); input.focus({ preventScroll: true }); }
    else if (b.dataset.view) { list.classList.toggle("list", b.dataset.view === "list"); for (const x of document.querySelectorAll("[data-view]")) x.setAttribute("aria-pressed", String(x === b)); }
  });
  input.addEventListener("input", apply);
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); showResults(); } });
  const area = new URLSearchParams(location.search).get("area"); if (area && document.querySelector(`[data-filter="area"] [data-value="${CSS.escape(area)}"]`)) { state.area = area; filters.open = true; }
  apply();
})();
// Carrusel de destacados y botón para guardar en PDF.
document.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.move) { const t = document.getElementById("carrusel"); t.scrollBy({ left: Number(b.dataset.move) * (t.firstElementChild.offsetWidth + 28), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }
  if ("print" in b.dataset) print();
});
// Cierra el menú móvil al elegir una sección, con Escape o al tocar fuera. Sin este archivo el menú sigue funcionando.
(() => {
  const menu = document.getElementById("menu");
  if (!menu) return;
  const close = () => menu.removeAttribute("open");
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) close(); });
  document.addEventListener("click", (e) => { if (!menu.contains(e.target)) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.open) { close(); menu.querySelector("summary").focus(); } });
})();
// Incluye las explicaciones desplegables al imprimir y restaura después el estado elegido.
(() => {
  let openedForPrint = [], printActive = false;
  addEventListener("beforeprint", () => {
    if (printActive) return;
    printActive = true;
    openedForPrint = [...document.querySelectorAll("details[data-print-expand]:not([open])")];
    for (const detail of openedForPrint) detail.open = true;
  });
  addEventListener("afterprint", () => {
    for (const detail of openedForPrint) detail.open = false;
    openedForPrint = [];
    printActive = false;
  });
})();
