# Hoja de ruta

El identificador de cada entrega es estable. Las etapas 0 a 2 conducen a la primera publicación. Las etapas 3 y 4 son opciones para evaluar con el jardín.

**En todas las entregas** se mantienen Git y la documentación SDD en Markdown. GitHub se usará una vez autorizado el remoto. Consultar la [arquitectura](ARCHITECTURE.md) y completar «Tecnologías y dependencias» antes de implementar. La columna de tecnologías describe el uso previsto. Las nuevas instalaciones se consultan con Roque.

## Etapa 0 · Fundación

Objetivo. Poder retomar el proyecto, ejecutar una base técnica y revisar su identidad visual.

| ID | Entrega | Tecnologías y uso previsto | Estado |
| --- | --- | --- | --- |
| 000 | Documentación SDD y repositorio local | Git local y Markdown para SDD | Completada |
| [001](../specs/001-project-setup/spec.md) | Configuración técnica del proyecto | Next.js (App Router), React, TypeScript, Tailwind CSS y ESLint con Node.js y npm | [Completada](../specs/001-project-setup/verification.md) |
| [002](../specs/002-design-system/spec.md) | Sistema de diseño de la propuesta B | Lucide React, Motion, animaciones CSS y Fontsource Variable | [Completada](../specs/002-design-system/verification.md) |

Cierre. Documentación navegable, aplicación reproducible desde una copia limpia y muestra de estilos revisada en escritorio y celular.

## Etapa 1 · Sitio institucional

Objetivo. Validar la experiencia de las familias con contenido de ejemplo reemplazable.

| ID | Entrega | Tecnologías y uso previsto | Estado |
| --- | --- | --- | --- |
| [003](../specs/003-navigation-hero/spec.md) | Navegación y portada | Usar componentes, iconos y animaciones de 002 | [Completada](../specs/003-navigation-hero/verification.md) |
| [004](../specs/004-about-education/spec.md) | Nosotros y propuesta educativa | Reutilizar estilos y componentes de 002 | [Completada](../specs/004-about-education/verification.md) |
| [005](../specs/005-rooms/spec.md) | Salas | Reutilizar componentes React, estilos y Motion de 002 y la consulta de 003 | [Completada](../specs/005-rooms/verification.md) |
| [006](../specs/006-public-gallery/spec.md) | Galería pública y visor | Reutilizar Next.js, React, Lucide React y Motion con fotos de ejemplo | [Diseño aprobado por ahora, pendiente prueba con lector de pantalla](../specs/006-public-gallery/verification.md) |
| [007](../specs/007-news/spec.md) | Novedades en página independiente | Next.js, React y componentes de 002 y 003 | [Completada](../specs/007-news/verification.md) |
| [Ajuste de 007](../specs/007a-public-pages/spec.md) | Salas y Galería independientes y menú de cuatro enlaces | Reutilizar Next.js y componentes de 005 a 007 | [Aprobado](../specs/007a-public-pages/verification.md) |
| [008](../specs/008-enrollment/spec.md) | Inscripciones, preguntas frecuentes, ubicación, WhatsApp y pie de página | Inscripciones en el menú y WhatsApp en el pie | [Aprobada](../specs/008-enrollment/verification.md) |

Cierre. Recorrido completo desde la portada hasta una consulta, revisión de cada sección en ambos tamaños, navegación por teclado y estados sin contenido comprobados.

## Etapa 2 · Administración y primera publicación

Objetivo. Dar autonomía de edición a la directora y control de los ajustes al responsable técnico.

| ID | Entrega | Tecnologías y uso previsto | Estado |
| --- | --- | --- | --- |
| 009 | Inicio de sesión, dos cuentas y permisos | Incorporar Supabase Auth y Supabase Database (PostgreSQL) | Pendiente |
| 010 | Panel de administración | Incorporar componentes de shadcn/ui y reutilizar Lucide React | Pendiente |
| 011 | Edición de contenido institucional | Reutilizar Supabase Database para los textos y las salas | Pendiente |
| 012 | Carga múltiple, optimización y gestión de fotos | Incorporar Supabase Storage y vincular archivos con Database para reemplazar las imágenes de ejemplo de las salas | Pendiente |
| 013 | Álbumes, orden, portada y publicación | Integrar Storage, Database y Auth en el panel | Pendiente |
| 014 | Administración de novedades | Reutilizar el editor, Database y Storage | Pendiente |
| 015 | Estado de inscripciones y datos de contacto | Reutilizar el panel, Auth y Database | Pendiente |
| 016 | Pruebas integrales, SEO y publicación autorizada | Configurar Vercel para el despliegue autorizado | Pendiente |

Cierre. La directora completa una edición y publica y retira un álbum. Se comprueban los permisos, se sustituyen los datos de prueba y se verifica el sitio publicado tras la autorización del jardín.

## Etapa 3 · Portal de familias (por confirmar)

Objetivo. Compartir información exclusivamente con las familias correspondientes.

Se prevé reutilizar Next.js, Supabase Auth para las familias, Database para las asignaciones y Storage para fotos privadas. Las dependencias adicionales se evaluarán en cada especificación.

- 017 Acceso de familias.
- 018 Asignación a salas y ciclos lectivos.
- 019 Álbumes privados.
- 020 Comunicados.
- 021 Calendario escolar.

Cierre si se aprueba. Comprobar que una familia puede consultar su contenido y que otra sala o una cuenta revocada carece de acceso, incluidos los archivos directos.

## Etapa 4 · Gestión institucional (por confirmar)

Objetivo. Digitalizar los procesos que la dirección decida incorporar.

Se prevé reutilizar el panel con shadcn/ui, Supabase Auth y Database. Cualquier integración externa se evaluará al definir el proceso correspondiente.

- 022 Preinscripciones.
- 023 Gestión de alumnos.
- 024 Asistencia.
- 025 Informes pedagógicos.
- 026 Gestión de cuotas.

Cierre si se aprueba. La dirección valida cada proceso elegido con datos de prueba y revisa los permisos, la trazabilidad y la recuperación de datos antes del uso real.
