//Ejercicio 1:

 class Persona {
     nombre: string;
     apellido: string;
     telefono: string;
     correo: string;
     private codIdentificacion: string;

     constructor(nombre: string, apellido: string, telefono: string, correo: string, codIdentificacion: string) {
         this.nombre = nombre;
         this.apellido = apellido;
         this.telefono = telefono;
         this.correo = correo;
         this.codIdentificacion = codIdentificacion;
     }
 }
 const persona1 = new Persona("Isvi", "Castillo ", "7279-6476", "isvi.castillo@gmail.com", "u20251323");
 console.log("Nombre: " + persona1.nombre);
 console.log("Apellido: " + persona1.apellido);
 console.log("Teléfono: " + persona1.telefono);
 console.log("Correo: " + persona1.correo);
 

