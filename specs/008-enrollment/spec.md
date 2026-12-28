# 008 · Inscripciones y contacto

**Estado** — Implementada y aprobada visualmente por Roque el 28/12/2026.

## Objetivo y alcance

Una familia puede consultar el proceso, resolver dudas y preparar un mensaje sin registrar datos de menores. Añadir /inscripciones, contacto y pie público. Añadir Inscripciones como quinto enlace de la cabecera. Quedan fuera preinscripciones, panel, almacenamiento, publicación y envío automático.

## Tecnologías y dependencias

Reutilizar Next.js App Router y React para el contenido tipado y los componentes compartidos. Usar CSS, Lucide, SVG locales y Motion existentes. El acordeón usa details y summary nativos. Los enlaces de WhatsApp y Maps solo se habilitan con destinos confirmados. Ninguna dependencia nueva ni instalación. Configurar NEXT_PUBLIC_WHATSAPP_NUMBER en .env.local con dígitos internacionales. Es un destino visible en el navegador. Comprobar Node, Next.js, React, tipos, ESLint, compilación y Chromium en verification.md.

## Criterios de aceptación

- AC1 · Página propia con estado abierto, cerrado o pendiente y tres pasos ilustrados. Sin prometer vacantes.
- AC2 · Seis preguntas desplegables por teclado. Omitir entradas incompletas.
- AC3 · Dirección y horarios con alternativas si faltan. Maps y redes solo con datos confirmados.
- AC4 · Desde Inicio, Salas e Inscripciones editar y copiar el mensaje, abrir WhatsApp solo con destino confirmado y texto válido. Al cerrar, descartar cambios y restituir foco.
- AC5 · Pie común en páginas y detalles sin navegación interna y con WhatsApp directo si está configurado. Cabecera de cinco destinos con la página activa señalada. Volver a Inicio desde las páginas interiores sin enfocar todo el contenido.
- AC6 · Probar escritorio, celular, teclado, movimiento reducido y ausencia de datos. Registrar revisión de Roque antes de avanzar.
