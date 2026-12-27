# 007 · Verificación

27 de diciembre de 2026 · Windows, Node.js 24.19.0, Next.js 16.5.3, Playwright disponible en el entorno y Chromium headless local 1243. Servidor de producción local en 127.0.0.1. Sin instalaciones.

| Criterio | Prueba y resultado |
| --- | --- |
| AC1 | Desde Inicio se abrió Novedades por menú de escritorio y móvil. Tras visitar una nota se volvió al listado y a /#galeria con Galería activa en cinco anchos. Inicio conserva sus secciones. |
| AC2 | Cuatro notas, fechas descendentes verificadas en Node, destacada de inscripciones y tres tarjetas. Imágenes decodificadas en Chromium. |
| AC3 | Enter sobre el enlace destacado con foco y regreso desde la nota. Las cuatro URL directas devolvieron 200 y los títulos correspondientes. |
| AC4 | Node con TypeScript local y React DOM Server. Listado vacío con aviso, borrador excluido del listado y del detalle, referencia de foto desconocida sin portada y renderizado de una única nota sin foto con enlace. /novedades/missing devolvió 404 con mensaje. |
| AC5 | Listado y detalle sin desborde horizontal a 320, 390, 768, 1024 y 1440 px. Capturas en test-results con prefijos news y post. Revisadas visualmente news1440, news390 y post320. Con movimiento reducido se comprobó que el listado no tiene animación. Sin errores de página en el recorrido. |
| AC6 | Los 18 paquetes directos coinciden entre package.json, package-lock.json y node_modules. ESLint detectó el enlace interno del menú, se cambió a Link y pasaron npm run lint, npm run typecheck y npm run build. |
| AC7 | Roque aprobó el diseño de Novedades sin solicitar ajustes el 27 de diciembre de 2026. |

Las notas son ficticias. Confirmar contenido y material autorizado antes de publicar. El pendiente de lector de pantalla de 006 se conserva por separado.
