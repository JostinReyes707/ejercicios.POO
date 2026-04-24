class Electronico {
    constructor(marca, modelo) {
        this.marca = marca;
        this.modelo = modelo;
    }
}

class Smartphone extends Electronico {
    constructor(marca, modelo, sistemaOperativo) {
        super(marca, modelo);
        this.sistemaOperativo = sistemaOperativo;
    }

    llamar(numero) {
        console.log(`Llamando al número ${numero} desde un ${this.marca}`);
    }
}

const phone = new Smartphone("Samsung", "S21", "Android");
phone.llamar("8888-8888");