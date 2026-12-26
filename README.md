# Jardín Maternal Ángel de la Guarda

Sitio institucional y panel de administración para que la directora pueda actualizar la información del jardín sin editar código.

La [entrega 001](specs/001-project-setup/spec.md) contiene la base local de Next.js. La [entrega 003](specs/003-navigation-hero/spec.md) incorpora la portada, el menú y adelantos de ejemplo. La consulta de vacantes permite editar y copiar un mensaje sin enviarlo. Funciona sin claves, fotos ni servicios externos.

## Ejecutar desde una copia limpia

Usar Node.js 24.19.0 y npm 11.17.0, las versiones verificadas en Windows x64. Abrir una terminal en la raíz del repositorio. En PowerShell, si la política de ejecución bloquea `npm.ps1`, sustituir `npm` por `npm.cmd` en todos los comandos.

```sh
node --version
npm --version
npm ci
npm run dev
```

Abrir [la página local](http://127.0.0.1:3000/) y comprobar que aparece «Jardín Maternal Ángel de la Guarda». Si el puerto está ocupado, usar el que indique la terminal. Detener el servidor con Ctrl+C.

## Validar y probar la compilación

```sh
npm run typecheck
npm run lint
npm run build
npm start
```

Los tres primeros comandos generan y comprueban tipos, analizan el código y compilan la aplicación. El último sirve esa compilación en [la misma dirección local](http://127.0.0.1:3000/). Detenerlo con Ctrl+C.

## Revisar el sistema de diseño

Con `npm run dev`, abrir [la guía de estilos](http://127.0.0.1:3000/diseno). En la guía, el botón de vacantes conserva el aviso de ejemplo de 002. Con `npm start`, la ruta devuelve 404. Roque aprobó visualmente [001](specs/001-project-setup/verification.md) y [002](specs/002-design-system/verification.md) el 26 de diciembre de 2026.

## Retomar el trabajo

1. Leer [las reglas del proyecto](AGENTS.md) y [el estado actual](docs/PROGRESS.md).
2. Consultar [las etapas](docs/ROADMAP.md) y abrir la especificación indicada en el estado actual.
3. Revisar `git status --short --branch`. Para el arranque técnico consultar [001](specs/001-project-setup/spec.md).

## Documentación

- [Producto y responsables](docs/PROJECT.md)
- [Arquitectura y tecnologías por entrega](docs/ARCHITECTURE.md) y [decisión técnica inicial](docs/decisions/001-stack.md)
- [Identidad visual](docs/DESIGN-SYSTEM.md)
- [Datos](docs/DATABASE.md) y [privacidad](docs/SECURITY.md)

## Crear una entrega

Copiar `specs/_template/` a `specs/NNN-short-name/` usando el número de la hoja de ruta. Describir el comportamiento esperado y completar el apartado obligatorio de tecnologías y dependencias en [spec](specs/_template/spec.md), las decisiones en [design](specs/_template/design.md), el orden de ejecución en [tasks](specs/_template/tasks.md) y las evidencias en [verification](specs/_template/verification.md). Eliminar los ejemplos y rellenar solo lo aplicable.

Las imágenes y las propuestas originales quedan fuera de Git. Una copia del repositorio contiene sus descripciones en la guía visual.
