function cargarUsuarioPromise() {
    const tiempo = Math.floor(Math.random() * (1500 - 800 + 1)) + 800;
    console.log(`Iniciando carga del usuario... (Tiempo: ${tiempo}ms)`);
    return new Promise(resolve => {
        setTimeout(() => {
            const usuario = {
                id: 1,
                nombre: "Juancito"
            };
            console.log("Tarea completada.");
            resolve(usuario);
        }, tiempo);
    });
}
cargarUsuarioPromise()
    .then(usuario => {
        console.log("Promesa resuelta:");
        console.log(`Usuario cargado: ${usuario.nombre} (ID: ${usuario.id})`);
    })
    .catch(error => {
        console.error("Error:", error);
    });