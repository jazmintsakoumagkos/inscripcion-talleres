# Inscripción a talleres

Aplicación web para administrar talleres de un centro cultural, sus cupos e inscripciones. El sistema permite gestionar las actividades desde una interfaz web y consultar la disponibilidad de lugares.

## Aplicación publicada

- **Frontend:** https://inscripcion-talleres-peach.vercel.app/
- **Backend (API):** https://inscripcion-talleres.onrender.com
- **Base de datos:** MongoDB Atlas.

La aplicación está desplegada y conectada en producción. El frontend consume la API utilizando la variable `VITE_API_BASE_URL`, configurada con el prefijo `/api`.

## Funcionalidades

- Crear y listar talleres.
- Inscribir participantes respetando el cupo y evitando duplicados por email (sin distinguir mayúsculas y minúsculas).
- Cancelar inscripciones y liberar lugares.
- Consultar talleres disponibles y sus lugares restantes.
- Gestionar las operaciones desde la interfaz web.

## Tecnologías

- **Backend:** Node.js 22, Express, MongoDB y Mongoose.
- **Backend tests:** Jest y Supertest.
- **Frontend:** React, TypeScript y Vite.
- **Frontend tests:** Vitest y React Testing Library.
- **Base de datos:** MongoDB Atlas.
- **Despliegue:** Render (backend) y Vercel (frontend).

## Requisitos

- Node.js 22.12 o posterior.
- MongoDB local o una instancia MongoDB accesible.

## Backend local

Desde `backend/`:

1. Copiar `.env.example` como `.env` y ajustar `MONGODB_URI` a una base local de desarrollo.
2. Instalar dependencias con `npm install`.
3. Iniciar la API con `npm run dev` o `npm start`.

La API escucha en el puerto indicado por `PORT` (3000 por defecto). El contrato está en [`docs/api.md`](docs/api.md).

Configurar `CORS_ORIGINS` con los orígenes permitidos separados por coma; el valor de desarrollo predeterminado es `http://localhost:5173`. En producción, Render utiliza esta variable para permitir el origen público del frontend.

Si el resolvedor DNS del sistema no responde, `MONGODB_DNS_SERVERS` permite indicar servidores DNS separados por coma para la resolución SRV/TXT y de nodos Atlas.

## Frontend local

Desde `frontend/`:

1. Copiar `.env.example` como `.env` y configurar `VITE_API_BASE_URL` para que apunte a la API. En producción, el valor es `https://inscripcion-talleres.onrender.com/api`.
2. Instalar dependencias con `npm install`.
3. Iniciar Vite con `npm run dev`.

Ejecutar `npm run build` para verificar el paquete de producción y `npm test` para las pruebas de interfaz.

## Pruebas

Desde `backend/`, ejecutar `npm test`. Para las pruebas de integración, configurar `MONGODB_TEST_URI` para una base aislada cuyo nombre termine en `_test` o `-test`; la suite vacía y elimina esa base. No apuntar esa variable a una base con datos importantes. Sin esa variable, Jest ejecuta las validaciones HTTP y omite los casos de integración MongoDB.

Desde `frontend/`, ejecutar `npm test` para las pruebas de interfaz y `npm run build` para compilar la aplicación.

En la verificación previa al despliegue se informaron 20 pruebas de backend y 10 de frontend aprobadas. También se validaron manualmente los flujos principales desde la aplicación publicada.

## Variables de entorno

Consultar `backend/.env.example` y `frontend/.env.example` para conocer las variables necesarias. Las variables de producción se configuran en los paneles de Render y Vercel. Mantener los secretos en archivos `.env` locales o en los gestores de variables de cada proveedor; nunca publicar credenciales ni incluirlas en el repositorio.

Variables principales de producción:

- **Render:** `MONGODB_URI` y `CORS_ORIGINS`.
- **Vercel:** `VITE_API_BASE_URL=https://inscripcion-talleres.onrender.com/api`.

## Despliegue

El backend se publica como servicio Node.js en Render desde el directorio `backend/`, con `npm ci` como comando de instalación y `npm start` como comando de inicio. El frontend se publica en Vercel desde `frontend/`, utilizando Vite y el directorio de salida `dist`.

Los archivos `render.yaml` y `frontend/vercel.json` contienen la configuración de despliegue. Para más detalles, consultar [`docs/deployment.md`](docs/deployment.md).

El plan gratuito de Render puede suspender el servicio cuando permanece inactivo; la primera solicitud posterior puede tardar en responder mientras se reactiva.

La fotografía del encabezado se sirve desde Unsplash; el crédito del fotógrafo enlaza a la publicación original y la interfaz requiere conexión externa para cargarla.

## Evidencias académicas

Consultar [`docs/prompts.md`](docs/prompts.md) y [`docs/reflexion.md`](docs/reflexion.md).
