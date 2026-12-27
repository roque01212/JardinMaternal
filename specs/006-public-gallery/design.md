# 006 · Diseño técnico

Diseño acordado para los [criterios de aceptación](spec.md#criterios-de-aceptación).

## Flujo

**AC1 a AC4** — Conservar un único título «Galería» con `id="galeria"`, foco programático y margen para la cabecera. Mantenerlo en los destinos del menú al retirar el adelanto actual. En las páginas internas usar enlaces a `/#galeria` y, desde el detalle, a `/galeria`. Limitar el seguimiento de secciones por desplazamiento a Inicio, donde existen los títulos que consulta la cabecera.

**AC5 y AC6** — Abrir un diálogo modal a pantalla completa sobre fondo oscuro en la foto elegida. Mostrarla sin recorte, con contador «2 de 5» y controles anterior, siguiente y cerrar. Permitir deslizar horizontalmente sobre la foto y usar las flechas izquierda y derecha. Desactivar el avance en los extremos y ocultar ambas flechas si solo hay una foto. Sin reproducción automática.

Al abrir, enfocar «Cerrar» y bloquear el desplazamiento de fondo. Mantener Tab y Mayús+Tab dentro del visor. Anunciar los cambios de posición al lector de pantalla. Al cerrar por botón o Escape, restaurar desplazamiento y foco en el botón que abrió el diálogo.

## Componentes e interfaces

**AC2 a AC4, AC8 y AC9** — Reutilizar el contenedor, enlaces de acción y estilos de 002. Compartir una tarjeta de álbum entre Inicio y el listado. Usamos marco blanco tipo Polaroid, cinta pastel y una inclinación leve de la foto. Mantener el texto horizontal y los adornos fuera del árbol de accesibilidad. Distribuir las portadas en tres columnas en escritorio, dos en tableta y una en celular.

En el detalle, usar una cuadrícula de miniaturas con botones identificados por posición y descripción. Reservar el espacio de cada imagen durante la carga. Aislar la interacción del visor en un componente cliente con `<dialog>`, iconos con etiquetas en español y transiciones de 180 ms que se omiten con movimiento reducido.

## Datos y permisos

**AC2 a AC4 y AC7** — Separar la lectura de ejemplos locales de la presentación según el [modelo conceptual](../../docs/DATABASE.md).

- `getPublicAlbums()` devuelve los resúmenes por fecha descendente. Inicio toma los primeros tres disponibles. Cada resumen contiene `slug`, título, fecha, portada y cantidad de fotos públicas.
- `getPublicAlbum(slug)` devuelve el detalle con descripción y fotos en orden editorial, o ausencia si el álbum no está disponible. Cada foto tiene identificador, imagen local y descripción accesible. La portada pertenece al álbum.
- Excluir fotos sin archivo, texto alternativo o aptitud pública antes de contar y seleccionar portadas. Si falta la portada de ejemplo, usar la primera foto válida. Excluir los álbumes sin fotos válidas. Una dirección inexistente o excluida devuelve 404 con enlace a la galería.
- Sin álbumes, conservar el ancla de Inicio y mostrar «Todavía no hay álbumes para mostrar» en ambas vistas, sin portadas ni enlaces a álbumes. Si una imagen falla al cargar, mostrar un aviso en su lugar y permitir continuar o cerrar el visor.

Solo lectura pública de ejemplos ficticios. Sin persistencia ni migraciones. Respetar las [pautas de privacidad](../../docs/SECURITY.md) en archivos y evidencias.

## Decisiones y pruebas

**AC5 a AC11** — Usar el diálogo nativo y eventos de puntero para evitar una biblioteca adicional. Comprobar el foco, el deslizamiento en celular y los extremos del álbum con las pruebas de [verificación](verification.md). Validar los estados alternativos con datos locales temporales, sin dejar rutas de prueba públicas.
