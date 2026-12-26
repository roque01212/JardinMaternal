# 004 · Verificación

**Entorno y fecha** — 26 de diciembre de 2026. Windows, Node.js 24.19.0, npm 11.17.0, Chromium con Playwright local y tamaños emulados. Ver [criterios de aceptación](spec.md#criterios-de-aceptación).

| Criterio | Prueba | Resultado esperado | Evidencia |
| --- | --- | --- | --- |
| AC1 | Abrir la raíz y bajar desde la portada | Una presentación junto a una imagen de ejemplo con marco orgánico y texto alternativo con aviso de ejemplo y un solo destino Nosotros | Presentación, marco y aviso visibles en las capturas. |
| AC2 | Comparar los seis pilares en escritorio y celular | Cada juguete de plastilina en 3D se distingue sobre una forma orgánica de color pastel. El título y la descripción quedan debajo, fuera de la forma. Los seis comparten formas redondeadas, sombras suaves y la paleta de la portada | Seis motivos visibles y columnas comprobadas en los cinco anchos. |
| AC2 y AC7 | Entrar y volver a la sección, pasar el cursor, tocar y deslizar en celular. Activar movimiento reducido antes de cargar y durante el efecto | Cada ilustración entra una vez y reacciona al cursor o al toque sin impedir el desplazamiento. Con movimiento reducido queda visible y quieta. El texto y la foto no se mueven. | Elevación con cursor medida en Chromium, toque emulado y movimiento reducido comprobado. Falta revisión táctil en equipo físico. |
| AC3 | Probar menú de escritorio y celular, carga directa con fragmento, historial y desplazamiento en ambos sentidos | Título visible al llegar y Nosotros activo durante toda la lectura | Fragmento directo y lectura hasta el tercer pilar correctos en cinco anchos. |
| AC4 | Alternar Salas y Galería en fila y apiladas, también al final de página | Destino correcto y un único enlace activo | Salas, Galería y vuelta por historial correctas en los cinco anchos. |
| AC5 | Quitar imagen principal, ilustración individual, presentación, un pilar, todos los pilares y finalmente todo el contenido | Sin forma decorativa si falta la ilustración. Distribución sin huecos y mensaje alternativo con destino accesible cuando falta todo | Renderizado aislado con datos vacíos, pilar incompleto y sin imágenes correcto. |
| AC6 | Revisar 320, 390, 768, 1024 y 1440 px | Transición continua desde las nubes al fondo claro. Las colinas quedan debajo del contenido, incluso con menos pilares. Sin recortes, superposición ni desplazamiento horizontal | Se reprodujo un ancho de 322 px en pantalla de 320. Tras ajustar el marco, los cinco anchos coinciden con la pantalla. |
| AC7 | Usar Tab, Mayús+Tab, Enter y Escape. Medir contraste y controles. Activar movimiento reducido | Foco visible, orden lógico y umbrales de AC7 cumplidos | Tab, Mayús+Tab, Enter en menú móvil y Escape comprobados. Se mantienen controles y paleta de 003. |
| AC8 | Ejecutar controles y repetir las [pruebas de 003](../003-navigation-hero/verification.md) para portada, cabecera, diálogo y guía | Controles correctos, consulta operativa y guía solo en desarrollo | Copia limpia correcta. Consulta abre y cierra. Guía 200 en desarrollo y 404 en producción. |
| AC9 | Compartir vistas de escritorio y celular con Roque | Registrar fecha y aprobación explícita o ajustes pedidos | Roque aprobó la versión actual el 26 de diciembre de 2026. |

## Compatibilidad

npm ls --depth=0 correcto. En copia limpia pasaron npm ci --offline, npm run typecheck, npm run lint y npm run build. Sin cambios de paquetes ni bloqueo. La primera compilación detectó una referencia ausente al cielo de la cabecera, corregida antes de repetir. Tras recompilar se comprobó la carga del CSS en un servidor nuevo mediante los estilos del marco, fondos y columnas.

## Revisión y cierre

Capturas locales en test-results/about{320,390,768,1024,1440}.png. Roque aprobó la entrega sin solicitar ajustes. Se puede retomar si surgen cambios. Los textos y la imagen de ejemplo siguen siendo provisionales hasta la validación institucional previa a la publicación.
