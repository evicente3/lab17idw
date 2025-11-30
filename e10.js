function cargarUsuario(callback) {
    const tiempo = Math.floor(Math.random() * (1500 - 800 + 1)) + 800;
    console.log(`Iniciando carga del usuario... (Tiempo: ${tiempo}ms)`);
    setTimeout(() => {
        const usuario = {
            id: 1,
            nombre: "Juancito"
        };
        console.log("Tarea completada.");
        callback(usuario);
    }, tiempo);
}
cargarUsuario(usuario => {
    console.log("Callback ejecutado:");
    console.log(`Usuario cargado: ${usuario.nombre} (ID: ${usuario.id})`);
});