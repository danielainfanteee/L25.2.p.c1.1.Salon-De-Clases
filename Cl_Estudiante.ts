export default class Cl_Estudiante {
    private nombre: string;
    private edad: number;
    private sexo: string;

    constructor (n: string, e: number, s: string){
        this.nombre = n;
        this.edad = e;
        this.sexo = s;
    }

    set nom (n:string) {
        this.nombre = n;
    }

    get nom(): string {
        return this.nombre;
    }

    set edades (e: number) {
        this.edad = e;
    }

    get edades(): number {
        return this.edad;
    }

    set sex (s: string) {
        this.sexo = s;
    }

    get sex (): string {
        return this.sexo;
    }


}