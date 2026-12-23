# Arquitectura propuesta

La [decisión inicial](decisions/001-stack.md) está abierta. No se han instalado paquetes ni creado servicios.

## Recorrido de una publicación

1. La directora accede a `/admin`, prepara los cambios y guarda un borrador.
2. El servidor comprueba su identidad y permisos. Los textos y el orden de las imágenes se guardan en la base de datos. Los archivos quedan en almacenamiento separado.
3. Al publicar se valida la información, se actualiza la versión visible y se renueva el contenido afectado. Si falla la operación, la versión pública anterior sigue disponible.
4. El sitio público consulta únicamente contenido publicado. Al retirar una publicación se actualizan los listados y se revisa el acceso a sus archivos.

## Límites de la aplicación

- Sitio público en `/`, `/galeria` y `/novedades` con detalles por publicación. Prever enlaces internos a las secciones de inicio.
- Panel adaptable a celular en `/admin`. La edición de contenido y la gestión de cuentas requieren permisos diferenciados.
- En la etapa 1 los componentes reciben datos de ejemplo desde funciones de lectura separadas de la interfaz. En la etapa 2 se conectan esas funciones al origen persistente y se incorporan las operaciones de edición.
- Los datos y el acceso se definen en [modelo conceptual](DATABASE.md) y [privacidad](SECURITY.md). El posible portal familiar queda fuera del primer lanzamiento.
