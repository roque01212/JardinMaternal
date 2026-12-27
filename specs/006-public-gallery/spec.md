# 006 · Galería pública y visor

**Estado** — Alcance aprobado por Roque e implementado el 27 de diciembre de 2026. Roque aprobó por ahora el diseño. Pendiente la prueba con lector de pantalla.

## Objetivo

Como familiar, quiero recorrer los álbumes y ampliar las fotos desde el celular o la computadora para conocer las actividades cotidianas del jardín.

## Alcance

- Sustituir el adelanto de Galería después de Salas en `/#galeria`. Cada portada abre su álbum y «Ver toda la galería» lleva al listado.
- Listar en `/galeria` todos los álbumes públicos del más reciente al más antiguo. Mostrar cada álbum en `/galeria/[slug]` con una cuadrícula adaptable y un visor de fotos.
- Preparar seis álbumes ficticios con imágenes generadas de actividades, espacios y materiales. Identificar el contenido de ejemplo.
- Mostrar el adelanto de tres álbumes, las portadas tipo Polaroid y el visor a pantalla completa con flechas, contador y gestos, sin tira de miniaturas.
- Quedan fuera las fotos reales de menores, los álbumes privados, la administración, la carga de archivos, Supabase y la publicación del sitio.

## Tecnologías y dependencias

### Tecnologías existentes que se reutilizarán

Según la [arquitectura](../../docs/ARCHITECTURE.md) y la [hoja de ruta](../../docs/ROADMAP.md), reutilizar Next.js con App Router, React, TypeScript, Tailwind CSS, Lucide React, Motion, ESLint y el [sistema de diseño](../../docs/DESIGN-SYSTEM.md).

### Nuevas dependencias necesarias

Ninguna, tampoco de desarrollo.

### Justificación de cada dependencia

Next.js resuelve las rutas y las imágenes locales. React y TypeScript separan las lecturas de la interfaz y gestionan un diálogo nativo. CSS y Tailwind adaptan la cuadrícula con Fredoka y Nunito Sans. Lucide React aporta los iconos y Motion las transiciones. ESLint mantiene los controles del proyecto.

### Instalación y configuración

Sin instalaciones, servicios, variables de entorno ni cambios de configuración previstos. Consultar con Roque antes de incorporar paquetes.

### Verificación de compatibilidad

Comparar versiones declaradas, bloqueadas e instaladas. Repetir al implementar y registrar tipos, lint, compilación y pruebas de navegador en [verificación](verification.md).

## Criterios de aceptación

| ID | Situación inicial | Acción | Resultado observable |
| --- | --- | --- | --- |
| AC1 | Inicio | Usar el menú, abrir `/#galeria` y volver a Salas | Título visible bajo la cabecera y sección activa correcta. |
| AC2 | Inicio con seis álbumes | Bajar desde Salas | Los tres más recientes tienen portada enlazada y título. Se ven el aviso de ejemplo y «Ver toda la galería». |
| AC3 | Inicio | Abrir el listado | Los seis álbumes aparecen por fecha descendente con portada, título, fecha y cantidad de fotos públicas. |
| AC4 | Listado o enlace directo | Abrir un álbum, recargar y volver | Dirección propia, título, fecha, descripción y fotos en orden editorial. Enlaces al listado y a Inicio. |
| AC5 | Álbum abierto | Ampliar una foto intermedia, recorrer hasta los extremos y cerrar | Foto completa y contador actualizado con botones, flechas de teclado y deslizamiento. Cierre por botón o Escape. |
| AC6 | Visor abierto | Usar Tab y Mayús+Tab, cambiar foto y cerrar | El foco permanece en el diálogo y vuelve a la miniatura inicial sin perder la posición de lectura. |
| AC7 | Datos parciales | Probar las [variantes de contenido](design.md#datos-y-permisos) | Aviso, sustitución o 404 según corresponda, sin imágenes rotas ni controles sin destino. |
| AC8 | Inicio, listado, detalle y visor | Revisar a 320, 390, 768, 1024 y 1440 px y rotar el celular | Sin solapamientos ni desplazamiento horizontal. Foto ampliada sin recortes. |
| AC9 | Teclado y movimiento reducido | Revisar foco, lector de pantalla, contraste y controles | Foco visible, nombres accesibles, textos alternativos, controles de al menos 44 × 44 px, contraste de texto normal de al menos 4,5 a 1 y transiciones desactivadas con movimiento reducido. |
| AC10 | Implementación completa | Ejecutar `npm run typecheck`, `npm run lint` y `npm run build`. Recorrer portada, menú, consulta, Nosotros, Salas y `/diseno` | Controles correctos y recorridos previos funcionales. |
| AC11 | AC1 a AC10 verificados | Mostrar escritorio y celular a Roque | Aprobación visual explícita registrada antes de avanzar a 007. |

Continuar con el [diseño](design.md), las [tareas](tasks.md) y la [verificación](verification.md).
