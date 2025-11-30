function dividirAsyncPromise(a, b) {
    console.log(`Iniciando división ${a} / ${b}... (1.5 segundos)`);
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
dividirAsyncPromise(10, 2)
    .then(resultado => {
        console.log(`Resultado División 1 (10 / 2): ${resultado}`);
    })
    .catch(error => {
        console.error("Error en División 1:", error.message);
    });
dividirAsyncPromise(10, 0)
    .then(resultado => {
        console.log(`Resultado División 2 (10 / 0): ${resultado}`);
    })
    .catch(error => {
        console.error("Error en División 2:", error.message);
    });