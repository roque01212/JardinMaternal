# 002 · Diseño técnico

## Flujo

La ruta de App Router comprueba el entorno en el servidor y responde con `notFound()` fuera de desarrollo. La raíz conserva sus estilos. La interacción de vacantes anuncia una confirmación local sin guardar ni enviar datos. El enlace de muestra navega dentro del documento.

## Componentes e interfaces

- AC1–AC2. Variables CSS, estilos compartidos, `Container` hasta 1280 px y `SectionHeading`. `Button` y `ButtonLink` conservan los atributos de sus elementos nativos y comparten variantes primaria y secundaria.
- AC3–AC4. Cielo de acuarela, `AngelIllustration` a la izquierda, título y acción centrados, pesca en `CloudFrame` a la derecha. `StarDecoration` y `CloudDivider` decorativos. En celular se reduce el ángel y la pesca queda debajo de la consulta.
- AC5–AC6. Foco de alto contraste y controles táctiles. Los ciclos de la escena usan CSS para congelar y reanudar en el mismo punto. React mantiene la pausa y la elección de nubes durante la visita. Motion conserva la demostración manual en la sección Movimiento. Con movimiento reducido se muestra la escena estática.
- AC7–AC8. Pruebas técnicas y revisión humana separadas. Ver [verificación](verification.md).

## Datos y permisos

Recursos originales locales, sin material identificable ni claves. Ningún cambio de esquema, sesión o red externa.

## Decisiones y pruebas

Se eligió B frente a A y C por decisión de Roque. La vista separada permite iterar sin reemplazar la portada. Para revertir, retirar la ruta y sus componentes y restaurar las versiones anteriores del manifiesto y bloqueo en el mismo cambio.
