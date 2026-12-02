# Preparación para despliegue en Render y Vercel

> Estado: configuración local preparada; no se creó ni configuró ningún servicio externo y no se realizó un despliegue.

## Requisitos previos

- Los dos `package.json` fijan Node.js en la línea `22.x`, compatible con el entorno verificado y con Vite 8. Render y Vercel ofrecen runtime Node 22.
- Mantener MongoDB Atlas como base de producción y crear/usar una base de producción separada de la base de pruebas.
- Definir los dominios HTTPS finales de la interfaz y la API y completar los valores secretos en los paneles correspondientes.
- Configurar en MongoDB Atlas el acceso de red para el servicio de Render de acuerdo con las IPs de salida disponibles en la región/tipo de servicio elegido. No abrir acceso a cualquier IP como solución de producción.

## Backend

La raíz del repositorio contiene `render.yaml`, con un servicio Node, `rootDir: backend`, `npm ci`, `npm start` y un chequeo en `GET /api/talleres`. Render asigna `PORT` al servicio. El Blueprint declara los valores no secretos directamente y solicita completar `MONGODB_URI` y `CORS_ORIGINS` durante la configuración inicial; no contiene credenciales.

Configurar estas variables en el panel seguro de Render (nunca en Git):

| Variable | Configuración de producción |
|---|---|
| `NODE_ENV` | `production` |
| `PORT` | Lo asigna Render; no fijar un puerto manualmente. La API ya admite esta variable. |
| `MONGODB_URI` | URI de MongoDB Atlas para la base de producción, guardada como secreto. |
| `CORS_ORIGINS` | Dominio HTTPS exacto de Vercel, sin rutas ni barra final. Si se necesita permitir más de un origen conocido, separarlos por comas. |
| `MONGODB_DNS_SERVERS` | Opcional. Omitirla para usar el resolvedor normal del host; establecerla solo si el resolvedor del host falla y se aprobó un resolver accesible desde ese entorno. |
| `MONGODB_TEST_URI` | No configurar en el proceso de producción. Se reserva para las pruebas de integración y apunta a una base separada. |

Comandos configurados para Render desde `backend/`:

```sh
npm ci
npm start
```

El proceso debe arrancar con `MONGODB_URI` de producción. El chequeo `GET /api/talleres` requiere que la API y MongoDB estén disponibles. Confirmar que la conexión Atlas admite la salida de red del servicio.

## Frontend

`frontend/vercel.json` declara el preset Vite, `npm ci`, `npm run build`, el directorio `dist` y un rewrite a `index.html` para navegación estática. Al importar el repositorio, seleccionar `frontend/` como raíz del proyecto Vercel.

Configurar `VITE_API_BASE_URL` en las variables de entorno de Vercel (al menos para Production y también Preview si se usarán previews) con la URL HTTPS pública de Render y el prefijo `/api`, por ejemplo `https://<servicio>.onrender.com/api`. Vite incorpora esta variable al bundle público durante la compilación: nunca poner secretos ni URI de base de datos en variables `VITE_*`. La URL de ejemplo debe reemplazarse por el dominio real antes de compilar.

Comandos configurados para Vercel desde `frontend/`:

```sh
npm ci
npm run build
```

El rewrite a `index.html` mantiene las rutas de la aplicación estática. Permitir en el backend, mediante `CORS_ORIGINS`, el origen HTTPS exacto elegido. Para dominios de Preview, agregar los orígenes concretos que se quieran permitir; la API no admite wildcard CORS.

## Verificaciones antes de autorizar la publicación

1. Comprobar las variables configuradas sin revelar sus valores y revisar que los secretos no se incluyan en logs, artefactos ni repositorio.
2. Ejecutar `npm test` en `backend/` con `MONGODB_TEST_URI` de base aislada y `npm test` y `npm run build` en `frontend/`.
3. Verificar conexión desde el host desplegado a MongoDB Atlas y ejecutar el flujo de talleres con datos aprobados.
4. Confirmar HTTPS, CORS y los dominios de los dos servicios.
5. Confirmar dominios, variables privadas, allowlist Atlas y opciones de Preview en los paneles de proveedores.
6. Ejecutar una prueba integral contra los servicios configurados y obtener aprobación antes de realizar el despliegue.

## Archivos de configuración preparados

- `render.yaml`: servicio backend y nombres de variables; secretos y dominio CORS se completan en Render, no se guardan en Git.
- `frontend/vercel.json`: comandos de instalación/compilación, salida estática y fallback SPA.
- Ambos `package.json` y lockfiles mantienen la versión mayor de Node compatible (22.x).
- `backend/.env.example` y `frontend/.env.example`: plantillas locales con valores de desarrollo; no son configuración de producción.

## Dependencia de fotografía remota

El encabezado carga una fotografía desde Unsplash. Si el sitio debe funcionar sin terceros, incorporar posteriormente un recurso local con licencia compatible y aprobación explícita. Fuente y crédito: [Tuan Nguyen en Unsplash](https://unsplash.com/photos/hands-shaping-clay-on-a-pottery-wheel-_fxvuMucGDs).
