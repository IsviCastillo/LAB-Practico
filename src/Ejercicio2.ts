//Ejercicio 2:

class Producto{
    nombre: string;
    precio:number;
    cantidad:number;
    marca:string;
    constructor(nombre:string, precio:number, cantidad:number, marca:string){
        this.nombre = nombre;
        this.precio = precio;
        this.cantidad = cantidad;
        this.marca = marca;
    }
    calcularPrecioTotal(descuento:number): void {
        const precioTotal = this.precio * this.cantidad;
        const descuentoAplicado = precioTotal * (descuento / 100);
        const iva = (precioTotal - descuentoAplicado)* 0.13;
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
