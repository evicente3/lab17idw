function validarEdad(edad) {
    if (typeof edad !== 'number' || isNaN(edad) || edad < 0) {
        throw new Error("Edad inválida: Debe ser un número positivo.");
    }
    return edad;
}

// Pruebas
console.log("--- Prueba con edad válida ---");
try {
    const edadValida = validarEdad(25);
    console.log(`Edad validada correctamente: ${edadValida}`);
} catch (e) {
    console.log("Error inesperado:", e.message);
}

console.log("\n--- Prueba con edad negativa ---");
try {
    validarEdad(-10);
} catch (e) {
    console.log(`Error capturado: ${e.message}`);
}

console.log("\n--- Prueba con edad no numérica ---");
try {
    validarEdad("veinte"); 
} catch (e) {
    console.log(`Error capturado: ${e.message}`);
}