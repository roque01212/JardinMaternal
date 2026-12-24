# 002 · Verificación

24 de diciembre de 2026. Windows x64, Node.js 24.19.0, npm 11.17.0 y Chrome 159. Pruebas sobre los [criterios de 002](spec.md).

| Criterio | Prueba | Resultado |
| --- | --- | --- |
| AC1 | Inspeccionar las fuentes cargadas y comparar las muestras con los códigos de color | Fredoka y Nunito Sans locales. Los siete colores coinciden. |
| AC2 | Usar puntero, Tab y Enter sobre los controles | El botón se oscurece al pasar el puntero y baja 3 px al pulsar. Enter abre y cierra la confirmación. El botón deshabilitado usa el atributo nativo. No hubo solicitudes HTTP externas ni errores de consola. |
| AC3 | Consultar las rutas con desarrollo y producción local | En desarrollo, ambas respondieron 200. En producción, la raíz devolvió 200 con el nombre del jardín y la muestra devolvió 404 sin el contenido de demostración. |
| AC4 | Revisar capturas y comparar el ancho del documento con el área visible | Sin desbordes a 320 × 568, 390 × 844, 768 × 1024 y 1440 × 900 en emulación. Se comprobó la carga de ambas imágenes. |
| AC5 | Inspeccionar el foco y medir áreas y contrastes | Controles visibles de al menos 44 × 44 px y contorno de 3 px. Sobre blanco, azul Francia 8,14 a 1, azul profundo 12,19 a 1 y turquesa oscuro 5,62 a 1. El botón deshabilitado alcanza 5,74 a 1. |
| AC6 | Alternar nubes, pausar, reanudar y activar la preferencia reducida | Se comprobó que el interruptor detiene solo las dos nubes y que la pausa general conserva el tiempo de los ocho ciclos. Con movimiento reducido no quedan ciclos activos y la demostración manual muestra un aviso. |
| AC7 | Ejecutar `npm ci`, `npm run typecheck`, `npm run lint` y `npm run build` en copia limpia | Código 0 en todos. Bloqueo sin cambios y árbol limpio tras comprobar el servidor de producción. |
| AC8 | Revisión de la raíz y de la muestra por Roque | Pendiente. |

## Compatibilidad

El registro npm declara compatibilidad de Lucide y Motion con React 19 y de Motion con React DOM 19. Los dos paquetes de fuentes no declaran dependencias pares.

`npm ls --depth=0` confirmó las cuatro incorporaciones de la [tabla](spec.md) sin diferencias de versión. La instalación limpia incorporó 202 paquetes. npm informó cero vulnerabilidades. Git sigue excluyendo `.env.local`, la foto de referencia y la maqueta B.

## Ampliación de AC6

Se midieron los tiempos de las animaciones en Chrome con Tab y Enter a 320, 390, 768, 841 y 1440 px. Al reanudar, el ángel continuó sin reiniciar el ciclo y se respetó la elección de nubes. Controles de al menos 44 px, sin desborde horizontal ni errores de consola. Pasaron tipos, lint y compilación. Sin cambios de paquetes.

## Revisión y cierre

Falta que Roque confirme la muestra y elija si se conserva el desplazamiento de las nubes. El control «Nubes» permite comparar las dos variantes sin recargar.
