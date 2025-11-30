try {
    console.log(variableNoDeclarada);
} catch (error) {
    console.log("Ocurrió una excepción");
    console.log("Mensaje del error:", error.message);
}