class Televisor {
    encender() {
        console.log("TV Encendido");
    }
}

class ControlRemoto {
    botonPower(televisorAControlar) {
        televisorAControlar.encender();
    }
}

// Uso
const tvSala = new Televisor();
const miControl = new ControlRemoto();

miControl.botonPower(tvSala);