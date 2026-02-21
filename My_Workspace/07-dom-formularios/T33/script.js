/* ------------------------------------------ */
/* Definición de variables                    */
/* ------------------------------------------ */

// Formulario
const formGym = document.getElementById("formGym");

// Inputs
const txtNombre = document.getElementById("nombre");
const txtEdad = document.getElementById("edad");
const txtEmail = document.getElementById("email");
const txtTelefono = document.getElementById("telefono");
const txtPeso = document.getElementById("peso");
const txtAltura = document.getElementById("altura");

// Selects
const selectObjetivo = document.getElementById("objetivo");
const selectPlan = document.getElementById("plan");

// Checkbox
const checkNormas = document.getElementById("acepta");

/* ------------------------------------------ */
/* Definición de funciones                    */
/* ------------------------------------------ */

function mostrarDatos(event) {
  event.preventDefault();

  // Comprobación de normas
  if (!checkNormas.checked) {
    alert("Debes aceptar las normas del gimnasio antes de continuar.");
    return;
  }

  // Construcción del mensaje
  let mensaje = `Datos del cliente:
- Nombre: ${txtNombre.value}
- Edad: ${txtEdad.value}
- Email: ${txtEmail.value}
- Teléfono: ${txtTelefono.value}
- Peso: ${txtPeso.value} kg
- Altura: ${txtAltura.value} cm
- Objetivo: ${selectObjetivo.value}
- Tipo de plan: ${selectPlan.value}
- Normas aceptadas: Sí`;

  alert(mensaje);
}

/* ------------------------------------------ */
/* Gestión de Eventos                         */
/* ------------------------------------------ */

formGym.addEventListener("submit", mostrarDatos);
 document.getElementById("limpiar").addEventListener("click", function () { 
  formGym.reset();
 });