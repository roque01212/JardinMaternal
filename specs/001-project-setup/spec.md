# 001 · Configuración inicial del proyecto

**Estado** — Especificada. Pendiente de autorizar la instalación de paquetes.

## Objetivo

Como responsable técnico quiero poder instalar, ejecutar y comprobar una base de desarrollo reproducible desde una copia limpia del repositorio.

## Alcance

Incluye la estructura inicial, configuración de TypeScript, estilos base, comandos de desarrollo y validación, archivo de bloqueo de dependencias e instrucciones para trabajar localmente. Git ya se inicializó en 000.

Se excluyen el diseño final, datos reales, autenticación, conexión a Supabase, despliegue y creación de un remoto. La [decisión técnica](../../docs/decisions/001-stack.md) reserva los iconos y las animaciones para 002 y el panel y los servicios para la etapa 2.

## Tecnologías y dependencias

### Tecnologías existentes que se reutilizarán

Git local y Markdown para SDD. Comprobar las versiones disponibles de Node.js y npm antes de preparar la instalación.

### Nuevas dependencias necesarias

Base prevista para ejecución con `next`, `react` y `react-dom`. Para desarrollo se prevén `typescript`, `@types/node`, `@types/react`, `@types/react-dom`, `tailwindcss`, `@tailwindcss/postcss`, `postcss`, `eslint` y `eslint-config-next`. Validar la lista según las versiones elegidas y presentarla al usuario antes de instalar.

### Justificación de cada dependencia

| Paquetes | Necesidad |
| --- | --- |
| `next`, `react`, `react-dom` | App Router, componentes y renderizado de la página raíz (AC2). |
| `typescript`, `@types/node`, `@types/react`, `@types/react-dom` | Comprobar el tipado del entorno y la interfaz (AC3). |
| `tailwindcss`, `@tailwindcss/postcss`, `postcss` | Procesar los estilos base durante la compilación (AC2 y AC3). |
| `eslint`, `eslint-config-next` | Analizar el código con reglas para Next.js (AC3). |

### Instalación y configuración

Autorización pendiente. Tras obtenerla, usar npm para incorporar únicamente los paquetes aprobados, generar `package-lock.json` y configurar las herramientas según el [diseño](design.md).

### Verificación de compatibilidad

Contrastar los requisitos de Node.js, las versiones de React admitidas por Next.js y la compatibilidad de los complementos de estilos y lint. Probar instalación limpia, tipos, lint y compilación según la [verificación](verification.md).

## Criterios de aceptación

| ID | Resultado verificable |
| --- | --- |
| AC1 | En una copia limpia con las versiones documentadas de Node.js y npm se instalan las dependencias desde el archivo de bloqueo sin modificarlo. |
| AC2 | El servidor local responde en la raíz con el nombre del jardín y carga el estilo base sin secretos ni servicios externos. |
| AC3 | Las comprobaciones de tipos, lint y compilación de producción finalizan sin errores. |
| AC4 | La instalación y las pruebas mantienen limpio el árbol de trabajo de la copia y las referencias privadas quedan fuera de Git. |
| AC5 | El README permite repetir el proceso y señala la próxima entrega. |

Ver [diseño](design.md), [tareas](tasks.md) y [verificación](verification.md).
