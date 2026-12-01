---
name: backend-development
description: Diseña, implementa o modifica el backend Express y MongoDB de Inscripción a talleres. Activar al trabajar con modelos Mongoose, rutas REST, controladores, servicios, validación, persistencia o manejo de errores.
---

# Backend development

## Objetivo
Implementar la API del proyecto manteniendo las reglas de negocio en la capa de servicios y una separación clara entre HTTP, lógica de negocio y persistencia.

## Stack y convenciones
- Node.js con JavaScript y ES modules.
- Express para HTTP.
- MongoDB con Mongoose.
- Jest y Supertest para pruebas de backend.
- No introducir TypeScript en backend ni cambiar el sistema de módulos sin aprobación.

## Flujo de una solicitud
Usar esta separación:
`Route -> Middleware (si corresponde) -> Controller -> Service -> Mongoose Model -> MongoDB`

Responsabilidades:
- `routes/`: método HTTP, path y middlewares.
- `controllers/`: leer `params`, `query` y `body`; invocar servicios; traducir el resultado a status y JSON.
- `services/`: reglas de negocio y coordinación de persistencia.
- `models/`: esquema, tipos, índices y validaciones propias del modelo.
- `middlewares/`: validación reutilizable y manejo centralizado de errores.
- `config/`: conexión y configuración.

No colocar consultas complejas ni reglas de capacidad en los controladores. No devolver objetos `req`/`res` desde servicios.

## Modelo de dominio
`Taller` contiene `nombre`, `descripcion`, `cupo`, `fechaInicio` e `inscriptos`.
Cada elemento de `inscriptos` contiene `nombre` y `email`.

Normalización de email:
- quitar espacios externos (`trim`);
- comparar en minúsculas;
- persistir una representación normalizada en minúsculas;
- no cambiar la dirección más allá de esa normalización.

Validar en backend:
- campos obligatorios;
- tipos y formatos;
- `cupo` entero mayor que cero;
- fecha válida;
- estructura de cada participante.

## Reglas de negocio y operaciones
### Crear taller
- Validar el payload.
- Inicializar `inscriptos` como array vacío si no se proporciona.
- No permitir que el cliente establezca participantes iniciales salvo que la historia de usuario lo autorice expresamente.
- Responder con el recurso creado y HTTP 201.

### Inscribir participante
1. Validar `nombre` y `email`.
2. Buscar el taller; si no existe, producir un error de dominio `TALLER_NOT_FOUND`.
3. Normalizar el email.
4. Rechazar si ya existe una inscripción con ese email normalizado (`EMAIL_ALREADY_REGISTERED`).
5. Rechazar si no quedan lugares (`WORKSHOP_FULL`).
6. Agregar el participante y persistir el cambio.
7. Responder con el taller actualizado o una representación de inscripción claramente documentada.

La operación debe proteger la capacidad incluso ante solicitudes simultáneas. Antes de elegir la implementación, analizar si una actualización condicional atómica de MongoDB es viable con el esquema acordado. No usar un patrón de leer-modificar-guardar sin evaluar el riesgo de sobrepasar el cupo por concurrencia. Explicar la estrategia y probarla en la medida que el alcance lo permita.

### Cancelar inscripción
1. Buscar el taller; si no existe, `TALLER_NOT_FOUND`.
2. Normalizar el email recibido.
3. Buscar la inscripción por email normalizado.
4. Si no existe, `REGISTRATION_NOT_FOUND`.
5. Eliminarla y persistir el cambio.
6. Devolver un resultado coherente y documentado. La cancelación debe liberar un lugar.

### Consultar disponibilidad
- Excluir talleres cuyo número de inscriptos sea igual o superior al cupo.
- Calcular `lugaresDisponibles = cupo - inscriptos.length`.
- No confiar en un valor de disponibilidad almacenado por separado salvo que exista una decisión de diseño aprobada para mantenerlo consistente.

## Contrato HTTP y errores
Usar el contrato definido en `docs/api.md`. Si aún está marcado como propuesta, presentar la decisión al usuario antes de fijarlo.

Distinguir:
- 400: datos inválidos o faltantes.
- 404: taller o inscripción no encontrada.
- 409: conflicto de negocio, por ejemplo taller completo o email duplicado.
- 500: error inesperado.

No devolver siempre HTTP 200. No enviar detalles internos de MongoDB al cliente. El middleware central debe convertir errores conocidos a un JSON consistente y registrar errores inesperados sin filtrar secretos.

## Procedimiento obligatorio
1. Leer la historia y sus criterios de aceptación.
2. Inspeccionar archivos y convenciones existentes antes de crear otros.
3. Enumerar archivos afectados y proponer plan.
4. Esperar aprobación.
5. Implementar el cambio mínimo necesario.
6. Añadir/actualizar pruebas sin debilitar pruebas existentes.
7. Ejecutar pruebas relevantes y reportar salida real.
8. Actualizar `docs/api.md` si cambió el contrato.

## No hacer
- No instalar paquetes sin aprobación.
- No inventar rutas, campos ni reglas ausentes.
- No duplicar lógica de validación en varias capas sin motivo.
- No ocultar errores con bloques `catch` vacíos.
- No alterar datos de producción para probar.
