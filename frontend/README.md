# MiBDP — FrontEnd

## Cómo ejecutarlo

1. Asegúrate de tener el BackEnd corriendo en `http://localhost:8080`.
2. Abre `index.html` o levanta un servidor estático local:
   ```sh
   python3 -m http.server 5500
   ```
   y entra a `http://localhost:5500`.

## Estructura del proyecto

- `index.html`: Pantalla de inicio de sesión, vistas principales y diálogos modales.
- `css/styles.css`: Estilos responsivos y componentes visuales.
- `js/api.js`: Cliente REST (`/api/v1/...`).
- `js/app.js`: Lógica de interfaz, filtros, sesión y renderizado.
