# Verificación · 28/12/2026

Node 24.19.0, Next.js 16.5.3, Playwright del entorno y Chromium 1243 local. Sin instalaciones. Pasaron npm run lint, npm run typecheck y npm run build.

Recorrido sobre la compilación de producción en 320, 390, 768, 1024 y 1440 px, sin errores de página.

- AC1 · Inicio no contiene .rooms ni .albums. Se conserva el cierre con colinas de Nosotros.
- AC2 · Cuatro salas. Recarga directa con marcos, apertura con Enter y cierre con Escape de la consulta.
- AC3 · Seis portadas. Primer álbum y visor con Enter, flecha derecha a la segunda foto, Escape y vuelta al listado.
- AC4 · Desde Inicio a Salas, Galería, Novedades, Nosotros e Inicio. Destino activo también dentro del álbum y la nota. Se detectó y corrigió la pérdida de negrita en el aviso de la nota. La prueba final confirmó peso 700 en los cinco anchos.
- AC5 · Sin desborde horizontal en ambas páginas, álbum, listado de noticias y Nosotros. Menú con movimiento reducido a 320 px. Revisión visual de Salas y Galería a 390 y 1440 px. Capturas locales en test-results/routes-*.png fuera de Git. Sigue pendiente la prueba con lector de pantalla de 006.

### Ajuste posterior de AC4 · 28/12/2026

Menú con Inicio, Salas, Galería y Novedades verificado en las cuatro páginas en los cinco anchos. Inicio sigue activo en /#nosotros. Regreso desde Novedades con Enter, sin desborde horizontal. Lint y tipos correctos.

## Aprobación visual · 28/12/2026

Roque aprobó Inicio, las páginas independientes de Salas y Galería y el menú de cuatro enlaces sin Nosotros.
