function procesarNumeroPromise(numero) {
    const tiempo = Math.floor(Math.random() * (1500 - 500 + 1)) + 500;
    console.log(`Procesando <${numero}>...`);

    return new Promise(resolve => {
        setTimeout(() => {
            console.log(`Procesando <${numero}>... [Completado en ${tiempo}ms]`);
            resolve(numero);
        }, tiempo);
    });
}
function procesarListaPromise(lista) {
    console.log(`Iniciando procesamiento de ${lista.length} elementos...`);
    const promesas = lista.map(numero => procesarNumeroPromise(numero));
    return Promise.all(promesas)
        .then(() => {
            return "Proceso completado";
        });
}
const numeros = [10, 20, 30, 40];
procesarListaPromise(numeros)
    .then(mensajeFinal => {
        console.log("\n--- Promesa Final Resuelta ---");
        console.log(mensajeFinal);
    })
    .catch(error => {
        console.error("Error en el procesamiento de la lista:", error);
    });

console.log("El programa principal continúa, esperando que Promise.all termine.");