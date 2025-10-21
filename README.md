# Simulador de Divisas con Comisión (simple)

Descripción
- Aplicación web simple para simular conversiones de USD a MXN con comisión.
- Calcula la comisión en MXN y el monto neto por operación, muestra un listado de operaciones y un resumen.

Tecnologías
- HTML, CSS, JavaScript (módulo ES)
- SweetAlert2 (para alertas)

Requisitos
- Navegador moderno con soporte ES Modules.
- (Opcional) Servidor estático para servir archivos (Live Server, http-server o `python -m http.server`).

Instalación y ejecución
1. Clonar o descargar el repositorio.
2. Abrir `index.html` directamente en el navegador o iniciar un servidor estático en la carpeta del proyecto:
   - Live Server (VS Code) o
   - `python -m http.server 8000` y navegar a `http://localhost:8000`

Uso
- Ingresar el monto en USD.
- Proveer o cargar el tipo de cambio (TC) con el botón "Cargar TC" si la función está implementada.
- (Opcional) Ingresar la comisión en %.
- Hacer clic en "Agregar" para registrar la operación.
- Usar "Limpiar todo" para eliminar todas las operaciones.
- El listado muestra cada operación con número, monto, TC, comisión en MXN y neto en MXN.

Estructura de archivos
- index.html — Interfaz principal.
- js/app.js — Lógica de la aplicación (módulo).
- css/style.css — Estilos.
- (Dependencia externa) SweetAlert2 via CDN.

Contribuciones
- Abrir issues o pull requests para mejoras o correcciones.

Licencia
- MIT (u otra según convenga).