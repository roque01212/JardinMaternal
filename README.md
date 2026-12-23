# Jardín Maternal Ángel de la Guarda

Sitio institucional y panel de administración para que la directora pueda actualizar la información del jardín sin editar código.

**Estado inicial.** Se está definiendo el producto mediante desarrollo guiado por especificaciones (SDD). La etapa 000 solo contiene documentos y configuración de Git. Todavía no hay una aplicación ejecutable ni dependencias instaladas.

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
