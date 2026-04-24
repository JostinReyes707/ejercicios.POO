class Usuario{
    #contrasena;
    constructor(username, Pass){
        this.username = username;
        this.#contrasena = Pass;
    }
    cambiarContrasena(nuevaPass){
        if (nuevaPass.length >= 8){
            this.#contrasena = nuevaPass;
            console.log("contrasena actualizada correctamente");
        }
        else {
            console.log("Error: contrasena muy corta")
        }
    }
}

const usuario1 = new Usuario("Jostin","password123");

usuario1.cambiarContrasena("abc");
usuario1.cambiarContrasena("abcdefghij");
