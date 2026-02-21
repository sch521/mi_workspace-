const input = document.getElementById("tareaInput");
const btnAgregar = document.getElementById("btnAgregar");
const lista = document.getElementById("listaTareas");
const mensaje = document.getElementById("mensaje");

// Añadir tarea con botón
btnAgregar.addEventListener("click", agregarTarea);

// Añadir tarea con Enter y limpiar con Escape
input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        agregarTarea();
    }
    if (event.key === "Escape") {
        input.value = "";
        mensaje.textContent = "Campo limpiado";
    }
});

// Delegación de eventos en la lista
lista.addEventListener("click", function (event) {
    const elemento = event.target;

    // Si clicas el botón borrar
    if (elemento.classList.contains("borrar")) {
        elemento.parentElement.remove();
        mensaje.textContent = "Tarea eliminada";
        return;
    }

    // Si clicas la tarea
    if (elemento.tagName === "LI") {
        elemento.classList.toggle("completada");
        mensaje.textContent = "Tarea marcada/desmarcada";
    }
});

function agregarTarea() {
    const texto = input.value.trim();

    if (texto === "") {
        mensaje.textContent = "No puedes añadir una tarea vacía";
        return;
    }

    const li = document.createElement("li");
    li.textContent = texto;

    const btnBorrar = document.createElement("button");
    btnBorrar.textContent = "❌";
    btnBorrar.classList.add("borrar");

    li.appendChild(btnBorrar);
    lista.appendChild(li);

    mensaje.textContent = "Tarea añadida correctamente";
    input.value = "";
}
