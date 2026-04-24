class Producto {
    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = precio;
    }
}

class Carrito {
    constructor() {
        this.articulos = [];
    }

    agregar(producto) {
        this.articulos.push(producto);
    }

    verTotal() {
        let total = 0;

        for (let i = 0; i < this.articulos.length; i++) {
            total += this.articulos[i].precio;
        }

        return total;
    }
}

// Uso
const p1 = new Producto("Mouse", 20);
const p2 = new Producto("Teclado", 30);

const carrito = new Carrito();

carrito.agregar(p1);
carrito.agregar(p2);

console.log("Total:", carrito.verTotal());