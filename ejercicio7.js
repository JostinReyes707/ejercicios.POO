class Estudiante {
    #notas;

    constructor() {
        this.#notas = [];
    }

    agregarNota(nota) {
        this.#notas.push(nota);
    }

    get promedio() {
        let suma = 0;

        for (let i = 0; i < this.#notas.length; i++) {
            suma += this.#notas[i];
        }

        return suma / this.#notas.length;
    }
}

// Uso
const estudiante = new Estudiante();

estudiante.agregarNota(80);
estudiante.agregarNota(90);
estudiante.agregarNota(100);

console.log(estudiante.promedio);