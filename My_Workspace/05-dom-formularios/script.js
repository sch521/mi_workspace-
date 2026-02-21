
//    *DEFINICION DE VARIARIABLES*

//Definimos un formulario
const formPractica = document.getElementById("formulario")

// Inputs
const nombre       = document.getElementById("nombre")
const email        = document.getElementById("email")

// Mensaje salida
const txtSalida    = document.getElementById("mensaje")

/*---------------------------------------------------------------------------*/
/* DEFINICION DE FUNCIONES */
/*----------------------------------------------------------------------------*/
//Evento Focus 

function campoActivo() {

    nombre.classList.add("campo-activo")
}


//evento Blur
//nombre

function campoInactivo() {
    nombre.classList.remove("campo-activo")
    // Compruebo que nombre tiene valor y  lo escribo en mensaje
    if (nombre.value == "") {

        txtSalida.textContent = "no has introducido ningun nombre"
    } else {
        txtSalida.textContent = nombre.value
    }
}

//mail

function emailActivo() {

    email.classList.add("campo-activo")
}


function emailInactivo() {
    email.classList.remove("campo-activo")
    if (email.value == "") {

        email.textContent = "no has introducido ningun email"
    } else {
        email.textContent = email.value
    }
}


// Gestion del evento submit del formulario, validar

function validarFormulario(event) {
    event.preventDefault()

    if (nombre.value == "" && email.value == "") { 
        txtSalida.textContent = "Nombre y mail vacio"
    }else{

        txtSalida.textContent = "Nombre : " + nombre.value
    }

}

/*--------------------------------------------------------------------------*/
/* GESTION DE EVENTOS                                                       */
/* 11/02/2026 - Soraya Cabañes                                              */
/* -------------------------------------------------------------------------*/

nombre.addEventListener("blur", campoInactivo)
nombre.addEventListener("focus", campoActivo)

email.addEventListener("focus", emailActivo)
email.addEventListener("blur", emailInactivo)


formPractica.addEventListener("submit", validarFormulario)