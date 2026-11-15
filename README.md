# NEXUS Dev — Sitio web

Sitio de **NEXUS Dev**: Next.js 15 (App Router), TypeScript, Tailwind CSS y
[Motion](https://motion.dev) (antes Framer Motion). Una sola página, oscura,
trilingüe (ES / EN / PT), pensada para que un dueño de negocio entienda qué
hacemos y nos escriba por WhatsApp.

## Cómo está armada la página

El orden sigue un recorrido de venta (`app/page.tsx`):

| # | Sección | Componente | Para qué está |
|---|---------|------------|---------------|
| 1 | Hero | `Hero.tsx` + `HeroDemo.tsx` | Promesa + demo de WhatsApp en un teléfono (se reproduce solo y responde si el visitante escribe) |
| 2 | Rubros | `IndustriesMarquee.tsx` | Banda que se acelera con el scroll |
| 3 | El problema | `Compare.tsx` | "Hoy, sin sistema" vs. "Con NEXUS" |
| 4 | Servicios | `Services.tsx` + `ServiceVisuals.tsx` | Bento con una mini-animación por servicio |
| 5 | Proyectos | `Projects.tsx` + `ProjectModal.tsx` | Destacados con captura real + tarjetas compactas |
| 6 | Proceso | `Process.tsx` | Línea de tiempo que se llena con el scroll |
| 7 | Stack | `TechStrip.tsx` | Franja compacta de tecnologías |
| 8 | Nosotros | `About.tsx` | Fundador + los tres pilares |
| 9 | Preguntas | `FAQ.tsx` | Acordeón |
| 10 | Contacto | `Contact.tsx` | WhatsApp, email y formulario |

`Navbar`, `Footer`, `WhatsAppFloat` y `ScrollProgress` acompañan toda la página.

## Estructura

```
app/
  layout.tsx            # Fuentes, SEO, datos estructurados (negocio + FAQ)
  page.tsx              # Ensambla las secciones
  providers.tsx         # Idioma + configuración de animaciones
  globals.css           # Colores base, utilidades y animaciones CSS
  api/contact/route.ts  # Envío del formulario (Resend) + anti-spam
components/
  *.tsx                 # Una sección por archivo (ver tabla de arriba)
  ui/                   # Piezas reutilizables
    Reveal.tsx          #   aparición al scrollear / títulos palabra por palabra
    SectionHeading.tsx  #   etiqueta + título + bajada
    Frames.tsx          #   marco de navegador y de celular
    Marquee.tsx         #   carrusel infinito (CSS)
    Magnetic.tsx        #   botón que "se pega" al cursor
    ScrollWords.tsx     #   párrafo que se enciende con el scroll
    InView.tsx          #   pausa animaciones fuera de pantalla
    spotlight.ts        #   reflejo que sigue al mouse en las tarjetas
    SlashMark.tsx       #   las tres franjas del logo
lib/
  constants.ts          # WhatsApp, email, GitHub, ubicación, dominio
  projects.ts           # Ícono, tecnologías, capturas y link de cada proyecto
  i18n/
    es.ts / en.ts / pt.ts   # TODOS los textos, un archivo por idioma
    types.ts                # Forma de los textos (TypeScript avisa si falta algo)
public/
  screenshots/          # Capturas de los proyectos (.webp)
  team/                 # Foto del fundador
```

## Instalación y uso

Requisitos: **Node.js 18.18+** (recomendado 20 LTS o superior).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción
npm run start
```

### Variable de entorno (formulario de contacto)

El formulario envía el mail con [Resend](https://resend.com) (tiene plan
gratuito). Creá un archivo `.env.local` en la raíz:

```
RESEND_API_KEY=tu_api_key_de_resend
```

Sin esa variable el formulario muestra un error y ofrece mandar el mismo
mensaje por WhatsApp, así no se pierde ningún contacto.

## Tareas frecuentes

### Cambiar un texto

Todo el contenido visible está en `lib/i18n/es.ts`, `en.ts` y `pt.ts`.
Buscá la clave en los tres archivos. En los títulos, lo que va entre
`*asteriscos*` se muestra destacado (itálica verde):

```ts
heading: "De la idea al sistema, *en días*, no en meses",
```

### Agregar un proyecto

1. **Texto**: sumá un objeto al array que corresponda en los tres idiomas:
   - `nexusWebs.items` → webs hechas para clientes
   - `products.items` → productos propios
   - `webDemos.items` → demos para mostrar
2. **Datos visuales**: sumá su entrada, **en el mismo orden**, en
   `lib/projects.ts` (`WEBS_META`, `PRODUCTS_META` o `DEMOS_META`): ícono,
   tecnologías, link y capturas.

Si el proyecto tiene `cover` (captura principal) aparece como **destacado**,
en una fila grande. Si no, aparece como tarjeta compacta en "Más sistemas de
la casa". Las capturas van en `public/screenshots/`:

- `cover` con `pan: true`: captura larga de toda la página (≈1200 px de ancho);
  se recorre sola al pasar el mouse.
- `mobile`: captura en celular (≈600 px de ancho), se muestra en un teléfono.
- `gallery`: imágenes del carrusel dentro del detalle.

### Cambiar datos de contacto o dominio

`lib/constants.ts` (WhatsApp, email, GitHub, ubicación y `SITE_URL`, que se
usa en el SEO, `robots.txt` y `sitemap.xml`).

### Cambiar colores o tipografías

- Colores: `tailwind.config.ts` (`brand` es el verde lima del logo).
- Tipografías: `app/layout.tsx` (Onest para texto, Instrument Serif itálica
  para destacados, Geist Mono para etiquetas).

## Deploy en Vercel

1. Subí el proyecto a un repositorio de GitHub.
2. En [vercel.com/new](https://vercel.com/new) importá el repo.
3. Agregá `RESEND_API_KEY` en **Project Settings → Environment Variables**.
4. Deploy. Vercel detecta Next.js automáticamente.

## Anti-spam del formulario

`app/api/contact/route.ts` tiene tres capas:

- **Honeypot**: un campo oculto que solo un bot completaría.
- **Time-trap**: rechaza envíos hechos en menos de 2 segundos.
- **Rate limit**: máximo 5 envíos por minuto por IP (en memoria; para algo
  más estricto, migrar a Upstash Redis o Vercel KV).

## Notas de diseño

- **Color**: fondo casi negro `#070808` y un solo acento, el verde lima
  `#b4ec00` tomado del isotipo. Los colores de WhatsApp se usan solo dentro
  de los mockups de chat.
- **Movimiento**: animaciones cortas, solo con `transform` y `opacity`. Las
  que están en loop se pausan fuera de pantalla y todo respeta la opción
  "reducir movimiento" del sistema operativo.
- **Rendimiento**: el hero entra con CSS puro (se ve antes de que cargue el
  JavaScript), no hay pantalla de carga ni cursor personalizado, y las
  capturas están en WebP.
- **Accesibilidad**: link "saltar al contenido", foco visible, etiquetas en
  el formulario, modales que se cierran con Escape y `lang` sincronizado con
  el idioma elegido.
