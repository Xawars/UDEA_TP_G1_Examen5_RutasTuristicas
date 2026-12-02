class Parada {
    constructor(json) {
        this.id = json ? json.id || 0 : 0;
        this.orden = json ? json.orden : null;
        this.nombre = json ? json.nombre : "";
        this.ruta = json && json.ruta ? new Ruta(json.ruta) : null;
        this.longitud = json ? json.longitud : null;
        this.latitud = json ? json.latitud : null;
        this.tiempo = json ? json.tiempo : null;
        this.descripcion = json ? json.descripcion : "";
    }
}
