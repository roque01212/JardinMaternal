# 005 · Verificación

**Preparación documental** — 26 de diciembre de 2026, Windows y PowerShell. Alcance actualizado. Pruebas locales en Chromium con Playwright y Next.js.

| Criterio | Prueba o comando | Resultado esperado | Resultado observado y evidencia |
| --- | --- | --- | --- |
| AC1 | Bajar desde la portada hasta Galería | Una sección de Salas enlazada visualmente con las colinas de Nosotros y aviso de ejemplo. | Sección única después de las colinas, antes de Galería. |
| AC2 | Leer todas las filas | Cuatro imágenes y descripciones de 1 a 4 años | Cuatro imágenes cargadas y textos de 1 a 4 años. |
| AC3 | Comparar posiciones | Alternancia en escritorio y apilado en móvil | Alternancia desde 768 px. Fotos arriba en 320 y 390 px. |
| AC4 | Abrir desde Salas, editar, copiar con y sin permiso del portapapeles, cerrar con Escape y reabrir | Copia o alternativa manual, foco devuelto, posición conservada y mensaje inicial restablecido. | Edición, copia confirmada en desarrollo, alternativa manual en producción, Escape, foco y reapertura correctos. |
| AC5 | Usar menú, enlace directo, historial y desplazamiento en ambos sentidos | Un solo destino activo, título despejado y Galería accesible al final. | Menú, ancla directa, última fila, Galería e historial correctos. |
| AC6 | Probar sin imagen, sin descripción, con una sala y sin salas | Se cumplen las [variantes](design.md#datos-y-permisos) y siguen disponibles el ancla y la consulta. | Renderizado con lista vacía, una sala, sin foto y sin descripción comprobado. |
| AC7 | Revisar 320, 390, 768, 1024 y 1440 px con todas las edades | Sin desbordes ni recortes de contenido relevante. | Geometría verificada en los cinco anchos sin desborde horizontal. |
| AC8 | Probar Tab, Enter, Escape y movimiento reducido. Medir controles y contraste | Foco visible, filas estáticas con movimiento reducido, controles de 44 × 44 px como mínimo y contraste normal de 4,5 a 1 o superior. | Tab, Enter y Escape con movimiento reducido. Foco de 3 px y botón de al menos 221 × 53 px. Contraste azul sobre el verde inicial de 5.56 a 1. |
| AC9 | Ejecutar `npm run typecheck`, `npm run lint` y `npm run build`. Revisar `/` y `/diseno` en desarrollo y producción local | Controles correctos y comportamiento previo de portada, consulta, navegación, Nosotros, Galería y guía conservado. | Tipos, lint y compilación correctos. Portada, consulta y menú verificados. Guía 200 en desarrollo y 404 en producción. |
| AC10 | Mostrar escritorio y celular a Roque tras AC1 a AC9 | Registrar fecha, ajustes y aprobación explícita antes de 006. | Roque aprobó el diseño el 26 de diciembre de 2026 sin solicitar ajustes. |

## Compatibilidad

Node.js 24.19.0 y npm 11.17.0. El 26 de diciembre de 2026 se compararon las versiones de las 19 dependencias directas de producción y desarrollo en `package.json`, `package-lock.json` y los manifiestos de `node_modules`. Coincidieron las 19, incluidas Next.js 16.5.3, React y React DOM 19.3.1, TypeScript 6.0.3, Tailwind CSS 4.3.5, Motion 15.0.3 y ESLint 10.17.0. Sin instalaciones ni cambios de configuración.

## Revisión y cierre

Capturas locales en test-results/rooms{320,390,768,1024,1440}.png. AC1 a AC10 completados. Las imágenes son representativas hasta que el jardín cargue las fotos autorizadas desde el futuro panel.
