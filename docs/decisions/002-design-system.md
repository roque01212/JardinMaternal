# 002 · Tipografías y muestra local

**Decisión técnica adoptada para 002.** Roque aprobó visualmente la muestra el 26 de diciembre de 2026.

## Contexto

El diseño B necesita Fredoka y Nunito Sans reproducibles desde una copia limpia. La portada se construirá en 003. La muestra debe poder probarse sin modificar la raíz de 001 ni consultar servicios externos.

## Decisión

Usar los dos paquetes variables de Fontsource y servir archivos WOFF2 latinos desde la aplicación. Los pesos comparten un archivo por familia. La alternativa de usar solo las fuentes del sistema dependería del equipo y la carga remota requeriría conexiones externas.

La muestra se aloja en `/diseno` y responde con 404 fuera de desarrollo. Los estilos del jardín se aplican dentro de `.garden`. Los recursos gráficos originales se guardan junto a los componentes. Las excepciones de Git para WebP se limitan a las dos rutas revisadas.

## Consecuencias

La muestra es reproducible con npm y no requiere cuentas. El control de la ruta solo limita la página de ejemplo. Los recursos compilados son públicos y deben seguir libres de material privado. Ver [pruebas de 002](../../specs/002-design-system/verification.md).
