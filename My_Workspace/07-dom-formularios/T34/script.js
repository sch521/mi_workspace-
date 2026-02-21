/* ------------------------------------------ */ 
/* Definición de variables */ 
/* ------------------------------------------ */ 
// Formulario
const formCal         = document.getElementById("formulario");
// Inputs
const txtNum1         = document.getElementById("num1");
const txtNum2         = document.getElementById("num2");
const selectOperacion = document.getElementById("operacion");
// Botón limpiar
const btnLimpiar      = document.getElementById("btnLimpiar");
// Resultado
const resultado       = document.getElementById("resultado");
/* ------------------------------------------ */ 
/* Definición de funciones */
/* ------------------------------------------ */
function calcular(event) { 
    event.preventDefault();
const n1 = Number(txtNum1.value); 
const n2 = Number(txtNum2.value);
const operacion = selectOperacion.value; 

   let res;

    switch (operacion) {
        case "sumar":
            res = n1 + n2;
            break;

        case "restar":
            res = n1 - n2;
            break;

        case "multiplicar":
            res = n1 * n2;
            break;

        case "dividir":
            if (n2 === 0) {
                resultado.textContent = "No se puede dividir entre 0";
                return;
            }
            res = n1 / n2;
            break;

        default:
            resultado.textContent = "Operación no válida";
            return;
    }

    resultado.textContent = "Resultado: " + res;
}

/* ------------------------------------------ */
/* Gestión de Eventos                         */
/* ------------------------------------------ */

formCal.addEventListener("submit", calcular);
btnLimpiar.addEventListener("click", function () {
    txtNum1.value = "";
    txtNum2.value = "";
    selectOperacion.value = "";
    resultado.textContent = "";
    txtNum1.focus();
    txtNum2.mouseover();
});