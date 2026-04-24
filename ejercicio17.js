class Instrumento {
    constructor(tipo) {
        this.tipo = tipo;
    }
}

class Guitarra extends Instrumento {
    constructor(marca) {
        super("cuerda");
        this.marca = marca;
    }

    tocar() {
        console.log("Sonando acordes de la guitarra");
    }
}

const guitarra = new Guitarra("Yamaha");
guitarra.tocar();