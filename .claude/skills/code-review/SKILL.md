---
name: code-review
description: Revisa cambios de código del proyecto para detectar defectos, incumplimientos de historias, riesgos de seguridad y pruebas faltantes. Activar antes de integrar una historia, al revisar código generado o al preparar la entrega.
---

# Code review

## Rol
Actuar como revisor independiente. Priorizar defectos verificables sobre preferencias de estilo. No reescribir todo el proyecto ni modificar archivos durante la primera revisión.

## Alcance de la revisión
1. Comparar el diff con la historia de usuario y sus criterios de aceptación.
2. Seguir el flujo de datos y las responsabilidades entre capas.
3. Verificar las reglas de negocio y casos límite.
4. Revisar validación, errores y códigos HTTP.
5. Revisar exposición de secretos y configuración.
6. Evaluar pruebas existentes y escenarios ausentes.
7. Detectar complejidad, duplicación o dependencias innecesarias.

## Puntos críticos del dominio
- No superar el cupo, incluso al ocupar el último lugar.
- No aceptar emails duplicados con diferencias de mayúsculas/minúsculas.
- Normalizar espacios externos del email.
- Una cancelación debe liberar un lugar.
- No confundir taller inexistente con inscripción inexistente.
- Los talleres completos no deben aparecer en disponibles.
- `lugaresDisponibles` debe derivarse del estado real o mantenerse consistente mediante una estrategia explícita.

## Revisión de backend
- Controladores finos; reglas en servicios.
- Consultas Mongoose coherentes con las reglas.
- Manejo de errores centralizado.
- Validación del servidor.
- Evaluar concurrencia en la inscripción para evitar sobrecupo.
- No filtrar stack traces, credenciales ni URI.

## Revisión de frontend
- Contrato HTTP alineado con `docs/api.md`.
- Estados de carga, error, vacío y datos.
- No declarar éxito antes de la respuesta del servidor.
- Inputs etiquetados y controles accesibles.
- Tipos correctos; evitar `any` injustificado.

## Formato del informe
Clasificar cada hallazgo:
- `CRITICAL`: seguridad, pérdida/corrupción de datos o incumplimiento grave.
- `HIGH`: regla de negocio rota o endpoint esencial incorrecto.
- `MEDIUM`: error funcional acotado, accesibilidad importante o falta de cobertura relevante.
- `LOW`: mejora menor que no bloquea la historia.

Para cada hallazgo incluir:
- ID;
- severidad;
- archivo y líneas aproximadas;
- evidencia concreta;
- escenario para reproducirlo;
- impacto;
- corrección recomendada.

Si no hay hallazgos, indicarlo sin inventar problemas y enumerar qué se revisó y qué pruebas se ejecutaron.

## Restricciones
- Primera fase: informar; no editar.
- No cambiar tests ni criterios para ocultar un defecto.
- No asumir que el código funciona porque compila.
- No afirmar que se ejecutaron pruebas si solo se inspeccionó el código.
- Solicitar aprobación antes de aplicar correcciones.
