# Matriz de pruebas de aceptación

| Área | Escenario | Resultado esperado |
|---|---|---|
| Alta | Taller válido | 201 |
| Alta | Cupo igual a 0 | 400 |
| Alta | Cupo negativo | 400 |
| Alta | Cupo decimal | 400 |
| Inscripción | Hay varios lugares | Inscripción exitosa |
| Inscripción | Queda un único lugar | Inscripción exitosa; cupo completo |
| Inscripción | No quedan lugares | 409 |
| Inscripción | Email repetido | 409 |
| Inscripción | Email repetido con distinta capitalización | 409 |
| Inscripción | Email con espacios externos | Se normaliza; no duplica |
| Inscripción | Taller inexistente | 404 |
| Inscripción | Datos inválidos | 400 |
| Cancelación | Inscripción existente | Éxito y lugar liberado |
| Cancelación | Email no inscripto | 404 |
| Cancelación | Taller inexistente | 404 |
| Disponibilidad | Taller con lugares | Se incluye y calcula restantes |
| Disponibilidad | Taller completo | Se excluye |
| Disponibilidad | Ningún taller disponible | 200 y array vacío |
| Consistencia | Inscribir y luego cancelar | La disponibilidad vuelve al valor previo |

La matriz debe ampliarse si los criterios de aceptación aprobados incluyen otros comportamientos.
