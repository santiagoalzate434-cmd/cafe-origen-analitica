const ventas = require('./datos.js');
const {
    valorVenta, totalVendido, unidadesVendidas, ventaMayor, ticketPromedio, ventasPorCiudad, totalVendidoM, unidadesVendidasM,ventasPorCiudadM, totalPorCiudad, totalPorCiudadM, unidadesPorProductoM, topProductosPorValorM, ventasDelDia
} = require('./analitica.js');

//console.log("ventas totales: ",totalVendido(ventas));
// total vendido, unidades, venta mayor y ticket promedio

//console.log("ventas en la ciudad de medellin: ",ventasPorCiudad(ventas, "medellin"));
// recorre el objeto que devuelve totalPorCiudad

//console.log("Unidades por producto: ", unidadesPorProductoM(ventas));
// recorre el objeto que devuelve unidadesPorProductoM

//console.log("top productos por valor: ",topProductosPorValorM(ventas, 3))
// recorre el arreglo que devuelve topProductosPorValor


function pesos(valor) {
    return valor.toLocaleString("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    });
}

function capitalizar(texto) {
    return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function linea(etiqueta, valor) {
    return `${etiqueta.padEnd(24)}${valor.padStart(16)}`;
}

function titulo(texto) {
    console.log(`\n=== ${texto.toUpperCase()} ===`);
}

function mostrarDia(resumen) {
    if (resumen.ventas === 0) {
        console.log(`${resumen.fecha}: sin ventas registradas`);
        return;
    }
    console.log(resumen.fecha);
    console.log(linea("  Ventas registradas", resumen.ventas.toLocaleString("es-CO")));
    console.log(linea("  Unidades", resumen.unidades.toLocaleString("es-CO")));
    console.log(linea("  Total vendido", pesos(resumen.total)));
    console.log(linea("  Ticket promedio", pesos(resumen.ticketPromedio)));
}


const mayor = ventaMayor(ventas);

titulo("Resumen general");
console.log(linea("Total vendido", pesos(totalVendido(ventas))));
console.log(linea("Unidades vendidas", unidadesVendidas(ventas).toLocaleString("es-CO")));
console.log(linea("Ticket promedio", pesos(ticketPromedio(ventas))));
console.log(linea("Venta mayor", mayor ? pesos(valorVenta(mayor)) : "Sin ventas"));

titulo("Ventas por ciudad");
Object.entries(totalPorCiudad(ventas)).forEach(par => {
    console.log(linea(capitalizar(par[0]), pesos(par[1])));
});

titulo("Unidades por producto");
Object.entries(unidadesPorProductoM(ventas)).forEach(par => {
    console.log(linea(capitalizar(par[0]), par[1].toLocaleString("es-CO")));
});

titulo("Top 3 productos por valor");
topProductosPorValorM(ventas, 3).forEach((par, i) => {
    console.log(linea(`${i + 1}. ${capitalizar(par[0])}`, pesos(par[1])));
});



titulo("Resumen por día");
mostrarDia(ventasDelDia(ventas, "2026-09-03"));
mostrarDia(ventasDelDia(ventas, "2026-09-07"));