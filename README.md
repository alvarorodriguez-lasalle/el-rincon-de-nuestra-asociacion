<p align="center">
  <img src="assets/logo.svg" alt="Logo de la Falla Parque Alcosa" width="140">
</p>

<h1 align="center">El rincón de nuestra asociación</h1>

<p align="center">Portal interno para los socios y socias de la <strong>Falla Parque Alcosa</strong> (Alfafar, Valencia)</p>

---

## Índice

1. [Descripción del proyecto](#descripción-del-proyecto)
2. [Tabla de planificación](#tabla-de-planificación)
3. [Paleta de colores y tipografías](#paleta-de-colores-y-tipografías)
4. [API externa](#api-externa)
5. [Bocetos del diseño](#bocetos-del-diseño)
6. [Estructura del proyecto](#estructura-del-proyecto)
7. [Funcionamiento de la web](#funcionamiento-de-la-web)
8. [Tecnologías utilizadas](#tecnologías-utilizadas)
9. [Declaración Transparente de IA](#declaración-transparente-de-ia)

---

## Descripción del proyecto

**El rincón de nuestra asociación** es una aplicación web pensada como punto de encuentro digital para los socios de la Falla Parque Alcosa, una asociación cultural fallera del barrio de Parque Alcosa en Alfafar.

Desde el portal los falleros y falleras pueden:

- Leer las **noticias** de la falla y buscarlas o filtrarlas por categoría.
- Consultar el **calendario de eventos** (cenas, cabalgata, plantà, cremà...) junto con la previsión del tiempo.
- Conocer la **historia** de la comisión y los monumentos de otros años.
- Acceder a los **formularios** de la falla (cena, lotería, cuotas) y contactar con la junta.

El proyecto está hecho únicamente con **HTML, CSS y JavaScript Vanilla**, sin librerías, frameworks ni CMS.

---

## Tabla de planificación

| Requisitos | Respuesta |
|---|---|
| **Temática** | Portal web interno de una asociación cultural (falla valenciana) con noticias, calendario de eventos, historia de la falla y enlaces a formularios. |
| **Objetivo** | Centralizar en un solo sitio toda la información de la falla para los socios: consultar y buscar noticias en tiempo real filtrando por categoría, ver los próximos eventos con la previsión del tiempo, conocer la historia de la comisión y acceder rápidamente a los formularios (inscripción a cenas, lotería, cuotas) o contactar con la junta. |
| **Target** | Socios y socias de la Falla Parque Alcosa y sus familias (falleros/as de todas las edades, principalmente de 16 a 65 años) interesados en la vida de la falla y las tradiciones valencianas. |
| **Alcance** | Local (barrio de Parque Alcosa, Alfafar – Valencia). |
| **Nombre del sitio** | El rincón de nuestra asociación |
| **Logo del sitio** | [`assets/logo.svg`](assets/logo.svg) |
| **Paleta de colores** | Primario **Red** `#F44336` (oscuro `#D32F2F`, claro `#FFCDD2`) · Secundario/acento **Amber** `#FFC107` · Texto principal `#212121` · Texto secundario `#757575` · Divisor `#BDBDBD` · Texto sobre primario `#FFFFFF` |
| **Nombre y URL API externa** | **Open-Meteo** (API del tiempo, gratuita y sin clave) · `https://api.open-meteo.com/v1/forecast` |
| **Tipografía principal** | **Montserrat** (Google Fonts) – H1: 32px (2rem) en móvil y 40px (2.5rem) en escritorio, H2: 24px (1.5rem), H3: 18px (1.125rem) |
| **Tipografía secundaria** | **Open Sans** (Google Fonts) – párrafos 16px (1rem) |
| **Repositorio GitHub** | https://github.com/alvarorodriguez-lasalle/el-rincon-de-nuestra-asociacion |
| **Despliegue Vercel** | https://el-rincon-de-nuestra-asociacion.vercel.app |

---

## Paleta de colores y tipografías

La paleta se ha sacado de [Material Palette](https://www.materialpalette.com/) combinando **Red** y **Amber**. Se han elegido estos colores porque son los colores del fuego y de la fiesta de las Fallas.

| Uso | Hex |
|---|---|
| Primario oscuro | `#D32F2F` |
| Primario | `#F44336` |
| Primario claro | `#FFCDD2` |
| Acento | `#FFC107` |
| Texto principal | `#212121` |
| Texto secundario | `#757575` |
| Divisor | `#BDBDBD` |

**Tipografías:**

- **Montserrat** para títulos y encabezados (H1 2rem / 2.5rem, H2 1.5rem, H3 1.125rem).
- **Open Sans** para el texto de párrafos (1rem = 16px como mínimo).

---

## API externa

La web usa la API **Open-Meteo** para mostrar la previsión del tiempo en Alfafar dentro del calendario de eventos. Como muchos actos de la falla son en la calle (cabalgata, plantà, mascletàs, cremà...), a los socios les viene bien saber si va a llover o qué temperatura va a hacer.

- **Nombre:** Open-Meteo – Weather Forecast API
- **Endpoint:** `https://api.open-meteo.com/v1/forecast`
- **Petición que se usa:**

```
https://api.open-meteo.com/v1/forecast?latitude=39.42&longitude=-0.38&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FMadrid&forecast_days=3
```

Es gratuita, no necesita registro ni clave (API key) y devuelve los datos en JSON. La llamada se hace en `js/tiempo.js` con `fetch()` y `async/await` dentro de un `try...catch`, mostrando un mensaje de "Cargando..." mientras responde y un aviso si hay algún error.

---

## Bocetos del diseño

Antes de programar se han hecho los bocetos de la web para móvil (Mobile-First) y para escritorio. En ellos se marcan las zonas semánticas (header, nav, main con sus secciones y footer) y las zonas de interacción y feedback (botones, buscador, formulario con validación, estados de la API...).

### Versión móvil

![Boceto versión móvil](assets/boceto-mobile.jpg)

### Versión escritorio

![Boceto versión escritorio](assets/boceto-desktop.jpg)

---

## Estructura del proyecto

```
/
├── index.html              -- Documento HTML principal
├── README.md               -- Documentación del proyecto
├── css/
│   └── styles.css          -- Hoja de estilos externa (Mobile-First)
├── js/
│   ├── main.js             -- Menú, sección activa, modo oscuro, tamaño de letra, leer más y formulario
│   ├── noticias.js         -- Listado, buscador y filtro de noticias
│   └── tiempo.js           -- Consumo de la API de Open-Meteo (fetch + async/await + try/catch)
└── assets/
    ├── logo.svg            -- Logo de la falla
    ├── boceto-mobile.jpg   -- Boceto versión móvil
    ├── boceto-desktop.jpg  -- Boceto versión escritorio
    ├── img/                -- Ilustraciones SVG de la web
    └── capturas/           -- Capturas de pantalla del README
```

---

## Funcionamiento de la web

La web es una única página (`index.html`) dividida en secciones a las que se llega desde el menú. Está hecha con **Mobile-First**: primero se diseñó para móvil y con `@media (min-width: ...)` se adapta a tablet y escritorio. La estructura general usa **CSS Grid** y los componentes internos (menú, botones, tarjetas, formulario) usan **Flexbox**.

### 1. Cabecera y navegación

La cabecera tiene el logo, el nombre del sitio y los botones de accesibilidad. En escritorio el menú es horizontal y la sección en la que estás se marca en ámbar (estilo activo). La cabecera se queda fija arriba al hacer scroll y con el botón **⇤** se puede plegar para que ocupe menos.

![Vista de escritorio](assets/capturas/escritorio-inicio.jpg)

En móvil el menú está colapsado y se despliega con el botón **☰** (que cambia a **✕** para cerrarlo). Al pulsar un enlace el menú se cierra solo.

Versión móvil con el menú cerrado (izquierda) y desplegado (derecha):

![Menú en móvil](assets/capturas/movil-menu.jpg)

### 2. Noticias: buscador y filtro en tiempo real

Las noticias están guardadas en un array de objetos en `js/noticias.js` y las tarjetas se crean con `document.createElement`. Al escribir en el buscador o cambiar la categoría la lista se vuelve a dibujar sin recargar la página, y se actualiza el contador "Mostrando X de Y noticias". El buscador no distingue mayúsculas ni tildes.

![Buscador de noticias](assets/capturas/buscador.jpg)

Si no hay ninguna noticia que coincida se muestra un aviso.

![Sin resultados](assets/capturas/sin-resultados.jpg)

### 3. Calendario y API del tiempo

La tabla muestra los próximos actos de la falla. Al lado está el widget del tiempo, que pide la previsión de 3 días en Alfafar a la API **Open-Meteo** con `fetch()` y `async/await`. Toda la petición está dentro de un `try...catch`:

- Mientras responde se ve el mensaje **"Cargando el tiempo..."**.
- Si la respuesta es correcta se pinta una tarjeta por día (icono, máxima/mínima y probabilidad de lluvia).
- Si falla la conexión o el servidor responde con error se muestra un **aviso en rojo** y con el botón **Actualizar** se puede volver a intentar.

![Calendario y tiempo](assets/capturas/tiempo-api.jpg)

Estados del widget: cargando (izquierda) y error de conexión (derecha).

![Estados de la API](assets/capturas/tiempo-estados.jpg)

### 4. Historia

Texto de la historia de la falla con el botón **Leer más / Leer menos**, que despliega o colapsa el resto del texto. Debajo hay una tabla con los últimos monumentos.

![Historia con leer más](assets/capturas/historia-leer-mas.jpg)

### 5. Modo oscuro y tamaño de letra

- **☾ / ☀**: cambia entre modo claro y oscuro. Funciona sobrescribiendo las variables CSS de `:root` en `body.oscuro`, así toda la web cambia a la vez. La elección se guarda en `localStorage`.
- **A− / A+**: reduce o aumenta el tamaño de letra de toda la web (del 87,5 % al 125 %). Como todo está en `rem`, la web entera se adapta. Al llegar al límite el botón se deshabilita.

![Modo oscuro y letra grande](assets/capturas/modo-oscuro.jpg)

### 6. Formularios y validación

Los botones de acceso rápido (cena, lotería, cuotas) llevan al formulario con el **motivo ya seleccionado**. El formulario de contacto tiene etiquetas `label` asociadas con `for`/`id`, un menú desplegable `select` y validación nativa (`required`, `minlength`, `type="email"`, `pattern`). Con JavaScript se muestra el estado en tiempo real:

- **Borde ámbar**: campo con el foco.
- **Borde verde**: campo correcto.
- **Borde rojo + mensaje**: campo con error.
- El botón **Enviar** está deshabilitado hasta que todo el formulario es válido.

![Validación del formulario](assets/capturas/formulario-validacion.jpg)

Al enviar el formulario correctamente se muestra un mensaje de confirmación y se vacían los campos (no hay servidor, el envío se simula con JavaScript).

![Formulario enviado](assets/capturas/formulario-enviado.jpg)

### Feedback visual

Todos los elementos interactivos tienen respuesta visual: los botones y las tarjetas se elevan con `:hover`, los enlaces cambian de color (`:link`, `:visited`, `:hover`, `:active`), las filas de las tablas se resaltan y todo tiene transiciones suaves. Los botones y enlaces miden como mínimo **48×48 px**.

---

## Tecnologías utilizadas

- HTML5
- CSS3 (variables, Flexbox, Grid y media queries)
- JavaScript Vanilla (DOM, eventos, fetch, async/await, localStorage)
- API Open-Meteo
- Git y GitHub
- Vercel (despliegue)

---

## Declaración Transparente de IA

Para este proyecto he usado Claude (Anthropic) como asistente durante todo el desarrollo: me ha ayudado a estructurar la web y los bocetos, respecto al código me he apoyado en el para conseguir un código mas correcto y sin errores, aportando códigos míos y correcciones suyas, a conectar la API de Open-Meteo y a preparar el README y las capturas. Yo he definido la idea (el portal de mi falla), los contenidos y he revisado y probado cada parte. Me ha servido para entender cómo se organiza un proyecto web completo con Mobile-First, Grid/Flexbox, validación de formularios y fetch con async/await. Ademas tambien me ha ayudado aprender a usar GitHub de mejor forma.

---

Proyecto realizado para el módulo **Lenguajes de Marcas** – ASIR 2.
