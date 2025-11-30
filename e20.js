function procesarNumeroPromise(numero) {
    const tiempo = Math.floor(Math.random() * (1500 - 500 + 1)) + 500;
    console.log(`Preparando para procesar <${numero}>...`);

    return new Promise(resolve => {
        setTimeout(() => {
            console.log(`Procesando <${numero}>... [Completado en ${tiempo}ms]`);
            resolve(numero);
        }, tiempo);
    });
}
async function procesarListaAsync(lista) {
    console.log(`Iniciando procesamiento de ${lista.length} elementos con Async/Await...`);

    try {
        const promesas = lista.map(numero => procesarNumeroPromise(numero));
        await Promise.all(promesas);
        console.log("\n--- Proceso Finalizado con Async/Await ---");
        console.log("Proceso completado");

    } catch (error) {
        console.error("Ocurrió un error durante el procesamiento de la lista:", error);
    }
}
const numeros = [10, 20, 30, 40];
procesarListaAsync(numeros);
console.log("El programa principal continúa, esperando que la función asíncrona termine.");