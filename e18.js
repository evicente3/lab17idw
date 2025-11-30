function esperarUsuario() {
    const tiempo = Math.floor(Math.random() * (1500 - 800 + 1)) + 800;
    console.log(`Iniciando espera... (Tiempo: ${tiempo}ms)`);
    return new Promise(resolve => {
        setTimeout(() => {
            const usuario = {
                id: 1,
                nombre: "Juancito"
            };
            console.log("Tarea de espera completada.");
            resolve(usuario);
        }, tiempo);
    });
}
async function cargarUsuarioAsync() {
    console.log("Iniciando carga del usuario con Async/Await...");
    try {
        const usuario = await esperarUsuario();
        console.log("Async/Await resuelto:");
        console.log(`Usuario cargado: ${usuario.nombre} (ID: ${usuario.id})`);
    } catch (error) {
        console.error("Error en la carga:", error);
    }
}
cargarUsuarioAsync();