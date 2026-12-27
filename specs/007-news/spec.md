# 007 · Novedades

**Estado** — Plan aceptado para implementar el 27 de diciembre de 2026. Roque aprobó el diseño sin ajustes el 27 de diciembre de 2026.

## Objetivo

Como familiar quiero consultar avisos y actividades del jardín desde el menú y compartir cada publicación por su enlace sin alargar Inicio.

## Alcance

Cuatro ejemplos ficticios, listado independiente y lectura individual. La administración se reserva para 014. Quedan fuera los comunicados privados y la publicación del sitio.

## Tecnologías y dependencias

Según la [arquitectura](../../docs/ARCHITECTURE.md) y la [hoja de ruta](../../docs/ROADMAP.md), se reutilizan Next.js App Router e Image para rutas y portadas, React y TypeScript para vistas y lecturas, CSS sobre la base Tailwind y fuentes locales de 002, Lucide React para iconos, Motion en el menú y ESLint para revisión. Las transiciones de las tarjetas usan CSS. Ninguna dependencia nueva, instalación, servicio ni configuración. Comparar manifiesto, bloqueo y módulos instalados en [verificación](verification.md).

## Criterios de aceptación

- AC1 · Desde el menú de escritorio o celular se llega a /novedades sin bloques adicionales en Inicio. Se puede volver a Galería.
- AC2 · La última nota aparece una vez, destacada. Las otras tres muestran foto, título, resumen, fecha y enlace por fecha descendente.
- AC3 · Cada enlace abre una nota completa con dirección propia y regreso. Se identifica el contenido ficticio.
- AC4 · Se excluyen borradores. Sin publicaciones se muestra un aviso, sin portada se conserva el texto y una dirección desconocida devuelve 404.
- AC5 · Revisar una, dos y tres columnas, teclado, movimiento reducido y legibilidad entre 320 y 1440 px.
- AC6 · Verificar versiones, tipos, lint y compilación.
- AC7 · Registrar aprobación visual de Roque antes de avanzar.

Ver [diseño](design.md), [tareas](tasks.md) y [verificación](verification.md).
