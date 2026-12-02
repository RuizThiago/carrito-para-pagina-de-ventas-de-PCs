// Página del carrito: lista los productos guardados, permite cambiar
// cantidades, aplicar cupones, quitar items y finalizar la compra.

import {
  leerCarrito,
  guardarCarrito,
  vaciarCarrito,
  cambiarCantidadCarrito,
  calcularResumen,
  leerCupon,
  guardarCupon,
  buscarCupon,
  obtenerProductos,
  formatearPrecio,
  formatearFecha,
  registrarCompra,
  mostrarAviso,
  alCambiarCarrito,
  ENVIO_GRATIS_DESDE
} from "./tienda.js";

const contenedor = document.getElementById("carrito-contenido");

let codigoCupon = leerCupon();
let errorCupon = "";
let modoExito = false;

// --------------------------------------------------------------
// Plantillas
// --------------------------------------------------------------

function plantillaItem(item) {
  const subtotal = item.precio * item.cantidad;
  return `
    <li class="carrito-item" data-id="${item.id}">
      <img class="carrito-item__imagen" src="${encodeURI(item.imagen)}" alt="${item.nombre}">
      <div class="carrito-item__info">
        <a class="carrito-item__nombre" href="detalle.html?id=${item.id}">${item.nombre}</a>
        <p class="carrito-item__precio">${formatearPrecio(item.precio)} c/u</p>
        <p class="carrito-item__stock">Stock: ${item.stock}</p>
      </div>
      <div class="carrito-item__cantidad">
        <div class="cantidad cantidad--chica" role="group" aria-label="Cantidad de ${item.nombre}">
          <button class="cantidad__boton" data-accion="restar" data-id="${item.id}" aria-label="Quitar una unidad">−</button>
          <input class="cantidad__input" type="number" min="1" max="${item.stock}"
                 value="${item.cantidad}" data-accion="editar" data-id="${item.id}"
                 aria-label="Cantidad de ${item.nombre}">
          <button class="cantidad__boton" data-accion="sumar" data-id="${item.id}" aria-label="Agregar una unidad">+</button>
        </div>
      </div>
      <p class="carrito-item__subtotal">${formatearPrecio(subtotal)}</p>
      <button class="btn-quitar" data-accion="quitar" data-id="${item.id}" aria-label="Quitar ${item.nombre}">✕</button>
    </li>
  `;
}

function plantillaEnvio(resumen) {
  if (resumen.envioGratis) {
    return `
      <div class="envio envio--completo">
        <p class="envio__texto"><strong>¡Tenés envío gratis!</strong> Este pedido no paga envío.</p>
        <div class="envio__barra"><span class="envio__progreso" style="width:100%"></span></div>
      </div>
    `;
  }

  const porcentaje = Math.min((resumen.subtotal / ENVIO_GRATIS_DESDE) * 100, 100);
  return `
    <div class="envio">
      <p class="envio__texto">
        Te faltan <strong>${formatearPrecio(resumen.faltaEnvioGratis)}</strong> para tener envío gratis.
      </p>
      <div class="envio__barra"><span class="envio__progreso" style="width:${porcentaje}%"></span></div>
    </div>
  `;
}

function plantillaResumen(resumen) {
  const lineaDescuento =
    resumen.descuento > 0
      ? `<p class="carrito__linea carrito__linea--descuento">
           <span>Descuento${resumen.cupon ? ` (${resumen.cupon.codigo})` : ""}</span>
           <span>−${formatearPrecio(resumen.descuento)}</span>
         </p>`
      : "";

  const textoEnvio = resumen.envio === 0 ? "Gratis" : formatearPrecio(resumen.envio);

  return `
    <aside class="carrito__resumen">
      <h3>Resumen de compra</h3>

      <p class="carrito__linea">
        <span>Subtotal (${resumen.productos} ${resumen.productos === 1 ? "producto" : "productos"})</span>
        <span>${formatearPrecio(resumen.subtotal)}</span>
      </p>
      ${lineaDescuento}
      <p class="carrito__linea${resumen.envio === 0 ? " carrito__linea--gratis" : ""}">
        <span>Envío</span>
        <span>${textoEnvio}</span>
      </p>
      <p class="carrito__linea carrito__total">
        <span>Total</span>
        <span>${formatearPrecio(resumen.total)}</span>
      </p>

      <form class="cupon" data-form-cupon>
        <input class="cupon__input" type="text" name="cupon" autocomplete="off"
               placeholder="Código de descuento" value="${codigoCupon}">
        <button class="btn btn--secundario" type="submit">Aplicar</button>
      </form>
      <p class="cupon__mensaje">${errorCupon}</p>

      <button class="btn btn--primario btn--ancho" data-accion="abrir-pago" type="button">
        Ir a pagar
      </button>
      <a class="btn btn--fantasma btn--ancho" href="productos.html">Seguir comprando</a>
    </aside>
  `;
}

function plantillaPagoDialog(resumen) {
  return `
    <dialog class="pago-dialog" data-dialog-pago aria-labelledby="titulo-pago">
      <form class="pago-dialog__contenido" data-form-pago>
        <header class="pago-dialog__cabecera">
          <div>
            <p class="pago-dialog__paso">Último paso</p>
            <h2 id="titulo-pago">Elegí cómo querés pagar</h2>
          </div>
          <button class="pago-dialog__cerrar" type="button" data-accion="cerrar-pago"
                  aria-label="Cerrar">×</button>
        </header>

        <p class="pago-dialog__total">
          <span>Total del pedido</span>
          <strong>${formatearPrecio(resumen.total)}</strong>
        </p>

        <fieldset class="pago-metodos">
          <legend>Medio de pago</legend>
          <label class="pago-metodo">
            <input type="radio" name="metodo-pago" value="Tarjeta de crédito o débito (demo)" required>
            <span><strong>Tarjeta de crédito o débito</strong><small>Simulación, no ingreses datos de tarjeta.</small></span>
          </label>
          <label class="pago-metodo">
            <input type="radio" name="metodo-pago" value="Transferencia (demo)" required>
            <span><strong>Transferencia bancaria</strong><small>La tienda no tiene una cuenta de cobro configurada.</small></span>
          </label>
          <label class="pago-metodo">
            <input type="radio" name="metodo-pago" value="Efectivo al retirar (demo)" required>
            <span><strong>Efectivo al retirar</strong><small>Disponible como opción de demostración.</small></span>
          </label>
        </fieldset>

        <p class="pago-dialog__aviso">
          <strong>Modo demostración:</strong> el pedido se registra, pero no se realiza ningún cobro.
          Para cobrar de verdad hay que conectar una pasarela de pago.
        </p>

        <div class="pago-dialog__acciones">
          <button class="btn btn--fantasma" type="button" data-accion="cerrar-pago">Volver al carrito</button>
          <button class="btn btn--primario" type="submit">Confirmar pedido</button>
        </div>
      </form>
    </dialog>
  `;
}

function plantillaCarrito(items, resumen) {
  return `
    <div class="carrito">
      <div class="carrito__principal">
        ${plantillaEnvio(resumen)}
        <ul class="carrito__items">${items.map(plantillaItem).join("")}</ul>
        <div class="carrito__acciones">
          <a class="btn btn--fantasma" href="productos.html">← Seguir comprando</a>
          <button class="btn btn--texto" data-accion="vaciar" type="button">Vaciar carrito</button>
        </div>
      </div>
      ${plantillaResumen(resumen)}
    </div>
    ${plantillaPagoDialog(resumen)}
  `;
}

function plantillaVacio() {
  return `
    <div class="estado-vacio">
      <p class="estado-vacio__icono" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
             stroke-linecap="round" stroke-linejoin="round">
          <circle cx="9" cy="20" r="1.5"></circle>
          <circle cx="18" cy="20" r="1.5"></circle>
          <path d="M2 3h2.2l2.5 12.2a1.6 1.6 0 0 0 1.6 1.3h9.2a1.6 1.6 0 0 0 1.6-1.3L21 7H5"></path>
        </svg>
      </p>
      <h2>Tu carrito está vacío</h2>
      <p>Todavía no agregaste ningún producto.</p>
      <a class="btn btn--primario" href="productos.html">Ver productos</a>
    </div>
  `;
}

/** Pantalla de compra confirmada (mensaje de éxito). */
function plantillaExito(compra) {
  const detalle = compra.items
    .map(
      (item) =>
        `<li><span>${item.cantidad} × ${item.nombre}</span>
         <span>${formatearPrecio(item.precio * item.cantidad)}</span></li>`
    )
    .join("");

  const descuento =
    compra.descuento > 0
      ? `<li><span>Descuento${compra.cupon ? ` (${compra.cupon})` : ""}</span>
         <span>−${formatearPrecio(compra.descuento)}</span></li>`
      : "";

  const envio = `<li><span>Envío</span>
    <span>${compra.envio === 0 ? "Gratis" : formatearPrecio(compra.envio)}</span></li>`;

  return `
    <div class="exito">
      <p class="exito__icono" aria-hidden="true">✓</p>
      <h2>¡Pedido registrado!</h2>
      <p class="exito__texto">
        Tu pedido <strong>${compra.codigo}</strong> quedó registrado
        el ${formatearFecha(compra.fecha)}.
      </p>

      <ul class="exito__detalle">
        ${detalle}
        <li><span>Medio de pago</span><span>${compra.metodoPago || "No informado"}</span></li>
        ${descuento}${envio}
      </ul>

      <p class="exito__total">
        <span>Total del pedido</span>
        <span>${formatearPrecio(compra.total)}</span>
      </p>
      <p class="pago-dialog__aviso">
        Este sitio está en modo demostración. No se realizó ningún cobro.
      </p>

      <div class="exito__acciones">
        <a class="btn btn--primario" href="historial.html">Ver historial de compras</a>
        <a class="btn btn--fantasma" href="productos.html">Seguir comprando</a>
      </div>
    </div>
  `;
}

// --------------------------------------------------------------
// Render
// --------------------------------------------------------------

function render() {
  if (modoExito) return;

  const items = leerCarrito();

  if (items.length === 0) {
    contenedor.innerHTML = plantillaVacio();
    return;
  }

  const resumen = calcularResumen(items, codigoCupon);
  contenedor.innerHTML = plantillaCarrito(items, resumen);
}

// --------------------------------------------------------------
// Acciones
// --------------------------------------------------------------

function cambiarCantidad(id, diferencia) {
  const item = leerCarrito().find((p) => p.id === Number(id));
  if (!item) return;

  const stock = Number(item.stock);
  const limite = Number.isFinite(stock) ? stock : 99;

  if (diferencia > 0 && item.cantidad >= limite) {
    mostrarAviso(`Solo hay ${limite} unidades disponibles`);
    return;
  }

  cambiarCantidadCarrito(id, item.cantidad + diferencia);
}

function editarCantidad(input) {
  const item = leerCarrito().find((p) => p.id === Number(input.dataset.id));
  if (!item) return;

  const stock = Number(item.stock);
  const limite = Number.isFinite(stock) ? stock : 99;

  let valor = parseInt(input.value, 10);
  if (Number.isNaN(valor)) valor = 1;

  if (valor > limite) {
    valor = limite;
    mostrarAviso(`Solo hay ${limite} unidades disponibles`);
  }

  cambiarCantidadCarrito(item.id, valor);
}

function quitarItem(id) {
  const items = leerCarrito();
  const indice = items.findIndex((item) => item.id === Number(id));
  if (indice === -1) return;

  const [eliminado] = items.splice(indice, 1);
  guardarCarrito(items);

  mostrarAviso(`${eliminado.nombre} se quitó del carrito`, {
    accion: {
      texto: "Deshacer",
      alHacer: () => {
        const actuales = leerCarrito();
        actuales.splice(indice, 0, eliminado);
        guardarCarrito(actuales);
        mostrarAviso("Producto restaurado");
      }
    }
  });
}

function aplicarCupon(valor) {
  const codigo = valor.trim();

  if (!codigo) {
    codigoCupon = "";
    errorCupon = "";
    guardarCupon("");
    mostrarAviso("Cupón quitado");
    render();
    return;
  }

  const cupon = buscarCupon(codigo);
  if (!cupon) {
    errorCupon = "El cupón no existe o ya venció.";
    render();
    return;
  }

  codigoCupon = cupon.codigo;
  errorCupon = "";
  guardarCupon(codigoCupon);
  mostrarAviso(`Cupón aplicado: ${cupon.descripcion}`);
  render();
}

function finalizarCompra(metodoPago) {
  const items = leerCarrito();
  if (items.length === 0 || !metodoPago) return;

  const resumen = calcularResumen(items, codigoCupon);
  const compra = registrarCompra(items, { ...resumen, metodoPago });

  modoExito = true;
  codigoCupon = "";
  errorCupon = "";
  vaciarCarrito();

  contenedor.innerHTML = plantillaExito(compra);
  mostrarAviso("Pedido de demostración registrado");
}

// --------------------------------------------------------------
// Sincronización con el catálogo (stock y precios actuales)
// --------------------------------------------------------------

async function sincronizarConCatalogo() {
  const catalogo = await obtenerProductos();
  const items = leerCarrito();
  if (items.length === 0) return;

  let ajustados = 0;
  let quitados = 0;

  const actualizados = items.reduce((lista, item) => {
    const producto = catalogo.find((p) => p.id === item.id);
    if (!producto) {
      quitados++;
      return lista;
    }

    const stock = Number(producto.stock) || 0;
    if (stock <= 0) {
      quitados++;
      return lista;
    }

    const cantidad = Math.min(Number(item.cantidad) || 1, stock);
    if (cantidad !== item.cantidad || producto.precio !== item.precio) ajustados++;

    lista.push({
      id: producto.id,
      nombre: producto.nombre,
      imagen: producto.imagen,
      precio: producto.precio,
      stock: producto.stock,
      cantidad
    });
    return lista;
  }, []);

  if (ajustados === 0 && quitados === 0) return;

  guardarCarrito(actualizados);

  const partes = [];
  if (ajustados > 0) {
    partes.push(`${ajustados} ${ajustados === 1 ? "producto ajustado" : "productos ajustados"} por stock o precio`);
  }
  if (quitados > 0) {
    partes.push(`${quitados} ${quitados === 1 ? "producto sin stock" : "productos sin stock"}`);
  }
  mostrarAviso(`Carrito actualizado: ${partes.join(" y ")}.`);
}

// --------------------------------------------------------------
// Eventos
// --------------------------------------------------------------

contenedor.addEventListener("click", (evento) => {
  const boton = evento.target.closest("button[data-accion]");
  if (!boton) return;

  const { accion, id } = boton.dataset;

  if (accion === "sumar") cambiarCantidad(id, 1);
  if (accion === "restar") cambiarCantidad(id, -1);
  if (accion === "quitar") quitarItem(id);

  if (accion === "vaciar") {
    if (!confirm("¿Seguro que querés vaciar el carrito?")) return;
    vaciarCarrito();
    mostrarAviso("Carrito vaciado");
  }

  if (accion === "abrir-pago") {
    contenedor.querySelector("[data-dialog-pago]")?.showModal();
  }
  if (accion === "cerrar-pago") {
    contenedor.querySelector("[data-dialog-pago]")?.close();
  }
});

contenedor.addEventListener("change", (evento) => {
  const input = evento.target.closest('input[data-accion="editar"]');
  if (input) editarCantidad(input);
});

contenedor.addEventListener("submit", (evento) => {
  const formulario = evento.target.closest("[data-form-cupon]");
  if (formulario) {
    evento.preventDefault();
    aplicarCupon(formulario.querySelector(".cupon__input").value);
    return;
  }

  const formularioPago = evento.target.closest("[data-form-pago]");
  if (!formularioPago) return;

  evento.preventDefault();
  const metodoPago = new FormData(formularioPago).get("metodo-pago");
  finalizarCompra(metodoPago);
});

// Cualquier cambio del carrito (misma pestaña u otra) redibuja la página.
alCambiarCarrito(render);

render();
sincronizarConCatalogo();
