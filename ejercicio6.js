class Producto {
    #precio;

    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    set precio(valor) {
        if (valor <= 0) {
            console.log("Precio inválido");
        } else {
            this.#precio = valor;
        }
    }

    get precio() {
        return this.#precio;
    }
}

const producto1 = new Producto("Laptop", 500);

producto1.precio = -50;

console.log(producto1.precio);