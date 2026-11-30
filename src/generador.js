function aleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

const productos = [
    {nombre:"Origen Huila 500 g", precio:42000},
    {nombre:"Origen Nariño 250 g", precio:26000},
    {nombre:"Prensa francesa", precio:95000},
    {nombre:"Origen Sierra 500 g", precio:45000},
    {nombre:"Molino manual", precio: 120000}
];

const ciudades = ["Medellín", "Bogotá","cali","pereira"];

function elegir(lista) {
    const posicion = aleatorio(0, lista.length - 1);
    return lista[posicion];
}

function generarVentas (n) {
    const totalClientes = Math.max(1,Math.floor(n/3))
    const ventas = []
    for(let i = 1; i <= n; i++){
        const producto =
        ventas.push({
            id: 1,
            fecha: `2026-09-${string(aleatorio(1,30)).padStart(2, "0")}`,
            cliente: `C${aleatorio(1, totalClientes)}`,
            producto: producto.nombre,
            ciudad: elegir(ciudades),
            cantidad: aleatorio(1, 5),
            precio: producto.precio
        });
    }
}

console.log(aleatorio(1, 5));
console.log(aleatorio(3, 3));
console.log(aleatorio(1, 30));