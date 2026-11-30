/*let nombre;

function nombrar() {
    nombre = prompt("Ingrese su nombre: ");
}

function ausente() {
    alert( nombre + " esta ausente");
    
}

function presente() {
    alert( nombre + " esta presente");
    console.log(nombre + " esta presente");
}

function saludar() {
    nombre = prompt("Ingrese su nombre: ")
    alert("Hola " + nombre + ", como estas?");
}

function despedir() {
    alert("Adios " + nombre + ", que tengas un buen dia!");
}

*/
/*
let n1 = 0;
let n2 = 0;

const numero = (parametro) =>{
    if (n1==0) {
        n1 = parametro
    } else {
        n2 = parametro
    }
    n = parametro
}

const resultado = () => {
    console.log(n1 + n2);
    n1 = 0;
    n2 = 0;
}   
*/
/*Crear un botón en HTML que al hacer clic incremente un contador y otro que disminuya el contador. Mostrar el valor del contador en la página.
Definir una variable global contador para almacenar la cantidad de clics.
Usar una función para actualizar y mostrar el contador en la página.
Utilizar una función flecha para manejar el evento onclick del botón.*/

/*let contador = 0;

const incrementarContador = () => {
    contador++;
    document.getElementById("contador").innerText = contador;
}

const disminuirContador = () => {
    contador--;
    document.getElementById("contador").innerText = contador;
}
*/

let nombre;

function saludar() {
    nombre = document.getElementById("inputNombre").value;
    document.getElementById("saludo").innerHTML = "Hola " + nombre;
}