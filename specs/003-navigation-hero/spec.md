# 003 · Navegación y portada

**Estado** — Objetivo, alcance, diseño y criterios aprobados por Roque el 26 de diciembre de 2026. Implementada en la etapa 1. AC1 a AC10 verificados. AC11 aprobado por Roque el 26 de diciembre de 2026. Entrega completada.

## Objetivo

Como familiar que visita el sitio, quiero identificar el jardín, explorar sus secciones y preparar una consulta sobre vacantes desde el celular o la computadora.

## Alcance

- **Incluido** — Portada en `/` basada en «Mundo de fantasía» de [002](../002-design-system/spec.md), cabecera fija al desplazarse, menú desplegable en pantallas chicas y navegación dentro de la página.
- **Contenido provisional** — Sello circular con el angelito y nombre completo «Jardín Maternal Ángel de la Guarda». Bajo «¿Por qué elegirnos?» habrá tres adelantos de ejemplo para Nosotros, Salas y Galería, con ilustraciones y sin datos institucionales sin confirmar.
- **Consulta local** — «Consultar vacantes» abre el mismo diálogo para editar y copiar un mensaje. El sitio no envía la consulta.
- **Fuera de esta entrega** — Secciones completas de 004 a 008, rutas adicionales, WhatsApp, formularios de inscripción, fotos privadas, administración, autenticación, Supabase y publicación.
- **Decisiones pendientes** — La identidad y los textos definitivos se confirmarán con el jardín antes de publicar.

## Tecnologías y dependencias

### Tecnologías existentes que se reutilizarán

Según la [arquitectura](../../docs/ARCHITECTURE.md) y la [hoja de ruta](../../docs/ROADMAP.md), se mantiene Next.js con App Router, React, TypeScript, Tailwind CSS y ESLint. Se reutilizan los componentes, estilos CSS, iconos de Lucide React, Motion y fuentes locales Fredoka y Nunito Sans del [sistema de diseño](../../docs/DESIGN-SYSTEM.md).

### Nuevas dependencias necesarias

Ninguna, tampoco de desarrollo. No se requieren servicios externos.

### Justificación de cada dependencia

Los enlaces con fragmentos cubren la navegación. El navegador proporciona observación de secciones, diálogo modal y acceso al portapapeles. La copia manual cubre la falta de acceso. CSS y Motion ya permiten implementar el movimiento previsto.

### Instalación y configuración

Se conserva la configuración de 002, sin cambios de paquetes, archivo de bloqueo ni variables de entorno. Si surge una dependencia nueva, se consultará con Roque antes de instalarla.

### Verificación de compatibilidad

Contrastar las versiones declaradas, bloqueadas e instaladas. Tras implementar, validar una copia limpia, los controles estáticos, la compilación y ambas rutas en desarrollo y producción. Registrar evidencia en [verificación](verification.md).

## Criterios de aceptación

| ID | Situación inicial | Acción | Resultado observable |
| --- | --- | --- | --- |
| AC1 | Familia en la raíz | Abrir `/` | Se ven el sello, un único H1 «Jardín Maternal Ángel de la Guarda», «Crecer, jugar y descubrir juntos cada día.», «Consultar vacantes», el angelito y la pesca de papel. |
| AC2 | Portada en escritorio y celular | Desplazarse por el cielo, cruzar su borde inferior y volver | La cabecera se compacta al bajar y conserva el cielo mientras siga visible. Solo fuera del cielo lleva un fondo blanco translúcido. Un único enlace activo lleva fondo azul redondeado y `aria-current="location"`. |
| AC3 | Inicio y tres adelantos visibles en la página | Usar el sello, los cuatro enlaces, una URL con fragmento y el historial | El sello vuelve a Inicio. Cada enlace lleva al título correspondiente sin que lo tape la cabecera. El destino elegido sigue activo cuando varios adelantos comparten fila. |
| AC4 | Pantalla chica | Abrir el menú y cerrarlo por selección, Escape o pulsación exterior | El sello y el botón de menú quedan accesibles. El desplegable comunica su estado, se maneja con teclado y al cerrar no deja el foco oculto. |
| AC5 | Portada con movimiento normal y reducido | Observar los ciclos y cambiar la preferencia del sistema | Angelito, estrellas y nubes se animan suavemente en bucle sin controles manuales. Texto, botón y pesca permanecen quietos. Con movimiento reducido se detienen las animaciones decorativas y las transiciones de movimiento. |
| AC6 | Consulta desde el botón de la portada | Editar, copiar con y sin permiso y cerrar | El diálogo presenta el [mensaje acordado](design.md#consulta-de-vacantes), confirma la copia del texto actual o permite copiarlo manualmente. No envía ni guarda datos. Devuelve el foco al botón de origen. |
| AC7 | Anchos de 320, 390, 768, 1024 y 1440 px | Revisar portada, adelantos, menú y diálogo | No hay recortes, superposiciones ni desplazamiento horizontal. En celular el texto y la acción preceden a la pesca y los adelantos se apilan. |
| AC8 | Navegación sin mouse | Recorrer con teclado e inspeccionar legibilidad y tamaños | Foco visible y orden lógico, diálogo con foco contenido, controles de al menos 44 × 44 px, contraste del texto normal de al menos 4,5 a 1 y respeto por movimiento reducido. |
| AC9 | Aplicación en desarrollo y producción | Abrir `/diseno` en ambos entornos | La guía conserva sus ejemplos y aviso local en desarrollo. En producción responde 404. |
| AC10 | Copia limpia con las versiones registradas | Instalar desde el bloqueo, comprobar tipos, lint, compilación y arranque | Los comandos terminan correctamente, la raíz funciona en producción y los manifiestos permanecen intactos. |
| AC11 | Criterios técnicos verificados | Presentar la portada en escritorio y celular a Roque | La revisión visual queda registrada y se requiere aprobación explícita antes de pasar a 004. |

Continuar con el [diseño](design.md), las [tareas](tasks.md) y la [verificación](verification.md).
