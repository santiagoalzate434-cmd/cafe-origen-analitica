const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Consultas",
      servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 },
      ],
      subcategorias: [
        {
          nombre: "Especializada",
          servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 },
          ],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 },
          ],
          subcategorias: [],
        },
        {
          nombre: "Limpieza dental",
          servicios: [
            { nombre: "Con anestesia", precio: 150000 },
          ],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: "Vacunas",
      servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 },
      ],
      subcategorias: [],
    },
  ],
};

// Cuenta los servicios de la categoría y de todas sus subcategorías
function contarServicios(nodo) {
  let cantidad = 0;
  for (let i = 0; i < nodo.subcategorias.length; i++) {
    cantidad += contarServicios(nodo.subcategorias[i]);
  }
  return cantidad + nodo.servicios.length;
}

console.log(contarServicios(catalogo));


// Imprime el árbol con sangría según el nivel
function listarCatalogo(nodo, nivel = 0) {
  const espacios = " ".repeat(nivel * 4);
  console.log(`${espacios}${nodo.nombre}`);
  nodo.servicios.forEach((servicio) => {
    console.log(`${espacios}${servicio.nombre}- $${servicio.precio}`);
  });
  nodo.subcategorias.forEach((hija) => listarCatalogo(hija, nivel + 1));
}

listarCatalogo(catalogo);


// Niveles que tiene el árbol (la raíz cuenta como 1)
function profundidad(nodo) {
  let masHonda = 0;
  for (const hija of nodo.subcategorias) {
    masHonda = Math.max(masHonda, profundidad(hija));
  }
  return 1 + masHonda;
}

console.log(profundidad(catalogo));


// Devuelve el servicio con ese nombre, o null si no existe
function buscarServicio(nodo, nombreBuscado) {
  const encontrado = nodo.servicios.find((s) => s.nombre === nombreBuscado);
  if (encontrado) return encontrado;

  for (const hija of nodo.subcategorias) {
    const respuesta = buscarServicio(hija, nombreBuscado);
    if (respuesta) return respuesta;
  }
  return null;
}

console.log(buscarServicio(catalogo, "Gata"));
console.log(buscarServicio(catalogo, "Peluquería"));


// Devuelve el camino de categorías hasta el servicio, o null
function rutaDeServicio(nodo, nombreBuscado) {
  const estaAqui = nodo.servicios.some((s) => s.nombre === nombreBuscado);
  if (estaAqui) return [nodo.nombre, nombreBuscado];

  for (const hija of nodo.subcategorias) {
    const camino = rutaDeServicio(hija, nombreBuscado);
    if (camino) return [nodo.nombre, ...camino];
  }
  return null;
}

console.log(rutaDeServicio(catalogo, "Gata"));
console.log(rutaDeServicio(catalogo, "Peluquería"));


// Suma todos los precios de una categoría (paquete completo)
function precioPaquete(nodo) {
  let suma = 0;
  nodo.servicios.forEach((servicio) => {
    suma += servicio.precio;
  });
  nodo.subcategorias.forEach((hija) => {
    suma += precioPaquete(hija);
  });
  return suma;
}

let cirugias = null;
for (const categoria of catalogo.subcategorias) {
  if (categoria.nombre === "Cirugías") cirugias = categoria;
}
console.log(precioPaquete(cirugias));


// Lista los servicios cuyo precio está entre min y max (inclusive)
function serviciosEnRango(nodo, min, max) {
  const lista = nodo.servicios.filter(
    (s) => s.precio >= min && s.precio <= max
  );
  for (const hija of nodo.subcategorias) {
    lista.push(...serviciosEnRango(hija, min, max));
  }
  return lista;
}

console.log(serviciosEnRango(catalogo, 80000, 150000));