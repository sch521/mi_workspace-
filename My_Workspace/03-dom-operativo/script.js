// PASO 1 - Seleccion de elementos

const mensaje = document.getElementById("mensaje")
console.log(mensaje)

// PASO 2 - Modificar el contenido de ese objeto

mensaje.textContent="Nuevo Texto"

// Paso · Modificar clases

mensaje.textContent="Texto incorrecto"
mensaje.classList.add("error")