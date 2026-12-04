# MiBDP — FrontEnd

Aplicación web cliente para **Mi Base de Datos de Películas y Series (MiBDP)**, basada en la arquitectura de `JustDoItFE` (HTML5, CSS3 y JavaScript modular sin dependencias externas) y conectada por REST/JSON al BackEnd en **Spring Boot + JdbcTemplate**.

## Cómo ejecutarlo

1. Abre `index.html` o levanta un servidor estático local:
   ```sh
   python3 -m http.server 5500
   ```
   y entra a `http://localhost:5500`.
2. Por defecto inicia en **Modo Demo** (`useMock = true` en `js/api.js`) con los datos de `datosMiBDP.sql` en memoria.
3. Cuando el BackEnd en Spring Boot esté corriendo en `http://localhost:8080`, desmarca **Modo Demo** en el login o haz clic en el botón `Modo Demo` de la barra superior.

## Endpoints REST consumidos (`/api/v1`)

| Método | Endpoint | Uso |
|---|---|---|
| `GET` | `/api/v1/users` | Listar usuarios disponibles |
| `GET` | `/api/v1/places` | Listar `lugar_plataforma` |
| `GET` | `/api/v1/genres` | Listar `genero` |
| `GET` | `/api/v1/contents?userId={userId}` | Catálogo aprobado + títulos personales del usuario |
| `GET` | `/api/v1/contents/{id}` | Detalle de título, géneros, reparto, temporadas y capítulos |
| `POST` | `/api/v1/users/{userId}/contents` | Crear título personal (`estado = 'PENDIENTE'`) |
| `GET` | `/api/v1/people` | Listar actores/directores y sus títulos |
| `GET` | `/api/v1/users/{userId}/history` | Sesiones de `vw_historial_visualizacion` |
| `POST` | `/api/v1/users/{userId}/history` | Registrar `sesion_visualizacion` (incluye `completa`) |
| `DELETE` | `/api/v1/users/{userId}/history/{idSesion}` | Eliminar sesión |
| `GET` | `/api/v1/users/{userId}/watched-summary` | Resumen de `vw_contenido_visto` |
| `GET` | `/api/v1/users/{userId}/stats/watch-time` | Tiempo invertido por año (sesiones completas) |
| `GET` | `/api/v1/users/{userId}/watchlist` | Listar `lista_pendiente` |
| `POST` | `/api/v1/users/{userId}/watchlist` | Agregar a `lista_pendiente` |
| `DELETE` | `/api/v1/users/{userId}/watchlist/{idContenido}` | Quitar de `lista_pendiente` |
| `GET` | `/api/v1/users/{userId}/ratings` | Listar `calificacion` |
| `PUT` | `/api/v1/users/{userId}/ratings/{idContenido}` | Crear o actualizar `calificacion` |
| `DELETE` | `/api/v1/users/{userId}/ratings/{idContenido}` | Eliminar `calificacion` |
| `GET` | `/api/v1/users/{userId}/following` | IDs de personas seguidas (`seguimiento_persona`) |
| `POST` | `/api/v1/users/{userId}/following/{idPersona}` | Seguir persona |
| `DELETE` | `/api/v1/users/{userId}/following/{idPersona}` | Dejar de seguir persona |
