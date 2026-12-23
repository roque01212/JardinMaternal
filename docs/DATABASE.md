# Modelo conceptual de datos

Se detalla el esquema en la etapa 2, antes de crear las migraciones correspondientes. En la etapa 1 se usan ejemplos ficticios.

| Concepto | Información que requiere la interfaz |
| --- | --- |
| Perfil administrativo | Cuenta y rol de dirección o soporte técnico. |
| Información institucional | Portada, presentación, propuesta educativa, preguntas, contacto y estado de inscripciones. |
| Sala | Nombre, descripción, edades, imagen y orden de aparición. |
| Álbum | Título, fecha, descripción, portada y fotos ordenadas. |
| Fotografía | Referencia al archivo, descripción accesible y aptitud para difusión pública. |
| Novedad | Título, cuerpo, portada, fecha y estado editorial. |

La portada de un álbum debe pertenecer al conjunto de fotos del álbum. Al quitarla se elige otra antes de publicar. Retirar una publicación debe conservar el material para la edición interna.

La primera versión contempla borradores y publicaciones públicas. Una sala asociada a una actividad describe el contenido. Los permisos para familias requerirán un diseño específico si se aprueba la etapa 3. Consultar [privacidad](SECURITY.md).
