# API — Inscripción a talleres

> Estado: contrato propuesto. No considerar definitivo hasta revisar las rutas, payloads y respuestas con el usuario y contrastarlos con la implementación.

## Convenciones propuestas

- Prefijo: `/api`.
- Formato: JSON.
- Éxito: `{ "success": true, "data": ... }`.
- Error: `{ "success": false, "error": { "code": "...", "message": "..." } }`.

## Modelo de dominio

### Taller
- `nombre`: string.
- `descripcion`: string.
- `cupo`: entero positivo.
- `fechaInicio`: fecha válida.
- `inscriptos`: array de participantes.

### Participante
- `nombre`: string.
- `email`: string normalizado para comparación (trim y minúsculas).

## Rutas propuestas

| Método | Ruta | Descripción | Status de éxito propuesto |
|---|---|---|---|
| POST | `/api/talleres` | Crear taller | 201 |
| GET | `/api/talleres` | Listar talleres | 200 |
| GET | `/api/talleres/disponibles` | Listar talleres no completos con `lugaresDisponibles` | 200 |
| POST | `/api/talleres/:id/inscripciones` | Inscribir participante | 201 |
| DELETE | `/api/talleres/:id/inscripciones/:email` | Cancelar por email | 200 |

## Reglas de error propuestas

| Código HTTP | Código de aplicación | Cuándo |
|---|---|---|
| 400 | `VALIDATION_ERROR` | Payload o parámetros inválidos |
| 404 | `TALLER_NOT_FOUND` | Taller inexistente |
| 404 | `REGISTRATION_NOT_FOUND` | Email no inscripto al cancelar |
| 409 | `WORKSHOP_FULL` | No quedan lugares |
| 409 | `EMAIL_ALREADY_REGISTERED` | Email ya inscripto |
| 500 | `INTERNAL_ERROR` | Error inesperado |

## Pendiente de confirmar
- Si cancelar devuelve 200 con JSON o 204 sin cuerpo.
- Si las respuestas exitosas incluyen el taller completo o solo un resumen.
- Formato exacto de fechas.
- Validaciones de longitud y formato de cada campo.
- Si se implementará paginación (no requerida por el alcance inicial).

Actualizar esta documentación después de aprobar el contrato e implementar cada endpoint. No dejar ejemplos que contradigan el comportamiento real.
