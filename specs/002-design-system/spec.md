# 002 · Sistema de diseño

**Estado** — Implementación verificada el 24 de diciembre de 2026. Pendiente de revisión visual de Roque.

## Objetivo

Como responsable del sitio quiero revisar una muestra de la identidad del jardín y reutilizar sus componentes en las páginas para familias.

## Alcance

- Propuesta B, Mundo de fantasía. Muestra en `/diseno` solo en desarrollo, con tipografía, paleta, botones, iconos, movimiento, angelito y pesca ilustrada.
- Ampliación de AC6. Probar flotación y titileo continuos con dos capas de nubes lentas. Permitir pausar el conjunto y comparar la escena con las nubes quietas.
- Se conserva la raíz de 001. Quedan fuera navegación, portada definitiva, contacto real, fotos privadas y publicación.
- La dirección B está elegida. Revisar con Roque la raíz de 001 y la muestra antes de avanzar a 003.

## Tecnologías y dependencias

### Tecnologías existentes que se reutilizarán

Next.js 16.5.3, React 19.3.1, TypeScript 6.0.3, Tailwind CSS 4.3.5 y ESLint 10 sobre Node.js 24.19.0 y npm 11.17.0.

### Nuevas dependencias necesarias y justificación

| Paquete de ejecución | Necesidad |
| --- | --- |
| `lucide-react` 1.96.0 | Iconos de acciones con trazos uniformes (AC2). |
| `motion` 15.0.3 | Entrada y repetición del movimiento con preferencia de accesibilidad (AC6). |
| `@fontsource-variable/fredoka` 5.3.1 | Tipografía local de títulos (AC1). |
| `@fontsource-variable/nunito-sans` 5.3.1 | Lectura y botones locales (AC1). |

### Instalación y configuración

Se solicitó autorización conjunta y se ejecutó la instalación aprobada con versiones exactas. Se conservó el archivo de bloqueo y se cargan solo los subconjuntos latinos. La ampliación de movimiento reutiliza React, Lucide y animaciones CSS sin paquetes ni servicios nuevos.

### Verificación de compatibilidad

Confirmar pares React y React DOM, revisar el árbol de npm y repetir instalación limpia, tipos, lint y compilación. Anotar las pruebas en [verificación](verification.md).

## Criterios de aceptación

| ID | Acción | Resultado observable |
| --- | --- | --- |
| AC1 | Comparar la muestra con la guía | Colores, fuentes, tamaños y espaciados reutilizables. |
| AC2 | Usar botones y enlaces | Estados normal, puntero, foco, pulsación y deshabilitado cuando aplica. La consulta solo confirma localmente. |
| AC3 | Abrir la ruta en desarrollo y producción | Escena B original en desarrollo, 404 en producción y raíz intacta. |
| AC4 | Revisar a 320, 390, 768 y 1440 px | Sin desborde ni superposición de contenido. |
| AC5 | Recorrer con teclado y medir controles | Foco visible, contraste de texto normal ≥4,5 a 1 y acciones ≥44 px. |
| AC6 | Observar la escena, alternar las nubes, pausar y reanudar con teclado y activar movimiento reducido | Ángel y estrellas se mueven con suavidad. Las nubes se pueden detener por separado. La pausa conserva la posición y la preferencia reducida evita la animación. Texto y pesca permanecen fijos. |
| AC7 | Ejecutar pruebas en copia limpia | Instalación, tipos, lint y compilación correctos. |
| AC8 | Presentar la muestra a Roque | Registrar su respuesta antes de iniciar 003. |

Ver [diseño](design.md) y [tareas](tasks.md).
