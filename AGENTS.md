# Inscripción a talleres — instrucciones para Codex

## Propósito
Aplicación web para administrar talleres de un centro cultural: crear talleres, consultar su disponibilidad, inscribir participantes y cancelar inscripciones.

Este repositorio corresponde a un proyecto nuevo e independiente. No reutilices archivos, código, credenciales ni configuraciones de otros proyectos.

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

No agregues dependencias, frameworks, servicios ni funcionalidades sin explicar por qué y obtener autorización. No instales dependencias sin autorización. Si una herramienta o versión todavía no fue confirmada en el entorno, verifícala antes de asumir que está instalada.

## Organización esperada
- `backend/`: API, configuración, modelos, rutas, controladores, servicios, middlewares y pruebas.
- `frontend/`: aplicación React, componentes, páginas, servicios HTTP, tipos y pruebas.
- `docs/`: prompts, documentación de API y reflexión.
- `.claude/skills/`: procedimientos especializados.

Respeta la separación de responsabilidades. La lógica de negocio debe residir en servicios, no quedar mezclada en los controladores ni en los componentes de React.

Consulta la documentación aplicable de `.claude/skills/` antes de trabajar en backend, frontend, pruebas de reglas de negocio o revisiones de código. Lee también sus referencias cuando correspondan. Las propuestas documentadas allí no constituyen contratos aprobados por sí mismas; respeta la necesidad de acordarlos antes de fijarlos.

## Reglas de trabajo
1. Antes de programar una historia, lee sus criterios de aceptación y revisa el estado actual del repositorio.
2. Analiza el problema y presenta un plan breve antes de programar. El plan debe indicar los archivos que se crearán o modificarán, las decisiones técnicas y las pruebas previstas.
3. Espera aprobación antes de cambios importantes o instalación de dependencias.
4. Trabaja incrementalmente; no rehagas funcionalidades que ya funcionan.
5. No agregues funcionalidades fuera del alcance aprobado.
6. No modifiques ni elimines pruebas únicamente para hacer que el código pase. Si una prueba parece incorrecta, explica y justifica el problema antes de proponer cambios.
7. No afirmes que una prueba, comando, endpoint o despliegue funcionó sin haberlo ejecutado y observado.
8. Al terminar, informa archivos modificados, decisiones tomadas, comandos ejecutados y resultados reales.
9. Si falta información o hay dos soluciones razonables, explica las alternativas y pide una decisión en lugar de inventar requisitos.

## Calidad y seguridad
- Valida datos de entrada en el servidor; la validación del frontend no reemplaza la del backend.
- Mantén un formato consistente de respuestas exitosas y errores.
- Usa códigos HTTP semánticamente correctos.
- No expongas stack traces ni detalles internos en respuestas de producción.
- No guardes secretos, contraseñas ni URI reales en el repositorio.
- Protege las variables de entorno y nunca expongas credenciales en código, respuestas, registros, documentación ni capturas. No leas ni muestres valores secretos salvo que sea imprescindible y esté autorizado.
- Usa `.env` local y mantenlo ignorado por Git.
- Mantén `.env.example` con nombres de variables y valores ficticios.
- No ejecutes comandos destructivos ni borres datos sin autorización explícita.

## Documentación y evidencia académica
- Registra los prompts relevantes y sus resultados reales en `docs/prompts.md`.
- Documenta el contrato definitivo de los endpoints en `docs/api.md` después de acordarlo e implementarlo.
- Completa `docs/reflexion.md` al final, basándote en hechos ocurridos.
- Guarda evidencia real de la revisión del plan de Codex, de una corrección real y de las pruebas ejecutadas.
- No inventes capturas, prompts, errores, resultados ni reflexiones.
