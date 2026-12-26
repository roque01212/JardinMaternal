# 003 · Diseño técnico

Diseño aprobado por Roque junto con la [especificación](spec.md) el 26 de diciembre de 2026. Se conserva la arquitectura de la etapa 1.

## Flujo

### Portada y adelantos

**AC1 y AC7** — La cabecera se integra al cielo de acuarela de 002. En escritorio, el angelito flota a la izquierda, el título en Fredoka ocupa el centro y el juego de pesca aparece dentro de una nube a la derecha. Debajo del título van el subrayado amarillo, la frase en Nunito Sans y el botón azul «Consultar vacantes» con flecha.

En celular, el orden es cabecera, angelito más pequeño, título, frase, botón, pesca y separador de nubes. La navegación de escritorio comienza en 1024 px. Se comprobó el espacio en los cinco anchos de AC7.

Tras el separador, «¿Por qué elegirnos?» introduce tres adelantos en una fila en escritorio y apilados en celular. Identificar el contenido como ejemplo. Cada adelanto tendrá un título y una frase breve, sin prometer edades, horarios ni disponibilidad.

| Enlace | Destino | Contenido provisional |
| --- | --- | --- |
| Inicio y sello | `#inicio` | Encabezado de la portada |
| Nosotros | `#nosotros` | «Conocé la propuesta educativa del jardín.» |
| Salas | `#salas` | «Descubrí los espacios para jugar y aprender.» |
| Galería | `#galeria` | «Explorá una muestra ilustrada de las actividades.» con una ilustración local |

### Cabecera y navegación

**AC2 y AC3** — La cabecera `sticky` se compacta al superar los 20 px. Un `IntersectionObserver` independiente observa `.sky-scene`. Mientras el cielo siga visible, se desenfoca el contenido detrás de la barra compacta y se añade en escritorio un tono celeste al 62 % para preservar el contraste de los enlaces. Al salir del cielo aparece blanco al 72 % con sombra suave. Se mantiene la opacidad de los controles. El sello circular enlaza al inicio con nombre accesible. El acceso a la consulta queda únicamente en la portada.

Los enlaces nativos actualizan la URL. Reservar la altura de la cabecera con `scroll-margin-top` y permitir enfocar los títulos de destino con `tabIndex={-1}`. Sincronizar la sección activa al cargar, cambiar el fragmento, usar el historial o desplazarse. Con `IntersectionObserver`, priorizar el destino explícito mientras esté visible. Si varios títulos comparten posición y no hay selección visible, elegir el primero en orden de lectura. Al volver arriba, marcar Inicio.

**AC4 y AC8** — En celular, mostrar sello y botón de menú Lucide con nombre accesible, `aria-expanded` y `aria-controls`. Desplegar la navegación debajo de la cabecera. Tab recorre los enlaces. Escape cierra y devuelve el foco al botón. Al elegir un enlace, cerrar y enfocar el destino. Al pulsar fuera, respetar el foco del control elegido. Cerrar al pasar a escritorio y conservar un foco visible si estaba dentro del menú.

### Consulta de vacantes

**AC6 y AC8** — El botón de la portada abre una única instancia de `VacancyDialog` mediante `showModal()`. Cerrar antes el menú móvil si está abierto. El diálogo lleva título accesible, explicación de que la consulta no se envía, campo editable con etiqueta y el siguiente mensaje inicial.

> Hola, quisiera consultar por la disponibilidad de vacantes en el Jardín Maternal Ángel de la Guarda. ¡Muchas gracias!

Enfocar el campo al abrir. Conservar Tab y Mayús+Tab dentro del diálogo. Deshabilitar «Copiar mensaje» cuando el texto solo contenga espacios o esté vacío. Llamar a `navigator.clipboard.writeText` únicamente al pulsar el botón. Anunciar «Mensaje copiado» tras una copia exitosa y limpiar el aviso al editar. Si la API falta o falla, conservar y seleccionar el texto editable, con instrucciones de copia manual por teclado o pulsación prolongada. Comunicar el resultado mediante `role="status"`.

Escape y «Cerrar» descartan los cambios locales y devuelven el foco al botón que abrió el diálogo. Al reabrir, mostrar el mensaje inicial.

## Componentes e interfaces

| Pieza | Responsabilidad |
| --- | --- |
| `src/app/page.tsx` | Componer la raíz en servidor con `getHomeContent()`, el tema `.garden` y la estructura semántica. |
| `SiteHeader`, `GardenLogo`, `useNavigation` | Compartir destinos, estado activo y acceso a la consulta. El sello reutiliza el angelito y muestra el nombre completo como texto accesible. |
| `GardenScene` | Extraer la escena y los estilos comunes de `src/app/diseno/page.tsx` y `preview.css`. La guía inserta su cabecera en la escena. En la raíz la cabecera queda fuera de la escena para seguir visible sobre los adelantos. Cada página aporta su propia acción. |
| `SectionPreviews`, `PreviewArt` | Reutilizar `Container` y `SectionHeading` para los adelantos con identificadores estables. |
| `VacancyDialog`, `VacancyButton`, `VacancyDraft` | Compartir el diálogo y recordar el disparador. Reutilizar `Button` para acciones y `ButtonLink` cuando corresponda navegar. |

**AC5 y AC9** — Compartir `AngelIllustration`, `StarDecoration`, `CloudFrame` y `CloudDivider` con la guía. Conservar el vuelo de 10 px en 5 s y el halo del angelito, los destellos independientes y la deriva de nubes en 22 y 29 s. Usar CSS para los ciclos y Motion para transiciones de menú y diálogo. Aplicar `prefers-reduced-motion` también al desplazamiento. Ocultar adornos a lectores de pantalla y conservar el texto alternativo de la pesca. Mantener la condición de desarrollo y los ejemplos locales propios de `/diseno`.

## Datos y permisos

**AC1 y AC6** — Una función local devuelve contenido tipado de ejemplo separado de la presentación. Limitar el código cliente a la interacción. Usar las ilustraciones locales `angel.webp` y `fishing.webp` de 002. Excluir referencias privadas, fotos de menores y datos de contacto sin confirmar según las [pautas de privacidad](../../docs/SECURITY.md).

Cualquier visitante puede editar su borrador en memoria. Solo la acción explícita de copiar escribe en el portapapeles del dispositivo. No solicitar datos personales ni usar almacenamiento local, peticiones de envío, cuentas o cambios de esquema.

## Decisiones y pruebas

**AC10 y AC11** — Los fragmentos permiten compartir destinos que las próximas entregas ampliarán en la misma página. La consulta local permite revisar el recorrido hasta disponer del canal de 008. Probar especialmente los destinos alineados, el foco tras cerrar, la copia denegada y la separación de la guía en producción. Seguir la [matriz de verificación](verification.md) y presentar ambas vistas a Roque. Para revertir, restaurar la raíz y la escena de 002 desde Git. No hay datos persistentes que migrar.
