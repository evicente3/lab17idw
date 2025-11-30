function procesarLista(lista, callbackFinal) {
    let contador = 0;
    function procesarNumero(numero) {
        const tiempo = Math.floor(Math.random() * (1500 - 500 + 1)) + 500;

        setTimeout(() => {
            console.log(`Procesando <${numero}>... [Completado en ${tiempo}ms]`);
            contador++;
            if (contador === lista.length) {
                callbackFinal("Proceso completado");
            }
        }, tiempo);
    }
    console.log(`Iniciando procesamiento de ${lista.length} elementos...`);
    lista.forEach(procesarNumero);
}
const numeros = [10, 20, 30, 40];
procesarLista(numeros, mensajeFinal => {
    console.log("\n--- Callback Final Ejecutado ---");
    console.log(mensajeFinal);
});

console.log("El programa principal continúa, esperando que los setTimeout terminen.");