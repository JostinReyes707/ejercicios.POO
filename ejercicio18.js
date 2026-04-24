class Producto {
    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = precio;
    }
}

class Perecedero extends Producto {
    constructor(nombre, precio, diasParaVencer) {
        super(nombre, precio);
        this.diasParaVencer = diasParaVencer;
    }

    revisarEstado() {
        if (this.diasParaVencer <= 0) {
            console.log("Producto caducado");
        } else {
            console.log("Aún es comestible");
        }
    }
}

const p1 = new Perecedero("Leche", 2, 0);
const p2 = new Perecedero("Pan", 1, 5);

p1.revisarEstado();
p2.revisarEstado();