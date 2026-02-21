const btn1    = document.getElementById("btn1");
const btn2    = document.getElementById("btn2");
const btn3    = document.getElementById("btn3");
const input   = document.getElementById("texto");
const caja    = document.getElementById("caja");
const mensaje = document.getElementById("mensaje");

// 1. click
btn1.addEventListener("click", () => {
    mensaje.textContent = "CLICK en Botón 1";
});

// 2. dblclick
btn1.addEventListener("dblclick", () => {
    mensaje.textContent = "DOBLE CLICK en Botón 1";
});

// 3. mouseover
btn2.addEventListener("mouseover", () => {
    mensaje.textContent = "MOUSE OVER en Botón 2";
});

// 4. mouseout
btn2.addEventListener("mouseout", () => {
    mensaje.textContent = "MOUSE OUT en Botón 2";
});

// 5. mousedown
btn3.addEventListener("mousedown", () => {
    mensaje.textContent = "MOUSE DOWN en Botón 3";
});

// 6. mouseup
btn3.addEventListener("mouseup", () => {
    mensaje.textContent = "MOUSE UP en Botón 3";
});

// 7. input
input.addEventListener("input", () => {
    mensaje.textContent = "INPUT: " + input.value;
});

// 8. focus
input.addEventListener("focus", () => {
    mensaje.textContent = "FOCUS en el input";
});

// 9. blur
input.addEventListener("blur", () => {
    mensaje.textContent = "BLUR: saliste del input";
});

// 10. keydown
input.addEventListener("keydown", () => {
    mensaje.textContent = "KEYDOWN: tecla pulsada";
});

// Extra visual
caja.addEventListener("mouseover", () => {
    caja.style.backgroundColor = "red";
});

caja.addEventListener("mouseout", () => {
    caja.style.backgroundColor = "steelblue";
});

