// MINIRETOS 6 y 8 - Simulación de la mañana del sábado
// Ejecutar: node src/simulacion.js
//
// Reglas: un consultorio, 20 minutos por atención, urgencias antes que generales,
// orden de llegada dentro de cada tipo y solo se atiende a quien ya llegó.

const Recepcion = require("./Recepcion.js");
const RegistroClinico = require("./RegistroClinico.js"); // MiniReto 8
const Editor = require("./Editor.js"); // MiniReto 8

const MINUTOS_POR_ATENCION = 20;

const llegadas = [
  { horaLlegada: "8:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas" },
  { horaLlegada: "8:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel" },
  { horaLlegada: "8:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación" },
  { horaLlegada: "8:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas" },
  { horaLlegada: "8:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata" },
  { horaLlegada: "8:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación" },
  { horaLlegada: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar" },
];

// ---------- Conversión de horas ----------

// "8:05" -> 485
function aMinutos(hora) {
  const [horas, minutos] = hora.split(":").map(Number);
  return horas * 60 + minutos;
}

// 485 -> "8:05"
function aHora(totalMinutos) {
  const horas = Math.floor(totalMinutos / 60);
  const minutos = String(totalMinutos % 60).padStart(2, "0");
  return `${horas}:${minutos}`;
}

// ---------- Estado de la simulación ----------

const recepcion = new Recepcion();
const registro = new RegistroClinico(); // MiniReto 8
const editor = new Editor(registro); // MiniReto 8

const reporte = []; // una fila por mascota atendida
let indiceLlegada = 0; // próxima mascota por llegar
let ahora = aMinutos(llegadas[0].horaLlegada); // 8:00
let finConsulta = ahora; // cuándo se desocupa el consultorio
let paciente = null; // quién está en consulta
let guardadas = 0; // atenciones ya guardadas en historiales

console.log("===== MAÑANA DEL SÁBADO =====\n");

// En cada vuelta el reloj salta al siguiente evento: una llegada o el fin de una consulta.
while (guardadas < llegadas.length) {
  // a) Terminó una consulta: se guarda en el historial (MiniReto 8)
  const terminoConsulta = paciente !== null && ahora === finConsulta;
  if (terminoConsulta) {
    const atencion = {
      motivo: paciente.motivo,
      horaInicio: paciente.horaAtencion,
      horaFin: aHora(ahora),
      tipo: paciente.tipo,
    };

    // Error simulado de la recepcionista con Luna
    if (paciente.mascota === "Luna") {
      editor.agregar("Toby", atencion);
      console.log(`   ❌ ERROR: la atención de Luna se registró en el historial de Toby`);
      editor.deshacer();
      console.log(`   ↩️  Se corrigió con deshacer()`);
    }

    editor.agregar(paciente.mascota, atencion);
    console.log(`   📋 ${aHora(ahora)} se registra en el historial de ${paciente.mascota}`);
    guardadas++;
    paciente = null;
  }

  // b) Entran a recepción todas las mascotas que llegan en este minuto
  let llegada = llegadas[indiceLlegada];
  while (llegada && aMinutos(llegada.horaLlegada) === ahora) {
    recepcion.registrarLlegada(llegada);
    console.log(`${aHora(ahora)} llega ${llegada.mascota} (${llegada.tipo})`);
    indiceLlegada++;
    llegada = llegadas[indiceLlegada];
  }

  // c) Consultorio libre y alguien esperando: pasa el siguiente
  if (paciente === null && !recepcion.estaVacia()) {
    const turno = recepcion.llamarSiguiente();
    const horaAtencion = aHora(ahora);
    const espera = ahora - aMinutos(turno.horaLlegada);

    console.log(`${horaAtencion} >>> pasa ${turno.mascota} (esperó ${espera} min)`);

    reporte.push({
      mascota: turno.mascota,
      tipo: turno.tipo,
      llegada: turno.horaLlegada,
      atencion: horaAtencion,
      espera,
    });

    paciente = { ...turno, horaAtencion };
    finConsulta = ahora + MINUTOS_POR_ATENCION;
  }

  // d) Avanzar el reloj al evento más cercano
  const eventos = [];
  if (llegada) eventos.push(aMinutos(llegada.horaLlegada));
  if (paciente !== null) eventos.push(finConsulta);
  ahora = Math.min(...eventos);
}

// ---------- Reporte de atención ----------

console.log("\n===== REPORTE DE ATENCIÓN =====\n");
console.log("Orden | Mascota | Tipo     | Llegada | Atención | Espera");
reporte.forEach((fila, i) => {
  const columnas = [
    String(i + 1).padEnd(5),
    fila.mascota.padEnd(7),
    fila.tipo.padEnd(8),
    fila.llegada.padEnd(7),
    fila.atencion.padEnd(8),
    `${fila.espera} min`,
  ];
  console.log(columnas.join(" | "));
});

// Promedios: se agrupan las esperas por tipo
const esperasPorTipo = { Urgencia: [], General: [] };
for (const fila of reporte) {
  const grupo = fila.tipo === "Urgencia" ? "Urgencia" : "General";
  esperasPorTipo[grupo].push(fila.espera);
}

function promedio(lista) {
  if (lista.length === 0) return "sin registros";
  let suma = 0;
  for (const valor of lista) suma += valor;
  return (suma / lista.length).toFixed(2);
}

console.log(`\nEspera promedio urgencias: ${promedio(esperasPorTipo.Urgencia)} min`);
console.log(`Espera promedio generales: ${promedio(esperasPorTipo.General)} min`);

// ---------- MiniReto 8: historiales actualizados ----------

console.log("\n===== HISTORIALES ACTUALIZADOS =====\n");
registro.reporte();

// ---------- MiniReto 8: validación con la sala vacía ----------

console.log("\n===== PRUEBA: llamar al siguiente con la sala vacía =====\n");
const resultado = recepcion.llamarSiguiente();
console.log("Resultado:", resultado, "(el programa no falló ✅)");