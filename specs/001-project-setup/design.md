# 001 · Diseño técnico propuesto

## Base local

Si se aprueba la [arquitectura](../../docs/ARCHITECTURE.md), utilizar npm y el enrutador App Router de Next.js con React, TypeScript estricto, Tailwind CSS y ESLint. Revisar primero las versiones locales de Node.js y npm y su compatibilidad con las versiones que se propongan. Preguntar por los paquetes concretos antes de instalarlos.

## Integración en el repositorio existente

- Mantener la raíz actual y su historial. Preparar la configuración sin sobrescribir documentación, exclusiones ni archivos locales. Usar `package-lock.json` para instalaciones reproducibles.
- Ubicar la página raíz y el layout en `src/app/`. Declarar español de Argentina y mostrar «Jardín Maternal Ángel de la Guarda» en un encabezado principal con estilos locales mínimos.
- Definir los comandos `dev`, `build`, `start`, `lint` y `typecheck`. Usar ESLint y el compilador TypeScript sin emitir archivos para las dos últimas comprobaciones.
- Mantener la página independiente de servicios, fotos y fuentes externas. La identidad visual corresponde a 002.

Si cambia la tecnología elegida, actualizar este diseño y las pruebas antes de continuar.
