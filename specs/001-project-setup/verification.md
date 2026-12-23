# 001 · Verificación prevista

Pendiente de implementación. Registrar fecha, sistema operativo y versiones reales de Node.js y npm. Usar una copia limpia del cambio candidato sin las referencias locales.

| Criterio | Prueba | Resultado esperado | Estado |
| --- | --- | --- | --- |
| AC1 | `npm ci` | Instalación reproducible sin cambios al archivo de bloqueo | Pendiente |
| AC2 | `npm run dev` y abrir `/` | HTTP 200, nombre correcto, estilos aplicados y sin errores de consola en escritorio y celular | Pendiente |
| AC3 | `npm run typecheck`, `npm run lint` y `npm run build` | Los tres comandos terminan con código 0 | Pendiente |
| AC4 | `git status --porcelain` y `git check-ignore -v .env.local prejardin.jpg propuestas/a-infantil-moderno.png` | Árbol limpio y tres rutas excluidas | Pendiente |
| AC5 | Repetir la puesta en marcha siguiendo solo el README | Instrucciones completas y siguiente entrega identificada | Pendiente |

## Compatibilidad

Pendiente de verificar los requisitos de los paquetes de la [especificación](spec.md). Registrar las versiones aprobadas, contrastar las dependencias directas con `package.json` y documentar cualquier conflicto detectado en la instalación limpia.

## Cierre

Anotar aquí los resultados observados y cualquier bloqueo. No usar la verificación documental de 000 como evidencia de ejecución de 001.
