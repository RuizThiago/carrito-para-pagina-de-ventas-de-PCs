import {
  obtenerProductos,
  formatearPrecio,
  leerCarrito,
  agregarAlCarrito,
  mostrarAviso
} from "./tienda.js";

const configurador = document.getElementById("configurador");
const contenedor = document.getElementById("componentes-pc");
const resumen = document.getElementById("resumen-build");
const total = document.getElementById("total-build");
const botonAgregar = document.getElementById("agregar-build");
const estado = document.getElementById("estado-build");

const categorias = [
  { id: "procesador", nombre: "Procesador", obligatorio: true, coincide: /procesador|ryzen|intel core/i },
  { id: "placa-madre", nombre: "Placa madre", obligatorio: true, coincide: /placa madre|motherboard/i },
  { id: "memoria", nombre: "Memoria RAM", obligatorio: true, coincide: /memoria ram|ddr[45]/i },
  { id: "video", nombre: "Placa de video", obligatorio: true, coincide: /tarjeta gráfica|placa de video|gpu|rtx|radeon/i },
  { id: "almacenamiento", nombre: "Almacenamiento", obligatorio: true, coincide: /ssd|disco rígido|nvme/i },
  { id: "fuente", nombre: "Fuente", obligatorio: true, coincide: /fuente/i },
  { id: "gabinete", nombre: "Gabinete", obligatorio: true, coincide: /gabinete/i },
  { id: "refrigeracion", nombre: "Refrigeración", obligatorio: true, coincide: /refrigeración líquida|cooler de cpu|disipador/i },
  { id: "monitor", nombre: "Monitor", obligatorio: false, coincide: /monitor/i },
  { id: "teclado", nombre: "Teclado", obligatorio: false, coincide: /teclado/i },
  { id: "mouse", nombre: "Mouse", obligatorio: false, coincide: /mouse/i },
  { id: "auriculares", nombre: "Auriculares", obligatorio: false, coincide: /auriculares|headset/i },
  { id: "ventiladores", nombre: "Ventiladores extra", obligatorio: false, coincide: /ventiladores/i },
  { id: "webcam", nombre: "Webcam", obligatorio: false, coincide: /webcam/i },
  { id: "microfono", nombre: "Micrófono", obligatorio: false, coincide: /micrófono/i }
];

let productos = [];

function escapar(texto) {
  return String(texto).replace(/[&<>"']/g, (caracter) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[caracter]);
}

function productosDe(categoria) {
  return productos.filter((producto) =>
    categoria.coincide.test(producto.nombre) && Number(producto.stock) > 0
  );
}

function plantillaCategoria(categoria) {
  const disponibles = productosDe(categoria);
  const primero = disponibles[0];
  const opciones = disponibles.map((producto) => `
    <option value="${producto.id}">${escapar(producto.nombre)} · ${formatearPrecio(producto.precio)}</option>
  `).join("");
  const opcionVacia = categoria.obligatorio
    ? `<option value="" ${primero ? "" : "selected"} disabled>${primero ? "Elegí un componente" : "No disponible en el catálogo"}</option>`
    : `<option value="" selected>No agregar</option>`;

  return `
    <article class="componente-card${categoria.obligatorio ? "" : " componente-card--opcional"}">
      <div class="componente-card__imagen">
        ${primero
          ? `<img src="${encodeURI(primero.imagen)}" alt="" data-imagen-categoria="${categoria.id}" loading="lazy">`
          : `<span aria-hidden="true">${categoria.obligatorio ? "!" : "+"}</span>`}
      </div>
      <div class="componente-card__contenido">
        <div class="componente-card__titulo">
          <h3>${categoria.nombre}</h3>
          <span>${categoria.obligatorio ? "Esencial" : "Opcional"}</span>
        </div>
        <label for="componente-${categoria.id}">Producto</label>
        <select id="componente-${categoria.id}" data-categoria="${categoria.id}"
                ${disponibles.length ? "" : "disabled"}>
          ${opcionVacia}
          ${opciones}
        </select>
        <p class="componente-card__detalle" data-detalle-categoria="${categoria.id}">
          ${primero
            ? `Stock disponible: ${primero.stock}`
            : categoria.obligatorio ? "No encontramos opciones disponibles." : "Sin productos opcionales disponibles."}
        </p>
      </div>
    </article>
  `;
}

function productosSeleccionados() {
  return [...document.querySelectorAll("[data-categoria]")].flatMap((select) => {
    if (!select.value) return [];
    const producto = productos.find((item) => item.id === Number(select.value));
    return producto ? [producto] : [];
  });
}

function actualizarResumen() {
  const seleccionados = productosSeleccionados();
  const faltanEsenciales = categorias.some((categoria) =>
    categoria.obligatorio && !document.querySelector(`[data-categoria="${categoria.id}"]`)?.value
  );

  resumen.innerHTML = seleccionados.length
    ? seleccionados.map((producto) => `
        <li>
          <span>${escapar(producto.nombre)}</span>
          <strong>${formatearPrecio(producto.precio)}</strong>
        </li>
      `).join("")
    : "<li>Todavía no elegiste componentes.</li>";

  total.textContent = formatearPrecio(
    seleccionados.reduce((suma, producto) => suma + (Number(producto.precio) || 0), 0)
  );
  botonAgregar.disabled = faltanEsenciales;
  configurador.setAttribute("aria-busy", "false");
  estado.textContent = faltanEsenciales
    ? "Elegí una opción para cada componente esencial."
    : `${seleccionados.length} componentes seleccionados.`;
}

function actualizarVistaCategoria(select) {
  const categoria = categorias.find((item) => item.id === select.dataset.categoria);
  const producto = productos.find((item) => item.id === Number(select.value));
  const imagen = document.querySelector(`[data-imagen-categoria="${categoria.id}"]`);
  const detalle = document.querySelector(`[data-detalle-categoria="${categoria.id}"]`);

  if (imagen && producto) {
    imagen.src = encodeURI(producto.imagen);
    imagen.alt = producto.nombre;
  }
  if (detalle) {
    detalle.textContent = producto
      ? `Stock disponible: ${producto.stock}`
      : categoria.obligatorio
        ? "Elegí un componente para completar la build."
        : "No se agrega ningún producto de esta categoría.";
  }
}

function agregarBuildAlCarrito() {
  const seleccionados = productosSeleccionados();
  const carrito = leerCarrito();

  for (const producto of seleccionados) {
    const existente = carrito.find((item) => item.id === producto.id);
    const cantidadActual = Number(existente?.cantidad) || 0;
    if (cantidadActual + 1 > Number(producto.stock)) {
      estado.textContent = `No hay stock suficiente de ${producto.nombre}. Revisá el carrito.`;
      mostrarAviso(`Stock insuficiente para ${producto.nombre}`);
      return;
    }
  }

  seleccionados.forEach((producto) => agregarAlCarrito(producto, 1));
  estado.innerHTML = `Build agregada al carrito. <a href="carrito.html">Revisar compra</a>`;
  mostrarAviso(`Se agregaron ${seleccionados.length} componentes al carrito`);
}

async function iniciarConfigurador() {
  try {
    productos = await obtenerProductos();
    contenedor.innerHTML = categorias.map(plantillaCategoria).join("");

    document.querySelectorAll("[data-categoria]").forEach((select) => {
      const categoria = categorias.find((item) => item.id === select.dataset.categoria);
      if (categoria.obligatorio && productosDe(categoria).length) {
        select.value = String(productosDe(categoria)[0].id);
      }
      actualizarVistaCategoria(select);
    });

    actualizarResumen();
  } catch (error) {
    contenedor.innerHTML = `<p class="cargando">No pudimos cargar el catálogo. Volvé a intentarlo desde el servidor de la tienda.</p>`;
    estado.textContent = "No se pudieron cargar los componentes.";
    botonAgregar.disabled = true;
    console.error("No se pudo iniciar el configurador:", error);
  }
}

contenedor.addEventListener("change", (evento) => {
  const select = evento.target.closest("[data-categoria]");
  if (!select) return;
  actualizarVistaCategoria(select);
  actualizarResumen();
});

botonAgregar.addEventListener("click", agregarBuildAlCarrito);

iniciarConfigurador();
