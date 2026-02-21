/* ------------------------------------------ */
/* Definición de variables                    */
/* ------------------------------------------ */
// Inputs
const formPractica = document.getElementById("formPaciente");
const txtNombre = document.getElementById("nombre");
const txtApellidos = document.getElementById("apellidos");
const txtDni = document.getElementById("dni");
const txtTelefono = document.getElementById("telefono");
const txtEdad = document.getElementById("edad");

// Select
const selectGrupoSanguineo = document.getElementById("grupoSanguineo");
const selectPrioridad = document.getElementById("prioridad");

// Checkbox
const checkConsentimiento = document.getElementById("consentimiento");

/* ------------------------------------------ */
/* Definición de funciones                    */
/* ------------------------------------------ */

function validaDatos(event) {
  event.preventDefault();

  let mensaje = `Datos del paciente:
- Nombre: ${txtNombre.value}
- Apellidos: ${txtApellidos.value}
- DNI: ${txtDni.value}
- Teléfono: ${txtTelefono.value}
- Edad: ${txtEdad.value}
- Grupo sanguíneo: ${selectGrupoSanguineo.value}
- Prioridad: ${selectPrioridad.value}
- Consentimiento informado: ${checkConsentimiento.checked ? "Sí" : "No"}`;

  alert(mensaje);
}

/* ------------------------------------------ */
/* Gestión de Eventos                         */
/* ------------------------------------------ */

formPractica.addEventListener("submit", validaDatos);