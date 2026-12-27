# 005 · Diseño técnico

Roque pidió cuatro salas de 1 a 4 años en filas alternadas con imágenes representativas. El panel de la etapa 2 permitirá sustituirlas por fotografías autorizadas.

## Flujo

AC1 a AC5 — Entre Nosotros y Galería, mantener #salas con foco y margen para la cabecera. Marcar la sección activa según el último título alcanzado y activar Galería al final. Continuar las colinas con un fondo verde que se aclara. Título Fredoka centrado, descripciones Nunito Sans alineadas a la izquierda y fotos con marco orgánico.

| Izquierda | Derecha |
| --- | --- |
| Circuito blando | Sala de 1 año |
| Sala de 2 años | Cocinita |
| Pintura | Sala de 3 años |
| Sala de 4 años | Ciudad de bloques |

AC7 y AC8 — En celular, imagen antes del texto en todas las salas. Sin animaciones en las filas. Una consulta general con VacancyButton al final, con edición, copia y devolución del foco.

## Datos y permisos

AC6 — getHomeContent entrega una lista ordenada con identificador, título, descripción e imagen con texto alternativo. La descripción incluye las actividades. Sin imagen, centrar el texto. Sin descripción, conservar el título. Con una sala, mostrar su fila. Sin salas, mostrar aviso y conservar la consulta y el ancla. Solo imágenes ficticias sin personas, sin persistencia.

AC9 y AC10 — Ver [verificación](verification.md).
