"use strict";
//Ejercicio 3:
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    constructor(fechaNacimiento) {
        this.fechaNacimiento = fechaNacimiento;
    }
    verificarEdad() {
        const hoy = new Date();
        const edad = hoy.getFullYear() - this.fechaNacimiento.getFullYear();
        if (edad >= 0 && edad <= 2) {
            console.log("La persona es un bebé");
        }
        else if (edad > 2 && edad <= 10) {
            console.log("La persona es un niño/niña");
        }
        else if (edad > 10 && edad <= 14) {
            console.log("La persona es un pre adolescente");
        }
        else if (edad > 14 && edad <= 17) {
            console.log("La persona es un adolescente");
        }
        else if (edad >= 18 && edad <= 30) {
            console.log("La persona es un joven");
        }
        else if (edad > 30 && edad <= 50) {
            console.log("La persona es un adulto");
        }
        else if (edad > 50) {
            console.log("La persona es un adulto mayor");
        }
        else {
            console.log("Fecha de nacimiento no válida");
        }
    }
}
const persona2 = new Person(new Date(2006, 9, 11));
persona2.verificarEdad();
//# sourceMappingURL=Ejercicio3.js.map