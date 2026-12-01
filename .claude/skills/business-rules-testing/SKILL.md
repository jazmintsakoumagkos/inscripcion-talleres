---
name: business-rules-testing
description: Diseña, implementa y ejecuta pruebas automatizadas para las reglas de inscripción, cancelación y disponibilidad. Activar al crear tests Jest/Supertest, analizar fallos o verificar casos límite del backend.
---

# Business rules testing

## Objetivo
Demostrar mediante pruebas reproducibles que los endpoints cumplen los criterios de aceptación y que los casos límite no rompen las reglas de negocio.

## Herramientas
- Jest como runner y aserciones.
- Supertest para enviar solicitudes HTTP a la aplicación Express sin levantar manualmente un puerto.
- Base de datos de pruebas aislada de cualquier base de datos de desarrollo o producción.

No instalar herramientas ni elegir una estrategia nueva de base de datos de pruebas sin aprobación. No ejecutar pruebas contra una base real con datos importantes.

## Organización
- Mantener las pruebas en la carpeta acordada del backend.
- Agrupar por endpoint o comportamiento.
- Usar `beforeEach`/`afterEach` para crear y limpiar datos de prueba.
- Cada test debe ser independiente y no depender del orden de ejecución.
- Usar nombres que describan condición y resultado esperado.

## Matriz mínima de aceptación

### Crear y listar
- Crear taller válido: HTTP 201.
- Rechazar cupo cero, negativo o decimal: HTTP 400.
- Rechazar campos obligatorios ausentes o inválidos: HTTP 400.
- Listar talleres: HTTP 200 y estructura esperada.

### Inscripción
- Inscribir cuando hay más de un lugar: éxito.
- Inscribir cuando queda exactamente un lugar: éxito; el taller queda completo.
- Intentar inscribir cuando está completo: HTTP 409.
- Repetir el mismo email: HTTP 409.
- Repetir email cambiando mayúsculas/minúsculas o agregando espacios externos: HTTP 409.
- Taller inexistente: HTTP 404.
- Payload inválido: HTTP 400.
- Confirmar que el número de inscriptos no supera `cupo`.

### Cancelación
- Cancelar una inscripción existente: éxito.
- Confirmar que se liberó un lugar.
- Cancelar email inexistente: HTTP 404.
- Cancelar en taller inexistente: HTTP 404.
- Comprobar que la comparación de email usa la normalización acordada.

### Disponibilidad
- Incluir taller con lugares libres.
- Excluir taller completo.
- Calcular exactamente `cupo - inscriptos.length`.
- Verificar que la disponibilidad cambia tras inscripción y cancelación.
- Si no hay talleres disponibles, devolver lista vacía con HTTP 200.

## Aislamiento y limpieza
- Usar una base exclusiva de tests o una instancia efímera aprobada.
- Limpiar colecciones entre tests.
- Cerrar conexiones y recursos después de la suite.
- Nunca borrar colecciones de una base configurada como desarrollo o producción.
- Verificar qué URI está activa antes de ejecutar comandos destructivos.

## Calidad de las pruebas
- Comprobar status HTTP y cuerpo de respuesta.
- Cuando sea relevante, consultar el estado persistido después de la solicitud.
- No probar únicamente funciones internas si el requisito exige pruebas de integración de endpoints.
- Evitar mocks de la capa que se está intentando integrar.
- No cambiar expectativas para hacer pasar una implementación incorrecta.
- Ante un fallo, determinar si el defecto está en el código, en los datos de prueba o en la expectativa; documentar la razón.

## Informe
Al finalizar, informar:
- comando exacto ejecutado;
- cantidad de pruebas aprobadas/fallidas;
- nombres de los escenarios fallidos;
- causa observada;
- si hubo correcciones y qué archivos cambiaron.

Nunca afirmar que la suite pasó si no se ejecutó.
