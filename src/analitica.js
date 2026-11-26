const ventas = require("./datos");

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

function totalPorCiudad(ventas){
    const conteo = {}
    for(const venta of ventas){
        const ciudad = venta.ciudad.trim().toLowerCase()
        if(conteo[ciudad]===undefined){
            conteo[ciudad] = 0
        }
        conteo[ciudad] += valorVenta(venta)
    }
    return conteo

}

function totalPorCiudadM(ventas){
    return ventas.reduce((conteo,venta) =>{
        const ciudad = venta.ciudad.trim().toLowerCase();
        conteo[ciudad] = (conteo[ciudad] || 0) + valorVenta(venta);
        return conteo;
    }, {});
}

function unidadesPorProductoM(ventas){
    return ventas.reduce((unidades, venta) => {
        const producto = venta.producto.trim().toLowerCase();
        unidades[producto] = (unidades[producto] || 0) + venta.cantidad
        return unidades;
    },{});
}

function topProductosPorValorM(ventas, k){
    const valores = ventas.reduce((acc,venta) =>{
        const producto = venta.producto.trim().toLowerCase()
        acc[producto] = (acc[producto] || 0) + valorVenta(venta);
        return acc;
    },{})

    return Object.entries(valores)
    .sort((a,b) => b[1] - a[1])
    .slice(0,k)

}

function ventasDelDia(ventas, fecha) {
    const buscada = fecha.trim();
    const delDia = ventas.filter(venta => venta.fecha.trim() === buscada);
    return {
        fecha: buscada,
        ventas: delDia.length,
        unidades: unidadesVendidas(delDia),
        total: totalVendido(delDia),
        ticketPromedio: ticketPromedio(delDia)
    };
}

 //console.log(topProductosPorValorM(ventas,10))

module.exports = { valorVenta, totalVendido, unidadesVendidas, ventaMayor, ticketPromedio, ventasPorCiudad, totalVendidoM, unidadesVendidasM,ventasPorCiudadM, totalPorCiudad, totalPorCiudadM,unidadesPorProductoM, topProductosPorValorM, ventasDelDia};


const caja = {manzanas: 3};

const usuario1 = {
    nombre: "carolina",
    edad: 28,
    activo: true,
};
usuario1.correo = "carolina@gmail";

const nombre = "ana"
const edad = 15
const usuario2 = {nombre, edad}
usuario2.correo="hola"


const persona ={};
const claveDinamica = "ciudad"
persona[claveDinamica] = "medellin"
persona["rol principal"] = "editor"; 

//Object.hasOwn(usuario1, "nombre")

const frutas = ["pera","manzana","pera","uva", "pera"]

function contarFrutas(lista){
    const conteo = {}
    
    for(const fruta of lista){
        if (conteo[fruta] === undefined){
            conteo[fruta] = 0
        }
        conteo[fruta] +=1
    }
    return conteo;
};

//console.log(Object.entries(usuario1))