"use strict";
//Ejercicio 1:
Object.defineProperty(exports, "__esModule", { value: true });
// class Persona {
//     nombre: string;
//     apellido: string;
//     telefono: string;
//     correo: string;
//     private codIdentificacion: string;
//     constructor(nombre: string, apellido: string, telefono: string, correo: string, codIdentificacion: string) {
//         this.nombre = nombre;
//         this.apellido = apellido;
//         this.telefono = telefono;
//         this.correo = correo;
//         this.codIdentificacion = codIdentificacion;
//     }
// }
// const persona1 = new Persona("Isvi", "Castillo ", "1234567890", "isvi.castillo@correo.com", "1234567890");
// console.log("Nombre: " + persona1.nombre);
// console.log("Apellido: " + persona1.apellido);
// console.log("Teléfono: " + persona1.telefono);
// console.log("Correo: " + persona1.correo);
//Ejercicio 2:Codifique un Ejercicio donde se evalué el precio a pagar por un producto, los 
// atributos pueden ser a su criterio, tomar en cuenta que se debe de manejar un 
// parámetro descuento que seria un porcentaje, el parámetro se debe de enviar en la 
// función no debe de inicializarse con el objeto. El método que cree debe de mostrar el 
// siguiente mensaje:  
// ****Cantidad de producto: cantidad***** 
// ****Precio: $Precio****** 
// ****Descuento: $descuento**** 
// ****Iva: $iva**** 
// ****Total a pagar*****
class Producto {
    constructor(nombre, precio, cantidad, marca) {
        this.nombre = nombre;
        this.precio = precio;
        this.cantidad = cantidad;
        this.marca = marca;
    }
    calcularPrecioTotal(descuento) {
        const precioTotal = this.precio * this.cantidad;
        const descuentoAplicado = precioTotal * (descuento / 100);
        const iva = (precioTotal - descuentoAplicado) * 0.13;
        const totalPagar = precioTotal - descuentoAplicado + iva;
        console.log("Cantidad de producto: " + this.cantidad);
        console.log("Precio: $" + this.precio);
        console.log("Descuento: $" + descuentoAplicado);
        console.log("Iva: $" + iva.toFixed(2));
        console.log("Total a pagar: $" + totalPagar);
    }
}
const producto1 = new Producto("Consola", 950, 2, "Xbox");
producto1.calcularPrecioTotal(15);
//Ejercicio 3:Codifique un Ejercicio en el cual se pueda verificar la edad de una persona 
// utilizando solamente la fecha de nacimiento, y calcular su estado por medio de la 
// edad, si es 0 a 2 años = bebe , mayor de 2 a 10 es niño/niña, mayor de 10 a 14 = pre 
// adolescente, mayor de 14 a 17 = adolescente, mayor e igual a 18 a 30= joven, mayor de 
// 30 a 50 = adulto, de 50 en adelante = adulto mayor.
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
//# sourceMappingURL=Ejercicios.js.map