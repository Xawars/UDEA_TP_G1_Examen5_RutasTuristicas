# Examen 5: Cliente AngularJS de Rutas Turísticas

Cliente web en HTML, Bootstrap 5.3.3 y AngularJS 1.8.2 para la API `apiRutasTuristicas` (Spring Boot, puerto 8080).

## Cómo abrirlo

1. Encender la API en el puerto 8080 (`mvn spring-boot:run` en el repo `UDEA_TP_G1_ApiRutasTuristicas`). Solo puede haber una API en el 8080.
2. Abrir `Rutas.html` con doble clic. Carga Bootstrap, Bootstrap Icons y AngularJS desde internet, así que hace falta conexión.

Si la API está apagada, la página muestra: "No hay conexión con la API. Revisa que esté encendida en http://localhost:8080."

## Estructura de carpetas

```
cliente/
├── Rutas.html                       Única página: ciudades, rutas y paradas
├── documentacion.md                 Este archivo
└── js/
    ├── app.js                       Crea el módulo RutasTuristicasApp
    ├── modelos/                     Forma de los datos que llegan de la API
    │   ├── Pais.js
    │   ├── Ciudad.js
    │   ├── Tipo.js
    │   ├── Ruta.js
    │   └── Parada.js
    ├── servicios/                   Llamadas HTTP a la API (devuelven promesas)
    │   ├── ciudad.servicio.js       listar
    │   ├── tipo.servicio.js         listar
    │   ├── ruta.servicio.js         listarPorCiudad, agregar, modificar, eliminar
    │   └── parada.servicio.js       listarPorRuta, agregar, modificar, eliminar
    └── controladores/
        └── ruta.controlador.js      RutaControlador: toda la lógica de la pantalla
```

Orden de los `<script>` en `Rutas.html`: `app.js`, modelos, servicios, controlador. Así cada archivo encuentra lo que necesita cuando se carga.

## Qué hace cada archivo

- **`app.js`**: `var app = angular.module("RutasTuristicasApp", [])`. Es el único lugar donde se crea el módulo.
- **Modelos**: convierten el JSON de la API en objetos. Usan `id || 0` para que un alta siempre mande `id`. La API de Spring Boot 4 lo exige, o responde 400.
- **Servicios**: `$http` contra `http://localhost:8080/api/<recurso>/`. Devuelven `respuesta.data`. El eliminar usa `` `${URL}${id}` ``.
- **`ruta.controlador.js`**: una sola controladora para la pantalla, porque la vista es una sola.
  - Ciudades y tipos: carga inicial.
  - Rutas: listar por ciudad, seleccionar, agregar, modificar (con `angular.copy`), cancelar y eliminar con confirmación.
  - Paradas: listar por ruta (la API ya las devuelve en orden de `orden`), seleccionar, agregar, modificar, cancelar y eliminar con confirmación.
  - Mensajes: aviso que se oculta a los 5 segundos. Cuando la API no responde, usa `avisarError`.
  - Al cambiar de ciudad, de ruta o al borrar la ruta seleccionada, limpia el formulario y la tabla de paradas.
- **`Rutas.html`**: tres zonas. Ciudades arriba, rutas de la ciudad a la izquierda, paradas de la ruta a la derecha.

## Qué probar

Con la base en su estado normal (2 rutas, 6 paradas, 14 ciudades, 2 tipos, 16 países):

1. **Ciudades**: aparecen 14 botones con el nombre y el país. Al elegir París se listan rutas y se muestra la de "Crucero Histórico por el Sena".
2. **Ciudad sin rutas**: Roma muestra "Esta ciudad todavía no tiene rutas.".
3. **Rutas**:
   - Alta sin tipo: el navegador no deja enviar (campo obligatorio).
   - Alta con nombre y tipo: aparece en la lista y el formulario se limpia.
   - Editar: carga nombre y tipo. Cancelar descarta los cambios. Guardar muestra "Ruta modificada.".
   - Nombre repetido en la misma ciudad: aviso rojo, el formulario conserva lo escrito.
   - Eliminar una ruta con paradas: "No se pudo eliminar la ruta. Si tiene paradas, elimínalas primero." y la ruta sigue.
   - Eliminar una ruta sin paradas: "Ruta eliminada.".
4. **Paradas**:
   - Al elegir una ruta, sus paradas salen ordenadas por `orden` con longitud, latitud y minutos.
   - Alta, edición y eliminación con los mensajes "Parada agregada.", "Parada modificada." y "Parada eliminada.".
   - Nombre repetido en la misma ruta: aviso rojo.
   - Latitud entre -90 y 90, longitud entre -180 y 180. Con 91 o -181 el formulario no envía.
   - Tiempo y descripción son opcionales.
5. **API apagada**: con la API apagada, al cargar la página aparece el aviso de conexión.

Después de probar, borrar las filas de prueba para que la base quede con 2 rutas y 6 paradas.

## Notas técnicas

- `Rutas.html` se probó en el navegador sirviéndolo con `http://127.0.0.1` (`python -m http.server`). El navegador de Cursor bloquea `file://`. Abrirlo con doble clic también debería funcionar porque la API tiene `@CrossOrigin("*")`, pero conviene probarlo así antes de entregar.
- Los campos de texto llevan `maxlength="50"` porque la base usa `varchar(50)` para nombres.
- Latitud y longitud se guardan como `numeric(10,7)`.
- El cliente no tiene mapa. El profesor dijo que el mapa no es obligatorio.
- La API ya devuelve las paradas ordenadas (`findByRutaIdOrderByOrdenAsc`). La tabla además usa `orderBy:'orden'` en el `ng-repeat` como seguro.
