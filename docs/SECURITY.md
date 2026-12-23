# Privacidad y accesos

## Repositorio

- Mantener fuera de Git los originales, capturas, maquetas con imágenes de menores, secretos y archivos de entorno. Usar valores ficticios en `.env.example`.
- Revisar `git diff --cached --name-only` antes de confirmar cambios. Comprobar rutas dudosas con `git check-ignore -v`.
- Las exclusiones de Git se aplican al repositorio. Revisar por separado los permisos de la carpeta de OneDrive y los archivos que se envían al alojamiento.

## Antes de habilitar el panel

- Cuentas individuales para la directora y el responsable técnico. Limitar la gestión de accesos a este último. Comprobar los permisos en el servidor, la base de datos y el almacenamiento.
- Conservar borradores y originales en almacenamiento privado. Publicar solo material seleccionado y autorizado por el jardín para difusión pública, sin nombres visibles ni metadatos de ubicación.
- Evitar incluir fotografías reales de menores en datos de ejemplo, registros de errores y evidencias de pruebas.
- Documentar cómo retirar una imagen del sitio, sus miniaturas y las cachés que gestione el proyecto. Una copia ya descargada queda fuera del control del sitio.

## Comprobaciones previas al lanzamiento

Probar acceso anónimo a borradores y archivos directos, acceso de dirección a ajustes técnicos y edición con sesión vencida. Verificar que se deniega cada operación y que se conserva la última publicación válida. Para una futura galería privada, agregar pruebas entre salas y con permisos revocados.
