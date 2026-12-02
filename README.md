# Examen 5: Cliente AngularJS de Rutas Turísticas

Cliente web en HTML, Bootstrap 5.3.3 y AngularJS 1.8.2 que consume la API `apiRutasTuristicas` (Spring Boot, puerto 8080).

## Cómo abrirlo

1. Encender la API en el puerto 8080 (`mvn spring-boot:run` en el repo de la API). Solo puede haber una API en ese puerto.
2. Abrir `Rutas.html` con doble clic. Bootstrap y AngularJS se cargan desde internet.

## Qué incluye

- Lista de las 14 ciudades con su país. Al elegir una, se muestran sus rutas.
- Rutas de la ciudad: agregar, modificar, cancelar y eliminar. Validación de nombre obligatorio, tipo obligatorio y nombre no repetido en la ciudad.
- Paradas de la ruta seleccionada, ordenadas por `orden`: agregar, modificar, cancelar y eliminar. Validación de coordenadas (latitud entre -90 y 90, longitud entre -180 y 180).
- Mensajes de éxito, error y de API sin conexión.

## Estructura

```
Rutas.html                       Página única
documentacion.md                 Documentación detallada y pruebas sugeridas
js/
  app.js                         Módulo RutasTuristicasApp
  modelos/                       Pais, Ciudad, Tipo, Ruta, Parada
  servicios/                     Llamadas HTTP a la API
  controladores/ruta.controlador.js   Lógica de la pantalla
```

Para el detalle de qué hace cada archivo y qué probar, ver `documentacion.md`.
