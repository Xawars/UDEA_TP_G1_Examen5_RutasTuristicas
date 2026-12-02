class Ciudad {
    constructor(json) {
        this.id = json ? json.id || 0 : 0;
        this.nombre = json ? json.nombre : "";
        this.pais = json && json.pais ? new Pais(json.pais) : null;
        this.longitud = json ? json.longitud : null;
        this.latitud = json ? json.latitud : null;
    }
}
