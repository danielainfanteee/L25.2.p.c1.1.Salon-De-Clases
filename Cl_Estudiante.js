export default class Cl_Estudiante {
    constructor(n, e, s) {
        this.nombre = n;
        this.edad = e;
        this.sexo = s;
    }
    set nom(n) {
        this.nombre = n;
    }
    get nom() {
        return this.nombre;
    }
    set edades(e) {
        this.edad = e;
    }
    get edades() {
        return this.edad;
    }
    set sex(s) {
        this.sexo = s;
    }
    get sex() {
        return this.sexo;
    }
}
