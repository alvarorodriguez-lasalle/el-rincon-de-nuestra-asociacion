// ==========================================
// El rincón de nuestra asociación
// main.js -> controles de la interfaz y formulario
// ==========================================

// ---------- 1. Menú desplegable (móvil) ----------
const btnMenu = document.getElementById("btnMenu");
const menu = document.getElementById("menu");

btnMenu.addEventListener("click", function () {
    menu.classList.toggle("abierto");
    const abierto = menu.classList.contains("abierto");
    btnMenu.setAttribute("aria-expanded", abierto);
    btnMenu.setAttribute("aria-label", abierto ? "Cerrar el menú" : "Abrir el menú");
    btnMenu.textContent = abierto ? "✕" : "☰";
});

// ---------- 2. Sección activa en el menú ----------
const enlacesMenu = document.querySelectorAll(".menu-enlace");
const secciones = document.querySelectorAll(".seccion");

function marcarEnlace(id) {
    enlacesMenu.forEach(function (enlace) {
        if (enlace.getAttribute("href") === "#" + id) {
            enlace.classList.add("activo");
            enlace.setAttribute("aria-current", "page");
        } else {
            enlace.classList.remove("activo");
            enlace.removeAttribute("aria-current");
        }
    });
}

// Al hacer clic en un enlace se marca y se cierra el menú en móvil
enlacesMenu.forEach(function (enlace) {
    enlace.addEventListener("click", function () {
        marcarEnlace(enlace.getAttribute("href").substring(1));
        if (menu.classList.contains("abierto")) {
            btnMenu.click();
        }
    });
});

// Al hacer scroll se marca la sección que se está viendo
window.addEventListener("scroll", function () {
    let actual = "inicio";
    secciones.forEach(function (seccion) {
        if (window.scrollY >= seccion.offsetTop - 200) {
            actual = seccion.id;
        }
    });
    // Si se llega al final de la página se marca la última sección
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
        actual = secciones[secciones.length - 1].id;
    }
    marcarEnlace(actual);
});

// ---------- 3. Plegar / desplegar la cabecera ----------
const cabecera = document.getElementById("cabecera");
const btnPlegar = document.getElementById("btnPlegar");

btnPlegar.addEventListener("click", function () {
    cabecera.classList.toggle("plegada");
    const plegada = cabecera.classList.contains("plegada");
    btnPlegar.textContent = plegada ? "⇥" : "⇤";
    btnPlegar.setAttribute("aria-expanded", !plegada);
    btnPlegar.setAttribute("aria-label", plegada ? "Desplegar la cabecera" : "Plegar la cabecera");
});

// ---------- 4. Modo oscuro / claro ----------
const btnTema = document.getElementById("btnTema");

function aplicarTema(oscuro) {
    if (oscuro) {
        document.body.classList.add("oscuro");
        btnTema.textContent = "☀";
        btnTema.setAttribute("aria-label", "Cambiar a modo claro");
    } else {
        document.body.classList.remove("oscuro");
        btnTema.textContent = "☾";
        btnTema.setAttribute("aria-label", "Cambiar a modo oscuro");
    }
}

btnTema.addEventListener("click", function () {
    const oscuro = !document.body.classList.contains("oscuro");
    aplicarTema(oscuro);
    localStorage.setItem("tema", oscuro ? "oscuro" : "claro");
});

// Al cargar la página se recupera el tema guardado
aplicarTema(localStorage.getItem("tema") === "oscuro");

// ---------- 5. Tamaño de letra ----------
const btnMasLetra = document.getElementById("btnMasLetra");
const btnMenosLetra = document.getElementById("btnMenosLetra");
const TAM_MIN = 87.5;
const TAM_MAX = 125;
let tamLetra = 100; // en %

function aplicarTamLetra() {
    document.documentElement.style.fontSize = tamLetra + "%";
    btnMenosLetra.disabled = tamLetra <= TAM_MIN;
    btnMasLetra.disabled = tamLetra >= TAM_MAX;
}

btnMasLetra.addEventListener("click", function () {
    if (tamLetra < TAM_MAX) {
        tamLetra = tamLetra + 12.5;
        aplicarTamLetra();
    }
});

btnMenosLetra.addEventListener("click", function () {
    if (tamLetra > TAM_MIN) {
        tamLetra = tamLetra - 12.5;
        aplicarTamLetra();
    }
});

aplicarTamLetra();

// ---------- 6. Leer más / Leer menos (Historia) ----------
const btnLeerMas = document.getElementById("btnLeerMas");
const historiaExtra = document.getElementById("historiaExtra");

btnLeerMas.addEventListener("click", function () {
    historiaExtra.hidden = !historiaExtra.hidden;
    btnLeerMas.textContent = historiaExtra.hidden ? "Leer más ▾" : "Leer menos ▴";
    btnLeerMas.setAttribute("aria-expanded", !historiaExtra.hidden);
});
