# 005 · Salas

**Estado** — Implementada según los ajustes de Roque el 26 de diciembre de 2026. Roque aprobó el diseño en esa misma fecha.

## Objetivo

Como familiar que busca un jardín maternal, quiero identificar la sala correspondiente a la edad de mi hijo, conocer sus actividades y consultar por vacantes.

## Alcance

- Reemplazar el adelanto de Salas en `/` por «Nuestras salas», entre Nosotros y el adelanto de Galería. Conservar el enlace `#salas` y la etiqueta «Salas» del menú.
- Mostrar las salas de 1, 2, 3 y 4 años en ese orden, sin selector. Alternar imagen y descripción, empezando con la imagen a la izquierda. Apilar en celular.
- Usar representaciones generadas y textos de ejemplo. Las fotos reales autorizadas se cargarán desde el futuro panel. Mantener la consulta general al final.
- Quedan fuera las rutas por sala, la galería completa (006), el envío por WhatsApp (008), la administración y persistencia, las fotos reales de menores y la publicación.

## Tecnologías y dependencias

### Tecnologías existentes que se reutilizarán

Según la [arquitectura](../../docs/ARCHITECTURE.md) y la [hoja de ruta](../../docs/ROADMAP.md), conservar Next.js con App Router, React, TypeScript, Tailwind CSS, ESLint, Motion y el [sistema de diseño de 002](../../docs/DESIGN-SYSTEM.md).

### Nuevas dependencias necesarias

Ninguna, tampoco de desarrollo.

### Justificación de cada dependencia

Next.js presenta imágenes locales. React y TypeScript separan los datos de la presentación y permiten reutilizar el diálogo. CSS y Tailwind adaptan la composición con Fredoka y Nunito Sans. Motion sigue en el diálogo existente. Las filas son estáticas. ESLint conserva los controles del proyecto.

### Instalación y configuración

Sin instalaciones, servicios ni cambios de configuración, manifiestos o variables de entorno. Consultar cualquier incorporación con Roque antes de instalar.

### Verificación de compatibilidad

Contrastar versiones declaradas, bloqueadas e instaladas. Repetir los controles de tipos, lint, compilación y navegación al implementar. Registrar los resultados en [verificación](verification.md).

## Criterios de aceptación

| ID | Situación inicial | Acción | Resultado observable |
| --- | --- | --- | --- |
| AC1 | Inicio con datos de ejemplo | Bajar desde Nosotros | Las colinas enlazan con una única sección «Nuestras salas», con aviso de ejemplo y Galería a continuación. |
| AC2 | Inicio | Recorrer la sección | Las cuatro salas de 1 a 4 años tienen título, imagen representativa y descripción visible sin interacción. |
| AC3 | Escritorio y celular | Comparar filas | Fotos a izquierda, derecha, izquierda y derecha en escritorio. Imagen sobre texto en celular. |
| AC4 | Una sala visible | Abrir «Consultar vacantes», editar, copiar y cerrar | Se usa el diálogo general de la portada, sin enviar ni guardar datos. El foco vuelve al botón de Salas sin perder la posición. |
| AC5 | Menú, enlace directo o historial | Recorrer Nosotros, Salas y Galería | La cabecera deja visible el destino. Solo Salas sigue activa durante su lectura aunque el título salga de pantalla. Galería se activa al llegar a su destino. |
| AC6 | Datos parciales o ausentes | Probar las [variantes de contenido](design.md#datos-y-permisos) | No quedan huecos, imágenes rotas ni controles sin destino. El enlace a Salas sigue funcionando. |
| AC7 | Anchos de 320, 390, 768, 1024 y 1440 px | Recorrer todas las salas | Texto, imágenes y controles visibles sin solapamientos ni desplazamiento horizontal. |
| AC8 | Teclado y movimiento reducido | Recorrer las salas y abrir la consulta | Foco visible, controles de al menos 44 × 44 px, contraste de texto normal de al menos 4,5 a 1 y cambios sin animación con movimiento reducido. |
| AC9 | Implementación completa | Ejecutar controles y revisar entregas anteriores | Tipos, lint y compilación correctos. Se conservan portada, consulta, menú, Nosotros, Galería y guía local. |
| AC10 | AC1 a AC9 verificados | Mostrar escritorio y celular a Roque | Aprobación visual explícita registrada antes de avanzar a 006. |

Continuar con el [diseño](design.md), las [tareas](tasks.md) y la [verificación](verification.md).
