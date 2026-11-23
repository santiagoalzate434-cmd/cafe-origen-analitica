const {valorVenta, totalVendido, ventaMayor, ticketPromedio, ventasPorCiudad,unidadesVendidas, totalVendidoM, unidadesVendidasM, ventasPorCiudadM} =require('./analitica.js')
const ventas = require('./datos.js')

const unaVenta = [ventas[0]]
const vacio = []

console.log("total vendido con array method:",totalVendidoM(ventas));
console.log("total unidades vendidas array method:", unidadesVendidasM(ventas));
console.log("total ventas por ciudad array method:", ventasPorCiudadM(ventas,"bogotá"))


console.log("totalVendido completo:", totalVendido(ventas));
console.log("totalVendido una venta:", totalVendido(unaVenta));
console.log("totalVendido vacío:", totalVendido(vacio));

console.log("unidadesVendidas completo:", unidadesVendidas(ventas));
console.log("unidadesVendidas una venta", unidadesVendidas(unaVenta));
console.log("unidadesVendidas vacio:", unidadesVendidas(vacio));

console.log("ventaMayor completo:", ventaMayor(ventas));
console.log("ventaMayor una venta:",ventaMayor(unaVenta));
console.log("ventaMayor vacio:", ventaMayor(vacio));

console.log("ticketPromedio completo:", Math.round(ticketPromedio(ventas)));
console.log("ticketPromedio una venta:", ticketPromedio(unaVenta));
console.log("ticketPromedio vacio:", ticketPromedio(vacio));

console.log("ventasPorCiudad completo:", ventasPorCiudad(ventas, "Medellin"));
console.log("ventasPorCiudad una venta:", ventasPorCiudad(unaVenta, "Medellin"));
console.log("ventasPorCiudad vacio:", ventasPorCiudad(vacio, "Medellin"));
