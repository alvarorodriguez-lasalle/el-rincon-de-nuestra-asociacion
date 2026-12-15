// ==========================================
// El rincón de nuestra asociación
// noticias.js -> listado, buscador y filtro de noticias
// ==========================================

// Datos de las noticias (array de objetos)
const noticias = [
    {
        titulo: "Ya está aquí la lotería de Navidad",
        fecha: "02/11/2026",
        categoria: "loteria",
        texto: "Pasa por el casal a recoger tus décimos y talonarios. Este año jugamos al 12345.",
        imagen: "assets/img/loteria.svg",
        alt: "Ilustración de un décimo de lotería"
    },
    {
        titulo: "Cena de Navidad en el casal",
        fecha: "20/11/2026",
        categoria: "eventos",
        texto: "El 19 de diciembre celebramos la cena de Navidad. Apúntate antes del día 15 desde Formularios.",
        imagen: "assets/img/cena.svg",
        alt: "Ilustración de una paella en una mesa"
    },
    {
        titulo: "Presentación de las Falleras Mayores",
        fecha: "01/12/2026",
        categoria: "eventos",
        texto: "Ya tenemos fecha para la presentación: el 30 de enero en el Auditorio de Alfafar.",
        imagen: "assets/img/presentacion.svg",
        alt: "Ilustración de un escenario con flores"
    },
    {
        titulo: "Horario de apertura del casal",
        fecha: "05/12/2026",
        categoria: "casal",
        texto: "Durante diciembre el casal abrirá de jueves a domingo a partir de las 18:00.",
        imagen: "assets/img/casal.svg",
        alt: "Ilustración del casal de la falla"
    },
    {
        titulo: "Taller de manualidades para los más peques",
        fecha: "10/12/2026",
        categoria: "infantil",
        texto: "Los sábados por la tarde hay taller infantil en el casal. ¡Traed vuestras ideas!",
        imagen: "assets/img/infantil.svg",
        alt: "Ilustración de tres globos de colores"
    },
    {
        titulo: "Buscamos voluntarios para la cabalgata",
        fecha: "12/12/2026",
        categoria: "eventos",
        texto: "Si quieres ayudar a preparar la carroza de la Cabalgata del Ninot, habla con la junta.",
        imagen: "assets/img/cabalgata.svg",
        alt: "Ilustración de una carroza con confeti"
    }
];

// Nombre bonito de cada categoría
const nombresCategorias = {
    casal: "Casal",
    eventos: "Eventos",
    loteria: "Lotería",
    infantil: "Infantil"
};

const listaNoticias = document.getElementById("listaNoticias");
const buscador = document.getElementById("buscador");
const filtroCategoria = document.getElementById("filtroCategoria");
const contadorNoticias = document.getElementById("contadorNoticias");

// Quita las tildes y pasa a minúsculas para comparar mejor
function normalizar(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

// Crea la tarjeta de una noticia
function crearTarjeta(noticia) {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("tarjeta");

    const imagen = document.createElement("img");
    imagen.src = noticia.imagen;
    imagen.alt = noticia.alt;
    imagen.width = 400;
    imagen.height = 240;

    const cuerpo = document.createElement("div");
    cuerpo.classList.add("tarjeta-cuerpo");

    const etiqueta = document.createElement("span");
    etiqueta.classList.add("etiqueta");
    etiqueta.textContent = nombresCategorias[noticia.categoria];

    const titulo = document.createElement("h3");
    titulo.textContent = noticia.titulo;

    const fecha = document.createElement("p");
    fecha.classList.add("tarjeta-fecha");
    fecha.textContent = noticia.fecha;

    const texto = document.createElement("p");
    texto.textContent = noticia.texto;

    cuerpo.append(etiqueta, titulo, fecha, texto);
    tarjeta.append(imagen, cuerpo);
    return tarjeta;
}

// Dibuja las noticias que cumplen el buscador y el filtro
function mostrarNoticias() {
    const textoBuscado = normalizar(buscador.value.trim());
    const categoria = filtroCategoria.value;

    const filtradas = noticias.filter(function (noticia) {
        const coincideTexto = normalizar(noticia.titulo + " " + noticia.texto).includes(textoBuscado);
        const coincideCategoria = categoria === "todas" || noticia.categoria === categoria;
        return coincideTexto && coincideCategoria;
    });

    // Se vacía la lista antes de volver a dibujar
    listaNoticias.innerHTML = "";

    if (filtradas.length === 0) {
        const aviso = document.createElement("p");
        aviso.classList.add("sin-resultados");
        aviso.textContent = "No se han encontrado noticias. Prueba con otra palabra o categoría.";
        listaNoticias.appendChild(aviso);
    } else {
        filtradas.forEach(function (noticia) {
            listaNoticias.appendChild(crearTarjeta(noticia));
        });
    }

    contadorNoticias.textContent = "Mostrando " + filtradas.length + " de " + noticias.length + " noticias";
}

// Se actualiza en tiempo real al escribir o cambiar la categoría
buscador.addEventListener("input", mostrarNoticias);
filtroCategoria.addEventListener("change", mostrarNoticias);

mostrarNoticias();
