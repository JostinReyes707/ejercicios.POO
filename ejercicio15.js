class Cuenta {
    constructor(titular, saldo, edad) {
        this.titular = titular;
        this.saldo = saldo;
        this.edad = edad;
    }
}

class CuentaJoven extends Cuenta {
    esTitularValido() {
        return this.edad >= 18 && this.edad < 25;
    }
}

const cuenta = new CuentaJoven("Ana", 500, 20);
console.log("¿Titular válido?", cuenta.esTitularValido());