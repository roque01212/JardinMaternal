# Verificación de 008 · 28/12/2026

Windows, Node 24.19.0, Next.js 16.5.3 y React 19.3.1 del proyecto. Pasaron npm run lint, npm run typecheck y npm run build. Playwright del entorno con Chromium 1243 sobre compilación local de producción en 320, 390, 768, 1024 y 1440 px. Sin instalaciones.

- AC1 · Tres ilustraciones y estado pendiente en navegador. Renderizado de React en memoria con los tres estados y datos de prueba.
- AC2 · Seis preguntas. La primera se abre con Enter y se cierra con espacio. Con respuestas en blanco no se renderiza el control.
- AC3 · Sin contactos, se muestran avisos y no hay enlaces externos. Con datos ficticios se renderizaron Maps, red social y la acción de WhatsApp. Comprobada la codificación de acentos, espacios, signos y saltos de línea. Sin contactos reales ni envíos.
- AC4 · Consulta desde Inicio, Salas e Inscripciones. Edición, bloqueo de copia en blanco, copia con portapapeles simulado, Escape y restitución de foco. Sin enlace de WhatsApp con número inválido o texto vacío. No se abrió una conversación externa.
- AC5 · Pie y cabecera de cuatro enlaces en Inicio, Salas, Inscripciones, Galería, Novedades y el primer detalle de cada listado. Acceso a Inscripciones desde diálogo y pie. Sin errores de página ni desborde horizontal.
- AC6 · Recorrido con movimiento reducido a 320 px. Revisadas capturas locales de Inscripciones en 320 y 1440 px y diálogo en 390 px. Capturas routes-enroll y routes-draft en test-results fuera de Git.

Confirmar fechas, horarios, dirección y redes antes de habilitar los demás destinos. Validar el recorrido con datos autorizados antes de publicar. Sigue pendiente la prueba de lector de pantalla de 006.

## Segunda revisión del pie y regreso a Inicio

- La prueba tests/home-return.mjs falló primero desde Novedades al detectar el contorno del elemento inicio. Tras cambiar el destino desde las páginas interiores a /, pasó desde Salas, Galería y Novedades en los cinco anchos. Se conservó el foco visible por teclado.
- Verificados el enlace interno único a Inscripciones, las dos columnas en escritorio y el apilado en celular. Capturas locales de 390 y 1440 px.
- WhatsApp configurado localmente con NEXT_PUBLIC_WHATSAPP_NUMBER. Comprobados el destino directo del pie y el texto editado del diálogo mediante interceptación local, sin abrir WhatsApp ni enviar mensajes. En otros entornos se debe configurar la variable antes de compilar. Sin teléfono se conserva la copia.
- ESLint, tipos y compilación correctos.

## Menú actualizado · AC5

Inscripciones pasó del pie al quinto lugar de la cabecera. En 320, 390, 768, 1024 y 1440 px se verificaron el orden, la navegación con Enter, la página activa y el pie sin enlaces internos con WhatsApp disponible. Sin desborde horizontal. Pasaron lint, tipos y compilación.

## Aprobación final · 28/12/2026

Roque aprobó la 008 con Inscripciones como quinto enlace de la cabecera, el pie sin navegación interna, WhatsApp directo y la consulta editable. Se mantienen los pendientes de validación institucional y la prueba de lector de pantalla de 006.
