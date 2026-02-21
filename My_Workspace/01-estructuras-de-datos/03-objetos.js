
/*
let precio = 200
let tipo = " mesa"
let origen = "España"
let material = "Madera"
let color = "Blanco"
*/
let mueble = {

 precio: 200,
 tipo :" mesa",
 origen :"España",
  material:"Madera",
 color :"Blanco",


}

console.log(mueble.tipo)
console.log ("el precio inicial es de: " + mueble.precio)
mueble.precio = 300 //modifico un atributo
console.log ("el precio actual es de: " + mueble.precio)

//quitar propiedad origen
console. log (mueble)
delete mueble.origen 

/* 

 mueble.origen = "Francia"
console. log (mueble)  */

//añado funcion / Metodo

mueble.describir = function(){

return "soy una" + this.tipo + "de precio" +this.precio + "hecho en España" + this.origen
return 
}
console.log(mueble.describir())