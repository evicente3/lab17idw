try {
    const x = undefined;
    x.metodoInexistente();
    console.log("Esto no se imprime");
} catch (e) {
    console.log("--- Catch: falló ---");
} finally {
    console.log("--- Finally: siempre se ejecuta ---");
}
