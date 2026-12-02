# API — Inscripción a talleres

> Estado: contrato acordado e implementado en `backend/`.

## Convenciones

- Prefijo: `/api`.
- Cuerpos y respuestas: JSON.
- Éxito: `{ "success": true, "data": ... }`.
- Error: `{ "success": false, "error": { "code": "...", "message": "..." } }`.
- Fechas de creación: `YYYY-MM-DD`, interpretadas como medianoche UTC.
- Emails: se eliminan espacios externos y se convierten a minúsculas antes de persistir/comparar.
- No se aplican límites de longitud no definidos en los requisitos.

## Modelo de dominio

### Taller
- `nombre`: texto no vacío.
- `descripcion`: texto no vacío.
- `cupo`: entero positivo.
- `fechaInicio`: fecha válida `YYYY-MM-DD`.
- `inscriptos`: array de participantes, vacío al crear.
- `lugaresDisponibles`: campo derivado de respuesta, `cupo - inscriptos.length`.

### Participante
- `nombre`: texto no vacío.
- `email`: email válido normalizado.

El cliente no puede enviar `inscriptos` al crear un taller ni campos adicionales no especificados.

## Rutas

| Método | Ruta | Descripción | Éxito |
|---|---|---|---|
| POST | `/api/talleres` | Crear taller | 201, taller creado |
| GET | `/api/talleres` | Listar todos los talleres | 200, array de talleres |
| GET | `/api/talleres/disponibles` | Listar talleres no completos | 200, array con `lugaresDisponibles` |
| POST | `/api/talleres/:id/inscripciones` | Inscribir participante | 201, taller actualizado |
| DELETE | `/api/talleres/:id/inscripciones/:email` | Cancelar por email URL encoded | 200, mensaje y taller actualizado |

Las rutas estáticas se registran antes de las rutas con parámetros.

## Payloads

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

## Errores

| HTTP | Código | Significado |
|---|---|---|
| 400 | `VALIDATION_ERROR` | JSON, campos, fecha, email o id inválidos |
| 404 | `TALLER_NOT_FOUND` | Taller inexistente |
| 404 | `REGISTRATION_NOT_FOUND` | Email no inscripto al cancelar |
| 404 | `NOT_FOUND` | Ruta inexistente |
| 409 | `WORKSHOP_FULL` | No quedan lugares |
| 409 | `EMAIL_ALREADY_REGISTERED` | Email ya inscripto |
| 500 | `INTERNAL_ERROR` | Error inesperado, sin detalles internos |

## Variables de entorno

Configurar `PORT`, `NODE_ENV` y `MONGODB_URI`; consultar `backend/.env.example`. Opcionalmente, configurar `MONGODB_DNS_SERVERS` como lista separada por comas para resolver registros Atlas si el DNS predeterminado del sistema falla. Las pruebas de integración requieren `MONGODB_TEST_URI` apuntando al clúster, pero a una base distinta de producción cuyo nombre termine en `_test` o `-test`. La suite verifica la separación, limpia colecciones y elimina solo esa base de pruebas al finalizar. Si no se configura, Jest omite las pruebas de integración y ejecuta las pruebas HTTP de validación que no requieren MongoDB.

Para llamadas desde navegador, `CORS_ORIGINS` contiene los orígenes permitidos separados por coma. En desarrollo se permite `http://localhost:5173`.
