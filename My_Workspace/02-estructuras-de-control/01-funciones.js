function monstrarMensaje(){


console.log( " Bienvenido a las funciones " )

}

monstrarMensaje()

//funcion multiplicar

function multiplica (a , b){

return a * b

}

console.log (multiplica (2 ,3))


//funcion para saber si un numero es par
// % es el resto de dividir entre 2

function esPar (numero){
if (numero% 2 == 0 ){
    return true
}else
return false
}

console.log(esPar(31))




function cuadrado (numero){
    return numero * numero 

}

console.log ("el cuadrado es : " + cuadrado (332))