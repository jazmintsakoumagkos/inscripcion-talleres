---
name: frontend-development
description: Implementa y prueba la interfaz React con TypeScript para talleres e inscripciones. Activar al trabajar con páginas, componentes, formularios, servicios HTTP, estados de interfaz o pruebas Vitest/Testing Library.
---

# Frontend development

## Stack
- React.
- TypeScript.
- Vite.
- Vitest como test runner.
- React Testing Library para pruebas de componentes.
- `fetch` o el cliente HTTP ya adoptado por el proyecto; no agregar Axios u otra dependencia sin aprobación.

## Arquitectura esperada
- `components/`: componentes reutilizables y presentacionales.
- `pages/`: composición de pantallas y flujos.
- `services/`: funciones para comunicarse con la API.
- `types/`: interfaces y tipos compartidos del frontend.
- `tests/` o pruebas junto a componentes: seguir una única convención consistente.

No duplicar la lógica de negocio del backend en el frontend. La interfaz puede validar para mejorar la experiencia, pero el servidor sigue siendo la autoridad.

## Funcionalidades de interfaz
La interfaz debe permitir, de acuerdo con las historias aprobadas:
- consultar talleres;
- distinguir talleres disponibles y completos;
- visualizar lugares restantes;
- crear un taller;
- inscribir un participante;
- cancelar una inscripción.

No agregar login, roles, pagos, notificaciones ni funcionalidades no solicitadas.

## Servicios HTTP
- Centralizar la URL base mediante una variable de entorno de Vite.
- No escribir URLs de producción directamente en componentes.
- Tipar los datos de entrada y salida.
- Manejar respuestas no exitosas y errores de red.
- No asumir que toda respuesta HTTP contiene JSON válido.
- Mantener el contrato alineado con `docs/api.md`.

## Formularios
- Usar controles controlados cuando sea apropiado.
- Validar campos obligatorios y formatos básicos en el cliente.
- Mostrar mensajes comprensibles.
- Deshabilitar el envío mientras una solicitud está en curso para evitar envíos accidentales repetidos.
- No presentar una operación como exitosa hasta recibir confirmación del servidor.

## Estados obligatorios
Cada vista que consulta datos debe contemplar:
1. Cargando: solicitud pendiente.
2. Error: solicitud fallida, con posibilidad de reintento cuando corresponda.
3. Vacío: solicitud exitosa sin resultados.
4. Datos: resultados disponibles.

Para operaciones de escritura, mostrar estado de envío, éxito y error.

## Accesibilidad y calidad
- Asociar `label` con inputs.
- Usar botones con nombres accesibles.
- No comunicar errores solamente mediante color.
- Mantener componentes pequeños y responsabilidades claras.
- Evitar `any`; preferir tipos explícitos y `unknown` con narrowing cuando corresponda.

## Pruebas
Con Vitest y React Testing Library:
- probar lo que ve y hace el usuario, no detalles internos de implementación;
- consultar elementos por rol, label o texto accesible;
- cubrir renderizado, envío de formularios, estados de carga/error/vacío y acciones principales;
- mockear la capa HTTP en pruebas de componentes;
- limpiar mocks entre pruebas.

## Procedimiento
1. Leer la historia y criterios de aceptación.
2. Revisar componentes y convenciones existentes.
3. Proponer archivos y plan.
4. Esperar aprobación.
5. Implementar el mínimo necesario.
6. Ejecutar pruebas y reportar resultados reales.
7. Verificar que la interfaz coincide con el contrato vigente de la API.
