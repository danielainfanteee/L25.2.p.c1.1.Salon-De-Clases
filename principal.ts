/* Sea un salón de clases en el DCyT, donde se procesan los datos de cada estudiante (Nombre, edad
y sexo). El dato sexo es una letra F o M (Femenino - Masculino). Se desean procesar estos registros de
estudiantes para determinar:

a) La edad promedio.
b) Nombre del estudiante con mayor edad.
c) Porcentaje de chicas que son mayor de edad.

El profesor informa que asisten Luis (16), Ana (19), José (20) y Carmen (18) */

import Cl_Estudiante from "./Cl_Estudiante";
import Cl_Salon from "./Cl_Salon";

let estu1: Cl_Estudiante = new Cl_Estudiante("Luis", 16, "M");
let estu2: Cl_Estudiante = new Cl_Estudiante("Ana", 19, "F");
let estu3: Cl_Estudiante = new Cl_Estudiante("José", 20, "M");
let estu4: Cl_Estudiante = new Cl_Estudiante("Carmen", 18, "F");

let salon: Cl_Salon = new Cl_Salon();
salon.procesarEstu(estu1);
salon.procesarEstu(estu2);
salon.procesarEstu(estu3);
salon.procesarEstu(estu4);

let salida: HTMLElement | null = document.getElementById("salida");
if (salida) {
    salida.innerHTML += `<h1> ESTUDIANTES </h1>`;
    salida.innerHTML += `<p> Edad promedio: ${salon.promedioEdad()}</p>`;
    salida.innerHTML += `<p> Estudiante con mayor edad: ${salon.estuMayorEdad()}</p>`;
    salida.innerHTML += `<p> Porcentaje de chicas mayores de edad: ${salon.chicasMayorEdad()}%</p>`;
} else {
    console.log("No se pudo encontrar el elemento");
}