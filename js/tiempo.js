// ==========================================
// El rincón de nuestra asociación
// tiempo.js -> previsión del tiempo con la API de Open-Meteo
// ==========================================

// Coordenadas de Alfafar (Valencia)
const URL_TIEMPO = "https://api.open-meteo.com/v1/forecast?latitude=39.42&longitude=-0.38" +
    "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max" +
    "&timezone=Europe%2FMadrid&forecast_days=3";

const estadoTiempo = document.getElementById("estadoTiempo");
const diasTiempo = document.getElementById("diasTiempo");
const btnRecargarTiempo = document.getElementById("btnRecargarTiempo");

// Traduce el código del tiempo de la API a un icono y un texto
function describirTiempo(codigo) {
    if (codigo === 0) {
        return { icono: "☀️", texto: "Despejado" };
    } else if (codigo <= 3) {
        return { icono: "⛅", texto: "Nubes y claros" };
    } else if (codigo <= 48) {
        return { icono: "🌫️", texto: "Niebla" };
    } else if (codigo <= 67) {
        return { icono: "🌧️", texto: "Lluvia" };
    } else if (codigo <= 77) {
        return { icono: "❄️", texto: "Nieve" };
    } else if (codigo <= 82) {
        return { icono: "🌦️", texto: "Chubascos" };
    } else {
        return { icono: "⛈️", texto: "Tormenta" };
    }
}

// Convierte "2026-12-15" en "Hoy", "Mañana" o el día de la semana
function nombreDia(fechaTexto, posicion) {
    if (posicion === 0) {
        return "Hoy";
    }
    if (posicion === 1) {
        return "Mañana";
    }
    const dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
    const fecha = new Date(fechaTexto + "T12:00:00");
    return dias[fecha.getDay()];
}

// Muestra un mensaje en la zona de estado
function mostrarEstado(texto, esError) {
    estadoTiempo.textContent = texto;
    estadoTiempo.classList.remove("oculto");
    if (esError) {
        estadoTiempo.classList.add("error");
    } else {
        estadoTiempo.classList.remove("error");
    }
}

// Dibuja una tarjeta por cada día
function pintarDias(datos) {
    diasTiempo.innerHTML = "";

    for (let i = 0; i < datos.time.length; i++) {
        const info = describirTiempo(datos.weather_code[i]);

        const dia = document.createElement("div");
        dia.classList.add("dia");
        dia.innerHTML =
            "<strong>" + nombreDia(datos.time[i], i) + "</strong>" +
            "<span class='dia-icono' role='img' aria-label='" + info.texto + "'>" + info.icono + "</span>" +
            "<span class='dia-temp'>" + Math.round(datos.temperature_2m_max[i]) + "º / " + Math.round(datos.temperature_2m_min[i]) + "º</span>" +
            "<span>💧 " + datos.precipitation_probability_max[i] + "%</span>";

        diasTiempo.appendChild(dia);
    }
}

// Petición a la API con async / await y try...catch
async function cargarTiempo() {
    mostrarEstado("⏳ Cargando el tiempo...", false);
    diasTiempo.innerHTML = "";
    btnRecargarTiempo.disabled = true;

    try {
        const respuesta = await fetch(URL_TIEMPO);

        if (!respuesta.ok) {
            throw new Error("El servidor ha respondido con el código " + respuesta.status);
        }

        const datos = await respuesta.json();

        if (!datos.daily) {
            throw new Error("La respuesta de la API no tiene el formato esperado");
        }

        pintarDias(datos.daily);
        estadoTiempo.classList.add("oculto");
    } catch (error) {
        console.error("Error al cargar el tiempo:", error);
        mostrarEstado("⚠ No se ha podido cargar el tiempo. Revisa tu conexión e inténtalo de nuevo.", true);
    } finally {
        btnRecargarTiempo.disabled = false;
    }
}

btnRecargarTiempo.addEventListener("click", cargarTiempo);

cargarTiempo();
