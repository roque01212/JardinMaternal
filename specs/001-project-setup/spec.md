# 001 · Configuración inicial del proyecto

**Estado** — Completada y verificada el 23 de diciembre de 2026.

## Objetivo

Como responsable técnico quiero poder instalar, ejecutar y comprobar una base de desarrollo reproducible desde una copia limpia del repositorio.

## Alcance

Incluye la estructura inicial, configuración de TypeScript, estilos base, comandos de desarrollo y validación, archivo de bloqueo de dependencias e instrucciones para trabajar localmente. Git ya se inicializó en 000.

Se excluyen el diseño final, datos reales, autenticación, conexión a Supabase, despliegue y creación de un remoto. La [decisión técnica](../../docs/decisions/001-stack.md) reserva los iconos y las animaciones para 002 y el panel y los servicios para la etapa 2.

## Tecnologías y dependencias

### Tecnologías existentes que se reutilizarán

Git local y Markdown para SDD. Node.js 24.19.0 y npm 11.17.0 disponibles en Windows x64.

### Nuevas dependencias necesarias

La entrega incluye tres dependencias de ejecución y once de desarrollo. La [revisión de compatibilidad](verification.md) explica la elección de los complementos de ESLint 10.

### Justificación de cada dependencia

| Paquetes | Necesidad |
| --- | --- |
| `next` 16.5.3, `react` y `react-dom` 19.3.1 | App Router, componentes y renderizado de la página raíz (AC2). |
| `typescript` 6.0.3, `@types/node` 24.19.5, `@types/react` 19.3.4 y `@types/react-dom` 19.3.0 | Comprobar el tipado del entorno y la interfaz (AC3). |
| `tailwindcss` y `@tailwindcss/postcss` 4.3.5, `postcss` 8.5.35 | Procesar los estilos base durante la compilación (AC2 y AC3). |
| `eslint` 10.17.0, `@next/eslint-plugin-next` 16.5.3, `typescript-eslint` 8.77.0 y `eslint-plugin-react-hooks` 7.1.1 | Analizar Next.js, TypeScript y el uso de hooks (AC3). |

### Instalación y configuración

Roque autorizó los 14 paquetes de la tabla y sus dependencias, incluida la configuración directa de ESLint 10. Las versiones están fijadas en `package.json`. npm generó `package-lock.json` y las herramientas se configuraron según el [diseño](design.md).

### Verificación de compatibilidad

Se comprobaron los requisitos de Node.js y React, los complementos de estilos y lint y la instalación limpia. La [verificación](verification.md) detalla los resultados de AC1 a AC5.

## Criterios de aceptación

| ID | Resultado verificable |
| --- | --- |
| AC1 | En una copia limpia con las versiones documentadas de Node.js y npm se instalan las dependencias desde el archivo de bloqueo sin modificarlo. |
| AC2 | El servidor local responde en la raíz con el nombre del jardín y carga el estilo base sin secretos ni servicios externos. |
| AC3 | Las comprobaciones de tipos, lint y compilación de producción finalizan sin errores. |
| AC4 | La instalación y las pruebas mantienen limpio el árbol de trabajo de la copia y las referencias privadas quedan fuera de Git. |
| AC5 | El README permite repetir el proceso y señala la próxima entrega. |

Ver [diseño](design.md), [tareas](tasks.md) y [verificación](verification.md).
