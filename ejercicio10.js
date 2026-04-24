class Cajero {
    #saldo;

    constructor(saldoInicial) {
        this.#saldo = saldoInicial;
    }

    depositar(monto) {
        this.#saldo += monto;
    }

    retirar(monto) {
        if (monto > this.#saldo) {
            console.log("Fondos insuficientes");
        } else {
            this.#saldo -= monto;
        }
    }

    get verSaldo() {
        return this.#saldo;
    }
}

const cajero = new Cajero(1000);

cajero.depositar(500);
cajero.retirar(10000);

console.log("Saldo final:", cajero.verSaldo);