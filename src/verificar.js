const ventas = require('./datos.js');
const {
    totalVendido, totalVendidoM,
    unidadesVendidas, unidadesVendidasM,
    ventasPorCiudad, ventasPorCiudadM
} = require('./analitica.js');

function comparar(nombre, resultadoCiclo, resultadoMetodo) {
    if (resultadoCiclo === resultadoMetodo) {
        console.log("OK         -", nombre, "->", resultadoCiclo);
    } else {
        console.log("DIFERENTE  -", nombre, "-> ciclo:", resultadoCiclo, "| método:", resultadoMetodo);
    }
}

const unaVenta = [ventas[0]];
const vacio = [];

comparar("totalVendido completo", totalVendido(ventas), totalVendidoM(ventas));
comparar("totalVendido una venta", totalVendido(unaVenta), totalVendidoM(unaVenta));
comparar("totalVendido vacío", totalVendido(vacio), totalVendidoM(vacio));

comparar("unidadesVendidas completo", unidadesVendidas(ventas), unidadesVendidasM(ventas));
comparar("unidadesVendidas una venta", unidadesVendidas(unaVenta), unidadesVendidasM(unaVenta));
comparar("unidadesVendidas vacío", unidadesVendidas(vacio), unidadesVendidasM(vacio));

comparar("ventasPorCiudad Medellín", ventasPorCiudad(ventas, "Medellín"), ventasPorCiudadM(ventas, "Medellín"));
comparar("ventasPorCiudad Bogotá", ventasPorCiudad(ventas, "  BOGOTÁ "), ventasPorCiudadM(ventas, "  BOGOTÁ "));
comparar("ventasPorCiudad Cartagena", ventasPorCiudad(ventas, "Cartagena"), ventasPorCiudadM(ventas, "Cartagena"));
comparar("ventasPorCiudad una venta", ventasPorCiudad(unaVenta, "Medellín"), ventasPorCiudadM(unaVenta, "Medellín"));
comparar("ventasPorCiudad vacío", ventasPorCiudad(vacio, "Medellín"), ventasPorCiudadM(vacio, "Medellín"));