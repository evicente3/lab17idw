function dividirAsync(a, b, callback) {
    console.log(`Iniciando división ${a} / ${b}... (1.5 segundos)`);
    setTimeout(() => {
        if (b === 0) {
            callback(new Error("No se puede dividir entre cero"), null);
        } else {
            callback(null, a / b);
        }
    }, 1500); 
}
dividirAsync(10, 2, (error, resultado) => {
    if (error) {
        console.error("Error en División 1:", error.message);
    } else {
        console.log(`Resultado División 1 (10 / 2): ${resultado}`);
    }
});
dividirAsync(10, 0, (error, resultado) => {
    if (error) {
        console.error("Error en División 2:", error.message);
    } else {
        console.log(`Resultado División 2 (10 / 0): ${resultado}`);
    }
});