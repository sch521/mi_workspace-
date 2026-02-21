//Tienes un array con las notas de un grupo de alumnos://
//Debes usar métodos de arrays (nada de for clásico) para realizar las siguientes tareas:

const notas = [4, 7, 9, 3, 6, 10, 5, 8]; //Es una lista de números (las notas de los alumnos).

// 1. Recorrer todo el array 
function mostrarNota(nota, index) { //funcion que recibe nota es el valor actual del array,index la posicion de ese valor en el array
  console.log(`Nota ${index + 1}:${nota}`);
}

notas.forEach(mostrarNota); //metodo que recorre el array

// 2. Calcular suma

function sumarNotas(total, nota) {
  return total + nota; // total es que empieza por cero y nota cada valor del array

}
const suma = notas.reduce(sumarNotas, 0); // para sumar todas las notas
const media = suma / notas.length; //calcula media

  console.log("Suma:", suma);


// 3. Array de aprobados 

function esAprobado(nota) {
  return nota >= 5;
}

  const aprobados = notas.filter(esAprobado); // filter crea un nuevo array
   

// 4. Contar suspensos  Qué hace every()?
//Devuelve true si todos los elementos cumplen la condición.
//Devuelve false si al menos uno no la cumple.


function haAprobado(nota){

  return nota >= 5;
}
 const haAprobado = notas.every(haAprobado);


// 5. Comprobar si todos han aprobado

function hanAprobado(nota){
  return nota >= 5 ;
}
const todosAprobados = notas.every(haAprobado);


// 6. subir notas+1 (max 10)

function subirNota(nota){
  if(nota < 10) {
      return nota + 1;

  }
  return 10;

}

const notasSubidas = notas.map(subirNota);
console.log("Media:", media);

console.log("Numero de suspenso:",suspensos);
console.log("¿Todos aprobados?", todosAprobados);
console.log ("Notas subidas;", notasSubidas);



// Array de cadenas con distintas palabras;

const palabras = ["casa" ,"perro","gato","elefante","sol","mariposa","pez"];
//1. Recorrer el array y mostrar cada palabra original

function mostrarPalabraOriginal (palabra,index){
  console.log(`Palabra ${index + 1}: "${palabra}"`)

}

palabras.forEach(mostrarPalabraOriginal);

// 2.Eliminar espacios en blanco 

function quitarEspacios(palabra){
  return palabra.trim();
}
let palabrasLimpias = palabras.map(quitarEspacios);

// 3. Pasar a minusculas

function pasarMinusculas(){
  return palabta.toLowerCase();
}
palabrasLimpias = palabrasLimpias.map(pasarMinusculas);

//4. Ordenar alfabeticamente

function ordenarAlfabeticamente(a,b){
  return a.localeCompare(b);
}
palabrasLimpias = palabrasLimpias.sort(ordenarAlfabeticamente);

//5. Palabras con mas de 4 letras

function esPalabraLarga(palabra){
  return palabra.length > 4;

}
const palabrasLargas = palabrasLimpias.filter(esPalabraLarga);

// 6. Comprobar si existe gato

const existeGato = palabrasLimpias.includes("gato");

// 7. Longitud

function obtenerLongitud(palabra){
  return palabra.length;
}
const longitudes = palabrasLimpias.map(obtenerLongitud);

console.log("Palabras finales:", palabrasLimpias);
console.log("Palabras largas:", palabrasLargas);
console.log("¿Existe gato?", existeGato)
console.log("Longitudes:", longitudes);