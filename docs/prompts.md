# Registro de prompts y uso de IA

Este documento registra los prompts relevantes utilizados durante el desarrollo. Completarlo con los mensajes reales y resultados observados. No reconstruir conversaciones ni atribuir a Claude resultados que no produjo.

## Registro 1 — Prompt elaborado con asistencia de Claude

- Fecha:
- Herramienta y modelo:
- Objetivo:
- ¿Cómo ayudó Claude a formular o mejorar el prompt?:
- Preguntas que hizo Claude y respuestas proporcionadas:
- Prompt final exacto:

### Estructura de cinco partes
1. Objetivo:
2. Contexto:
3. Restricciones:
4. Formato de respuesta:
5. Criterios de finalización:

### Resultado
- Plan propuesto por Claude:
- Captura de pantalla del plan:
- Cambios solicitados por mí antes de aprobar:
- Decisión final y justificación:

## Registro 2 — Backend

- Fecha: 2026-12-01.
- Herramienta: Codex.
- Historia de usuario: implementar el backend completo del sistema según `AGENTS.md` y la documentación del proyecto.
- Prompt exacto: “Implementá el backend completo del sistema según AGENTS.md y la documentación existente. Respetá la arquitectura acordada, las reglas de negocio y el contrato de API. Incluí configuración, validaciones y pruebas. Actualizá la documentación correspondiente y dejá el backend listo para integrarse con el frontend.”
- Decisión de contrato confirmada por el usuario: respuestas JSON `{success,data}` y `{success:false,error:{code,message}}`; crear/inscribir 201; cancelar 200 con mensaje; fechas `YYYY-MM-DD`; textos no vacíos, email válido y cupo entero positivo, sin límites de longitud inventados.
- Archivos creados: `backend/package.json`, `backend/package-lock.json`, `backend/.env.example`, `backend/jest.config.js`, `backend/src/` (configuración, app, servidor, modelo, rutas, controlador, servicio, middleware y utilidades), `backend/tests/talleres.test.js` y `backend/tests/validation.test.js`.
- Documentación actualizada: `docs/api.md` y `README.md`.
- Resultado real: backend implementado con Express/Mongoose; inscripción atómica condicionada por capacidad y email; errores consistentes; variables de entorno con ejemplo ficticio. Instalación autorizada: `npm install` añadió 362 paquetes y reportó 0 vulnerabilidades.
- Pruebas y verificaciones reales: `node --check` para los archivos JavaScript terminó sin errores; `npm test` con permiso para abrir puertos locales: 5 pruebas HTTP aprobadas, 15 pruebas de integración omitidas porque no hay `MONGODB_TEST_URI` ni servidor MongoDB local. La primera ejecución en sandbox falló con `EACCES 127.0.0.1` antes de ejecutar las aserciones.
- Seguimiento de conexión Atlas: se comprobó sin mostrar URI/credenciales que el SRV/TXT y TCP/27017 del clúster responden por DNS público y que Mongoose autentica. El resolvedor local de Windows apuntaba a `127.0.0.1` y agotaba tiempo o rechazaba solicitudes. Se implementó `MONGODB_DNS_SERVERS` opcional usando módulos DNS de Node, sin dependencia nueva; la URI de producción se dejó intacta y se configuró `MONGODB_TEST_URI` con otra base del mismo clúster.
- Resolución completada: `connectDatabase(MONGODB_URI)` conectó mediante el DNS alternativo configurado; el handshake a `MONGODB_TEST_URI` también conectó. La suite de integración ejecutó 20/20 pruebas aprobadas en la base distinta `*_test`; el chequeo posterior confirmó 0 colecciones en la base de pruebas. No se ejecutaron operaciones de escritura/lectura sobre la base de producción y no se cambió la configuración del clúster en Atlas. `backend/.env` sigue ignorado; se añadieron únicamente las variables DNS y URI de pruebas, preservando el texto de credenciales original y sin imprimir sus valores.
- Corrección: se añadió `dotenv/config` para leer variables de prueba del `.env` local y se separaron pruebas HTTP de validación de las pruebas de integración que requieren MongoDB.
- Captura de pantalla: no generada en esta sesión.

## Registro 3 — Pruebas del backend

- Fecha:
- Prompt exacto:
- Escenarios solicitados:
- Resultado real:
- Casos fallidos y análisis:

## Registro 4 — Frontend

- Fecha: 2026-12-01.
- Historia de usuario: completar la interfaz React pendiente según AGENTS.md y el contrato de API vigente.
- Prompt exacto: “Verificá la configuración de entorno y la conexión con MongoDB. Continuá con la implementación pendiente del proyecto según AGENTS.md. No modifiques ni expongas las credenciales del .env.”
- Resultado real: URI presente en `backend/.env` (valor no leído en la salida ni expuesto); el intento de conexión aislado terminó en `ECONNREFUSED`. No se modificó `.env`. Se creó `frontend/` con configuración React/TypeScript/Vite, servicios HTTP, tipos, formularios para crear/inscribir/cancelar, estados de carga/error/vacío y pruebas Vitest/Testing Library. Se agregó el peer requerido `@testing-library/dom`.
- Instalación autorizada: `npm install --legacy-peer-deps` instaló 109 paquetes, luego `npm install --save-dev @testing-library/dom --legacy-peer-deps` añadió 13; ambos reportaron 0 vulnerabilidades. El primer `npm install` falló por un error interno de Arborist al resolver peers; el modo legacy fue usado tras verificar la necesidad del peer y luego `npm ls --depth=0` confirmó los paquetes directos.
- Pruebas ejecutadas: `npm run build` finalizó correctamente. `npm test` finalizó con 6 pruebas aprobadas.
- Correcciones: se quitó el uso de tipografías remotas; se añadieron encabezados CORS configurables en el backend para la integración navegador/API; se corrigieron una consulta de prueba accesible y limpieza entre pruebas tras analizar los fallos observados.

## Registro 5 — Revisión independiente

- Fecha:
- Skill utilizada:
- Archivos revisados:
- Hallazgo real:
- Evidencia para reproducirlo:
- Corrección aprobada y aplicada:
- Prueba que confirmó la corrección:

## Registro 6 — Rediseño y preparación para producción

- Fecha: 2026-12-01.
- Herramienta: Codex.
- Prompt exacto: “Continuá el proyecto desde su estado actual y respetá las instrucciones de `AGENTS.md`. Adaptá la interfaz al estilo café/acogedor con la paleta oliva, marfil, salvia y arena; ejecutá pruebas y compilación frontend; verificá la comunicación frontend/API/MongoDB Atlas y flujos de creación, inscripción, duplicados, cancelación y cupos; volvé a ejecutar las pruebas, revisá variables y secretos, confirmá que `MONGODB_DNS_SERVERS` sea opcional en producción, prepará configuración de despliegue sin desplegar y actualizá Trello/documentación.”
- Decisión visual adicional aprobada: usar una imagen remota tras informarse que el generador integrado no estaba disponible.
- Cambios realizados: se aplicó la paleta acordada a `frontend/src/styles.css`, con layout adaptable; el encabezado usa una foto de Tuan Nguyen servida por Unsplash con crédito enlazado. Se creó `docs/deployment.md` con pasos y variables para un despliegue futuro, sin elegir proveedor ni publicar servicios; se enlazó desde el README.
- Validaciones reales: frontend `npm test` pasó 6/6 y `npm run build` terminó correctamente. Backend `npm test` pasó 20/20 con integración a Atlas y base de pruebas separada. La API local se inició con `MONGODB_TEST_URI` seleccionada antes de importar el servidor. Llamadas HTTP de flujo completo pasaron: alta, inscripción (1 lugar restante), duplicado (409 `EMAIL_ALREADY_REGISTERED`), cancelación (recuperó dos lugares) y ocupación del último lugar (0 disponibles).
- Seguridad/configuración: `backend/.env` está ignorado por Git y se revisó la presencia de variables sin imprimir sus valores. `MONGODB_DNS_SERVERS` es opcional por código: al omitirse, la conexión no pasa resolver personalizado y usa DNS del sistema. `docs/deployment.md` señala dejarla sin configurar en producción salvo que el DNS del host falle y exista un resolver aprobado. La URI productiva no se usó para los flujos.
- Límite de verificación: no se pudo completar el recorrido visual en navegador; los intentos en navegador integrado fallaron con timeout contra `localhost:5173` y la automatización de Edge quedó inaccesible. Las pruebas de UI usan mocks HTTP y pasaron, pero eso no equivale a una comprobación visual real. HU-06 permanece En progreso en Trello; se agregó un comentario con los resultados observados y esta pendiente.
- Preparación de producción: documentación de variables, comandos, Atlas, CORS y publicación estática lista; no se realizó despliegue y no se eligió proveedor.

## Registro 7 — Ajustes de idioma, fechas y cupo

- Fecha: 2026-12-02.
- Herramienta: Codex.
- Prompt exacto: “Continuá el proyecto desde su estado actual. Antes del despliegue, corregí estos detalles de la interfaz: traducí al español todos los textos visibles que todavía estén en inglés; unificá la presentación e interacción de todas las fechas visibles en DD/MM/AAAA manteniendo YYYY-MM-DD para la API; corregí el campo numérico de cupo para permitir borrar el valor y escribir otro, conservando sus validaciones. No rehagas funcionalidades ni alteres innecesariamente el backend. Probá los cambios, ejecutá pruebas y compilación del frontend, actualizá documentación y Trello e informá resultados y pendientes.”
- Criterios aplicados: los formularios muestran errores propios en español; fechas de talleres se muestran y se ingresan como `DD/MM/AAAA`, validando el calendario y convirtiéndose a `YYYY-MM-DD` al enviar; el cupo permanece como texto durante la edición y solo se acepta como entero positivo antes de llamar a la API.
- Archivos cambiados: `frontend/src/components/TallerForm.tsx`, `frontend/src/components/TallerCard.tsx`, `frontend/src/pages/TalleresPage.test.tsx`, `frontend/src/components/TallerCard.test.tsx`, `frontend/src/utils/date.ts`, `frontend/src/utils/date.test.ts`, `docs/prompts.md`. `frontend/index.html` ya tenía `lang="es"` y no requirió cambios.
- Verificación real: `npm test` pasó con 10/10 pruebas en 3 archivos; `npm run build` completó TypeScript y Vite sin errores; `git diff --check` no encontró errores de whitespace. Las pruebas cubren formato y validación de fechas, envío del formato ISO, fechas visibles, edición del cupo al borrarlo/reemplazarlo, rechazo de cupo fraccionario y correo inválido.
- Límite: no se modificó backend y no se repitió la comprobación externa de API/Atlas, pues este ajuste fue de presentación e interacción; la integración de servicios sigue cubierta por pruebas frontend con mocks, no por una sesión nueva del navegador.
- Trello: se agregó comentario a HU-06 con los resultados observados; la tarjeta continúa En progreso porque aún falta completar la verificación integral previa al despliegue.

## Registro 8 — Preparación para Render y Vercel

- Fecha: 2026-12-02.
- Herramienta: Codex.
- Prompt exacto: “Prepará el proyecto para su despliegue en Render (backend) y Vercel (frontend). Revisá la configuración actual y realizá los ajustes técnicos necesarios para producción, incluyendo variables de entorno, conexión entre frontend y backend, CORS y configuración de compilación. No modifiques funcionalidades existentes, no expongas credenciales ni subas archivos `.env` a GitHub. No realices el despliegue ni configures servicios externos. Ejecutá las pruebas y compilaciones correspondientes. Actualizá la documentación y Trello con los avances reales.”
- Cambios reales: se agregó `render.yaml` con el servicio de API en `backend/`, comandos de instalación/inicio, chequeo `GET /api/talleres` y nombres de variables no secretas; `MONGODB_URI` y `CORS_ORIGINS` quedan como valores a proporcionar en Render. Se agregó `frontend/vercel.json` con Vite, `npm ci`, `npm run build`, salida `dist` y fallback SPA. Se limitó Node a `22.x` en ambos manifiestos y lockfiles, compatible con el entorno comprobado. Se actualizó `docs/deployment.md` y el apartado de despliegue en `README.md` con raíces de proyecto, URL pública de API, CORS, Atlas y configuración pendiente en los paneles.
- Seguridad: no se leyeron ni escribieron valores de `.env`; `git check-ignore` confirmó que `backend/.env` y `frontend/.env` están ignorados y `git ls-files` no los encontró versionados. `render.yaml` no contiene valores de URI ni dominios reales. No se contactaron ni configuraron paneles externos.
- Verificaciones: Node local `v22.23.1`; suites backend 20/20 aprobadas con acceso a loopback/red y base de pruebas aislada; suite frontend 10/10 aprobadas; `npm run build` del frontend compiló TypeScript y Vite correctamente. Los archivos Render YAML y Vercel JSON y la consistencia de versiones de Node en manifiestos/lockfiles se validaron mediante parsers y comprobaciones estructurales. `git diff --check` no reportó errores.
- Incidencia del entorno: la primera ejecución de backend dentro del sandbox falló por `EACCES` en sockets loopback y timeout de la conexión Atlas; la misma suite pasó completa al repetirse con permisos de red/loopback. No se cambiaron pruebas ni configuración de MongoDB.
- Pendiente antes de desplegar: configurar en Render la URI de producción y el origen HTTPS de Vercel; definir `VITE_API_BASE_URL` con la URL real de Render en Vercel; revisar el acceso de red Atlas para el servicio Render; importar `frontend/` como raíz de proyecto Vercel; verificar los dominios, CORS y flujos en los servicios configurados. No se realizó despliegue.
- Trello: se agregó comentario a HU-06 con la preparación y resultados; la tarjeta no se marcó terminada.

## Evidencia adicional
Guardar capturas reales en una carpeta `docs/evidence/` y describir aquí qué demuestra cada una. No incluir claves, tokens, contraseñas ni datos personales.
