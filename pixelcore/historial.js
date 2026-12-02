// Página del historial: muestra las compras finalizadas guardadas
// en localStorage, de la más reciente a la más antigua.

import {
  leerCompras,
  borrarCompras,
  formatearPrecio,
  formatearFecha,
  mostrarAviso
} from "./tienda.js";

const contenedor = document.getElementById("historial-contenido");
const botonBorrar = document.getElementById("borrar-historial");

function plantillaVacio() {
  return `
    <div class="estado-vacio">
      <h2>Todavía no registraste ningún pedido</h2>
      <p>Cuando confirmes un pedido vas a poder verlo acá.</p>
      <a class="btn btn--primario" href="productos.html">Ver productos</a>
    </div>
  `;
}

function plantillaCompra(compra) {
  const items = compra.items
    .map(
      (item) => `
        <li class="compra__item">
          <span>${item.cantidad} × ${item.nombre}</span>
          <span>${formatearPrecio(item.precio * item.cantidad)}</span>
        </li>`
    )
    .join("");

  const descuento =
    compra.descuento > 0
      ? `<li class="compra__item compra__item--desc">
           <span>Descuento${compra.cupon ? ` (${compra.cupon})` : ""}</span>
           <span>−${formatearPrecio(compra.descuento)}</span>
         </li>`
      : "";

  const envio = compra.envio > 0
    ? `<li class="compra__item">
         <span>Envío</span>
         <span>${formatearPrecio(compra.envio)}</span>
       </li>`
    : "";
  const metodoPago = compra.metodoPago
    ? `<li class="compra__item"><span>Medio de pago</span><span>${compra.metodoPago}</span></li>`
    : "";

  return `
    <article class="compra">
      <header class="compra__cabecera">
        <div>
          <p class="compra__codigo">Pedido ${compra.codigo}</p>
          <p class="compra__fecha">${formatearFecha(compra.fecha)}</p>
        </div>
        <p class="compra__total">${formatearPrecio(compra.total)}</p>
      </header>
      <ul class="compra__items">${items}${metodoPago}${descuento}${envio}</ul>
      <p class="compra__pie">${compra.unidades} ${compra.unidades === 1 ? "producto" : "productos"}</p>
    </article>
  `;
}

function render() {
  const compras = leerCompras();

  botonBorrar?.classList.toggle("oculto", compras.length === 0);

  if (compras.length === 0) {
    contenedor.innerHTML = plantillaVacio();
    return;
  }

  const gastado = compras.reduce((total, compra) => total + compra.total, 0);

  contenedor.innerHTML = `
    <div class="historial__resumen">
      <p><span>Pedidos registrados</span><strong>${compras.length}</strong></p>
      <p><span>Importe acumulado</span><strong>${formatearPrecio(gastado)}</strong></p>
    </div>
    <div class="historial">${compras.map(plantillaCompra).join("")}</div>
  `;
}

botonBorrar?.addEventListener("click", () => {
  if (!confirm("¿Seguro que querés borrar todo el historial de compras?")) return;
  borrarCompras();
  render();
  mostrarAviso("Historial borrado");
});

render();
