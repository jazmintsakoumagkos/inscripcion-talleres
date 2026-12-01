# Inscripción a talleres — instrucciones del proyecto

## Propósito
Aplicación web para administrar talleres de un centro cultural: crear talleres, consultar su disponibilidad, inscribir participantes y cancelar inscripciones.

Este repositorio corresponde a un proyecto nuevo e independiente. No reutilizar archivos, código, credenciales ni configuraciones de otros proyectos.

## Alcance funcional
El dominio principal es `Taller`, con:
- `nombre`
- `descripcion`
- `cupo`
- `fechaInicio`
- `inscriptos`: colección de participantes con `nombre` y `email`

Las funcionalidades requeridas son:
1. Crear talleres.
2. Listar talleres.
3. Inscribir una persona si hay capacidad y su email no está registrado.
4. Cancelar una inscripción existente.
5. Listar talleres con lugares disponibles e informar cuántos quedan.

Reglas obligatorias:
- `cupo` debe ser un entero positivo.
- No se puede superar el cupo.
- Se debe permitir ocupar el último lugar disponible.
- La comparación de emails debe ignorar mayúsculas/minúsculas y espacios accidentales al principio/final.
- No se puede inscribir dos veces el mismo email en un mismo taller.
- Cancelar una inscripción libera un lugar.
- Taller inexistente: HTTP 404.
- Inscripción inexistente al cancelar: HTTP 404.
- La lista de disponibles excluye talleres completos.
- Lugares disponibles = `cupo - inscriptos.length`.

## Stack acordado para planificar
- Backend: Node.js, Express, JavaScript (ES modules), MongoDB y Mongoose.
- Backend tests: Jest y Supertest.
- Frontend: React, TypeScript y Vite.
- Frontend tests: Vitest y React Testing Library.

No agregues dependencias, frameworks, servicios ni funcionalidades sin explicar por qué y pedir autorización. Si una herramienta o versión todavía no fue confirmada en el entorno, verificá antes de asumir que está instalada.

## Organización esperada
- `backend/`: API, configuración, modelos, rutas, controladores, servicios, middlewares y pruebas.
- `frontend/`: aplicación React, componentes, páginas, servicios HTTP, tipos y pruebas.
- `docs/`: prompts, documentación de API y reflexión.
- `.claude/skills/`: procedimientos especializados.

Respetá la separación de responsabilidades. La lógica de negocio debe residir en servicios, no quedar mezclada en los controladores ni en los componentes de React.

## Reglas de trabajo
1. Antes de implementar una historia, leer sus criterios de aceptación y revisar el estado actual del repositorio.
2. Presentar un plan breve con archivos que se crearán/modificarán, decisiones técnicas y pruebas previstas.
3. Esperar aprobación antes de cambios importantes o instalación de dependencias.
4. Trabajar incrementalmente; no rehacer funcionalidades que ya funcionan.
5. No agregar funcionalidades fuera del alcance aprobado.
6. No modificar ni eliminar pruebas para hacer que el código pase. Si una prueba parece incorrecta, explicar y justificar el problema antes de proponer cambios.
7. No afirmar que una prueba, comando, endpoint o despliegue funcionó sin haberlo ejecutado y observado.
8. Al terminar, informar archivos modificados, decisiones tomadas, comandos ejecutados y resultados reales.
9. Si falta información o hay dos soluciones razonables, explicar las alternativas y pedir una decisión en lugar de inventar requisitos.

## Calidad y seguridad
- Validar datos de entrada en el servidor; la validación del frontend no reemplaza la del backend.
- Mantener un formato consistente de respuestas exitosas y errores.
- Usar códigos HTTP semánticamente correctos.
- No exponer stack traces ni detalles internos en respuestas de producción.
- No guardar secretos, contraseñas ni URI reales en el repositorio.
- Usar `.env` local y mantenerlo ignorado por Git.
- Mantener `.env.example` con nombres de variables y valores ficticios.
- No ejecutar comandos destructivos ni borrar datos sin autorización explícita.

## Documentación y evidencia académica
- Registrar los prompts relevantes y sus resultados reales en `docs/prompts.md`.
- Documentar el contrato definitivo de los endpoints en `docs/api.md` después de acordarlo e implementarlo.
- Completar `docs/reflexion.md` al final, basándose en hechos ocurridos.
- Guardar evidencia real de la revisión del plan de Claude, de una corrección real y de las pruebas ejecutadas.
- No inventar capturas, prompts, errores, resultados ni reflexiones.
