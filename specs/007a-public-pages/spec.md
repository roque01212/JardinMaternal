# Ajuste previo a 008 · Salas y Galería

## Objetivo y alcance
Plan aprobado por Roque el 28/12/2026. Acortar Inicio y acceder a Salas y Galería desde el menú compartido. Se conservan los contenidos y las funciones de 005, 006 y 007. Quedan fuera la entrega 008 y la publicación.

## Tecnologías y dependencias
Reutilizar Next.js App Router para las rutas y React para compartir menú y portada interior. Mantener Motion, Lucide y las fuentes locales. Sin paquetes ni cambios de configuración. Comprobar compatibilidad con lint, tipos, compilación y Chromium local.

## Criterios de aceptación
- AC1 · Inicio termina después de la propuesta educativa, sin salas ni álbumes.
- AC2 · /salas muestra las cuatro edades, fotos alternadas y consulta de vacantes.
- AC3 · /galeria muestra los seis álbumes, con detalle, visor y regreso al listado.
- AC4 · Menú común con destino activo, incluso en detalles, y regreso a Inicio. Nosotros permanece en Inicio sin enlace en el menú.
- AC5 · Verificar escritorio, celular, teclado, legibilidad y movimiento reducido. Solicitar aprobación visual antes de avanzar.
