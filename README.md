# MiBDP — FrontEnd

Aplicación web cliente para **Mi Base de Datos de Películas y Series (MiBDP)**, diseñada siguiendo la arquitectura del proyecto de referencia `JustDoItFE` (HTML5, CSS3 y JavaScript modular sin dependencias externas) y lista para conectarse por REST/JSON a un BackEnd en **Spring Boot + JdbcTemplate**.

## Cómo ejecutarlo

1. Abre `index.html` directamente en tu navegador o levanta un servidor estático local:
   ```sh
   python3 -m http.server 5500
   ```
   y entra a `http://localhost:5500`.
2. Por defecto inicia en **Modo Demo** (`useMock = true` en `js/api.js`), usando los datos reales de `datosMiBDP.sql` en memoria para poder probar todas las pantallas antes de tener el BackEnd listo.
3. Cuando el BackEnd en Spring Boot esté corriendo en `http://localhost:8080` con CORS habilitado, desmarca **Modo Demo** en la pantalla de inicio (o haz clic en el botón `Modo Demo` en la barra superior).

## Estructura del proyecto

- `index.html`: Vistas (selector de usuario, catálogo, historial y estadísticas, pendientes, calificaciones, personas, consola API) y diálogos modales.
- `css/styles.css`: Estilos responsivos y componentes visuales.
- `js/mockData.js`: Datos de prueba extraídos de `datosMiBDP.sql` para el Modo Demo.
- `js/api.js`: Cliente REST (`/api/v1/...`) y simulador local cuando `useMock = true`.
- `js/app.js`: Lógica de interfaz, filtros, manejo de sesión y renderizado.

## Contrato REST esperado del BackEnd (`/api/v1`)

| Método | Endpoint | Uso en el FrontEnd |
|---|---|---|
| `GET` | `/api/v1/users` | Listar usuarios disponibles para iniciar sesión |
| `GET` | `/api/v1/places` | Listar lugares y plataformas (`lugar_plataforma`) |
| `GET` | `/api/v1/contents` | Catálogo general (`contenido_audiovisual` + `pelicula` / `serie`) |
| `GET` | `/api/v1/contents/{id}` | Detalle de título, reparto (`reparto_persona_contenido`), temporadas y capítulos |
| `GET` | `/api/v1/people` | Personas (`persona`) con sus roles y títulos |
| `GET` | `/api/v1/users/{userId}/history` | Historial (`vw_historial_visualizacion`), admite filtros `?idLugar=&tipoLugar=&anio=` |
| `POST` | `/api/v1/users/{userId}/history` | Registrar sesión en `historial_visualizacion` |
| `DELETE` | `/api/v1/users/{userId}/history/{idSesion}` | Eliminar una sesión del historial |
| `GET` | `/api/v1/users/{userId}/watched-summary` | Resumen visto/viendo (`vw_contenido_visto`) |
| `GET` | `/api/v1/users/{userId}/stats/watch-time` | Tiempo total invertido por año |
| `GET` | `/api/v1/users/{userId}/watchlist` | Listar `lista_pendiente` |
| `POST` | `/api/v1/users/{userId}/watchlist` | Agregar a `lista_pendiente` (`{ "idContenido": 1 }`) |
| `DELETE` | `/api/v1/users/{userId}/watchlist/{idContenido}` | Quitar de `lista_pendiente` |
| `GET` | `/api/v1/users/{userId}/ratings` | Listar `calificacion` del usuario |
| `PUT` | `/api/v1/users/{userId}/ratings/{idContenido}` | Crear o actualizar `calificacion` (`{ "puntuacion": 9, "comentario": "..." }`) |
| `DELETE` | `/api/v1/users/{userId}/ratings/{idContenido}` | Eliminar `calificacion` |
| `GET` | `/api/v1/users/{userId}/following` | Lista de `idPersona` seguidos (`seguimiento_persona`) |
| `POST` | `/api/v1/users/{userId}/following/{idPersona}` | Seguir a una persona |
| `DELETE` | `/api/v1/users/{userId}/following/{idPersona}` | Dejar de seguir a una persona |
