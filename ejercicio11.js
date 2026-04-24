class Animal {
    hacerSonido() {
        console.log("Sonido genérico");
    }
}

class Perro extends Animal {
    hacerSonido() {
        console.log("Guau Guau");
    }
}

const perro = new Perro();
perro.hacerSonido();