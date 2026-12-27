// Abre el servicio o programa al que apunta un enlace.
(() => {
  const open = () => { const x = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (x && x.matches("details.acc")) { x.open = true; x.scrollIntoView(); } };
  addEventListener("hashchange", open);
  open();
})();
// Cierra el menú móvil al elegir una sección, con Escape o al tocar fuera. Sin este archivo el menú sigue funcionando.
(() => {
  const menu = document.getElementById("menu");
  if (!menu) return;
  const close = () => menu.removeAttribute("open");
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) close(); });
  document.addEventListener("click", (e) => { if (!menu.contains(e.target)) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.open) { close(); menu.querySelector("summary").focus(); } });
})();
