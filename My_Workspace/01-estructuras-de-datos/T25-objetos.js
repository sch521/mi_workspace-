const clase = {
  curso: "1º GS",
  aula: "Aula 204",
  profesor: "Miguel",
  numAlumnos: 25,
  asignaturas: ["Programación", "Bases de Datos", "Sistemas"],

  mostrarInfo() {
    return `Curso: ${this.curso}, Aula: ${this.aula}, Profesor: ${this.profesor}, turno: ${this.turno}:, cursoActivo ${this.cursoActivo} `;
  }
};
// --------------------------
/*1 ACCESO A PROPIEDADES
-----------------------------
Muestra por consola el nombre del curso */
console.log(clase.curso);

/*	Muestra el aula donde se imparte la clase */
console.log (clase.aula);

/*	Muestra el número de alumnos */
console.log(clase.numAlumnos);


// --------------------------
/*2 MODIFICACION DE PROPIEDADES
-----------------------------
//Cambia el aula de la clase */
clase.aula = "Aula 205";
//	Actualiza el número de alumnos
clase.numAlumnos = 26;
//	Comprueba los cambios mostrando los valores por consola
console.log (clase.aula)
console.log(clase.numAlumnos)


// --------------------------
/*3 AÑADE NUEVAS PROPIEDADES
-----------------------------
//	Añade una propiedad turno con el valor "mañana"*/
clase.turno = "mañana";

//	Añade una propiedad cursoActivo con el valor true
clase.cursoActivo = "true";

//	Muestra el objeto completo por consola
console.log(clase) ;

// --------------------------
/*3 USO CON METODOS
-----------------------------
/*	Llama al método mostrarInfo()
 	Muestra el resultado por consola */
console.log(clase.mostrarInfo());

/*	Explica qué hace la palabra clave this dentro del método

La palabra clave this se refiere al objeto que está llamando al método, en este caso clase.
Permite acceder a sus propiedades internas como curso, aula y profesor*/


// 5 AÑADIR UN NUEVO METODO
      //  Añadir método resumen
clase.resumen = function () {
  return `${this.curso} - ${this.aula} - ${this.numAlumnos} alumnos`;
};

      //  Llamar al método y mostrar resultado
console.log(clase.resumen());


// 6 ELIMINACION DE PROPIEDADES

//	Elimina la propiedad cursoActivo
delete clase.cursoActivo;

//	Comprueba que ha sido eliminada mostrando el objeto
console.log(clase);

// 7. OBJETOS Y REFERENCIAS
//	Crea una nueva variable otraClase que apunte al mismo objeto

const otraClase = clase;

//  Modificar desde otra refencia
otraClase.aula = "Aula 101";

//  Comprobar desde clase el ojeto actul
console.log(clase.aula); // Aula 101


