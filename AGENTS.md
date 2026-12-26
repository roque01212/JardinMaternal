# Cómo trabajar en Jardín Maternal Ángel de la Guarda

## Al empezar

1. Leer [progreso](docs/PROGRESS.md), [hoja de ruta](docs/ROADMAP.md) y la especificación activa en `specs/`. Consultar `git status --short --branch` para distinguir trabajo previo.
2. Trabajar en una sola especificación por vez. Si falta, partir de [las plantillas](specs/_template/spec.md) y acordar objetivo, alcance y criterios verificables antes de implementar.
3. Explicar el plan antes de cambios que abarquen más de unos pocos archivos. Preguntar antes de instalar dependencias nuevas, incluidas las de desarrollo. Agrupar la consulta con el propósito de cada dependencia.

## Tecnologías y dependencias

- Consultar la [arquitectura](docs/ARCHITECTURE.md) y la fila de la entrega en la hoja de ruta. Comprobar lo que ya está disponible antes de proponer incorporaciones.
- Completar siempre «Tecnologías y dependencias» en `spec.md`, incluso cuando solo se reutilice lo existente. Justificar cualquier cambio de etapa o herramienta y actualizar la decisión si se acuerda un cambio.
- Pedir autorización para los paquetes nuevos de la entrega actual antes de ejecutar instalaciones o generadores que los añadan. La selección de tecnologías es independiente del permiso de instalación.
- Registrar la configuración y el resultado de las comprobaciones de compatibilidad. Evitar instalar por adelantado herramientas de entregas futuras.

## Flujo acordado para las entregas

Acordar la especificación y pasar directamente a la implementación, sin maqueta previa. Revisar en el navegador en escritorio y celular, ajustar con Roque y registrar su aprobación visual antes de avanzar a la siguiente sección.

## Durante el trabajo

- Responder en español, directo y sin relleno. Código, identificadores y commits en inglés. Comentarios, documentación e interfaz en español.
- Mantener `spec.md`, `design.md`, `tasks.md` y `verification.md` alineados. Registrar las decisiones de arquitectura en `docs/decisions/` distinguiendo propuestas de acuerdos.
- Para corregir un bug, escribir primero el test que lo reproduce y comprobar que falla por la causa esperada. Después corregir y volver a ejecutar.
- Respetar [las pautas de privacidad](docs/SECURITY.md). Usar datos ficticios para pruebas. Nunca subir referencias, credenciales ni fotos privadas al repositorio.
- Conservar los cambios ajenos. No publicar el sitio, crear recursos externos ni enviar cambios a un remoto sin autorización.

## Al cerrar

- Verificar cada criterio y registrar resultados y pendientes reales. En interfaces revisar escritorio y celular, teclado y legibilidad. Pedir revisión visual al usuario antes de avanzar a otra sección de diseño.
- Actualizar tareas, hoja de ruta y progreso. Dejar un próximo paso concreto. No dar por aprobada una decisión pendiente.
- Mantener commits pequeños, descriptivos y por funcionalidad. Revisar el contenido preparado para cada commit.
- Terminar con tres líneas sobre archivos afectados y motivo.
