// Página de detalle: muestra un producto según el id de la URL y permite
// elegir la cantidad antes de agregarlo al carrito.

import {
  obtenerProductos,
  buscarProducto,
  formatearPrecio,
  agregarAlCarrito,
  mostrarAviso
} from "./tienda.js";

const contenedor = document.getElementById("detalle");
const idProducto = new URLSearchParams(window.location.search).get("id");

function plantillaNoEncontrado() {
  return `
    <div class="estado-vacio">
      <h2>No encontramos ese producto</h2>
      <p>Puede que el enlace sea incorrecto o que el producto ya no exista.</p>
      <a class="btn btn--primario" href="productos.html">Ver productos</a>
    </div>
  `;
}

function plantillaDetalle(producto) {
  const sinStock = Number(producto.stock) <= 0;
  return `
    <div class="detalle">
      <div class="detalle__imagen">
        <img src="${encodeURI(producto.imagen)}" alt="${producto.nombre}">
      </div>
      <div class="detalle__info">
        <h2 class="detalle__nombre">${producto.nombre}</h2>
        <p class="detalle__descripcion">${producto.descripcion}</p>
        <p class="detalle__precio">${formatearPrecio(producto.precio)}</p>
        <p class="detalle__stock">Stock disponible: ${producto.stock}</p>

        <div class="cantidad" role="group" aria-label="Cantidad">
          <button class="cantidad__boton" data-accion="restar" aria-label="Quitar una unidad">−</button>
          <span class="cantidad__valor" id="cantidad">1</span>
          <button class="cantidad__boton" data-accion="sumar" aria-label="Agregar una unidad">+</button>
        </div>

        <button class="btn btn--primario btn--ancho" data-accion="agregar" ${sinStock ? "disabled" : ""}>
          ${sinStock ? "Sin stock" : "Agregar al carrito"}
        </button>
        <a class="btn btn--fantasma btn--ancho" href="carrito.html">Ir al carrito</a>
      </div>
    </div>
  `;
}

async function iniciar() {
  if (!contenedor) return;

  contenedor.innerHTML = `<p class="cargando">Cargando producto...</p>`;

  // Espera a que Firebase devuelva el catálogo antes de buscar el producto.
  await obtenerProductos();
  const producto = buscarProducto(idProducto);

  if (!producto) {
    contenedor.innerHTML = plantillaNoEncontrado();
    return;
  }

  contenedor.innerHTML = plantillaDetalle(producto);

  const valorCantidad = document.getElementById("cantidad");
  let cantidad = 1;

  const dibujarCantidad = () => {
    valorCantidad.textContent = cantidad;
  };

  contenedor.addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-accion]");
    if (!boton) return;

    if (boton.dataset.accion === "sumar" && cantidad < producto.stock) {
      cantidad++;
      dibujarCantidad();
    }

    if (boton.dataset.accion === "restar" && cantidad > 1) {
      cantidad--;
      dibujarCantidad();
    }

    if (boton.dataset.accion === "agregar") {
      const resultado = agregarAlCarrito(producto, cantidad);

      if (resultado.sinStock) {
        mostrarAviso("No hay stock disponible de este producto");
      } else if (resultado.agregadas === 0) {
        mostrarAviso("Ya tenés el máximo disponible en el carrito");
      } else {
        mostrarAviso(`${cantidad} × ${producto.nombre} agregado al carrito`);
      }

      cantidad = 1;
      dibujarCantidad();
    }
  });
}

iniciar();
