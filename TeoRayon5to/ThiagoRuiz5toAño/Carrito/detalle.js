function cargar() {
    let productoseleccionado = localStorage.getItem("producto");
    let productojson = JSON.parse(productoseleccionado);
    let parrafo = document.createElement("div")
    parrafo.id = "boxproducto"
    parrafo.innerHTML = `<h2 id="nombre">${productojson.nombre}</h2>
                    <img src="${productojson.imagen}" alt="Producto" id="" width="200px">
                    <p id="descripcion">${productojson.descripcion}</p>
                    <h3 id="precio">${productojson.precio}</h3>
                    <p id="stock">${productojson.stock}</p>
                    <div id="boxcontador">
                     <button id="btnrestar" onclick="restar()">-</button> 
                     <p id="contador">0</p>
                     <button id="btnsumar" onclick="sumar()">+</button>
                     <button id="btnagregar" onclick="agregar()">Agregar al carrito</button>
                    </div>`
    document.getElementById("boxproductos").appendChild(parrafo)

}

cargar()

document.getElementById("contador").innerHTML = 0;

function sumar() {
    let contador = parseInt(document.getElementById("contador").innerHTML);
    contador++;
    document.getElementById("contador").innerHTML = contador;
}

function restar() {
    let contador = parseInt(document.getElementById("contador").innerHTML);

    if (contador > 0) {
        contador--;
        document.getElementById("contador").innerHTML = contador;
    }
}


function agregar() {
    let contador = parseInt(document.getElementById("contador").innerHTML);
    if (contador > 0) {
        alert(`Has agregado ${contador} productos al carrito`);
    } else {
        alert("Debes seleccionar al menos un producto para agregar al carrito");
    }
}

