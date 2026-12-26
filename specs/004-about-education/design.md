# 004 · Diseño técnico

Propuesta para los [criterios de 004](spec.md#criterios-de-aceptación). Roque eligió combinar cercanía, identidad institucional y propuesta pedagógica (D) con fotografía e ilustraciones (C). Los textos y motivos gráficos son provisionales.

## Flujo

Desde la portada, desplazarse o elegir «Nosotros» lleva a la presentación. Siguen «¿Por qué elegirnos?», Salas y Galería. Mantener «Consultar vacantes» en la portada (AC1 a AC4).

### Textos e ilustraciones de ejemplo

Mostrar «Contenido de ejemplo» junto a la presentación. Usar una imagen ilustrativa de una sala sin personas en un marco orgánico hasta contar con una fotografía autorizada del jardín. Identificarla como ejemplo y describir su contenido en el texto alternativo.

> En Jardín Maternal Ángel de la Guarda creemos que los primeros años son el comienzo de grandes descubrimientos.
>
> Somos un espacio pensado para acompañar a cada niño y niña en su crecimiento, respetando sus tiempos, su individualidad y sus emociones.
>
> Trabajamos junto a las familias para construir un entorno de confianza, donde aprender, jugar y crecer sea una experiencia llena de alegría.

| Pilar | Ejemplo | Ilustración propuesta |
| --- | --- | --- |
| Crecer con cariño | Acompañamos la adaptación respetando los tiempos de cada chico. | Dos manos que sostienen un corazón |
| Aprender jugando | Exploramos colores, sonidos, texturas y movimiento a través del juego. | Dos peces de colores |
| Creatividad y expresión | Pintamos, cantamos y exploramos distintas formas de movernos. | Taza con tres pinceles |
| Autonomía y desarrollo | Acompañamos pequeños logros como elegir un juego o guardar los materiales. | Brote en una maceta |
| Familia y jardín | Compartimos los pequeños descubrimientos de cada día con las familias. | Cuaderno abierto con un dibujo |
| Cuidado y bienestar | Alternamos momentos de juego y descanso según las necesidades de cada chico. | Luna sobre una nube |

## Componentes e interfaces

- **Composición (AC1, AC2, AC6)** — Se usa Container con encabezados nativos y las clases de 002. Se propone texto a la izquierda y fotografía a la derecha desde 1024 px, con los seis pilares en dos filas de tres debajo. En anchos menores apilar la presentación con el texto primero y mostrar los pilares en dos columnas desde 768 px y una en celular. Mantener los dos adelantos en un grupo separado.
- **Fondo (AC6, AC7)** — Roque eligió la transición del cielo al suelo (D). Continuar las nubes del borde inferior de la portada hacia un fondo claro para la presentación y los seis pilares. Cerrar Nosotros con pequeñas colinas verdes antes de los adelantos. Se propone reservar una franja decorativa estática al pie, fuera del área de lectura, que siga al último pilar incluso con contenido parcial.
- **Identidad (AC6, AC7)** — Seguir [Mundo de fantasía](../../docs/DESIGN-SYSTEM.md). Fredoka para títulos, Nunito Sans para lectura. Usar azul Francia para títulos, azul profundo para texto, blanco y celeste claro de fondo. Las ilustraciones decorativas llevan texto alternativo vacío.
- **Ilustraciones de los seis pilares (AC2)** — Roque eligió la opción B. Cada objeto debe parecer un pequeño juguete de plastilina, con formas redondeadas, volumen y sombras suaves. Mantener la paleta de la portada, la escala relativa y la dirección de la luz en los seis motivos. Se usaron seis WebP locales transparentes y una sala generada como ejemplo. La directora deberá validar el contenido y sustituir la sala por una foto autorizada antes de publicar.
- **Presentación de los pilares (AC2, AC5, AC6)** — Roque eligió la opción C. Colocar una pequeña forma orgánica de color pastel detrás de cada ilustración. Situar el título y la descripción debajo, sobre el fondo claro de la sección. Si falta la ilustración, omitir también su forma decorativa.
- **Animaciones combinadas (AC2, AC7)** — Roque eligió la opción D. Se propone usar Motion para que cada ilustración aparezca suavemente una vez por carga al entrar en pantalla. Al pasar el cursor se eleva levemente y vuelve a su posición. Al tocarla se eleva durante la pulsación. La foto y los textos permanecen quietos. El efecto es decorativo, sin enlaces, paradas de teclado ni bloqueo del desplazamiento táctil. Con movimiento reducido, incluso si se activa durante la animación, mostrar los seis motivos en su posición final sin efectos.
- **Semántica (AC1, AC7)** — Conservar el único H1 de portada. Usar H2 para Nosotros, H3 para «¿Por qué elegirnos?» y H4 para los pilares. Dar a Salas y Galería títulos de segundo nivel. Mantener el destino enfocable en cada título y compensar la altura de la cabecera.
- **Navegación (AC3, AC4)** — Separar los destinos del menú de la lista de adelantos. Conservar los cuatro identificadores actuales. Seguir la extensión de Nosotros bajo la cabecera en vez de observar solo la visibilidad de su título. Al alcanzar los adelantos, priorizar el fragmento seleccionado entre los visibles y, sin selección, el primero en orden de lectura. Comprobar también el final de página cuando el desplazamiento queda limitado. Mantener un único aria-current y el foco al navegar por fragmento.

## Datos y permisos

Extender getHomeContent y su tipo HomeContent con un bloque about que contenga título, párrafos de presentación, imagen opcional con texto alternativo y lista de pilares con identificador, título, descripción y referencia de ilustración. Conservar en previews solo Salas y Galería. Separar los motivos de los seis pilares de las ilustraciones de los adelantos (AC1 a AC5).

- Sin imagen principal o ilustración de un pilar, dejar que el texto ocupe el espacio disponible.
- Omitir párrafos vacíos y pilares sin título o descripción. Redistribuir los restantes. Si no queda ninguno, ocultar «¿Por qué elegirnos?».
- Si faltan presentación y pilares, conservar «Nosotros» con el mensaje «Pronto vamos a compartir nuestra propuesta educativa.» y sin adornos vacíos.

Lectura pública de datos locales ficticios. Sin escrituras, cambios de esquema ni permisos nuevos. Seguir las [pautas de privacidad](../../docs/SECURITY.md).

## Decisiones y pruebas

Reemplazar el adelanto evita duplicar la presentación y el identificador de Nosotros. Los ejemplos ilustrados permiten evaluar la propuesta sin fotos privadas. Revisar [pruebas y aprobación](verification.md) antes de cerrar (AC1 a AC9). No hay datos persistentes que revertir.
