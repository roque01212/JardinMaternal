# 001 · Selección de tecnologías

**Estado propuesto.** Registrar la decisión del usuario antes de instalar dependencias en [001](../../specs/001-project-setup/spec.md).

## Contexto

Se necesitan una web institucional, álbumes y un panel para dos cuentas. Existe la posibilidad de añadir acceso privado por sala.

## Alternativas

| Opción | Ventaja para el jardín | Coste o límite |
| --- | --- | --- |
| Next.js con React y Supabase | Permite diseñar una experiencia de edición específica y ampliar permisos por sala. | Hay que construir y mantener el panel y probar sus permisos. |
| Astro y Sanity | Permite empezar con un editor configurable para información pública. | Un portal de familias requeriría resolver aparte el acceso privado a fotos. |

## Propuesta

Usar Next.js con App Router, React, TypeScript y Tailwind CSS. Evaluar Supabase para PostgreSQL, autenticación y almacenamiento en la etapa 2 y Vercel para el despliegue. Git local desde 000. La elección de un remoto y los gastos de servicios requieren decisión posterior.

Si los álbumes serán exclusivamente públicos y basta un editor preexistente, revisar la alternativa antes de cerrar la elección. Registrar aquí la opción elegida, fecha y motivo.
