# 001 · Configuración inicial del proyecto

**Estado** — Especificada. Falta confirmar la tecnología y autorizar las dependencias.

## Objetivo

Como responsable técnico quiero poder instalar, ejecutar y comprobar una base de desarrollo reproducible desde una copia limpia del repositorio.

## Alcance

Incluye la estructura inicial, configuración de TypeScript, estilos base, comandos de desarrollo y validación, archivo de bloqueo de dependencias e instrucciones para trabajar localmente. Git ya se inicializó en 000.

Se excluyen el diseño final, datos reales, autenticación, conexión a Supabase, despliegue y creación de un remoto. Confirmar la [propuesta técnica](../../docs/decisions/001-stack.md) antes de ejecutar.

## Criterios de aceptación

| ID | Resultado verificable |
| --- | --- |
| AC1 | En una copia limpia con las versiones documentadas de Node.js y npm se instalan las dependencias desde el archivo de bloqueo sin modificarlo. |
| AC2 | El servidor local responde en la raíz con el nombre del jardín y carga el estilo base sin secretos ni servicios externos. |
| AC3 | Las comprobaciones de tipos, lint y compilación de producción finalizan sin errores. |
| AC4 | La instalación y las pruebas mantienen limpio el árbol de trabajo de la copia y las referencias privadas quedan fuera de Git. |
| AC5 | El README permite repetir el proceso y señala la próxima entrega. |

Ver [diseño](design.md), [tareas](tasks.md) y [verificación](verification.md).
