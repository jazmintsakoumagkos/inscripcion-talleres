# Inscripción a talleres

Aplicación para administrar talleres de un centro cultural, sus cupos e inscripciones.

## Funcionalidades
- Crear y listar talleres.
- Inscribir participantes respetando el cupo y evitando duplicados por email.
- Cancelar inscripciones y liberar lugares.
- Consultar talleres disponibles y sus lugares restantes.

## Tecnologías
- Backend: Node.js, Express, MongoDB y Mongoose.
- Backend tests: Jest y Supertest.
- Frontend: React, TypeScript y Vite.
- Frontend tests: Vitest y React Testing Library.

## Requisitos
- Node.js 20.19 o posterior, o 22.12 o posterior (requisito de Vite 8).
- MongoDB local o una instancia MongoDB accesible.

## Backend local
Desde `backend/`:
1. Copiar `.env.example` como `.env` y ajustar `MONGODB_URI` a una base local de desarrollo.
2. Instalar dependencias con `npm install`.
3. Iniciar la API con `npm run dev` o `npm start`.

La API escucha en el puerto indicado por `PORT` (3000 por defecto). El contrato está en `docs/api.md`.
Configurar `CORS_ORIGINS` con los orígenes permitidos separados por coma; el valor de desarrollo predeterminado es `http://localhost:5173`.
Si el resolvedor DNS del sistema no responde, `MONGODB_DNS_SERVERS` permite indicar servidores DNS separados por coma para la resolución SRV/TXT y de nodos Atlas. En esta máquina el DNS local de `127.0.0.1` no respondió; `8.8.8.8` resolvió correctamente durante el diagnóstico.

## Frontend local
Desde `frontend/`:
1. Copiar `.env.example` como `.env` y confirmar que `VITE_API_BASE_URL` apunta a la API.
2. Instalar dependencias con `npm install`.
3. Iniciar Vite con `npm run dev`.

La aplicación permite crear talleres, revisar cupos, inscribir participantes y cancelar inscripciones. Ejecutar `npm run build` para verificar el paquete de producción y `npm test` para las pruebas de interfaz.

## Pruebas del backend
Configurar `MONGODB_TEST_URI` para una base aislada cuyo nombre termine en `_test` o `-test`; la suite vacía y elimina esa base. No apuntar esa variable a una base con datos importantes. Sin esa variable, Jest ejecuta las validaciones HTTP y omite los casos de integración MongoDB.

Desde `backend/`, ejecutar `npm test`.

## Variables de entorno
Consultar `backend/.env.example`. Mantener los secretos en `.env` local y nunca publicar credenciales.

## Despliegue
La preparación de despliegue está dirigida a Render (API) y Vercel (frontend), sin servicios externos configurados ni despliegue realizado. Los archivos `render.yaml` y `frontend/vercel.json` contienen la configuración local; los dominios y valores secretos se completan por separado en los paneles de cada proveedor. Ver [`docs/deployment.md`](docs/deployment.md).

La fotografía del encabezado se sirve desde Unsplash; el crédito del fotógrafo enlaza a la publicación original y la interfaz requiere conexión externa para cargarla.

## Evidencias académicas
Consultar `docs/prompts.md` y `docs/reflexion.md`.
