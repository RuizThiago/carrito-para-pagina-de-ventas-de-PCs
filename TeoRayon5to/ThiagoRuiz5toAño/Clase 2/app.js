//esto es un comentario de una sola linea

/* esto es un comentario de varias lineas
que puede ocupar mas de una linea
y se cierra con el simbolo de cierre de comentario */

//declaracion de variables
/*
let numero1 = 10;
let numero2 = 13;
let resultado = 0;

//operaciones aritmeticas

resultado = numero1 + numero2;
console.log("el resultado de la suma es:" + resultado);
alert("el resultado de la suma es:" + resultado);

resultado = numero1 - numero2;
console.log("el resultado de la resta es:" + resultado);
alert("el resultado de la resta es:" + resultado);

resultado = numero1 * numero2;
console.log("el resultado de la multiplicacion es:" + resultado);   
alert("el resultado de la multiplicacion es:" + resultado);

resultado = numero1 / numero2;
console.log("el resultado de la division es:" + resultado);
alert("el resultado de la division es:" + resultado);

prompt("ingrese un numero");
*/

//pedir al usuario dos numeros y mostrar el resultado por consola y pantalla

let n1 = 0;
let n2 = 0;
let resultado = 0;

n1 = parseInt(prompt("ingrese un numero")); //convierte el string a numero entero
n2 = parseInt(prompt("ingrese otro numero"));


resultado = n1 + n2;
console.log(resultado);
alert(resultado);

//tarea: pedir nombre, apellido y edad al usuario y mostrarlo por consola y pantalla

let nombre = prompt("ingrese su nombre");
let apellido = prompt("ingrese su apellido");
let edad = prompt("ingrese su edad");
let mensaje = "usted se llama " + nombre + " " + apellido + " y tiene " + edad + " años";

console.log(mensaje);
alert(mensaje);

