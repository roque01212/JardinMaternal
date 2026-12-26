# 001 · Verificación

Pruebas del 23 de diciembre de 2026 en Windows x64 (10.0.26300), Node.js 24.19.0 y npm 11.17.0. Se usó `npm.cmd` porque PowerShell bloquea `npm.ps1`. Se verificó una copia local limpia sin referencias privadas. El código, la configuración, el archivo de bloqueo y el README coincidieron con los del proyecto.

| Criterio | Prueba | Resultado observado | Estado |
| --- | --- | --- | --- |
| AC1 | `npm ci` | 195 paquetes instalados. SHA-256 de `package-lock.json` idéntico antes y después. npm informó cero vulnerabilidades. | Cumplido |
| AC2 | `npm run dev` y abrir `/` | HTTP 200, idioma `es-AR`, título y único H1 con el nombre completo. Estilos aplicados, sin errores de consola ni solicitudes HTTP externas. | Cumplido |
| AC3 | `npm run typecheck`, `npm run lint` y `npm run build` | Los tres comandos terminaron con código 0. Next.js generó la página estática y el icono. | Cumplido |
| AC4 | `git status --porcelain` y `git check-ignore -v .env.local prejardin.jpg propuestas/a-infantil-moderno.png` | Sin cambios en la copia tras las pruebas. Las tres rutas quedaron excluidas por las líneas 23, 6 y 2 de `.gitignore`. | Cumplido |
| AC5 | Seguir el [README](../../README.md) desde la instalación hasta `npm start` | Desarrollo y producción local respondieron en `http://127.0.0.1:3000/`. El README señala 002 como próxima entrega. | Cumplido |

## Compatibilidad

- Next.js 16.5.3 requiere Node.js ≥20.9 y admite React y React DOM 19. React DOM 19.3.1 requiere React ^19.3.1.
- `@tailwindcss/postcss` 4.3.5 admite PostCSS ^8.5.25. Se instaló 8.5.35.
- `typescript-eslint` 8.77.0 admite ESLint 10 y TypeScript ≥4.8.4 y <6.1.0. Se instaló TypeScript 6.0.3.
- Los complementos de React, importaciones y accesibilidad de `eslint-config-next` 16.5.3 excluían ESLint 10. npm marcaba ESLint 9.39.5 como fuera de soporte. Se aprobó la [integración directa del complemento de Next.js](https://nextjs.org/docs/app/api-reference/config/eslint) con ESLint 10, TypeScript y React Hooks.
- `npm ls --depth=0` tras `npm ci` confirmó las 14 versiones [autorizadas](spec.md) en ambos entornos. La instalación reproducible eliminó dos paquetes opcionales sobrantes de la instalación inicial.

## Navegador y regresión de AC2

En Chrome 159, con un perfil temporal nuevo, abrir la raíz y comprobar que no hay errores de consola ni respuestas HTTP fallidas. La primera prueba falló por un 404 en `/favicon.ico`. Se añadió `src/app/icon.svg` y se repitió la prueba sin errores en desarrollo y producción local.

Se revisaron capturas a 1440 × 900, 390 × 844 y 320 × 568 con emulación de pantalla. El nombre se leyó completo, sin desplazamiento horizontal. El texto principal midió 60 px en escritorio y 36 px en celular. La página no tiene controles interactivos. Tab solo alcanzó el indicador de Next.js en desarrollo. En producción no hubo elementos de la aplicación que recibieran foco.

## Regresión de AC4

En una copia limpia, ejecutar `npm run dev`, abrir la raíz y detener el servidor. Ejecutar en PowerShell antes y después de cambiar la configuración de Next.js.

```powershell
git diff --exit-code -- AGENTS.md
if ($LASTEXITCODE -ne 0) { throw 'AC4: next dev modificó AGENTS.md' }
if (git status --porcelain) { throw 'AC4: el árbol de trabajo cambió' }
```

El primer arranque de Next.js 16.5.3 añadió dos bloques de instrucciones a `AGENTS.md` en la copia temporal. La prueba falló con código 1. Se desactivaron `agentRules` y `experimental.agentUpgrade` para evitar la escritura automática. Al repetir la prueba, Git confirmó que el árbol permaneció limpio.

## Cierre

Los cinco criterios quedaron verificados. Roque aprobó visualmente la página inicial el 26 de diciembre de 2026.
