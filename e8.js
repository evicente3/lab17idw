function nivelDos() {
    try {
        console.log(x);
    } catch (e) {
        console.log(`Nivel 2 atrapó el error: ${e.message}`);
        throw e;
    }
}
function nivelUno() {
    try {
        nivelDos();
    } catch (e) {
        console.log(`Nivel 1 recibió el error: ${e.message}`);
        throw e;
    }
}
console.log("--- Iniciando la cadena de llamadas ---");
try {
    nivelUno();
} catch (e) {
    console.log(`ERROR FINAL capturado en el nivel superior: ${e.message}`);
}
console.log("El código continúa ejecutándose después de la captura final.");