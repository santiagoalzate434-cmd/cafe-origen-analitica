# Bitácora · Sesión 8 · Colas y pilas en Patitas

## MiniReto 5 · Sala de espera con una cola de turnos

### Cómo cambia la cola paso a paso

Se encolan Lola, Toby y Mía; después se desencola una vez.

```
Operación        frente                          final
---------------  ------------------------------------------
encolar(Lola)    [Lola] → null
                  ↑ frente y final
encolar(Toby)    [Lola] → [Toby] → null
                  ↑ frente   ↑ final
encolar(Mía)     [Lola] → [Toby] → [Mía] → null
                  ↑ frente           ↑ final
desencolar()     [Toby] → [Mía] → null          (sale Lola)
                  ↑ frente  ↑ final
```

Al desencolar no se mueve ningún elemento: lo único que cambia es hacia dónde apunta `frente`.

### Prueba con 100.000 turnos (`node pruebas/comparacion.js`)

| Versión               | Ejecución 1 | Ejecución 2 | Ejecución 3 |
|-----------------------|-------------|-------------|-------------|
| Cola con nodos        | 48,8 ms     | 31,5 ms     | 24,8 ms     |
| Arreglo `push`/`shift`| 833,6 ms    | 814,2 ms    | 818,4 ms    |

Resultado: la versión con nodos tardó unas **25 veces menos**.

### Costo de cada operación

| Operación    | Arreglo (`push` / `shift`) | Cola con nodos |
|--------------|----------------------------|----------------|
| encolar      | O(1) — `push`              | O(1)           |
| desencolar   | **O(n) — `shift`**         | O(1)           |
| verFrente    | O(1)                       | O(1)           |
| tamanio      | O(1)                       | O(1)           |

**La razón:** cuando `shift()` quita el primer elemento, el arreglo tiene que reacomodar todo lo demás: cada elemento baja una posición. Con n turnos en espera son n desplazamientos, es decir, O(n). En la cola con nodos, desencolar es solo `frente = frente.siguiente`, un único paso sin importar cuántos turnos haya: O(1).

---

## MiniReto 6 · Prioridad para las urgencias

### Simulación en papel

Condiciones: un consultorio, 20 minutos por atención, las urgencias pasan antes, dentro de cada tipo se respeta el orden de llegada y nadie es atendido antes de llegar.

| Hora  | En sala de espera                          | Entra  | Motivo de la decisión                     |
|-------|--------------------------------------------|--------|-------------------------------------------|
| 8:00  | Toby                                       | Toby   | No hay nadie más                          |
| 8:20  | Max (G), Luna (U), Simón (G)               | Luna   | Única urgencia                            |
| 8:40  | Max (G), Simón (G), Kira (U), Nala (G)     | Kira   | Única urgencia                            |
| 9:00  | Max, Simón, Nala y Rocky (U, recién llega) | Rocky  | Urgencia, aunque acaba de entrar          |
| 9:20  | Max, Simón, Nala                           | Max    | No quedan urgencias; Max llegó primero    |
| 9:40  | Simón, Nala                                | Simón  | Llegó antes que Nala                      |
| 10:00 | Nala                                       | Nala   | Es la última                              |

Resumen por mascota (en orden de atención):

| # | Mascota | Tipo     | Llegó | Atendida | Espera (min) |
|---|---------|----------|-------|----------|--------------|
| 1 | Toby    | General  | 8:00  | 8:00     | 0            |
| 2 | Luna    | Urgencia | 8:10  | 8:20     | 10           |
| 3 | Kira    | Urgencia | 8:25  | 8:40     | 15           |
| 4 | Rocky   | Urgencia | 9:00  | 9:00     | 0            |
| 5 | Max     | General  | 8:05  | 9:20     | 75           |
| 6 | Simón   | General  | 8:20  | 9:40     | 80           |
| 7 | Nala    | General  | 8:40  | 10:00    | 80           |

Promedios de espera:
- Urgencias: (10 + 15 + 0) ÷ 3 = **8,33 min**
- Generales: (0 + 75 + 80 + 80) ÷ 4 = **58,75 min**

### ¿Coincide con el programa?

Sí. Al ejecutar `node src/simulacion.js` se obtiene el mismo orden, las mismas horas y los mismos promedios que en el cálculo en papel.

**Punto de cuidado: Rocky a las 9:00.** Rocky llega en el mismo minuto en que se desocupa el consultorio.
- *Qué podría salir mal:* que Max pase antes que Rocky.
- *Por qué pasaría:* si el programa llamara al siguiente antes de registrar a quienes llegan en ese minuto, Rocky aún no estaría en la cola de urgencias.
- *Cómo se evita:* en cada evento el programa primero recibe las llegadas y solo después llama al siguiente turno.

---

## MiniReto 7 · Deshacer y rehacer con dos pilas

**Decisión de diseño:** la `Pila` se construyó con nodos y una referencia al `tope`. Así apilar y desapilar son O(1) y nunca hay que redimensionar un arreglo.

### Seguimiento de la secuencia (`node pruebas/editor.js`)

Las pilas se escriben con el tope a la derecha.

| Paso | Operación  | Historial de Toby | Deshacer                           | Rehacer                   |
|------|------------|-------------------|------------------------------------|---------------------------|
| 1    | agregar A  | [A]               | [agregar A]                        | []                        |
| 2    | agregar B  | [A, B]            | [agregar A, agregar B]             | []                        |
| 3    | eliminar A | [B]               | [agregar A, agregar B, eliminar A] | []                        |
| 4    | deshacer   | [A, B]            | [agregar A, agregar B]             | [eliminar A]              |
| 5    | deshacer   | [A]               | [agregar A]                        | [eliminar A, agregar B]   |
| 6    | rehacer    | [A, B]            | [agregar A, agregar B]             | [eliminar A]              |
| 7    | agregar C  | [A, B, C]         | [agregar A, agregar B, agregar C]  | [] (se vacía)             |
| 8    | rehacer    | [A, B, C]         | [agregar A, agregar B, agregar C]  | [] (sin cambios)          |

Lo clave está en el paso 7: hacer una acción nueva borra todo lo que se podía rehacer, por eso en el paso 8 `rehacer()` ya no tiene nada que aplicar. Si se llama a deshacer o rehacer con la pila vacía, el editor solo muestra un aviso y el programa sigue funcionando.

---

## MiniReto 8 · Patitas v0.2: cómo encajan las estructuras

| Estructura        | Comportamiento      | Para qué se usa en Patitas                  | Operaciones y costo                                                       |
|-------------------|---------------------|---------------------------------------------|---------------------------------------------------------------------------|
| `ListaEnlazada`   | Secuencial          | Historial de atenciones de una mascota      | agregar al final O(1) · buscar O(n) · insertarEn O(n) · eliminarEn O(n)   |
| `RegistroClinico` | —                   | Relaciona cada mascota con su historial     | obtenerHistorial O(1)                                                     |
| `Cola`            | FIFO                | Turnos en la sala de espera                 | encolar O(1) · desencolar O(1) · verFrente O(1)                           |
| `Recepcion`       | FIFO con prioridad  | Una cola para urgencias y otra para generales | registrarLlegada O(1) · llamarSiguiente O(1)                            |
| `Pila`            | LIFO                | Guardar acciones para deshacer y rehacer    | apilar O(1) · desapilar O(1) · verTope O(1)                               |
| `Editor`          | LIFO con dos pilas  | Corregir errores en los historiales         | agregar O(1) esperado · eliminar O(n) · deshacer O(n) · rehacer O(n)      |

> Las pilas del editor son O(1); lo que hace que eliminar, deshacer y rehacer lleguen a O(n) es la lista enlazada, que debe recorrer nodos hasta llegar a la posición indicada.

### El error de la mañana

Cuando terminó la consulta de Luna, la recepcionista guardó la atención por equivocación en el historial de Toby. El error se notó, se revirtió con `deshacer()` y la atención quedó registrada donde correspondía, en el historial de Luna. Al cierre de la mañana, las siete atenciones están en el historial correcto.

### Medición con el proyecto integrado

Una ejecución adicional dio: cola 21.626 ms y arreglo 496.869 ms. Es una sola corrida y el tiempo depende del equipo. Los tiempos de la tabla del MiniReto 5 son los del ZIP original.