function cargarMensajePromise() {
    console.log("Iniciando carga del mensaje (1 segundo)...");
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Tarea completada.");
            resolve("Mensaje cargado");
        }, 1000);
    });
}
cargarMensajePromise()
    .then(mensajeRecibido => {
        console.log("Promesa resuelta:");
        console.log(mensajeRecibido);
    })
    .catch(error => {
        console.error("Error:", error);
    });

console.log("Este mensaje se imprime inmediatamente, sin esperar la promesa.");