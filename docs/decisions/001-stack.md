# 001 · Selección de tecnologías

**Decisión adoptada el 23 de diciembre de 2026.** Cada instalación nueva requiere autorización previa.

## Contexto

Se necesitan una web institucional, álbumes y un panel para dos cuentas. Existe la posibilidad de añadir acceso privado por sala.

## Alternativas

| Opción                       | Ventaja para el jardín                                                             | Coste o límite                                                              |
| ---------------------------- | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Next.js con React y Supabase | Permite diseñar una experiencia de edición específica y ampliar permisos por sala. | Hay que construir y mantener el panel y probar sus permisos.                |
| Astro y Sanity               | Permite empezar con un editor configurable para información pública.               | Un portal de familias requeriría resolver aparte el acceso privado a fotos. |

## Decisión y motivos

- Elegimos Next.js con App Router y React para compartir componentes entre la web y el panel. TypeScript y ESLint ayudan a detectar errores en los datos y el código. npm mantiene una instalación reproducible mediante el archivo de bloqueo.
- Tailwind CSS permite mantener estilos comunes en distintos tamaños de pantalla. Lucide React unifica la iconografía y Motion permite coordinar las animaciones. Reservamos shadcn/ui para los formularios y controles del panel.
- Supabase Auth identifica a las dos personas que administran el sitio. PostgreSQL relaciona perfiles, permisos y publicaciones. Storage separa los archivos de las fichas de cada álbum.
- Usamos Git para el historial y elegimos GitHub para colaboración cuando se habilite el remoto. Vercel alojará la aplicación Next.js cuando se autorice la publicación.

## Consecuencias

El equipo deberá mantener el panel y probar sus permisos. Incorporaremos las herramientas siguiendo la [hoja de ruta](../ROADMAP.md) para evitar dependencias sin uso. La creación de servicios, los gastos y la publicación se decidirán aparte. La [primera especificación técnica](../../specs/001-project-setup/spec.md) se limita a la base local.
