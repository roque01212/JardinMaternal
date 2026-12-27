# 007 · Diseño técnico

## Flujo y componentes

AC1 y AC3 · SiteHeader conserva las anclas en Inicio. En las rutas de noticias apunta a las secciones de Inicio con prefijo / y marca Novedades como página actual. El menú móvil conserva Escape y el foco. Cada nota se abre en /novedades/[slug] y ofrece volver al listado.

AC2 y AC5 · Cabecera celeste con nubes, estrella y ángel. Títulos Fredoka, lectura Nunito Sans y acciones del sistema de diseño. La destacada coloca la foto a la izquierda desde 768 px. Las restantes pasan a dos columnas desde 640 px y a tres desde 1024 px. Con movimiento reducido se omiten la entrada y la ampliación al pasar el cursor.

## Datos y permisos

AC2 a AC4 · getPublishedNews filtra por estado y ordena fechas ISO descendentes. getNewsPost consulta solo ese conjunto. La fecha se presenta en español argentino con UTC para conservar el día. getPublicPhoto reutiliza las imágenes generadas y comprueba autorización, descripción y archivo local. Sin portada válida se omite la imagen. Un listado vacío conserva el menú. Una nota inexistente usa notFound y ofrece volver.

AC6 y AC7 · Sin migraciones ni datos reales. Las lecturas locales se podrán reemplazar en 014. [Verificación](verification.md).
