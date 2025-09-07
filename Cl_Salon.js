export default class Cl_Salon {
    constructor() {
        this.acEdad = 0;
        this.cntEstudiantes = 0;
        this.mayEdad = -Infinity;
        this.nombreEdadMayor = "";
        this.cntMujeres = 0;
    }
    procesarEstu(e) {
        this.acEdad += e.edades;
        this.cntEstudiantes++;
        if (e.edades > this.mayEdad) {
            this.mayEdad = e.edades;
            this.nombreEdadMayor = e.nom;
        }
        if (e.sex === "F" && e.edades >= 18) {
            this.cntMujeres++;
        }
    }
    promedioEdad() {
        if (this.cntEstudiantes > 0) {
            return this.acEdad / this.cntEstudiantes;
        }
        else {
            console.error("No ingresó una cantidad válida de estudiantes.");
        }
    }
    estuMayorEdad() {
        return this.nombreEdadMayor;
    }
    chicasMayorEdad() {
        if (this.cntEstudiantes > 0) {
            return (this.cntMujeres / this.cntEstudiantes) * 100;
        }
        else {
            console.error("Error");
        }
    }
}
