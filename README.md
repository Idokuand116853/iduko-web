# IDUKO · Paquete de Publicación y Brand Kit

---

## Estructura del proyecto

```
iduko/
├── index.html          ← Sitio web completo (una sola página)
├── styles.css          ← Todos los estilos (design system IDUKO)
├── script.js           ← Interactividad (navbar, animaciones, formulario)
├── assets/
│   ├── favicon.svg     ← Ícono de pestaña del navegador
│   ├── IDUKO-isotipo.svg ← Símbolo solo
│   ├── IDUKO-logo.svg  ← Wordmark + tagline
│   ├── IDUKO-combo.svg ← Sistema completo + variantes
│   └── og-image.jpg    ← (CREAR) Imagen para redes sociales 1200×630px
```

---

## ENTREGABLE B · Cómo publicar tu sitio (para dummies)

### ═══════════════════════════════════════════
### Ruta 1 · GitHub Pages (ultra fácil, gratis)

**Qué necesitas:** Una cuenta en GitHub (gratis en github.com)

**Pasos:**

1. Entra a **github.com** → clic en el botón verde **"New"** (arriba a la izquierda)
2. En "Repository name" escribe: `iduko-web` (o el nombre que prefieras)
3. Deja todo lo demás como está → clic en **"Create repository"**
4. Clic en **"uploading an existing file"** (enlace azul en la página)
5. Arrastra TODOS los archivos de la carpeta `iduko/` a la página
   *(Importante: incluye también la carpeta `assets/` con sus archivos)*
6. Abajo, en "Commit changes", escribe cualquier descripción → clic en **"Commit changes"**
7. Ahora ve a **Settings** (arriba del repo) → busca **"Pages"** en el menú izquierdo
8. En "Branch", selecciona **main** → clic en **Save**
9. Espera 1-2 minutos → tu sitio estará en:
   `https://TU-USUARIO.github.io/iduko-web/`

**Dominio propio (opcional):** En Settings → Pages → "Custom domain", escribe tu dominio (ej. `iduko.mx`) y sigue las instrucciones de tu proveedor de dominio para apuntar los DNS.

---

### Ruta 2 · Netlify (ultra pro, drag & drop, 2 minutos)

**Qué necesitas:** Cuenta gratuita en netlify.com

**Pasos:**

1. Entra a **app.netlify.com** → clic en **"Add new site"** → **"Deploy manually"**
2. Arrastra la carpeta completa `iduko/` al área que dice **"Drag and drop your site output folder here"**
3. ¡Listo! En 30 segundos tendrás una URL automática como `https://magico-nombre-123.netlify.app`
4. Para cambiar el nombre del subdominio: Site settings → Domain management → Options → Edit site name
5. Para dominio propio: Domain management → Add a domain

**Ventaja de Netlify:** El formulario de contacto funciona automáticamente si agregas `data-netlify="true"` al `<form>` en el HTML. Netlify te enviará los mensajes por correo sin configurar nada más.

---

### Ruta 3 · Ver en tu computadora (sin internet)

**Pasos:**

1. Descarga o copia la carpeta `iduko/` a tu computadora
2. Abre la carpeta → haz doble clic en **`index.html`**
3. El archivo se abrirá en tu navegador (Chrome, Firefox, Safari, Edge)
4. ¡Ya puedes ver el sitio! Funciona igual que en internet.

**Nota:** Las fuentes de Google (Cormorant Garamond y DM Sans) requieren conexión a internet. Sin internet, el sitio usará fuentes de respaldo (Georgia y Helvetica). El diseño se mantiene muy similar.

---

### Errores comunes y solución rápida

| Problema | Solución |
|----------|----------|
| El sitio se ve sin estilos (HTML crudo) | Asegúrate de que `styles.css` esté en la misma carpeta que `index.html`, no dentro de otra subcarpeta |
| Las imágenes no cargan | Verifica que los archivos de imágenes estén dentro de la carpeta `assets/` y que los nombres coincidan exactamente (incluyendo mayúsculas/minúsculas) |
| GitHub Pages muestra "404" | Espera 3-5 minutos y recarga. Si persiste, verifica que el archivo se llame exactamente `index.html` (no `Index.html` ni `INDEX.html`) |
| Netlify no recibe formularios | Agrega `data-netlify="true"` al elemento `<form>` en el HTML y redeploya |
| Las fuentes no cargan | Verifica tu conexión a internet. El sitio usa fuentes de respaldo automáticamente |
| El menú móvil no funciona | Asegúrate de que `script.js` esté en la misma carpeta que `index.html` |

---

## ENTREGABLE C · Guía de formatos SVG → PNG/JPG

### Cómo exportar en Figma (recomendado)
1. Abre Figma → Archivo → Importar → selecciona el archivo `.svg`
2. Selecciona el elemento → panel derecho → sección "Export"
3. Clic en "+" → selecciona PNG → escribe el tamaño (ej. 2048)
4. Clic en "Export IDUKO-isotipo"

### Cómo exportar en Inkscape (gratis)
1. Abre el archivo `.svg` en Inkscape
2. Archivo → Exportar imagen PNG
3. En "Tamaño de imagen", escribe el ancho (ej. 2048 px)
4. Clic en "Exportar"

### Cómo exportar en Canva
1. Clic en "Subir" → sube el archivo `.svg`
2. Colócalo en un diseño → Descargar → PNG
3. Activa "Fondo transparente" (requiere Canva Pro)

### Tamaños recomendados de exportación

| Uso | Tamaño | Fondo |
|-----|--------|-------|
| Redes sociales (avatar, perfil) | 512 × 512 px | Transparente o #0E0E0E |
| Open Graph / vista previa web | 1200 × 630 px | #0E0E0E |
| Presentaciones / Google Slides | 1024 × 1024 px | Transparente |
| Impresión (tarjeta, papelería) | 2048 × 2048 px | Transparente |
| Favicon / ícono de app | 256 × 256 px | #0E0E0E |
| Alta resolución (archivístico) | 4096 × 4096 px | Transparente |

### ¿Cuándo usar cada formato?
- **SVG** → Siempre que sea posible para web. Se ve perfecto en cualquier tamaño, pesa poco.
- **PNG** → Web cuando SVG no es compatible, presentaciones, redes sociales. Mantiene transparencia.
- **PDF** → Impresión profesional. Enviar a imprenta o proveedor de señalética.
- **JPG** → Sólo para fotografías o cuando el destino no acepta PNG. No usar para logos (pierde calidad y no tiene transparencia).

---

## ENTREGABLE D · Mini Brand Kit IDUKO

### Paleta Cromática

| Nombre | HEX | RGB | Uso |
|--------|-----|-----|-----|
| Obsidiana | `#0E0E0E` | 14, 14, 14 | Fondo principal, tipografía en negro |
| Tinta | `#1A1A1A` | 26, 26, 26 | Fondos de sección, cards dark |
| Carbón | `#2C2C2C` | 44, 44, 44 | Fondos secundarios |
| Pizarra | `#5A5A5A` | 90, 90, 90 | Texto body, subtítulos |
| Piedra | `#8C8C8C` | 140, 140, 140 | Texto secundario, labels |
| Ceniza | `#C4C0B8` | 196, 192, 184 | Bordes, separadores |
| Lino | `#EDE9E2` | 237, 233, 226 | Fondos cálidos, secciones alternas |
| Marfil | `#F5F2EE` | 245, 242, 238 | Fondo base alternativo |
| Niebla | `#FAF9F7` | 250, 249, 247 | Fondo principal claro |
| **Oro** | **`#B8A47A`** | **184, 164, 122** | **Acento único — usar con economía** |
| Oro claro | `#D4C59A` | 212, 197, 154 | Acento sobre fondos oscuros |

**Regla de oro (literal):** El color dorado se usa ÚNICAMENTE para:
- Tagline de marca
- Números de sección
- Detalles de hover en CTAs
- Etiquetas de categoría
- Separadores de lujo

Nunca como color de fondo, nunca en párrafos de texto.

---

### Tipografías

#### Cormorant Garamond (Display / Headings)
- **Google Fonts:** [fonts.google.com/specimen/Cormorant+Garamond](https://fonts.google.com/specimen/Cormorant+Garamond)
- **Pesos a usar:** 300 (Light) · 300 Italic · 400 (Regular)
- **Usos:** H1, H2, H3, manifesto, testimoniales, nombres de propiedades
- **No usar en:** body copy, botones, campos de formulario, texto menor a 14px

#### DM Sans (Body / UI)
- **Google Fonts:** [fonts.google.com/specimen/DM+Sans](https://fonts.google.com/specimen/DM+Sans)
- **Pesos a usar:** 200 (ExtraLight) · 300 (Light) · 400 (Regular)
- **Usos:** Párrafos, navegación, labels, botones, formularios, footer
- **Letter-spacing en labels/caps:** 0.2em–0.35em

#### Fallbacks (sin internet)
```css
font-family: 'Cormorant Garamond', Georgia, 'Times New Roman', serif;
font-family: 'DM Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;
```

---

### Estilo Fotográfico

**Palabras clave de dirección:**
Editorial · Arquitectónico · Luz natural · Silencio visual

**Qué buscar:**
- Interiores con luz natural entrante desde ventanas altas o laterales
- Perspectivas que enfaticen la geometría del espacio (líneas de fuga, vanos)
- Paleta fotográfica neutra y cálida (no filtros saturados)
- Personas ausentes o en segundo plano muy difuminado
- Detalles de materiales: concreto, madera clara, acero, vidrio
- Fachadas urbanas con arquitectura contemporánea o modernismo mexicano

**Qué evitar:**
- Fotografías de stock con personas en poses forzadas
- Ángulos distorsionados con gran angular excesivo
- Saturación artificial o filtros "instagram"
- Habitaciones con demasiados objetos (clutter)

**Fuentes de fotografía sin costo (licencia libre):**
- Unsplash.com → buscar: "architecture interior", "minimal apartment", "concrete building"
- Pexels.com → buscar: "modern living room", "Mexico City building"

---

### Reglas de Uso del Logo

#### ✅ Hacer
- Usar siempre sobre fondos de la paleta oficial (Obsidiana, Lino, Marfil, Niebla)
- Mantener la zona de exclusión: al menos el ancho de un cuadrante del isotipo en cada lado
- Usar isotipo solo cuando el espacio es menor a 120px de ancho (favicons, apps, sellos)
- Mantener la proporción original al escalar (no deformar)
- Usar versión oscura en fondos claros, versión dorada en fondos oscuros

#### ❌ No hacer
- Cambiar los colores del isotipo o wordmark por colores fuera de la paleta
- Agregar sombras, degradados o efectos al logo
- Colocar el logo sobre fotografías sin suficiente contraste
- Rotar o inclinar el logo
- Separar el isotipo del wordmark creando nuevas composiciones no previstas
- Usar el logo a menos de 32px de ancho (pierde legibilidad)
- Cambiar la tipografía del wordmark por otra fuente

#### Tamaño mínimo
- Digital: 32px de ancho (isotipo solo) / 120px de ancho (combo)
- Impresión: 8mm de ancho (isotipo solo) / 25mm de ancho (combo)

---

*IDUKO · Sistema de Identidad Visual v1.0 · 2025*
*Documento confidencial. Uso interno y para proveedores autorizados.*
