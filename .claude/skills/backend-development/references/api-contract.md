# Referencia: contrato HTTP propuesto

Este documento es una propuesta inicial, no un contrato implementado. Debe revisarse y aprobarse antes de desarrollar los endpoints. La versión definitiva se registra en `docs/api.md`.

Prefijo propuesto: `/api`.

| Operación | Método | Ruta propuesta | Resultado |
|---|---|---|---|
| Crear taller | POST | `/api/talleres` | 201 |
| Listar talleres | GET | `/api/talleres` | 200 |
| Listar disponibles | GET | `/api/talleres/disponibles` | 200 |
| Inscribir participante | POST | `/api/talleres/:id/inscripciones` | 201 |
| Cancelar inscripción | DELETE | `/api/talleres/:id/inscripciones/:email` | 200 o 204, decidir y documentar |

La ruta estática `/disponibles` debe registrarse antes de cualquier ruta dinámica `/:id` si ambas comparten el mismo nivel de enrutamiento.

## Payloads propuestos

Crear taller:
```json
{
  "nombre": "Cerámica inicial",
  "descripcion": "Taller introductorio",
  "cupo": 12,
  "fechaInicio": "2027-03-10"
}
```

Inscribir participante:
```json
{
  "nombre": "Ana Pérez",
  "email": "ana@example.com"
}
```

La cancelación recibe el email como segmento URL, codificado correctamente por el cliente. El servicio debe normalizarlo antes de comparar.

## Respuesta JSON propuesta
Éxito:
```json
{
  "success": true,
  "data": {}
}
```

Error:
```json
{
  "success": false,
  "error": {
    "code": "WORKSHOP_FULL",
    "message": "El taller no tiene lugares disponibles."
  }
}
```

No usar estos ejemplos como contrato definitivo hasta acordar status codes, respuesta de cancelación y forma de incluir `lugaresDisponibles`.
