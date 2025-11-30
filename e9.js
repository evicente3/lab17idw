function cargarMensaje(callback) {
    console.log("Iniciando carga del mensaje (1 segundo)...");
    setTimeout(() => {
        const mensaje = "Mensaje cargado";
        callback(mensaje);
    }, 1000); 
}

cargarMensaje(mensajeRecibido => {
    console.log("Callback ejecutado:");
    console.log(mensajeRecibido);
});

console.log("Este mensaje se imprime inmediatamente, sin esperar el setTimeout.");
