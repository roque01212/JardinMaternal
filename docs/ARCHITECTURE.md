# Arquitectura y tecnologías

La [decisión técnica](decisions/001-stack.md) establece qué usaremos. La [hoja de ruta](ROADMAP.md) indica cuándo se incorpora o reutiliza cada tecnología. El [progreso](PROGRESS.md) registra lo que ya está implementado.

## Herramientas y servicios elegidos

| Tecnología | Función en el jardín | Primera entrega prevista |
| --- | --- | --- |
| Git y Markdown | Historial local y documentación SDD | 000 |
| GitHub | Repositorio remoto y colaboración | Transversal, al autorizar el remoto |
| Node.js y npm | Entorno de ejecución y gestión de dependencias | 001 |
| Next.js (App Router) | Rutas públicas y panel de administración | 001 |
| React | Componentes de la interfaz | 001 |
| TypeScript | Tipos y comprobaciones del código | 001 |
| Tailwind CSS | Estilos adaptables a celular y escritorio | 001 |
| ESLint | Análisis estático del código | 001 |
| Motion | Animaciones con alternativa de movimiento reducido | 002 |
| Lucide React | Iconos de navegación y acciones | 002 |
| Fontsource Variable | Fredoka y Nunito Sans locales para títulos, lectura y acciones | 002 |
| Supabase Auth | Sesiones de la directora y del responsable técnico | 009 |
| Supabase Database (PostgreSQL) | Perfiles y permisos en 009, contenido desde 011 | 009 |
| shadcn/ui | Componentes del panel, incorporados según se necesiten | 010 |
| Supabase Storage | Almacenamiento de fotografías | 012 |
| Vercel | Alojamiento y despliegue autorizado | 016 |

Una entrega puede necesitar configuración sin añadir paquetes. Por ejemplo, en 012 se revisará si el cliente de Supabase de 009 ya permite trabajar con Storage.

## Recorrido de una publicación

1. La directora accede a `/admin`, prepara los cambios y guarda un borrador.
2. El servidor comprueba su identidad y permisos. Los textos y el orden de las imágenes se guardan en la base de datos. Los archivos quedan en almacenamiento separado.
3. Al publicar se valida la información, se actualiza la versión visible y se renueva el contenido afectado. Si falla la operación, la versión pública anterior sigue disponible.
4. El sitio público consulta únicamente contenido publicado. Al retirar una publicación se actualizan los listados y se revisa el acceso a sus archivos.

## Límites de la aplicación

- Sitio público en `/`, `/salas`, `/inscripciones`, `/galeria` y `/novedades` con detalles de álbumes y noticias. Prever enlaces internos a las secciones de inicio.
- Panel adaptable a celular en `/admin`. La edición de contenido y la gestión de cuentas requieren permisos diferenciados.
- En la etapa 1 los componentes reciben datos de ejemplo desde funciones de lectura separadas de la interfaz. En la etapa 2 se conectan esas funciones al origen persistente y se incorporan las operaciones de edición.
- Los datos y el acceso se definen en [modelo conceptual](DATABASE.md) y [privacidad](SECURITY.md). El posible portal familiar queda fuera del primer lanzamiento.
