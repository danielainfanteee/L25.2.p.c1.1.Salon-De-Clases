import Cl_Estudiante from "./Cl_Estudiante";

export default class Cl_Salon {
    private acEdad: number = 0;
    private cntEstudiantes: number = 0;
    private mayEdad: number = -Infinity;
    private nombreEdadMayor: string = "";
    private cntMujeres: number = 0;


    procesarEstu(e: Cl_Estudiante): void {

        this.acEdad += e.edades;
        this.cntEstudiantes++;

        if(e.edades > this.mayEdad) {
            this.mayEdad = e.edades;
            this.nombreEdadMayor = e.nom;
        }

        if(e.sex === "F" && e.edades >= 18) {
            this.cntMujeres++;
        }
    }

    promedioEdad(){
        if (this.cntEstudiantes > 0) {
            return this.acEdad / this.cntEstudiantes;
        } else {
            console.error("No ingresó una cantidad válida de estudiantes.");
        }
    }

    estuMayorEdad(){
        return this.nombreEdadMayor;
    }

    chicasMayorEdad(){
        if (this.cntEstudiantes > 0) {
            return (this.cntMujeres / this.cntEstudiantes) * 100;
        } else {
            console.error("Error");
        }
    }
    
}