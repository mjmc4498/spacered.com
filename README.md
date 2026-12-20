# Spacered

**Textos con espacio para tus redes.** Spacered es un editor web gratuito para preparar publicaciones de Instagram, TikTok, X, Threads, LinkedIn y Facebook. Conserva los saltos de línea y las líneas en blanco que las redes suelen borrar, permite dar estilo a las letras (negrita, cursiva, manuscrita y más), añadir emojis y viñetas, y copiar el resultado con un clic.

- **Autor:** [mjmc4498](https://github.com/mjmc4498)
- **Sitio:** <https://spacered.com> (alojado en GitHub Pages; ver [Publicar en spacered.com](#publicar-en-spaceredcom) para el estado del DNS)
- **Tecnología:** HTML, CSS y JavaScript puros. Sin dependencias, sin servidor, sin compilación.

---

## Índice

1. [El problema que resuelve](#el-problema-que-resuelve)
2. [Funciones](#funciones)
3. [Guía de uso paso a paso](#guía-de-uso-paso-a-paso)
4. [Atajos de teclado](#atajos-de-teclado)
5. [Límites por red social](#límites-por-red-social)
6. [Estilos de letra disponibles](#estilos-de-letra-disponibles)
7. [Cómo funcionan los espacios invisibles](#cómo-funcionan-los-espacios-invisibles)
8. [Diseño responsive](#diseño-responsive)
9. [Privacidad y almacenamiento](#privacidad-y-almacenamiento)
10. [Estructura del proyecto](#estructura-del-proyecto)
11. [Ejecutar en local](#ejecutar-en-local)
12. [Publicar en spacered.com](#publicar-en-spaceredcom)
13. [Personalización](#personalización)
14. [Solución de problemas](#solución-de-problemas)
15. [Autor](#autor)

---

## El problema que resuelve

Cuando escribes un texto con párrafos separados y lo pegas en Instagram (o en otras redes), la app elimina las líneas vacías y los espacios del final de cada línea. El resultado es un bloque de texto apretado y difícil de leer.

```
Lo que escribes            Lo que publica la red       Lo que publica Spacered
-----------------          ---------------------       -----------------------
¡Nueva colección!          ¡Nueva colección!           ¡Nueva colección!
                           Llega este viernes.         ⠀
Llega este viernes.        Te leo en los comentarios   Llega este viernes.
                                                       ⠀
Te leo en los comentarios                              Te leo en los comentarios
```

Spacered rellena cada línea en blanco con un **carácter invisible** y limpia los espacios sobrantes. Para la red social esa línea ya no está vacía, así que la respeta, pero a la vista sigue pareciendo un espacio.

---

## Funciones

| Función | Qué hace |
|---|---|
| Espacios que no se borran | Convierte cada línea en blanco en un carácter invisible al copiar. |
| 21 estilos de letra | Negrita, cursiva, manuscrita, gótica, doble trazo, burbujas, subrayado, tachado y más. Respetan tildes y ñ. |
| Modo de escritura con estilo | Activa un estilo sin seleccionar texto y todo lo que escribas saldrá con ese estilo. |
| Emojis en español | Más de 600 emojis y símbolos por categorías, buscador en español y lista de recientes. |
| Viñetas y listas | Viñetas, listas numeradas (1. · 1️⃣ · ①) y separadores decorativos. |
| Mayúsculas y minúsculas | MAYÚSCULAS, minúsculas, Tipo Título y Tipo oración, sin perder el estilo de las letras. |
| Plantillas | Lanzamiento, lista de consejos, sorteo, reflexión, evento y bio de perfil. |
| 7 redes sociales | Instagram, bio de Instagram, TikTok, X, Threads, LinkedIn y Facebook, cada una con su límite. |
| Vista previa en un teléfono | Muestra cómo se verá la publicación, incluido el corte en «… más». |
| Contador y avisos | Caracteres, palabras, líneas, hashtags, menciones y emojis, con avisos al pasarte del límite. |
| Detección de hashtags con estilo | Avisa si un hashtag tiene letras con estilo (la red no lo reconocería). |
| Mover hashtags al final | Junta todos los hashtags en un bloque al final, separados por puntos. |
| Deshacer y rehacer | Historial propio de hasta 300 pasos. |
| Borradores | Guarda hasta 50 textos en el navegador para retomarlos después. |
| Generador de letras | Escribe una frase y copia cualquiera de los 21 estilos. |
| Copiar, compartir, descargar | Copia con un clic, comparte desde el móvil o descarga un `.txt`. |
| Pantalla de carga animada | Planeta con un cohete en órbita y barra de progreso real. |
| Responsive | Funciona en teléfonos, tablets, laptops y monitores grandes. |

---

## Guía de uso paso a paso

### 1. Elige la red social

Arriba del editor hay una fila con las redes: **Instagram, Bio, TikTok, X, Threads, LinkedIn y Facebook**. Cada una muestra su límite de caracteres. Al elegir una, cambian el contador, los avisos y la vista previa del teléfono.

> En el teléfono, la fila de redes se desliza hacia los lados.
> Con el teclado puedes moverte entre redes con las flechas ← →.

### 2. Escribe o pega tu texto

Escribe directamente en el cuadro de texto o pega un texto que ya tengas. **Deja líneas en blanco donde quieras aire:** Spacered las conservará al copiar.

La primera vez verás un **texto de ejemplo**. Pulsa *Borrarlo y empezar* para dejar el editor vacío.

### 3. Dale estilo a las letras

**Con texto seleccionado:**

1. Selecciona una palabra o frase.
2. Pulsa **B** (negrita), **I** (cursiva), **U** (subrayado) o **S** (tachado), o abre **Estilos** para ver los 21 estilos.
3. Si vuelves a aplicar el mismo estilo a ese texto, se quita (funciona como interruptor).

**Sin texto seleccionado (modo de escritura):**

1. Coloca el cursor donde quieras escribir.
2. Pulsa un estilo. Aparece la franja *«Escribiendo en 𝐍𝐞𝐠𝐫𝐢𝐭𝐚»*.
3. Todo lo que escribas saldrá con ese estilo.
4. Pulsa **Salir** o la tecla **Esc** para volver a letras normales.

**Quitar estilos:** el botón **Tx** devuelve la selección (o todo el texto, si no hay selección) a letras normales.

> Puedes combinar un estilo de letra con subrayado o tachado. Por ejemplo, negrita + subrayado.

### 4. Añade emojis

1. Pulsa **Emojis**.
2. Elige una categoría (Caras, Gestos, Corazones, Naturaleza, Comida, Actividades, Viajes y espacio, Objetos, Símbolos, Viñetas de texto) o escribe en el buscador en español: *cohete*, *corazón*, *fiesta*, *check*…
3. Haz clic en un emoji para insertarlo donde está el cursor. El panel queda abierto para añadir varios.
4. Los que uses aparecen en **Recientes** (🕘).

> En el buscador, **Enter** inserta el primer resultado.

### 5. Inserta viñetas, listas y separadores

Abre **Insertar**:

- **Viñetas** (•, ➜, ✓, ✦, ✅, 👉…): con varias líneas seleccionadas, la viñeta se añade al inicio de cada una. Sin selección, se inserta en el cursor.
- **Listas numeradas:** `1. 2. 3.`, `1️⃣ 2️⃣ 3️⃣` o `① ② ③`. Selecciona las líneas y elige el formato.
- **Separadores:** `──────────`, `• • • • •`, `✦ ✦ ✦`, `⋆⋅☆⋅⋆`… Se insertan en una línea propia.
- **Especiales:**
  - *Espacio invisible:* inserta el carácter invisible donde está el cursor.
  - *Separador de hashtags:* inserta tres líneas con un punto para bajar los hashtags.
  - *Mover hashtags al final:* quita los hashtags de donde estén (sin repetirlos) y los coloca juntos al final del texto.

### 6. Cambia mayúsculas y minúsculas

Abre **Mayús.** y elige **MAYÚSCULAS**, **minúsculas**, **Tipo Título** o **Tipo oración**. Se aplica a la selección o, si no hay selección, a todo el texto. Las letras con estilo conservan su estilo.

### 7. Usa una plantilla

Abre **Plantillas** y elige una estructura:

| Plantilla | Para qué sirve |
|---|---|
| Lanzamiento | Presentar un producto o servicio |
| Lista de consejos | Post educativo o carrusel |
| Sorteo | Reglas claras para participar |
| Reflexión | Una frase con firma |
| Evento | Fecha, hora y lugar |
| Bio de perfil | 150 caracteres para tu marca (cambia la red a *Bio*) |

La plantilla reemplaza el texto actual. Si fue un error, pulsa **Deshacer** en el aviso o `Ctrl` + `Z`.

### 8. Revisa el contador y los avisos

Debajo del editor verás:

- **Caracteres** usados frente al límite de la red, con una barra que cambia de color: verde, ámbar desde el 85 % y rojo al pasarte.
- **Palabras, líneas, hashtags, menciones y emojis.** En Instagram, los hashtags (máx. 30) y las menciones (máx. 20) muestran su tope.
- **Avisos** en rojo si te pasas de caracteres, de hashtags o de menciones, o si algún hashtag tiene letras con estilo.

> El contador cuenta el texto **tal como se copiará**, con los caracteres invisibles incluidos.

### 9. Mira la vista previa

El teléfono de la derecha (o debajo del editor, en pantallas pequeñas) muestra cómo quedará:

- **Publicación** (Instagram, TikTok, Facebook): con imagen, usuario y el texto cortado en «… más». Pulsa *más* para verlo completo.
- **Perfil** (Bio): foto, estadísticas, bio y botones.
- **Post de texto** (X, Threads, LinkedIn): estilo hilo; en LinkedIn se corta en «…ver más».

Los hashtags y las menciones aparecen resaltados. Si te pasas del límite, el texto sobrante se marca en rojo.

### 10. Ajusta los espacios (opcional)

Abre **Ajustes de espacios**:

| Ajuste | Para qué sirve |
|---|---|
| Relleno para líneas en blanco | *Invisible ⠀* (recomendado), *Invisible alternativo ㅤ* o *Punto .* Cambia a otro si en algún teléfono el invisible se ve como un cuadro. |
| Quitar espacios al final de cada línea | Activado por defecto. Instagram convierte esos espacios en saltos rotos. |
| Conservar sangrías | Mantiene los espacios al inicio de línea convirtiéndolos en invisibles. |
| Marcar los espacios invisibles | Resalta en la vista previa dónde están los caracteres invisibles. |

### 11. Copia y publica

- **Copiar texto:** copia el texto ya convertido. El botón se pone verde con *¡Copiado!*. Pégalo en tu red social.
- **Guardar:** guarda el texto como borrador.
- **Compartir:** en móviles compatibles abre el menú de compartir del sistema.
- **.txt:** descarga el texto convertido como archivo.
- **Borrar:** vacía el editor (se puede deshacer desde el aviso).

### 12. Gestiona tus borradores

En la tarjeta **Borradores**:

- Pulsa **Guardar** (o `Ctrl` + `S`) para guardar el texto actual. Si ya estabas editando un borrador, se actualiza.
- Haz clic en un borrador para abrirlo; recupera también la red elegida.
- El icono de papelera lo elimina (con opción de deshacer).
- **Nuevo texto** vacía el editor y empieza un borrador nuevo.

Se guardan hasta 50 borradores, ordenados del más reciente al más antiguo.

### 13. Usa el generador de letras

En la sección **Generador de letras**, escribe una frase (hasta 80 caracteres). Verás tu texto en los 21 estilos; haz clic en cualquiera para copiarlo. Es ideal para nombres de perfil, bios y títulos.

---

## Atajos de teclado

En Mac usa `Cmd` en lugar de `Ctrl`.

| Atajo | Acción |
|---|---|
| `Ctrl` + `B` | Negrita |
| `Ctrl` + `I` | Cursiva |
| `Ctrl` + `U` | Subrayado |
| `Ctrl` + `Z` | Deshacer |
| `Ctrl` + `Shift` + `Z` o `Ctrl` + `Y` | Rehacer |
| `Ctrl` + `Enter` | Copiar texto |
| `Ctrl` + `S` | Guardar borrador |
| `Esc` | Salir del modo de escritura con estilo, cerrar paneles o el menú |
| `←` `→` | Cambiar de red social (con el foco en la fila de redes) |
| `Enter` en el buscador de emojis | Insertar el primer resultado |

---

## Límites por red social

| Red | Límite de caracteres | Otros límites | Corte de la vista previa |
|---|---|---|---|
| Instagram · publicación | 2,200 | 30 hashtags, 20 menciones | 125 caracteres o 2 líneas |
| Instagram · bio | 150 | — | — |
| TikTok · descripción | 4,000 | — | 90 caracteres o 2 líneas |
| X · post | 280 (cuentas gratuitas) | — | — |
| Threads · post | 500 | — | — |
| LinkedIn · publicación | 3,000 | — | 210 caracteres o 2 líneas |
| Facebook · publicación | 63,206 | — | 480 caracteres o 2 líneas |

> Las redes cambian sus límites de vez en cuando. Tómalos como referencia y edítalos en `js/app.js` (constante `NETS`) si cambian.

---

## Estilos de letra disponibles

Los estilos no son formato real: son **caracteres Unicode** distintos (sobre todo del bloque de símbolos alfanuméricos matemáticos) que se ven con estilo. Por eso funcionan al copiarlos en cualquier app o web.

| Estilo | Ejemplo |
|---|---|
| Negrita | 𝐒𝐩𝐚𝐜𝐞𝐫𝐞𝐝 𝟐𝟎𝟐𝟔 |
| Cursiva | 𝑆𝑝𝑎𝑐𝑒𝑟𝑒𝑑 2026 |
| Negrita cursiva | 𝑺𝒑𝒂𝒄𝒆𝒓𝒆𝒅 𝟐𝟎𝟐𝟔 |
| Sans negrita | 𝗦𝗽𝗮𝗰𝗲𝗿𝗲𝗱 𝟮𝟬𝟮𝟲 |
| Sans cursiva | 𝘚𝘱𝘢𝘤𝘦𝘳𝘦𝘥 𝟤𝟢𝟤𝟨 |
| Sans negrita cursiva | 𝙎𝙥𝙖𝙘𝙚𝙧𝙚𝙙 𝟮𝟬𝟮𝟲 |
| Sans fina | 𝖲𝗉𝖺𝖼𝖾𝗋𝖾𝖽 𝟤𝟢𝟤𝟨 |
| Máquina de escribir | 𝚂𝚙𝚊𝚌𝚎𝚛𝚎𝚍 𝟸𝟶𝟸𝟼 |
| Manuscrita | 𝒮𝓅𝒶𝒸ℯ𝓇ℯ𝒹 2026 |
| Manuscrita negrita | 𝓢𝓹𝓪𝓬𝓮𝓻𝓮𝓭 𝟐𝟎𝟐𝟔 |
| Gótica | 𝔖𝔭𝔞𝔠𝔢𝔯𝔢𝔡 2026 |
| Gótica negrita | 𝕾𝖕𝖆𝖈𝖊𝖗𝖊𝖉 𝟐𝟎𝟐𝟔 |
| Doble trazo | 𝕊𝕡𝕒𝕔𝕖𝕣𝕖𝕕 𝟚𝟘𝟚𝟞 |
| Versalitas | Sᴘᴀᴄᴇʀᴇᴅ 2026 |
| Ancha | Ｓｐａｃｅｒｅｄ　２０２６ |
| Burbujas | Ⓢⓟⓐⓒⓔⓡⓔⓓ ②⓪②⑥ |
| Burbujas negras | 🅢🅟🅐🅒🅔🅡🅔🅓 ❷⓿❷❻ |
| Cuadros | 🅂🄿🄰🄲🄴🅁🄴🄳 2026 |
| Cuadros negros | 🆂🅿🅰🅲🅴🆁🅴🅳 2026 |
| Subrayado | S̲p̲a̲c̲e̲r̲e̲d̲ 2̲0̲2̲6̲ |
| Tachado | S̶p̶a̶c̶e̶r̶e̶d̶ 2̶0̶2̶6̶ |

**Tildes y ñ:** Unicode no tiene versiones con estilo de «á» o «ñ». Spacered separa la letra de su tilde (normalización NFD), aplica el estilo a la letra y vuelve a colocar la tilde encima. Por eso «Misión» se convierte en «𝐌𝐢𝐬𝐢𝐨́𝐧».

**Recomendaciones de uso:**

- Úsalos en títulos y palabras clave, no en párrafos enteros: los lectores de pantalla los leen letra por letra.
- No los uses en hashtags: la red no los reconoce como hashtags (Spacered te avisa).
- Los buscadores de las redes no encuentran palabras escritas con estilo.

---

## Cómo funcionan los espacios invisibles

Al copiar, el texto pasa por la función `convert()` de `js/app.js`:

1. Normaliza los saltos de línea (`\r\n` → `\n`).
2. Si está activo *Quitar espacios al final*, elimina espacios y tabulaciones al final de cada línea.
3. Si está activo *Conservar sangrías*, convierte los espacios iniciales en `U+2800`.
4. Cada línea vacía (o con solo espacios) se reemplaza por el relleno elegido:
   - `U+2800` — patrón braille en blanco (recomendado).
   - `U+3164` — relleno hangul (alternativa).
   - `.` — un punto.
5. Elimina las líneas en blanco sobrantes del final.

El texto del editor **no se modifica**: la conversión ocurre al copiar, compartir, descargar y en la vista previa.

---

## Diseño responsive

Todo el sistema se adapta al tamaño de la pantalla:

| Ancho de pantalla | Comportamiento |
|---|---|
| Más de 1240 px | Contenido centrado a 1240 px; cabecera, secciones y pie alineados al mismo borde. |
| 1021 – 1240 px | Editor y teléfono lado a lado. |
| 601 – 1020 px | Editor a todo el ancho; teléfono y borradores debajo, en dos columnas si caben. |
| 481 – 600 px | Menú con botón ☰, fila de redes deslizable, barra de herramientas solo con iconos. |
| Hasta 480 px | Botón *Copiar texto* a todo el ancho y planeta de fondo reducido. |
| Pantallas bajas (≤ 560 px de alto) | Pantalla de carga compacta, por ejemplo con el móvil en horizontal. |

Detalles adicionales:

- La barra de herramientas usa **container queries**: muestra solo iconos cuando el editor mide menos de 600 px, sin importar el ancho de la ventana.
- Todos los botones miden al menos 44 × 44 px para tocarlos con el dedo.
- Los campos usan 16 px o más para que iOS no haga zoom al escribir.
- Sin desplazamiento horizontal desde 320 px de ancho.
- Respeta la preferencia de **reducir movimiento**: sin animaciones de estrellas ni de carga.
- Probado en 320, 375, 768, 1024, 1280, 1690 y 1920 px de ancho, y en un móvil en horizontal (812 × 375).

---

## Privacidad y almacenamiento

Spacered **no envía tu texto a ningún servidor**. Todo se procesa en tu navegador. Lo único que sale a Internet es la carga de las fuentes de Google Fonts (Inter y Unbounded).

Se guarda en el `localStorage` de tu navegador:

| Clave | Contenido |
|---|---|
| `spacered:text` | El texto actual del editor |
| `spacered:prefs` | Red elegida, ajustes de espacios y borrador abierto |
| `spacered:drafts` | Tus borradores (máx. 50) |
| `spacered:recent` | Emojis recientes (máx. 36) |

Si borras los datos del navegador o usas una ventana privada, esta información se pierde.

---

## Estructura del proyecto

```
spacered.com/
├── index.html        Estructura de la página, ilustraciones SVG y pantalla de carga
├── favicon.svg       Icono del sitio
├── CNAME             Dominio propio para GitHub Pages (spacered.com)
├── README.md         Este documento
├── css/
│   └── styles.css    Estilos, tema espacial y reglas responsive
└── js/
    ├── fonts.js      Estilos de letra Unicode: aplicar, quitar y cambiar mayúsculas
    ├── emojis.js     Catálogo de emojis y símbolos con palabras clave en español
    └── app.js        Lógica: carga, cielo animado, editor, vista previa, borradores, generador
```

Los scripts se cargan en este orden: `fonts.js` → `emojis.js` → `app.js`.

---

## Ejecutar en local

No necesita instalación ni compilación.

**Opción 1: abrir el archivo directamente.** Haz doble clic en `index.html`.

**Opción 2: servidor local** (recomendado, se comporta igual que en producción):

```bash
cd spacered.com
```

```bash
python3 -m http.server 8765
```

Luego abre <http://localhost:8765> en el navegador.

---

## Publicar en spacered.com

Spacered es un sitio estático: basta con subir la carpeta a cualquier hosting.

### Opción A: GitHub Pages (configuración actual)

**Estado:**

| Paso | Estado |
|---|---|
| GitHub Pages activo (rama `main`, carpeta raíz) | Hecho |
| Dominio propio `spacered.com` (archivo `CNAME` en el repositorio) | Hecho |
| Registros DNS apuntando a GitHub | **Pendiente:** se hace en el proveedor del dominio |
| Certificado HTTPS y **Enforce HTTPS** | Pendiente: después del DNS |

> Mientras el DNS no apunte a GitHub, <https://mjmc4498.github.io/spacered.com/> redirige a spacered.com, que aún muestra el servidor anterior. El sitio vuelve a verse en cuanto el DNS cambie.

**1. Cambia los registros DNS** en el panel donde administras `spacered.com` (los servidores de nombres actuales son de PublicDomainRegistry / `orderbox-dns.com`, así que normalmente es el panel de la empresa donde compraste el dominio):

| Acción | Tipo | Nombre / Host | Valor |
|---|---|---|---|
| **Eliminar** | A | @ | 119.59.104.42 |
| Agregar | A | @ | 185.199.108.153 |
| Agregar | A | @ | 185.199.109.153 |
| Agregar | A | @ | 185.199.110.153 |
| Agregar | A | @ | 185.199.111.153 |
| **Cambiar** | CNAME | www | `mjmc4498.github.io` (hoy apunta a `spacered.com`) |

Opcional, para IPv6:

| Acción | Tipo | Nombre / Host | Valor |
|---|---|---|---|
| Agregar | AAAA | @ | 2606:50c0:8000::153 |
| Agregar | AAAA | @ | 2606:50c0:8001::153 |
| Agregar | AAAA | @ | 2606:50c0:8002::153 |
| Agregar | AAAA | @ | 2606:50c0:8003::153 |

Algunos paneles usan el dominio completo (`spacered.com`) o lo dejan vacío en lugar de `@`.

**2. Espera la propagación.** Suele tardar de unos minutos a unas horas (como máximo 48 h). Puedes comprobarlo con:

```bash
dig +short spacered.com
```

Debe responder solo con las cuatro direcciones `185.199.x.153`.

**3. Activa HTTPS.** Cuando GitHub detecte el DNS correcto, emitirá un certificado gratuito. Entonces ve a **Settings** → **Pages** y marca **Enforce HTTPS**.

**4. Opcional: verifica el dominio** en tu cuenta de GitHub (**Settings** de tu perfil → **Pages** → **Add a domain**). GitHub te pedirá un registro `TXT`; así nadie más podrá usar `spacered.com` en otro repositorio.

> Para montar esto desde cero en otro repositorio: **Settings** → **Pages** → *Source* **Deploy from a branch** (`main`, `/ (root)`) → *Custom domain* `spacered.com`, y después los pasos 1 a 4.

> GitHub Pages con un repositorio **privado** requiere un plan de pago (GitHub Pro, Team o Enterprise). Con el plan gratuito, el repositorio debe ser público.

### Opción B: Netlify o Vercel

1. Importa el repositorio desde GitHub.
2. No hay comando de compilación; el directorio de publicación es la raíz (`/`).
3. Añade `spacered.com` como dominio personalizado y sigue las instrucciones de DNS que te muestren.

### Opción C: cualquier hosting

Sube por FTP o panel de control el contenido de la carpeta (`index.html`, `favicon.svg`, `css/` y `js/`) a la raíz pública del dominio.

---

## Personalización

| Quiero cambiar… | Dónde |
|---|---|
| Colores del tema | Variables al inicio de `css/styles.css` (`--bg`, `--red`, `--ink`, `--cream`…) |
| Fuentes | Enlace de Google Fonts en `index.html` y variables `--head` y `--body` en `css/styles.css` |
| Redes y límites | Constante `NETS` en `js/app.js` (`limit`, `tags`, `ments`, `more`, `view`) |
| Plantillas | Constante `TPLS` en `js/app.js` |
| Viñetas y separadores | Constantes `BULLETS` y `SEPS` en `js/app.js` |
| Emojis y palabras clave | `js/emojis.js`, con el formato `"emoji palabras clave"` separados por `\|` |
| Estilos de letra | Lista `STYLES` en `js/fonts.js` |
| Duración mínima de la carga | Constante `MIN` dentro del bloque de la pantalla de carga en `js/app.js` (2000 ms) |
| Mensajes de la carga | Lista `MSGS` en el mismo bloque |
| Textos de la página | Directamente en `index.html` |

---

## Solución de problemas

**El espacio invisible se ve como un cuadro en algún teléfono.**
Abre *Ajustes de espacios* y cambia el relleno a *Invisible alternativo ㅤ* o a *Punto .*.

**Alguna letra con estilo se ve como un cuadro.**
Ese dispositivo no tiene una fuente con ese carácter. Usa estilos más comunes, como Negrita, Cursiva o Sans negrita.

**El botón Copiar no funciona.**
Algunos navegadores bloquean el portapapeles en páginas sin HTTPS o dentro de marcos. Publica el sitio con HTTPS o selecciona el texto y cópialo a mano.

**No veo mis borradores.**
Se guardan en el navegador y en el dispositivo donde los creaste. Una ventana privada o un navegador distinto no los tendrá.

**Ya no veo la pantalla de carga.**
Aparece en cada visita y dura unos 2 segundos. Si tu sistema tiene activado *reducir movimiento*, es casi instantánea. También puedes saltarla con el botón **Saltar**.

**Los hashtags no funcionan en la red.**
Revisa que no tengan letras con estilo. Spacered muestra un aviso cuando eso pasa.

---

## Autor

Creado por **[mjmc4498](https://github.com/mjmc4498)**.

© 2026 Spacered.
