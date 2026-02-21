/* ------------------------------------------ */
/* Definición de variables */
/* ------------------------------------------ */
const formPractica = document.getElementById("formulario");

const txtNombre    = document.getElementById("nombre");
const txtApellidos = document.getElementById("apellidos");
const txtEmail     = document.getElementById("email");

const selectCurso  = document.getElementById("curso");
const selectTurno  = document.getElementById("turno");

const checkAcepto  = document.getElementById("acepto");

const btnComprueba = document.getElementById("comprueba");

/* ------------------------------------------ */
/*  - Definición de funciones  */
/* ------------------------------------------ */
// esta funcion determina si el checkboz de aceptacion de normas esta o no marcado
function compruebaAceptacionNormas(){

let txtMensaje = ""

if (checkAcepto.checked == true){
    txtMensaje = "Normas Aceptadas"

}else{
    txtMensaje = "normas no aceptadas"
}
    alert (txtMensaje)
}




function validaDatos(event) {
  event.preventDefault();

  let mensaje = `Datos del estudiante:
- Nombre: ${txtNombre.value}
- Apellidos: ${txtApellidos.value}
- Email: ${txtEmail.value}
- Acepta normas: ${checkAcepto.checked ? "SI" : "NO"}`;

  alert(mensaje);
}

/* Gestión de Eventos */

btnComprueba.addEventListener("click",compruebaAceptacionNormas);


formPractica.addEventListener("submit",validaDatos);