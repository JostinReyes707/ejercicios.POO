class Vehiculo {
    moverse() {
        console.log("El vehículo se mueve");
    }
}

class Avion extends Vehiculo {
    moverse() {
        console.log("El avión vuela por los aires");
    }

    despegar() {
        console.log("Ajustando cinturones, despegue...");
    }
}

const avion = new Avion();
avion.moverse();
avion.despegar();