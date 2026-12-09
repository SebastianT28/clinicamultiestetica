# Dra. Gabriela Delgado Silva & Clínica Multiestética — Sitio Web Oficial

Portal web institucional y de marca personal médica desarrollado para la **Dra. Gabriela Delgado Silva** (*Cirujana Facial, Maxilofacial y Especialista en Armonización Facial*, `+18 años de experiencia clínica` y `8,000+ procedimientos`) y **Clínica Multiestética** (**Urb. León XIII K-8, Cayma · Arequipa, Perú**).

El proyecto ha sido diseñado, auditado y optimizado de extremo a extremo para todos los formatos (**celular, tablet, laptop y escritorio amplio**), alcanzando **98–100/100 en Rendimiento** y **100/100 en Accesibilidad, Mejores Prácticas y SEO** en Google Lighthouse / PageSpeed Insights.

---

## Stack Tecnológico

- **Framework:** Next.js `16.4.6` (App Router, Turbopack, SSG / Partial Prerendering, `inlineCss`)
- **Interfaz y Tipado:** React `19.3.0` + TypeScript `5` (Strict Mode)
- **Estilos y Sistema Visual:** Tailwind CSS `v4` (`@tailwindcss/turbopack`) + Hojas modulares por dominio en tokens OKLCH (*Azul Marino Imperial `#081538`*, *Blanco Puro `#FFFFFF`* y *Oro Real `#D4AF37`*)
- **Primitivas Accesibles (WCAG 2.1 AA):** `@base-ui/react`, `shadcn`, `class-variance-authority`, `lucide-react`
- **Formatos Multimedia:** Imágenes servidas en `AVIF` / `WebP` con precarga prioritaria LCP y videos H.264 adaptativos por formato (`720p` escritorio / `480p` móvil)

---

## Mapa de Rutas Productivas

| Sección | Ruta | Descripción Funcional |
| :--- | :--- | :--- |
| **Inicio** | `/` | Portada cinematográfica en video de doble escena, carrusel de especialidades, presentación médica, infraestructura en Cayma, métricas animadas, pilares, casos destacados, mapa y reserva vía WhatsApp. |
| **¿Quién soy?** | `/quien-soy` | Portada maxilofacial en bucle, *scrollytelling* biográfico de 3 capítulos con firma caligráfica SVG animada, visor anatómico interactivo de 4 zonas y guía de consulta en 4 etapas. |
| **Catálogo Facial y Maxilofacial** | `/servicios/cirugia-maxilofacial-y-armonizacion-facial` | Catálogo especializado con acceso directo a los 9 procedimientos faciales, maxilofaciales y de armonización. |
| **Catálogo Estética Corporal** | `/servicios/cirugia-estetica-corporal` | Catálogo especializado con acceso directo a los 7 procedimientos quirúrgicos y médicos de contorno corporal. |
| **Subpáginas de Procedimiento (×16)** | `/servicios/[slug]` | 16 páginas individuales con resumen anatómico, cinta de 4 especificaciones, comparador táctil 50/50 *Antes / Después*, cronograma interactivo de recuperación, pestañas clínicas y formulario contextual. |
| **Portafolio Clínico** | `/portafolio` | Galería filtrable de 16 casos reales en proporción `4:5`, vista rápida *Ver Antes / Ver Después* en tarjeta y visor modal 50/50 con vectores anatómicos de armonía. |
| **Preguntas Frecuentes** | `/faqs` | Centro de respuestas médicas filtrable por especialidad con acordeón accesible y canal directo de orientación. |
| **Contáctanos** | `/contactanos` | Canales directos (WhatsApp `+51 960 928 384`, correo y sede en Cayma), formulario inteligente hacia WhatsApp y mapa interactivo con modo Calle / Satélite. |
| **Error 404** | `/_not-found` | Página personalizada en español integrada al sistema visual de la clínica con rutas de retorno rápido. |

---

## Documentación por Hitos: Los 4 Avances del Proyecto

El desarrollo integral del sitio web se estructuró y ejecutó en **4 avances progresivos**:

### Avance 01 — Arquitectura Base, Identidad de Marca Personal y Prototipado UI/UX
1. **Levantamiento Clínico y Estrategia Digital:** Definición de arquitectura de contenidos médicos bajo lineamientos E-E-A-T para cirugía facial, maxilofacial, armonización facial y cirugía corporal en Arequipa y el sur del Perú ([`./rules/`](./rules/)).
2. **Sistema Visual Institucional:** Estandarización de la paleta *Azul Marino Imperial*, *Blanco Puro* y *Oro Luminoso* en espacio de color OKLCH, matriz tipográfica (`Inter` + `Outfit`) con escalas fluidas en `rem`, logotipo horizontal e isotipo oficial.
3. **Prototipado Interactivo Multiformato:** Elaboración y validación previa de propuestas visuales y prototipos interactivos autónomos para `Inicio`, `Catálogos y Subpáginas de Servicios`, `¿Quién soy?`, `Portafolio`, `FAQs` y `Contáctanos` en vistas de escritorio (`1440px`), tablet (`768px`) y móvil (`390px`) antes de su paso a código productivo.
4. **Inicialización del Repositorio:** Configuración base en Next.js 16, React 19, TypeScript 5 estricto, Tailwind CSS v4 y activos fotográficos clínicos optimizados.

---

### Avance 02 — Desarrollo de Portada (`Inicio`), Marca Personal (`¿Quién soy?`) y Ecosistema de `Servicios`
1. **Página Principal (`/`):** Construcción completa en `src/components/home/home-view.tsx` con portada de video en bucle con selector de capítulos (`1 / 2` y `2 / 2`), carrusel responsivo de *Experiencias Exclusivas*, composición de retratos escalonados de la Dra. Gabriela Delgado, bloque de infraestructura quirúrgica, contadores animados, pilares médicos, ubicación en Cayma y formulario conectado a WhatsApp.
2. **Página Interactiva `¿Quién soy?` (`/quien-soy`):** Implementación en `src/components/about/about-view.tsx` del relato biográfico en 3 capítulos sincronizados al scroll con trazado dinámico de firma SVG, el módulo de autor **«Cómo Evalúo Cada Zona»** (visor anatómico interactivo con puntos táctiles numerados) y las 4 etapas de valoración médica.
3. **Catálogos y 16 Subpáginas de Procedimientos (`/servicios` y `/servicios/[slug]`):**
   - **Cirugía Maxilofacial y Armonización Facial (9):** *Lifting facial*, *Blefaroplastia*, *Lipopapada y marcación mandibular*, *Bichectomía*, *Afinamiento facial*, *Ácido hialurónico*, *Toxina botulínica*, *Bioestimulador de colágeno* y *Retiro de cicatrices*.
   - **Cirugía Estética Corporal (7):** *Liposucción 360*, *Lipotransferencia*, *Implantes de mamas*, *Abdominoplastia*, *Ginecomastia*, *Reducción con enzimas* y *Reducción de grasa localizada*.
   - Cada subpágina incorpora ficha rápida de 4 datos clínicos, comparador deslizable 50/50 *Antes / Después*, cronograma interactivo de recuperación y pestañas clínicas.
4. **Cabecera Global Unificada (`SiteHeader`):** Navegación superior consistente en todo el portal con acabado translúcido al desplazarse y megamenú desplegable de dos columnas.

---

### Avance 03 — `Portafolio` Clínico, Páginas de Atención (`FAQs`, `Contáctanos`, `404`) y UX Móvil (`Mobile Smart Dock`)
1. **Portafolio de Casos Clínicos (`/portafolio`):** Galería curada de 16 casos reales en proporción `4:5` con filtros por especialidad, botón rápido *Ver Antes / Ver Después* sobre cada tarjeta y ventana modal interactiva con deslizador 50/50, superposición de vectores de armonía facial/corporal y consulta directa por caso a WhatsApp.
2. **Páginas `FAQs` (`/faqs`), `Contáctanos` (`/contactanos`) y `404`:** Implementación del explorador de preguntas frecuentes por categoría, central de contacto con tarjetas directas + formulario a WhatsApp + mapa Calle/Satélite, página `404` personalizada y depuración completa de rutas descartadas (*Blog* y *Testimonios*) para consolidar una arquitectura enfocada en conversión médica.
3. **Navegación Inferior Inteligente en Celular (`MobileSmartDock`):** Integración en `src/components/layout/mobile-smart-dock.tsx` de una barra flotante inferior exclusiva para móvil/tablet (`< 1056px`) con soporte `safe-area` y paneles deslizables arrastrables (*Bottom Sheets*):
   - **Especialidades:** *Bottom Sheet* con pestañas *Facial / Corporal* hacia los 16 procedimientos.
   - **Acción Contextual Dinámica:** Acceso inteligente según la vista activa (*Casos*, *Zonas*, *Dudas* o *Evaluar*).
   - **Sede:** *Bottom Sheet* con dirección en Cayma, apertura inmediata en Google Maps y correo.
   - **WhatsApp:** Acción principal destacada con mensaje contextualizado según la página o tratamiento.
4. **Refinamientos de Interacción en Escritorio:** Configuración del botón superior **«Agendar Cita»** con redirección directa al WhatsApp de la doctora (`"Buen día, deseo agendar una cita con la Dra. Gabriela Delgado."`) y creación del puntero dorado global persistente (`MagicCursorDot`) montado en `RootLayout` para un seguimiento fluido entre rutas, sliders e `<iframe>`.

---

### Avance 04 — Auditoría Multiformato, Optimización Core Web Vitals (PageSpeed ≥ 98/100) y Despliegue
1. **Auditoría Visual, Funcional y Accesibilidad 100/100:** Verificación exhaustiva en `360px`, `390px`, `768px`, `1024px`, `1080px`, `1440px` y `1728px`, corrigiendo jerarquías de encabezados, roles ARIA, áreas táctiles (`≥ 44px`) y espaciados en Tailwind v4 hasta lograr **100/100 en Accesibilidad, Mejores Prácticas y SEO** en todas las plantillas.
2. **Ingeniería de Velocidad y Core Web Vitals:**
   - **Videos Adaptativos y Carga Diferida (`DeferredHeroVideo`):** Recodificación de videos de portada sin pistas de audio en variantes `720p` para escritorio y `480p` para móvil (**-82% a -85% de peso**), mostrando al instante el póster AVIF precargado y activando el stream en segundo plano tras la carga/interacción inicial (respetando `saveData` y `prefers-reduced-motion`).
   - **Prioridad Real LCP (`preload` + `fetchPriority="high"`):** Configuración de descubrimiento temprano LCP en Next.js 16 sobre todas las portadas (incluyendo migración de fondos CSS en `FAQs` y `Contáctanos` a `<Image>` AVIF), carga bajo demanda de la capa oculta *"Antes"* en `Portafolio` (**-50% de solicitudes iniciales**) y peldaños exactos `imageSizes` (`448px`, `512px`).
   - **Mapas Diferidos (`DeferredMapFrame`) y `bfcache`:** Montaje bajo demanda de Google Maps al desplazarse hacia la ubicación o navegar por ancla (`#ubicacion` / `#mapa-consultorio`), ahorrando `~500 KiB` de scripts externos en el arranque y habilitando restauración instantánea (*Back/Forward Cache*).
   - **CSS Crítico en Línea y Higiene de Código:** Depuración del **91%** de estilos globales heredados en `src/app/globals.css`, activación de `experimental.inlineCss: true` y `optimizePackageImports`, configuración de `browserslist` moderno, encabezados `Cache-Control: immutable` y limpieza total de prototipos y archivos huérfanos.

#### Métricas Verificadas en Google Lighthouse (Móvil Slow 4G y Escritorio)

| Plantilla Auditada | Rendimiento Móvil | LCP Móvil | Peso Inicial Móvil | Rendimiento Escritorio | Accesibilidad / BP / SEO |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Inicio** (`/`) | **98 / 100** | `1.5 s` | `553 KiB` *(antes 9,529 KiB)* | **99 / 100** | **100 / 100 / 100** |
| **¿Quién soy?** (`/quien-soy`) | **99 / 100** | `1.2 s` | `561 KiB` *(antes 7,673 KiB)* | **100 / 100** | **100 / 100 / 100** |
| **Catálogos de Servicios** | **100 / 100** | `1.4 s` | `596 KiB` | **100 / 100** | **100 / 100 / 100** |
| **Subpáginas de Servicio** | **99 / 100** | `1.4 s` | `553 KiB` | **100 / 100** | **100 / 100 / 100** |
| **Portafolio** (`/portafolio`) | **99 / 100** | `1.4 s` | `522 KiB` | **100 / 100** | **100 / 100 / 100** |
| **FAQs** (`/faqs`) | **99 / 100** | `1.3 s` | `437 KiB` | **100 / 100** | **100 / 100 / 100** |
| **Contáctanos** (`/contactanos`) | **99 / 100** | `1.3 s` | `434 KiB` *(antes 941 KiB)* | **100 / 100** | **100 / 100 / 100** |

---

## Ejecución Local y Despliegue

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo (Turbopack)
npm run dev

# Validación estricta de tipos y linter
npm run typecheck
npm run lint

# Compilación optimizada de producción
npm run build
npm run start
```
