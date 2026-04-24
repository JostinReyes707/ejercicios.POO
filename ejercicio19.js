class Persona {
    constructor(nombre) {
        this.nombre = nombre;
    }
}

class Empleado extends Persona {
    constructor(nombre, salario) {
        super(nombre);
        this.salario = salario;
    }
}

class Secretaria extends Empleado {
    constructor(nombre, salario, idiomas) {
        super(nombre, salario);
        this.idiomas = idiomas;
    }
}

const sec = new Secretaria("Laura", 1200, ["Español", "Inglés"]);
console.log(sec);