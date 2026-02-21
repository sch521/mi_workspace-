/* ------------------------------------------ */
/* Definición de variables                    */
/* ------------------------------------------ */

// Formulario
const formViajes = document.getElementById("formulario");


// Inputs
const txtNombre  = document.getElementById("nombre");
const txtEmail   = document.getElementById("email");
const txtDestino = document.getElementById("destino");

const txtPresupuesto = document.getElementById("presupuesto");
const txtHotel       = document.getElementById("hotel");
const txtTransporte  = document.getElementById("transporte");
const txtOtros       = document.getElementById("otros");

// Resultado
const divResultado   = document.getElementById("resultado");

/* ------------------------------------------ */
/* Definición de funciones                    */
/* ------------------------------------------ */
/* Suma hotel + transporte + otros.

Resta el total al presupuesto.

Muestra si sí o no se puede viajar.

Indica cuánto sobra o falta.

Escribe el resultado dentro del <div id="resultado"> */

function calcularViaje(event) {
    event.preventDefault();

    // Convertir a número (evita NaN si están vacíos)
const presupuesto = Number(txtPresupuesto.value);
const hotel = Number(txtHotel.value);
const transporte = Number(txtTransporte.value);
const otros = Number(txtOtros.value);

const totalGastos = hotel + transporte + otros;
const diferencia = presupuesto - totalGastos;

    let mensaje = "";

    if (presupuesto === 0 || isNaN(presupuesto)) {
        mensaje = "Introduce un presupuesto válido.";
    } else if (diferencia >= 0) {
        mensaje = `Sí podemos ir de viaje 😊<br>
        Te sobran <strong>${diferencia.toFixed(2)} €</strong>.`;
    } else {
        mensaje = `No podemos ir de viaje 😢<br>
        Te faltan <strong>${Math.abs(diferencia).toFixed(2)} €</strong>.`;
    }

    divResultado.innerHTML = mensaje;
}

/* ------------------------------------------ */
/* Gestión de Eventos                         */
/* ------------------------------------------ */

formViajes.addEventListener("submit", calcularViaje);

