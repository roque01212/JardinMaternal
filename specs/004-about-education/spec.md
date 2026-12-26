# 004 · Nosotros y propuesta educativa

**Estado** — Aprobada para implementar el 26 de diciembre de 2026. Roque eligió el enfoque emocional, institucional y pedagógico (D), la composición con fotografía e ilustraciones (C) y seis pilares con ilustraciones 3D de estilo plastilina (B). Cada ilustración se apoya sobre una forma orgánica de color pastel, con el título y la descripción debajo (C). Para las seis ilustraciones eligió entrada suave y reacción al cursor o al toque (D). El fondo continúa las nubes de la portada sobre una zona clara y termina en pequeñas colinas verdes (D). Implementada y cerrada. Roque aprobó la versión actual el 26 de diciembre de 2026 (AC9).

## Objetivo

Como familiar que busca un jardín maternal, quiero conocer al jardín y entender cómo acompaña a los chicos en situaciones cotidianas para decidir si quiero visitarlo.

## Alcance

- Incorporar en `/`, después de la portada, una presentación junto a una fotografía con marco orgánico y seis pilares ilustrados bajo «¿Por qué elegirnos?». Ver [textos y composición propuestos](design.md).
- Reemplazar el adelanto de Nosotros. Conservar los de Salas y Galería a continuación, con sus enlaces actuales.
- Usar contenido de ejemplo reemplazable. La directora deberá confirmar la propuesta educativa antes de publicar.
- Quedan fuera las secciones completas de Salas y Galería, nuevas rutas, fotos reales de menores, administración, servicios externos y publicación. Se conserva la consulta de vacantes de 003.

## Tecnologías y dependencias

### Tecnologías existentes que se reutilizarán

Según la [arquitectura](../../docs/ARCHITECTURE.md) y la [hoja de ruta](../../docs/ROADMAP.md), mantener Next.js con App Router, React, TypeScript, Tailwind CSS y ESLint. Reutilizar los componentes, CSS y fuentes locales Fredoka y Nunito Sans de [002](../../docs/DESIGN-SYSTEM.md).

### Nuevas dependencias necesarias

Ninguna, tampoco de desarrollo.

### Justificación de cada dependencia

React y TypeScript permiten separar los datos de la presentación. CSS permite adaptar la composición y Next.js puede mostrar las ilustraciones 3D como imágenes locales ya renderizadas. Se reutiliza Motion de 002 para las animaciones de los pilares. La cabecera ya usa enlaces internos e IntersectionObserver para seguir la lectura.

### Instalación y configuración

Conservar la configuración, los manifiestos, el bloqueo y las variables de entorno. Consultar cualquier incorporación con Roque antes de instalar.

### Verificación de compatibilidad

Contrastar versiones declaradas, bloqueadas e instaladas. Comprobar tipos, lint, compilación y navegación en desarrollo y producción. Registrar resultados en [verificación](verification.md).

## Criterios de aceptación

| ID | Situación inicial | Acción | Resultado observable |
| --- | --- | --- | --- |
| AC1 | Portada en `/` | Bajar después de la escena | Aparece una única sección «Nosotros» con presentación e imagen de ejemplo en marco orgánico y aviso de contenido de ejemplo. |
| AC2 | Contenido completo | Leer «¿Por qué elegirnos?» | Cada uno de los seis pilares presenta una ilustración 3D de estilo plastilina sobre una forma orgánica de color pastel. Debajo aparecen el título y una descripción breve. Cada ilustración aparece suavemente al entrar en pantalla y reacciona al pasar el cursor o tocarla, salvo con movimiento reducido. |
| AC3 | Menú, enlace directo o historial | Ir a `#nosotros` y recorrer la sección | La cabecera deja visible el título y mantiene solo Nosotros activo durante la lectura, aunque el título salga de pantalla. |
| AC4 | Fin de Nosotros | Elegir Salas y Galería | Ambos adelantos permanecen debajo y cada enlace activa su propio destino, incluso si comparten fila. |
| AC5 | Datos parciales o ausentes | Probar las [variantes](design.md#datos-y-permisos) | Se omiten huecos y encabezados vacíos. El destino de navegación sigue disponible. |
| AC6 | Anchos de 320, 390, 768, 1024 y 1440 px | Revisar el recorrido | Las nubes enlazan con el fondo claro y las colinas cierran la sección. Texto e ilustraciones legibles sin recortes, solapamientos ni desplazamiento horizontal. |
| AC7 | Teclado y movimiento reducido | Navegar y revisar contraste | Foco visible y orden lógico, controles de al menos 44 × 44 px, texto normal con contraste mínimo de 4,5 a 1 y movimiento reducido respetado. |
| AC8 | Copia limpia | Ejecutar controles y revisar 003 | Tipos, lint y compilación correctos. Portada, menú, consulta y guía local conservan su comportamiento. |
| AC9 | AC1 a AC8 verificados | Mostrar escritorio y celular a Roque | Aprobación visual explícita registrada antes de avanzar a 005. |

Continuar con el [diseño](design.md), las [tareas](tasks.md) y la [verificación](verification.md).
