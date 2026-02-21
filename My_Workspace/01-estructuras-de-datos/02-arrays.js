// Este es un fichero JS donde haremos pruebas de arrays
let coches=["Ford","Seat","Fiat"];

// Fijaos que se muestra según el orden que le hemos creado
console.log(coches);

// Mostramos solo uno de ellos en la posicion 2
console.log(coches[1]);

// Mostramos solo uno de ellos en la posicion 0 Este es el primero
console.log(coches[0])

// Agregar elementos
coches[3] = "Kia";

// Fijaos en la longitud del array despues de poner esto
coches[10] = "Citroen";

// Los arrays son Objetos. Con typeof vemos el tipo 
console.log(typeof coches);

// Longitud de un array 
console.log(coches.length);

// Insertar un elemento al final del arraya
coches.push("Ferrari");
console.log(coches);
//Borrar un elemento en la posicion 4
coches.splice(4, 1); // Posición y numero de elementos a borrar
console.log(coches);

// Borra 5 elementos desde la posicion 4
coches.splice(4, 5); // Posición y numero de elementos a borrar
console.log(coches)