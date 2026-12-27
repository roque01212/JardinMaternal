# 006 · Verificación

**Entorno y fecha** — Windows, PowerShell, 27 de diciembre de 2026. Chromium local con Playwright ya disponible.

| Criterio | Prueba o comando | Resultado esperado | Resultado observado y evidencia |
| --- | --- | --- | --- |
| AC1 | Inicio. Usar el menú, abrir `/#galeria` y volver a Salas | Título visible bajo la cabecera y sección activa correcta. | Menú y ancla activos, regreso a Salas verificado. Título a 92–100 px del borde superior al volver. |
| AC2 | Inicio con seis álbumes. Bajar desde Salas | Los tres más recientes tienen portada enlazada y título. Se ven el aviso de ejemplo y «Ver toda la galería». | Tres portadas, aviso y enlace comprobados en Chromium. |
| AC3 | Inicio. Abrir el listado | Los seis álbumes aparecen por fecha descendente con portada, título, fecha y cantidad de fotos públicas. | Seis portadas ordenadas por fecha con tres fotos cada una. |
| AC4 | Listado o enlace directo. Abrir un álbum, recargar y volver | Dirección propia, título, fecha, descripción y fotos en orden editorial. Enlaces al listado y a Inicio. | Detalle recargado desde la portada del primer álbum. Regreso a Inicio comprobado. |
| AC5 | Álbum abierto. Ampliar una foto intermedia, recorrer hasta los extremos y cerrar | Foto completa y contador actualizado con botones, flechas de teclado y deslizamiento. Cierre por botón o Escape. | Botones, teclado, extremos, Escape y cierre verificados. Deslizamiento táctil emulado en Chromium. Renderizado de una foto sin flechas comprobado. |
| AC6 | Visor abierto. Usar Tab y Mayús+Tab, cambiar foto y cerrar | El foco permanece en el diálogo y vuelve a la miniatura inicial sin perder la posición de lectura. | Tab y Mayús+Tab recorren los botones. Foco inicial en Cerrar y restauración a la miniatura comprobados. |
| AC7 | Datos parciales. Probar las [variantes de contenido](design.md#datos-y-permisos) | Aviso, sustitución o 404 según corresponda, sin imágenes rotas ni controles sin destino. | Datos filtrados con Node, portada alternativa y listas vacías verificadas. Sin enlaces en el renderizado vacío. HTTP 404 con regreso y carga fallida simulada con avance a la siguiente foto. |
| AC8 | Inicio, listado, detalle y visor. Revisar a 320, 390, 768, 1024 y 1440 px y rotar el celular | Sin solapamientos ni desplazamiento horizontal. Foto ampliada sin recortes. | Cinco anchos sin desborde. En 844 × 390 se reprodujo el solapamiento y se corrigió. La imagen termina en 322 px y los controles empiezan en 330 px. |
| AC9 | Teclado y movimiento reducido. Revisar foco, lector de pantalla, contraste y controles | Foco visible, nombres accesibles, textos alternativos, controles de al menos 44 × 44 px, contraste de texto normal de al menos 4,5 a 1 y transiciones desactivadas con movimiento reducido. | Controles de 48 px y contraste del aviso sobre celeste de 5,33 a 1. Árbol accesible con diálogo, botones, foto y estado. Corregida y verificada la hidratación con movimiento reducido. Pendiente escucha con lector de pantalla. |
| AC10 | Implementación completa. Ejecutar `npm run typecheck`, `npm run lint` y `npm run build`. Recorrer portada, menú, consulta, Nosotros, Salas y `/diseno` | Controles correctos y recorridos previos funcionales. | Tipos, lint y compilación correctos. Portada, menú, consulta desde portada y Salas, Nosotros y guía local (200) comprobados. |
| AC11 | AC1 a AC10 verificados. Mostrar escritorio y celular a Roque | Aprobación visual explícita registrada antes de avanzar a 007. | Roque aprobó por ahora el diseño el 27 de diciembre de 2026. Queda abierta la prueba de AC9. |

Para AC7 probar listado vacío, álbum vacío o desconocido, portada ausente, foto sin descripción, foto no pública y fallo de carga. Para AC5 incluir un álbum de una sola foto.

## Compatibilidad

El 27 de diciembre de 2026 se compararon con Node.js las versiones directas de `package.json`, `package-lock.json` y los manifiestos instalados en `node_modules`. Coincidieron los 18 paquetes, incluidos Next.js 16.5.3, React y React DOM 19.3.1, TypeScript 6.0.3, Tailwind CSS 4.3.5, Lucide React 1.96.0, Motion 15.0.3 y ESLint 10.17.0. Sin instalaciones ni cambios de configuración. Comparación repetida al implementar con el mismo resultado.

## Revisión y cierre

Roque aprobó el alcance el 27 de diciembre de 2026. Capturas locales en `test-results/` con prefijos `gallery`, `list`, `album`, `viewer` y `landscape.png`. Pendiente la escucha con lector de pantalla (AC9).
