# 001 · Diseño técnico

## Base local

Según la [arquitectura](../../docs/ARCHITECTURE.md), utilizar npm y el enrutador App Router de Next.js con React, TypeScript estricto, Tailwind CSS y ESLint. Consultar las [versiones de 001](spec.md) y la [revisión de compatibilidad](verification.md).

Configurar ESLint 10 directamente con el complemento oficial de Next.js, las reglas de TypeScript y las de React Hooks. Así se evita forzar la instalación de complementos de `eslint-config-next` que solo admiten hasta ESLint 9.

## Integración en el repositorio existente

- Mantener la raíz actual y su historial. Preparar la configuración sin sobrescribir documentación, exclusiones ni archivos locales. Usar `package-lock.json` para instalaciones reproducibles.
- Ubicar la página raíz y el layout en `src/app/`. Declarar español de Argentina y mostrar «Jardín Maternal Ángel de la Guarda» en un encabezado principal con estilos locales mínimos.
- Definir los comandos `dev`, `build`, `start`, `lint` y `typecheck`. Usar ESLint y el compilador TypeScript sin emitir archivos para las dos últimas comprobaciones.
- Mantener la página independiente de servicios, fotos y fuentes externas. Incluir un SVG local provisional para la pestaña, sin dependencias. La identidad visual y los iconos de interfaz corresponden a 002.
- Limitar `dev` y `start` a `127.0.0.1`. En `next.config.mjs`, desactivar la generación de instrucciones y avisos en `AGENTS.md` para preservar las reglas del proyecto y el árbol limpio (AC4).

Si cambia la tecnología elegida, actualizar este diseño y las pruebas antes de continuar.
