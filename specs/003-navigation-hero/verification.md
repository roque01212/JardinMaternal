# 003 · Verificación

**Preparación documental** — 26 de diciembre de 2026, Windows, Node.js 24.19.0 y npm 11.17.0. Roque aprobó la especificación antes de modificar la aplicación. Se usó Chromium en modo sin interfaz con Playwright disponible en el equipo. Los tamaños de celular y tableta se emularon en el navegador.

| Criterio | Prueba o comando | Resultado esperado | Resultado observado y evidencia |
| --- | --- | --- | --- |
| AC1 | Abrir `/` y contar los H1. Comparar con el texto y las ilustraciones de la [especificación](spec.md). | Un solo H1, nombre y frase exactos, sello, angelito, pesca y acción principal. | Verificado en Chromium. Un H1, textos exactos, sello, ambas ilustraciones cargadas y botón principal visible. |
| AC2 | Desplazarse dentro del cielo, hasta 5 px antes del final, 25 px después y volver al inicio. | Barra compacta sin blanco sobre el cielo, blanco translúcido fuera de él y un solo enlace activo. | Verificado en cinco anchos en Chromium. El blanco al 72 % aparece solo fuera del cielo. La barra vuelve al estado inicial al subir. Ver pruebas de regresión. |
| AC3 | Probar sello, cuatro enlaces, recarga con `/#salas`, atrás y adelante. Alternar los tres adelantos en escritorio. | Fragmento y destino coinciden, título descubierto, foco correcto al navegar y selección estable en la fila compartida. | Verificado en escritorio y celular. Los tres títulos quedan descubiertos. Sello, enlaces, recarga, historial y selección de Salas y Galería en la misma fila funcionan. |
| AC4 | En celular abrir con Enter y Espacio. Usar Tab, Escape, enlace, pulsación exterior y cambio a escritorio. | El menú abre debajo de la cabecera y cierra en cada caso. Estado accesible sincronizado y foco visible. | Verificado con Enter, Espacio, Tab, Escape, selección, pulsación fuera y apertura de la consulta. Al pasar de 390 a 1440 px se conserva el foco en el enlace. |
| AC5 | Observar al menos 30 s y activar movimiento reducido. Revisar también menú y diálogo. | Vuelo, brillo y nubes continuos e independientes sin controles. Texto, botón y pesca quietos. Sin movimiento decorativo ni desplazamiento animado al reducirlo. | Verificado durante 30,5 s. Avanzaron los ocho ciclos. Título, acción y pesca conservaron su posición. Con movimiento reducido quedaron cero ciclos y se eliminaron los desplazamientos del menú y del diálogo. Al restaurar la preferencia volvieron los ocho. |
| AC6 | Abrir desde el botón de la portada. Vaciar, editar con texto ficticio, copiar y pegar en un campo local. Repetir con permiso denegado y API ausente. Cerrar y reabrir. Inspeccionar red y almacenamiento. | Texto inicial exacto, copia vacía desactivada, confirmación solo al copiar y selección manual si falla. Sin envío ni persistencia. Recupera foco y mensaje inicial. | Verificado desde ambos accesos. Copia y pegado del texto editado, bloqueo de blancos, aviso de éxito y reinicio al cerrar. Se simularon NotAllowedError y API ausente. En ambos casos se seleccionó todo el texto y se mostró la ayuda. Sin solicitudes ni cambios en localStorage, sessionStorage o cookies. |
| AC7 | Capturar vistas de 320, 390, 768, 1024 y 1440 px. Comparar `scrollWidth` y `clientWidth` con menú y diálogo abiertos por separado. | El ancho del documento no supera la vista. Contenido legible y sin solapamientos. Orden móvil según [diseño](design.md). | Verificado en 320 × 568, 390 × 844, 768 × 1024, 1024 × 768 y 1440 × 900. Capturas y medidas de portada, menú cuando corresponde y diálogo sin desborde horizontal. En celular se apilan los adelantos. |
| AC8 | Recorrer con Tab, Mayús+Tab, Enter, Espacio y Escape. Revisar nombres accesibles, tamaño de controles, contraste y movimiento reducido. | Foco visible y contenido dentro del diálogo hasta cerrarlo. Controles de 44 × 44 px como mínimo y contraste del texto normal de al menos 4,5 a 1. | Verificado. Orden y retorno de foco, contorno de 3 px, controles de al menos 44 × 44 px y recorrido circular en ambas direcciones en el diálogo. Ver contrastes abajo. |
| AC9 | Con `npm run dev` probar `/diseno` y sus ejemplos. Tras compilar, repetir con `npm run start`. | Guía y aviso local funcionales en desarrollo. Respuesta HTTP 404 en producción. | Verificado. En desarrollo la guía respondió 200 y mantuvo el aviso de ejemplo. En producción respondió 404. |
| AC10 | En copia limpia ejecutar `npm ci`, `npm run typecheck`, `npm run lint`, `npm run build` y `npm run start`. Consultar `/` y revisar los manifiestos. | Instalación y comprobaciones sin errores, raíz HTTP 200 en producción y manifiestos sin cambios. | Verificado en copia temporal limpia. Se instalaron 202 paquetes desde el bloqueo. Tipos, lint y compilación terminaron con código 0. La raíz respondió 200 con el servidor de producción. Ambos manifiestos conservaron sus hashes. |
| AC11 | Presentar a Roque la portada en escritorio y celular, incluida la consulta. | Registrar fecha y respuesta explícita. Resolver observaciones antes de cerrar 003 y pasar a 004. | Roque aprobó explícitamente la 003 el 26 de diciembre de 2026 después de los dos ajustes de cabecera. |

## Compatibilidad

Se contrastaron las 18 dependencias directas de producción y desarrollo de `package.json` con `package-lock.json` y los paquetes presentes en `node_modules`. Las 18 versiones coincidieron. No se instalaron paquetes ni se modificó la configuración.

| Grupo | Versiones locales comprobadas |
| --- | --- |
| Aplicación | Next.js 16.5.3, React y React DOM 19.3.1 |
| Diseño | Tailwind CSS 4.3.5, Lucide React 1.96.0, Motion 15.0.3, Fredoka y Nunito Sans variables 5.3.1 |
| Comprobaciones | TypeScript 6.0.3 y ESLint 10.17.0 |

La validación en copia limpia usó los archivos de configuración, los dos manifiestos y `src/`. Se ejecutaron `npm.cmd ci --no-audit --no-fund`, `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd run build` y `npm.cmd run start -- --port 3103`. La copia se sirvió solo en la interfaz local. No se incorporaron dependencias al proyecto.

## Pruebas de regresión

Se ejecutaron estas pruebas de navegador antes de corregir cada fallo y se repitieron con éxito después.

| Caso | Fallo reproducido | Resultado tras el ajuste |
| --- | --- | --- |
| Ajuste visual de AC2. Cruzar el final de la escena y volver en 320 × 568, 390 × 844, 768 × 360, 1024 × 410 y 1440 × 460. | Aparecía blanco opaco desde los 20 px. Fallaron 20 comprobaciones de fondo. | Pasaron las 30 comprobaciones de posición, altura, color, ancho y enlace activo. Se usaron vistas bajas para alcanzar el final del cielo sin agregar contenido. |
| Medir el fondo detrás de los enlaces sobre el título y el botón en 1024 y 1440 px. | Con desenfoque solo, el contraste mínimo fue de 1,86 a 1. | Con el tono celeste, el mínimo medido fue de 5,66 a 1. Pasaron tipos, lint, teclado del menú y retorno al inicio con movimiento reducido. Capturas locales en `test-results/navbar-sky-1440.png` y `test-results/navbar-outside-1440.png`, también con sufijo `390` para celular. |
| A 768 × 1024, cargar sin fragmento, elegir Salas y volver a Inicio | Se marcaba Nosotros al cargar y al volver porque todos los títulos eran visibles. | Se marca Inicio, Salas e Inicio en ese orden. |
| A 1440 px, enfocar el sello y pulsar Tab | Saltaba directamente a Vacantes. | El foco pasa al enlace Inicio y recorre la cabecera en orden visual. |
| En el campo del diálogo usar Mayús+Tab y después Tab | El foco salía del diálogo. | El foco pasa a Cerrar y vuelve al campo. |

En blanco, los contrastes calculados son 8,14 a 1 para azul Francia, 12,19 a 1 para azul profundo y 5,62 a 1 para turquesa oscuro. Sobre el celeste `#9BDCFF` del degradado, los azules dan 5,46 y 8,17 a 1 respectivamente. La acción deshabilitada alcanza 5,74 a 1.

Las capturas locales están fuera de Git en `test-results/`. Para revisar AC11, abrir `home1440.png`, `modal1440.png`, `home390.png`, `menu390.png` y `modal390.png`.

## Revisión y cierre

- **Revisión de los documentos** — Roque aprobó el objetivo, alcance, diseño y criterios el 26 de diciembre de 2026, antes de implementar.
- **Revisión visual de 003** — Roque pidió mantener la cabecera integrada al cielo y reducir la opacidad del blanco al salir. Ambos ajustes quedaron incluidos en la aprobación de la 003 por Roque el 26 de diciembre de 2026.

## Segundo ajuste de la cabecera

Se retiró Vacantes de la navbar a pedido de Roque. En Chromium a 1440 y 390 px se comprobó que queda un solo botón Consultar vacantes, que abre el diálogo. El menú móvil funciona y no hay desborde horizontal. Aprobado por Roque el 26 de diciembre de 2026.
