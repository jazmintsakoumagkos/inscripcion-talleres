# Referencia de estados de interfaz

Para una pantalla que lista talleres:

| Estado | Qué mostrar | Qué evitar |
|---|---|---|
| Cargando | Indicador y texto accesible de carga | Mostrar una lista vacía como si fuera resultado |
| Error | Mensaje claro y acción de reintento si corresponde | Ocultar el error o mostrar éxito |
| Vacío | Mensaje de que no hay talleres disponibles | Tratarlo como error |
| Datos | Talleres y lugares disponibles | Mostrar disponibilidad desactualizada después de una operación |

Para formularios:
- `idle`: formulario listo.
- `submitting`: envío en curso; evitar doble envío.
- `success`: confirmación basada en respuesta del servidor.
- `error`: mensaje asociado a la operación; conservar datos del formulario cuando sea razonable.

Los nombres anteriores describen estados conceptuales; la implementación puede usar `useState`, `useReducer` u otra solución sencilla aprobada.
