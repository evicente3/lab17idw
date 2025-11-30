function dividirAsyncPromise(a, b) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (b === 0) {
                reject(new Error("No se puede dividir entre cero"));
            } else {
                resolve(a / b);
            }
        }, 1500);
    });
}
async function realizarDivision(a, b, numPrueba) {
    console.log(`\n--- Prueba ${numPrueba}: ${a} / ${b} ---`);
    try {
        console.log("Iniciando división... (1.5 segundos)");
        const resultado = await dividirAsyncPromise(a, b);
        console.log(`Resultado División ${numPrueba}: ${resultado}`);
    } catch (error) {
        console.error(`Error en División ${numPrueba}: ${error.message}`);
    }
}
realizarDivision(10, 2, 1); // Éxito
realizarDivision(10, 0, 2); // Error