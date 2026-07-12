# API REST - Registro de Telas (sin MongoDB)

Práctica de laboratorio basada en el proyecto de ejemplo `ejemploAPITypeScript`
(Express + TypeScript), pero **sin MongoDB**: los registros se guardan en un
arreglo en memoria (`src/data/telas.data.ts`), que hace exactamente el mismo
papel que haría un `Model` de Mongoose, solo que sin base de datos externa.

## Estructura del proyecto

```
src/
  app.ts                     -> arranque del servidor
  models/Tela.ts             -> interfaz Tela
  data/telas.data.ts         -> "base de datos" en memoria (arreglo de telas)
  middleware/auth.middleware.ts -> verificación de JWT
  routes/auth.routes.ts      -> login (genera el JWT)
  routes/telas.routes.ts     -> CRUD de telas + reportes en PDF
  utils/pdf.ts                -> generación de reportes PDF con pdfkit
```

## Instalación

```bash
npm install
```

## Ejecutar en desarrollo

```bash
npm run dev
```

El servidor corre en `http://localhost:3000`

## Compilar y ejecutar en producción

```bash
npm run build
npm start
```

## Autenticación

Todas las rutas de `/telas` requieren un token JWT (duración 10 minutos).

### 1. Iniciar sesión

```
POST /auth/login
Content-Type: application/json

{
  "usuario": "admin",
  "password": "1234"
}
```

Respuesta:
```json
{
  "mensaje": "Login exitoso",
  "token": "eyJhbGciOi..."
}
```

### 2. Usar el token en las demás peticiones

Agregar el header en cada petición a `/telas`:

```
Authorization: Bearer <token>
```

Si el token expira (10 minutos) o no se envía, la API responde `401`.

## Endpoints de telas

| Método | Ruta                          | Descripción                                   |
|--------|-------------------------------|------------------------------------------------|
| GET    | /telas                        | Lista todas las telas                          |
| GET    | /telas/:id                    | Consulta una tela por id                       |
| GET    | /telas/buscar/nombre?valor=x  | Consulta telas por nombre (coincidencia parcial)|
| POST   | /telas                        | Registra una nueva tela                        |
| PUT    | /telas/:id                    | Edita una tela existente por id                |
| DELETE | /telas/:id                    | Elimina una tela por id                        |
| GET    | /telas/reporte                | Reporte PDF de todas las telas                 |
| GET    | /telas/reporte?nombre=x       | Reporte PDF filtrado por nombre                |
| GET    | /telas/reporte/:id            | Reporte PDF de una tela específica             |

### Ejemplo de body para POST/PUT

```json
{
  "nombre_tela": "Algodón",
  "metros_tela": 120,
  "color_tela": "Blanco",
  "calidad_tela": "1era",
  "fecha_ingreso": "2026-07-01"
}
```

`calidad_tela` solo acepta: `"1era"`, `"2da"` o `"3era"`.

## Nota sobre el reemplazo de MongoDB

En vez de un `Model` de Mongoose conectado a una base de datos, este proyecto
usa un arreglo (`telas`) exportado desde `src/data/telas.data.ts`. Las rutas
lo importan y hacen `find`, `filter`, `push`, `splice`, igual que harías con
Mongoose pero de forma síncrona y en memoria.

**Importante:** los datos se pierden cada vez que se reinicia el servidor,
porque no se guardan en disco. Si necesitas persistencia real, la opción más
simple sería usar `lowdb` para escribir ese mismo arreglo a un archivo
`db.json` después de cada cambio.

## Carpeta `reportes/`

Cada vez que se llama a alguno de los endpoints `GET /telas/reporte*`, el PDF
se envía al cliente **y además** se guarda una copia en la carpeta
`reportes/` en la raíz del proyecto, con nombre `reporte_<fecha-hora>.pdf`.
Esto es útil para llevar un historial de los reportes generados.

## Frontend (tabla, edición, eliminar con confirmación)

Este repositorio solo contiene el backend (API REST). Para la parte de
"mostrar todas las telas en una tabla con buena presentación", "editar" y
"eliminar pidiendo confirmación" que pide la práctica, se debe construir un
cliente (HTML/JS, React, etc.) que consuma estos endpoints. Si quieres, te
puedo generar también ese frontend.
