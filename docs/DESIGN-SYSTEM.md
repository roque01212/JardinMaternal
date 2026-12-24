# Guía visual · Mundo de fantasía

## Referencias locales

Las maquetas son imágenes conceptuales de 1536 × 1024 px. Se recrearon elementos de la escena mediante IA. Para el sitio se utilizarán originales autorizados. Estos archivos están excluidos de Git.

| Archivo | Qué aporta |
| --- | --- |
| `prejardin.jpg` | Sello circular con un ángel y un niño. Dice «Pre Jardín». Confirmar la versión «Jardín Maternal» antes de publicar. |
| `Captura de pantalla 2026-12-23 121710.png` | Juego de pesca. Pedir el original sin controles del carrusel. |
| `Captura de pantalla 2026-12-23 121802.png` | Referencia cromática del flyer. |
| `propuestas/a-infantil-moderno.png` | Texto a la izquierda, foto orgánica a la derecha, hilo de pesca y ondas. |
| `propuestas/b-mundo-de-fantasia.png` | Angelito ilustrado, nubes, estrellas y texto central. |
| `propuestas/c-educativo-boutique.png` | Composición editorial y fotografía panorámica. |

## Paleta de 002

| Color | Valor aproximado | Uso |
| --- | --- | --- |
| Azul Francia | `#064BA8` | Titulares y acciones principales |
| Turquesa | `#009BB3` | Formas y acentos |
| Turquesa oscuro | `#007283` | Subtítulos sobre blanco e iconos |
| Azul profundo | `#17365D` | Texto |
| Celeste claro | `#EFFBFF` | Fondo secundario |
| Blanco | `#FFFFFF` | Fondo principal |
| Amarillo pastel | `#FFD966` | Detalles ilustrados |

## Dirección elegida para 002

Roque eligió B con el angelito protagonista, cielo celeste, estrellas y nubes. La [muestra de desarrollo](http://127.0.0.1:3000/diseno) usa dos ilustraciones originales generadas para 002, con un juego de pesca en papel dentro de un marco de nube. La revisión visual de la implementación sigue pendiente.

Usar los componentes de `src/components/garden`, importar `theme.css` y aplicar la clase `garden` al contenedor raíz. Las variables se limitan a ese ámbito. El ancho máximo es de 1280 px. Los títulos usan Fredoka de 40 a 80 px en peso 700, las secciones de 32 a 52 px en 600 y los subtítulos de 24 a 32 px en 500. Nunito Sans cubre lectura de 16 a 20 px en 400 y acciones de 16 a 18 px en 800.

Reservar el amarillo y el turquesa claro para acentos. Usar `Button` para acciones y `ButtonLink` para destinos. Las transiciones duran 180 ms. La demostración manual del vuelo dura 650 ms.

En la escena de prueba el ángel flota 10 px en ciclos de 5 s con una inclinación de ±2°. La estrella junto a su mano tiene un resplandor suave y las otras cuatro titilan a ritmos distintos. Las dos capas inferiores de nubes se desplazan lateralmente en ciclos de 22 y 29 s. El texto y el marco del juego de pesca quedan fijos.

El interruptor «Nubes» permite comparar el resultado con y sin desplazamiento. La pausa detiene la escena completa y conserva la elección de nubes al reanudar. Los ajustes duran hasta recargar. Con movimiento reducido la escena queda quieta y se ocultan sus controles.

En escritorio y celular comprobar la legibilidad, el contraste, el foco de teclado y el recorte de fotos. Priorizar el nombre del jardín y «Consultar vacantes». Respetar la preferencia de movimiento reducido.
