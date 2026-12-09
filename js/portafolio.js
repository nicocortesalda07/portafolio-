// Resalta en el menú la sección que se está viendo
const secciones = document.querySelectorAll("header[id], section[id]");
const enlaces = document.querySelectorAll(".menu ul a");

const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        enlaces.forEach((a) =>
          a.classList.toggle("activo", a.getAttribute("href") === `#${entrada.target.id}`)
        );
      }
    });
  },
  { threshold: 0.4 }
);

secciones.forEach((s) => observador.observe(s));


/* Vistas previas interactivas de cada proyecto */
const modalPreview = document.getElementById("modal-preview");
const previewFrame = document.getElementById("preview-frame");
const previewTitulo = document.getElementById("preview-titulo");
const previewAbrir = document.getElementById("preview-abrir");
const cerrarPreview = document.getElementById("cerrar-preview");
let ultimoBotonPreview = null;

function abrirVistaPrevia(ruta, titulo, boton) {
  ultimoBotonPreview = boton;
  previewTitulo.textContent = titulo;
  previewFrame.src = ruta;
  previewAbrir.href = ruta;
  modalPreview.classList.add("abierto");
  modalPreview.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-activo");
  cerrarPreview.focus();
}

function cerrarVistaPrevia() {
  modalPreview.classList.remove("abierto");
  modalPreview.setAttribute("aria-hidden", "true");
  previewFrame.src = "about:blank";
  document.body.classList.remove("modal-activo");
  if (ultimoBotonPreview) ultimoBotonPreview.focus();
}

document.querySelectorAll(".btn-preview").forEach((boton) => {
  boton.addEventListener("click", () => {
    abrirVistaPrevia(boton.dataset.preview, boton.dataset.title, boton);
  });
});

cerrarPreview.addEventListener("click", cerrarVistaPrevia);
modalPreview.addEventListener("click", (evento) => {
  if (evento.target === modalPreview) cerrarVistaPrevia();
});
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && modalPreview.classList.contains("abierto")) {
    cerrarVistaPrevia();
  }
});

/* Menú adaptable para celulares */
const menuToggle = document.getElementById("menu-toggle");
const menuEnlaces = document.getElementById("menu-enlaces");
if (menuToggle && menuEnlaces) {
  menuToggle.addEventListener("click", () => {
    const visible = menuEnlaces.classList.toggle("menu-visible");
    menuToggle.setAttribute("aria-expanded", String(visible));
  });
  menuEnlaces.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
      menuEnlaces.classList.remove("menu-visible");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}
