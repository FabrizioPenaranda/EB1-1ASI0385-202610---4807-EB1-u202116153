# LP-GamerZone-Store-Fabrizio_Peñaranda

## Propósito del Proyecto
**GamerZone Store** es una Landing Page Responsive moderna y intuitiva con un enfoque "Mobile-First", diseñada específicamente para centralizar la oferta comercial de una tienda de hardware y periféricos premium para videojuegos. La plataforma resuelve la fragmentación actual del mercado local, donde los usuarios se ven obligados a navegar en múltiples redes sociales o sitios web inconexos para consultar existencias, comparar especificaciones técnicas y verificar precios. 

A través de una arquitectura de información limpia y semántica, esta solución ofrece un único punto de interacción interactivo adaptado a las necesidades específicas de gamers casuales, jugadores competitivos, creadores de contenido y compradores institucionales.

---

## Tecnologías Utilizadas
*   **HTML:** Estructuración pura de la interfaz empleando contenedores accesibles (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`) para maximizar el SEO y la compatibilidad con lectores de pantalla.
*   **CSS:** Estilos personalizados utilizando variables nativas, Media Queries para el diseño responsivo, transiciones fluidas para estados interactivos (*hover*, *focus*), y sistemas de distribución basados en Flexbox y CSS Grid puro.
*   **JavaScript:** Lógica nativa de validación del lado del cliente para el formulario de contacto, asegurando el correcto ingreso de datos y contraseñas/formatos requeridos sin dependencias externas (como jQuery).

---

## Justificación del Diseño

### 1. Paleta de Colores (Diseño Inmersivo y Accesibilidad)
Se seleccionó un esquema cromático de estilo "Dark Mode" tecnológico de alta fidelidad, asegurando un contraste de texto óptimo que cumple con las pautas de accesibilidad WCAG.

*   **Fondo Principal (`#0B0E14` - Deep Space Black):** Evoca un entorno inmersivo propio de los setups gaming modernos y reduce la fatiga visual en sesiones prolongadas.
*   **Fondo Secundario / Tarjetas (`#161A23` - Gunmetal Gray):** Proporciona una clara separación de capas visuales para agrupar elementos relacionados como productos o testimonios.
*   **Acento Tecnológico (`#00F0FF` - Cyber Cyan):** Utilizado estratégicamente para elementos interactivos principales, enlaces clave e íconos. Transmite innovación y futuro.
*   **Acento de Rendimiento (`#9D4EDD` - Neon Purple):** Usado para destacar ofertas, etiquetas de alto rendimiento (*badges*) y subapartados especiales. Evoca el ecosistema de streaming.
*   **Texto Principal (`#F4F6F9` - Ice White):** Garantiza un contraste ultra alto (> 4.5:1) sobre los fondos oscuros para una legibilidad instantánea.
*   **Texto Secundario (`#8B949E` - Slate Gray):** Reservado para metadatos, especificaciones técnicas secundarias y descripciones extensas.

### 2. Tipografía (Legibilidad y Jerarquía Visual)
*   **Títulos y Encabezados (`h1`, `h2`, `h3`):** Se definió la fuente **'Space Grotesk'** (o 'Orbitron' como alternativa geométrica). Sus formas angulares y tecnológicas refuerzan la identidad de marca vinculada al hardware de alto rendimiento.
*   **Cuerpo de Texto (`p`, `span`, `label`, `input`):** Se implementó la fuente **'Inter'** (o 'Roboto' como respaldo). Es una tipografía sans-serif diseñada específicamente para interfaces digitales, garantizando que los datos numéricos y las fichas técnicas detalladas sean fáciles de leer en pantallas de cualquier tamaño.

### 3. Disposición Visual, Márgenes y Espaciado
*   **Estructura Fluida:** Se implementó una rejilla adaptativa. En pantallas de escritorio, el catálogo se organiza en 3 o 4 columnas equilibradas. En dispositivos móviles, la interfaz se reordena automáticamente en una sola columna vertical, eliminando por completo la necesidad de un *scroll* horizontal invasivo.
*   **Zonas de Descanso:** Se aplicaron márgenes internos (*paddings*) generosos (entre `2rem` y `4rem` en escritorio, y `1.5rem` en móvil) para separar las secciones semánticas de forma natural, evitando la saturación cognitiva del usuario.
*   **Botones Claros (Call to Action - CTA):** Todos los elementos accionables poseen un tamaño mínimo de `44px x 44px` en su área táctil para garantizar que los usuarios móviles puedan pulsarlos cómodamente con el pulgar.

---


## Instrucciones de Ejecución Local
Al no emplear frameworks ni servidores de procesamiento intermedio, la ejecución es inmediata:
1.  Descarga o clona la carpeta raíz `lp-Fabrizio_Peñaranda/`.
2.  Abre el explorador de archivos de tu sistema operativo.
3.  Haz doble clic sobre el archivo `index.html` o arrástralo directamente a cualquier navegador web moderno (Google Chrome, Mozilla Firefox, Microsoft Edge, Safari).