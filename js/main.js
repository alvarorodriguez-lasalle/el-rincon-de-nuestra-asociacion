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

// ---------- 7. Formulario de contacto ----------
const formulario = document.getElementById("formContacto");
const btnEnviar = document.getElementById("btnEnviar");
const mensajeOk = document.getElementById("mensajeOk");
const selectMotivo = document.getElementById("motivo");
const textoMensaje = document.getElementById("mensaje");
const contadorMensaje = document.getElementById("contadorMensaje");

// Campos que se validan y dónde se muestra su error
const camposValidar = [
    { campo: document.getElementById("nombre"), error: document.getElementById("errorNombre") },
    { campo: document.getElementById("email"), error: document.getElementById("errorEmail") },
    { campo: document.getElementById("telefono"), error: document.getElementById("errorTelefono") },
    { campo: selectMotivo, error: document.getElementById("errorMotivo") }
];

// Devuelve el texto de error de un campo (o "" si está bien)
function textoError(campo) {
    if (campo.validity.valueMissing) {
        return "Este campo es obligatorio.";
    }
    if (campo.validity.tooShort) {
        return "Escribe al menos " + campo.minLength + " caracteres.";
    }
    if (campo.type === "email" && (campo.validity.typeMismatch || campo.validity.patternMismatch)) {
        return "Introduce un correo válido (ej: nombre@correo.com).";
    }
    if (campo.validity.patternMismatch) {
        return "El teléfono debe tener 9 números.";
    }
    return "";
}

function validarCampo(item) {
    item.campo.classList.add("tocado");
    item.error.textContent = textoError(item.campo);
}

// El botón Enviar solo se activa si todo el formulario es válido
function comprobarFormulario() {
    btnEnviar.disabled = !formulario.checkValidity();
}

camposValidar.forEach(function (item) {
    item.campo.addEventListener("input", function () {
        validarCampo(item);
        comprobarFormulario();
    });
    item.campo.addEventListener("blur", function () {
        validarCampo(item);
    });
});

// Contador de caracteres del mensaje
textoMensaje.addEventListener("input", function () {
    contadorMensaje.textContent = textoMensaje.value.length + " / 300 caracteres";
});

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault(); // no hay servidor, solo mostramos el mensaje

    if (!formulario.checkValidity()) {
        camposValidar.forEach(validarCampo);
        return;
    }

    const nombre = document.getElementById("nombre").value.trim();
    mensajeOk.textContent = "¡Gracias, " + nombre + "! La junta ha recibido tu mensaje.";

    formulario.reset();
    camposValidar.forEach(function (item) {
        item.campo.classList.remove("tocado");
        item.error.textContent = "";
    });
    contadorMensaje.textContent = "0 / 300 caracteres";
    comprobarFormulario();
});

// Botones de acceso rápido: rellenan el motivo del formulario
const accesos = document.querySelectorAll(".btn-acceso");

accesos.forEach(function (acceso) {
    acceso.addEventListener("click", function () {
        selectMotivo.value = acceso.dataset.motivo;
        validarCampo(camposValidar[3]);
        comprobarFormulario();
        mensajeOk.textContent = "";
        document.getElementById("nombre").focus({ preventScroll: true });
    });
});
