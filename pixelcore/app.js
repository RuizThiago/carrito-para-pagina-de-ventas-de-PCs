// Página de productos (index.html y productos.html): dibuja el catálogo
// que viene de Firebase y permite ver el detalle o agregar al carrito.

import {
  obtenerProductos,
  obtenerOrigen,
  buscarProducto,
  formatearPrecio,
  agregarAlCarrito,
  leerCarrito,
  alCambiarCarrito,
  mostrarAviso
} from "./tienda.js";

const contenedor = document.getElementById("catalogo");

function plantillaProducto(producto) {
  const sinStock = Number(producto.stock) <= 0;
  return `
    <article class="producto">
      <img class="producto__imagen" src="${encodeURI(producto.imagen)}"
           alt="${producto.nombre}" loading="lazy">
      <div class="producto__info">
        <h3 class="producto__nombre">${producto.nombre}</h3>
        <p class="producto__descripcion">${producto.descripcion}</p>
        <p class="producto__precio">${formatearPrecio(producto.precio)}</p>
        <p class="producto__stock">Stock disponible: ${producto.stock}</p>
        <div class="producto__acciones">
          <button class="btn btn--primario" data-accion="detalle" data-id="${producto.id}">
            Ver detalle
          </button>
          <button class="btn btn--secundario" data-accion="agregar" data-id="${producto.id}"
                  ${sinStock ? "disabled" : ""}>
            ${sinStock ? "Sin stock" : "Agregar"}
          </button>
        </div>
        <p class="producto__en-carrito oculto" data-en-carrito="${producto.id}"></p>
      </div>
    </article>
  `;
}

/** Muestra en cada tarjeta si el producto ya está en el carrito. */
function refrescarEnCarrito() {
  const items = leerCarrito();
  document.querySelectorAll("[data-en-carrito]").forEach((elemento) => {
    const item = items.find((p) => p.id === Number(elemento.dataset.enCarrito));
    if (item) {
      elemento.textContent = `En el carrito: ${item.cantidad}`;
      elemento.classList.remove("oculto");
    } else {
      elemento.classList.add("oculto");
    }
  });
}

/** Avisa el resultado de agregar un producto al carrito. */
function avisarResultado(producto, resultado) {
  if (resultado.sinStock) {
    mostrarAviso(`${producto.nombre} no tiene stock disponible`);
  } else if (resultado.agregadas === 0) {
    mostrarAviso(`${producto.nombre} ya está en el máximo del carrito`);
  } else if (resultado.limiteAlcanzado) {
    mostrarAviso(`${producto.nombre}: alcanzaste el máximo (${resultado.cantidad} unidades)`);
  } else {
    mostrarAviso(`${producto.nombre} se agregó al carrito`);
  }
}

/** Muestra de dónde salieron los productos (útil para la demo). */
function dibujarOrigen() {
  const desdeFirebase = obtenerOrigen() === "firebase";
  const etiqueta = document.createElement("p");
  etiqueta.className = `etiqueta-origen etiqueta-origen--${desdeFirebase ? "firebase" : "local"}`;
  etiqueta.textContent = desdeFirebase
    ? "Productos cargados desde Firebase"
    : "Sin conexión a Firebase: catálogo local";
  contenedor.before(etiqueta);
}

async function iniciarCatalogo() {
  if (!contenedor) return;

  if (!contenedor.querySelector(".producto")) {
    contenedor.innerHTML = `<p class="cargando">Cargando productos...</p>`;
  }

  const lista = await obtenerProductos();

  contenedor.innerHTML = lista.map(plantillaProducto).join("");
  document.getElementById("aviso-catalogo-fallback")?.remove();
  dibujarOrigen();
  refrescarEnCarrito();
}

// El contador de "En el carrito" se actualiza ante cualquier cambio.
alCambiarCarrito(refrescarEnCarrito);

contenedor?.addEventListener("click", (evento) => {
  const boton = evento.target.closest("button[data-accion]");
  if (!boton) return;

  const producto = buscarProducto(boton.dataset.id);
  if (!producto) return;

  if (boton.dataset.accion === "detalle") {
    window.location.href = `detalle.html?id=${producto.id}`;
    return;
  }

  avisarResultado(producto, agregarAlCarrito(producto, 1));
});

iniciarCatalogo();
