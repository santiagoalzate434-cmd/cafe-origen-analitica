const ListaEnlazada = require("./ListasEnlazada.js");

// Crea el historial de una mascota a partir de una lista de [servicio, costo].
function crearHistorial(mascota, atenciones) {
    const historial = new ListaEnlazada();
    for (const [servicio, costo] of atenciones) {
        historial.agregarAlFinal({ mascota, servicio, costo });
    }
    return historial;
}

const pacientes = [
    {
        nombre: "LOLA",
        historial: crearHistorial("Lola", [
            ["Consulta general", 60000],
            ["Vacuna", 85000],
            ["Control", 30000],
        ]),
    },
    {
        nombre: "TOBY",
        historial: crearHistorial("Toby", [
            ["Baño", 40000],
            ["Vacuna", 85000],
            ["Consulta general", 60000],
        ]),
    },
    {
        nombre: "MÍA",
        historial: crearHistorial("Mía", [
            ["Consulta general", 60000],
            ["Cirugía", 280000],
            ["Control", 30000],
        ]),
    },
];

const esVacuna = (atencion) => atencion.servicio === "Vacuna";

// Cada prueba compara la versión iterativa con la recursiva.
for (const { nombre, historial } of pacientes) {
    console.log(`\nTAMAÑO DE ${nombre}`);
    console.log("Iterativo:", historial.contar());
    console.log("Recursivo:", historial.tamanioRecursivo());
}

for (const { nombre, historial } of pacientes) {
    console.log(`\nCOSTO TOTAL DE ${nombre}`);
    console.log("Iterativo:", historial.costoTotal());
    console.log("Recursivo:", historial.costoTotalRecursivo());
}

for (const { nombre, historial } of pacientes) {
    console.log(`\nBÚSQUEDA EN ${nombre}`);
    console.log("Iterativo:", historial.buscarIterativo(esVacuna));
    console.log("Recursivo:", historial.buscarRecursivo(esVacuna));
}

for (const { nombre, historial } of pacientes) {
    console.log(`\nHISTORIAL DE ${nombre} AL REVÉS`);
    console.log("Versión recursiva:");
    historial.imprimirAlReves();
    console.log("Versión iterativa:");
    historial.imprimirAlRevesIterativo();
}


// Prueba de estrés: la recursión se queda sin pila con listas muy largas.
console.log("\nPRUEBA DE 100.000 ATENCIONES");

const CANTIDAD = 100000;
const historialGrande = new ListaEnlazada();

let i = 0;
while (i < CANTIDAD) {
    historialGrande.agregarAlFinal({
        mascota: `Mascota ${i}`,
        servicio: "Consulta",
        costo: 50000,
    });
    i++;
}

console.log("Lista creada con 100.000 atenciones");
console.log("Tamaño iterativo:", historialGrande.contar());

try {
    const tamanio = historialGrande.tamanioRecursivo();
    console.log("Tamaño recursivo:", tamanio);
} catch ({ name, message }) {
    console.log("Error en la versión recursiva:");
    console.log(`${name}: ${message}`);
}