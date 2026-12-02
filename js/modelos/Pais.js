class Pais {
    constructor(json) {
        this.id = json ? json.id || 0 : 0;
        this.nombre = json ? json.nombre : "";
        this.codigoalfa2 = json ? json.codigoalfa2 : "";
    }
}
