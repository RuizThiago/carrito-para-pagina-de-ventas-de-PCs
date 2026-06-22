/*let n=0;

const contar = () => {
n = n + 1;
document.getElementById("contador").innerText = n;
console.log(n);
}*/

let letra;
let nombre;
let cosas;
let animales;
let lugares;
let FrutasVerduras;
let colores;
let puntos;

const ingresar= () => {
    letra = document.getElementById("inpletra").value;
    document.getElementById("inpletra").value ="";
    nombre = document.getElementById("inpnombre").value; 
    document.getElementById("inpnombre").value ="";
    cosas = document.getElementById("inpcosas").value;
    document.getElementById("inpcosas").value ="";
    animales = document.getElementById("inpanimales").value; 
    document.getElementById("inpanimales").value ="";
    lugares = document.getElementById("inplugares").value;
    document.getElementById("inplugares").value ="";
    frutas = document.getElementById("inpFrutasVerduras").value;
    document.getElementById("inpFrutasVerduras").value ="";
    colores = document.getElementById("inpcolores").value; 
    document.getElementById("inpcolores").value ="";
    puntos = document.getElementById("inppuntos").value;
    document.getElementById("inppuntos").value ="";
    let fila = document.createElement("tr");
    fila.innerHTML = `<th>${letra}</th>
                    <th>${nombre}</th>
                    <th>${cosas}</th>
                    <th>${animales}</th>
                    <th>${lugares}</th>
                    <th>${frutas}</th>
                    <th>${colores}</th>
                    <th>${puntos}</th>`;
                    
    filas.appendChild(fila);
} 