function valorVenta(venta){
    return venta.cantidad * venta.precio
}

function totalVendido(ventas){
    let total = 0;
    for(const venta of ventas){
        total = total + valorVenta(venta)
    }
    return total;
}

function unidadesVendidas(ventas){
    let total = 0
    for(const venta of ventas){
        total = total + venta.cantidad
    }
    return total;
}

function ventaMayor(ventas){
    let mayor = null;
    for(const venta of ventas){
        if(mayor === null || valorVenta(venta) > valorVenta(mayor)){
            mayor = venta
        }
    }
    return mayor;
}

function ticketPromedio(ventas){
    let total = 0
    let validas = 0
    
    for(const venta of ventas){
        if (valorVenta(venta) > 0){
            total += valorVenta(venta);
            validas += 1;
        }
    }
    if (validas === 0){
        return 0;
    }
    return total/validas
}

function ventasPorCiudad(ventas, ciudad){
    let total = 0;
    const buscada = ciudad.trim().toLowerCase();

    for(const venta of ventas){
        if(venta.ciudad.trim().toLowerCase() === buscada ){
            total+=valorVenta(venta)
        } 
    }
        return total;
}

function totalVendidoM(ventas){
    return ventas.reduce((total,venta)=> total +=  valorVenta(venta), 0);
}

function unidadesVendidasM(ventas){
    return ventas.reduce((total,venta)=>total += venta.cantidad,0);
}

function ventasPorCiudadM(ventas,ciudad){

    let buscada = ciudad.trim().toLowerCase();  
    return ventas 

    .filter(venta => venta.ciudad.trim().toLowerCase() === buscada)
    .reduce((total,venta) => total += valorVenta(venta),0);

}




module.exports = { valorVenta, totalVendido, unidadesVendidas, ventaMayor, ticketPromedio, ventasPorCiudad, totalVendidoM, unidadesVendidasM,ventasPorCiudadM};