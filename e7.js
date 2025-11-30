function provocarError(tipo) {
    try {
        if (tipo === 'TypeError') {
            let x = null;
            console.log(x.nombre);
        } else if (tipo === 'ReferenceError') {
            console.log(z);
        } else {
            throw new Error("Otro error genérico");
        }
    } catch (e) {
        if (e instanceof TypeError) {
            console.log("--- Capturado: TypeError ---");
            console.log("Error de tipo, Intentaste acceder a una propiedad de un valor nulo/indefinido.");
        } else if (e instanceof ReferenceError) {
            console.log("--- Capturado: ReferenceError ---");
            console.log("¡Error de referencia! Variable no encontrada.");
        } else {
            console.log("--- Capturado: Otro Error ---");
            console.log(`Se capturó un error inesperado de tipo ${e.name}: ${e.message}`);
        }
    }
}
console.log("--- Prueba con TypeError ---");
provocarError('TypeError');

console.log("\n--- Prueba con ReferenceError ---");
provocarError('ReferenceError');