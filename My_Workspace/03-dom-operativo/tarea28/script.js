// EJERCICIO 1: Selección de elementos
const mensaje1 = document.getElementById("mensaje");
const mensaje2 = document.querySelector("#mensaje");

// Botones
const btnTest = document.getElementById("btn-test");
const btnOk = document.getElementById("btn-ok");
const btnError = document.getElementById("btn-error");
const btnReset = document.getElementById("btn-reset");
const icono = document.getElementById("icono");

// EJERCICIO 2: Comprobación por consola
btnTest.addEventListener("click", () => {
  console.log(mensaje1);
  console.log(mensaje2);
  console.log(mensaje1 === mensaje2); // true
});

// EJERCICIO 3 + 4 + 5: Estado correcto
btnOk.addEventListener("click", () => {
  mensaje1.textContent = "Acceso permitido";
  mensaje1.classList.remove("error");
  mensaje1.classList.add("ok");

  icono.src = "ok.png";
  icono.title = "Estado correcto";
  icono.alt = "Correcto";
});

// EJERCICIO 4 + 5: Estado error
btnError.addEventListener("click", () => {
  mensaje1.textContent = "Acceso denegado";
  mensaje1.classList.remove("ok");
  mensaje1.classList.add("error");

  icono.src = "error.png";
  icono.title = "Estado error";
  icono.alt = "Error";
});

// EJERCICIO 6: Reset
btnReset.addEventListener("click", () => {
  mensaje1.textContent = "Sistema en espera";
  mensaje1.classList.remove("ok", "error");

  icono.src = "espera.png";
  icono.title = "En espera";
  icono.alt = "En espera";
});