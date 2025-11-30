function esperarMensaje() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Tarea de espera completada.");
            resolve("Mensaje cargado");
        }, 1000);
    });
}
async function cargarMensajeAsync() {
    console.log("Iniciando carga del mensaje (1 segundo) con Async/Await...");
    try {
        const resultado = await esperarMensaje();
        console.log("Async/Await resuelto:");
        console.log(resultado);
    } catch (error) {
        console.error("Error en la carga:", error);
    }
}
cargarMensajeAsync();
console.log("Este mensaje se imprime inmediatamente, sin esperar el await.");