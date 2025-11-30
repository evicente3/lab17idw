const jsonInvalido = '{ "nombre": "Juan", "edad": }'; 
try {
    const objeto = JSON.parse(jsonInvalido);
    console.log("Objeto:", objeto); 
} catch (e) {
    console.log("Excepción Capturada");
    console.log("Nombre del error (e.name):", e.name);
    console.log("Mensaje del error (e.message):", e.message);
}