class Libro {
    constructor(titular, autor, anio){
        this.titular = titular
        this.autor = autor

        if (!anio){
            this.anio = "ano desconocido";
        }
        else{
            this.anio = anio;
        }
    }
}

const libro1 = new Libro("Cien anos de Soledad","Gabrliel Garcia Marquez",1967);
const Libro2 = new Libro("El principito","Antoine de Saint-Exupery");

console.log(libro1)
console.log(Libro2)