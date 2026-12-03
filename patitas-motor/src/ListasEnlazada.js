const Nodo = require("./Nodo");

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    agregarAlFinal(dato) {
        const nodoNuevo = new Nodo(dato);

        if (this.estaVacia()) {
            this.cabeza = nodoNuevo;
            this.cola = nodoNuevo;
        } else {
            this.cola.siguiente = nodoNuevo;
            this.cola = nodoNuevo;
        }

        this.tamanio += 1;
    }

    agregarAlInicio(dato) {
        const nodoNuevo = new Nodo(dato);

        if (this.estaVacia()) {
            this.cola = nodoNuevo;
        }

        nodoNuevo.siguiente = this.cabeza;
        this.cabeza = nodoNuevo;
        this.tamanio += 1;
    }

    recorrer(accion) {
        for (let nodo = this.cabeza; nodo !== null; nodo = nodo.siguiente) {
            accion(nodo.dato);
        }
    }

    aArreglo() {
        const datos = [];
        let nodo = this.cabeza;

        while (nodo !== null) {
            datos.push(nodo.dato);
            nodo = nodo.siguiente;
        }

        return datos;
    }

    estaVacia() {
        return this.tamanio === 0;
    }

    obtenertamanio() {
        return this.tamanio;
    }

    // Avanza mientras no se cumpla la condición; al salir, o la encontró o llegó al final.
    buscar(condicion) {
        let nodo = this.cabeza;

        while (nodo !== null && !condicion(nodo.dato)) {
            nodo = nodo.siguiente;
        }

        return nodo === null ? null : nodo.dato;
    }

    // Reutiliza las operaciones por posición.
    insertarDespuesDe(condicion, dato) {
        const posicion = this.buscarPosicion(condicion);
        if (posicion === -1) return false;
        return this.insertarEn(posicion + 1, dato);
    }

    eliminar(condicion) {
        const posicion = this.buscarPosicion(condicion);
        if (posicion === -1) return null;
        return this.eliminarEn(posicion);
    }

    // Operaciones por posición para deshacer y rehacer.
    buscarPosicion(condicion) {
        let posicion = 0;
        for (let nodo = this.cabeza; nodo !== null; nodo = nodo.siguiente) {
            if (condicion(nodo.dato)) return posicion;
            posicion++;
        }
        return -1;
    }

    insertarEn(posicion, dato) {
        const valida = Number.isInteger(posicion) && posicion >= 0 && posicion <= this.tamanio;
        if (!valida) return false;

        if (posicion === 0) {
            this.agregarAlInicio(dato);
            return true;
        }
        if (posicion === this.tamanio) {
            this.agregarAlFinal(dato);
            return true;
        }

        let previo = this.cabeza;
        let pasos = posicion - 1;
        while (pasos > 0) {
            previo = previo.siguiente;
            pasos--;
        }

        const nodoNuevo = new Nodo(dato);
        nodoNuevo.siguiente = previo.siguiente;
        previo.siguiente = nodoNuevo;
        this.tamanio++;
        return true;
    }

    eliminarEn(posicion) {
        const valida = Number.isInteger(posicion) && posicion >= 0 && posicion < this.tamanio;
        if (!valida) return null;

        // Caso especial: quitar la cabeza.
        if (posicion === 0) {
            const quitado = this.cabeza;
            this.cabeza = quitado.siguiente;
            if (this.cabeza === null) this.cola = null;
            this.tamanio--;
            return quitado.dato;
        }

        let previo = this.cabeza;
        for (let i = 1; i < posicion; i++) previo = previo.siguiente;

        const quitado = previo.siguiente;
        previo.siguiente = quitado.siguiente;
        if (quitado === this.cola) this.cola = previo;
        this.tamanio--;
        return quitado.dato;
    }

    contar() {
        let cantidad = 0;
        for (let nodo = this.cabeza; nodo !== null; nodo = nodo.siguiente) {
            cantidad++;
        }
        return cantidad;
    }

    tamanioRecursivo() {
        const contarDesde = (nodo) => (nodo === null ? 0 : 1 + contarDesde(nodo.siguiente));
        return contarDesde(this.cabeza);
    }

    costoTotal() {
        let suma = 0;
        this.recorrer((atencion) => {
            suma += atencion.costo;
        });
        return suma;
    }

    costoTotalRecursivo() {
        const sumarDesde = (nodo) => (nodo === null ? 0 : nodo.dato.costo + sumarDesde(nodo.siguiente));
        return sumarDesde(this.cabeza);
    }

    buscarIterativo(condicion) {
        for (let nodo = this.cabeza; nodo !== null; nodo = nodo.siguiente) {
            if (condicion(nodo.dato)) return nodo.dato;
        }
        return null;
    }

    buscarRecursivo(condicion) {
        const buscarDesde = (nodo) => {
            if (nodo === null) return null;
            return condicion(nodo.dato) ? nodo.dato : buscarDesde(nodo.siguiente);
        };
        return buscarDesde(this.cabeza);
    }

    imprimirAlReves() {
        const imprimirDesde = (nodo) => {
            if (nodo !== null) {
                imprimirDesde(nodo.siguiente);
                console.log(nodo.dato);
            }
        };
        imprimirDesde(this.cabeza);
    }

    imprimirAlRevesIterativo() {
        const datos = this.aArreglo();
        for (let i = datos.length - 1; i >= 0; i--) {
            console.log(datos[i]);
        }
    }
}

module.exports = ListaEnlazada;