/*for (let i=0; i<10000; i = i + 2) {
    console.log(i*3);
}

//hacer que el usuario ingrese un numero y mostrar su tabla de multiplicar de ese numero
let numero = parseInt(prompt("Ingrese un numero para mostrar su tabla de multiplicar: "));
for (let i=1; i<=10; i++) {
    console.log(numero + " x " + i + " = " + (numero*i));
}

//hacer que el usuario ingrese 10 nombres y luego poner un 1 si esta presente y un 0 si esta ausente, luego mostrar el resultado
for (let i=0; i<10; i++) {
    let nombre = prompt("Ingrese un nombre: ");
    let numero = parseInt(prompt("Ingrese 1 para presente o 0 para ausente: "));
    if (numero === 1) {
        console.log(nombre + " esta presente");
    } else {
        console.log(nombre + " esta ausente");
    }
}*/

//hacer que el usuario ingrese 5 nombres y luego poner sus calificaciones, y si es mayor o igual a 7 aprobado y si saca menos desaprobado y  poner el promedio de las calificaciones al final
/*for (let i=0; i<5; i++) {
    let nombre = prompt("Ingrese un nombre: ");
    let calificacion = parseFloat(prompt("Ingrese la calificacion de " + nombre + ": "));
    if (calificacion >= 7) {
        console.log(nombre + " esta aprobado con una calificacion de " + calificacion);
    }
    else {
        console.log(nombre + " esta desaprobado con una calificacion de " + calificacion);
    }
}   */

/*let precio = 0;    
let continuar = "v";
let  precioTotal = 0;

while(continuar == "v") {
    precio = parseInt(prompt("Ingrese el precio del producto"));
    precioTotal = precioTotal + precio;
    console.log("El precio total es: " + precioTotal);
    continuar = prompt("Desea ingresar otro producto? v");
}*/

/*let nombre;
let asistencia;
do {
    nombre = prompt("Ingrese el nombre del alumno: ");
    asistencia = prompt("Ingrese 0 si esta ausente,ingrese 1 si esta presente y f para finalizar");
    if (asistencia === "1") {
        console.log(nombre + " esta presente");
    }
    else if (asistencia === "f") {
        console.log("Finalizando el programa");
    }
    else if (asistencia === "0") {
        console.log(nombre + " esta ausente");
    }
}while(asistencia != "f") 
*/

const numeromisterioso = 7;
let numeroIngresado;
for (let i=0; i<3; i++) {
    numeroIngresado = parseInt(prompt("Ingrese un numero: "));
    if (numeroIngresado === numeromisterioso) {
        console.log("¡Acertaste!");
        break;
    }
}

