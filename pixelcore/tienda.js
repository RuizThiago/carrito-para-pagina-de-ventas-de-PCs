// ==============================================================
// Lógica compartida de la tienda: catálogo, carrito e historial.
// Lo importan app.js, detalle.js, carrito.js e historial.js.
// ==============================================================

const COLECCION_PRODUCTOS = "productos";
const CLAVE_CARRITO = "carrito";
const CLAVE_COMPRAS = "compras";
const CLAVE_CUPON = "cupon";
const EVENTO_CARRITO = "carrito:actualizado";
const URL_FIRESTORE = "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";

// --------------------------------------------------------------
// Configuración de la tienda
// --------------------------------------------------------------

/** Monto mínimo (en pesos) para conseguir el envío gratis. */
export const ENVIO_GRATIS_DESDE = 40000;

/** Costo del envío cuando no se alcanza el mínimo. */
export const COSTO_ENVIO = 4500;

/** Cupones de descuento disponibles (para la demo del carrito). */
export const CUPONES = {
  PIXEL10: { codigo: "PIXEL10", tipo: "porcentaje", valor: 10, descripcion: "10% de descuento" },
  PIXEL5000: { codigo: "PIXEL5000", tipo: "monto", valor: 5000, descripcion: "$5.000 de descuento" },
  ENVIOGRATIS: { codigo: "ENVIOGRATIS", tipo: "envio", valor: 0, descripcion: "Envío gratis" }
};

// --------------------------------------------------------------
// Catálogo local de respaldo.
// Se usa si Firebase no responde (por ejemplo, sin internet) y
// también sirve para cargar los productos iniciales en Firestore.
// --------------------------------------------------------------
export const catalogoInicial = [
  {
    id: 1,
    nombre: "Procesador AMD Ryzen 7 7800X3D",
    imagen: "IMG/ProcesadorAMDRyzen77800X3D.jpg",
    descripcion: "Procesador de alto rendimiento para gaming y productividad.",
    precio: 3500,
    stock: 120
  },
  {
    id: 2,
    nombre: "Placa Madre ASUS TUF B650",
    imagen: "IMG/PlacaMadreASUSTUFB650.jpg",
    descripcion: "Motherboard compatible con procesadores AMD Ryzen AM5.",
    precio: 8500,
    stock: 35
  },
  {
    id: 3,
    nombre: "Memoria RAM Corsair Vengeance 32GB",
    imagen: "IMG/MemoriaRAMCorsairVengeance32GB.jpg",
    descripcion: "Kit DDR5 de alta velocidad para equipos exigentes.",
    precio: 2500,
    stock: 80
  },
  {
    id: 4,
    nombre: "Tarjeta Gráfica RTX 4070 Super",
    imagen: "IMG/TarjetaGráficaRTX4070Super.jpg",
    descripcion: "GPU ideal para juegos en alta resolución y creación de contenido.",
    precio: 900,
    stock: 300
  },
  {
    id: 5,
    nombre: "SSD NVMe Samsung 990 Pro 1TB",
    imagen: "IMG/SSDNVMeSamsung990 Pro1TB.jpg",
    descripcion: "Unidad de almacenamiento ultrarrápida PCIe 4.0.",
    precio: 700,
    stock: 250
  },
  {
    id: 6,
    nombre: "Fuente Corsair RM850x",
    imagen: "IMG/FuenteCorsairRM850x.jpg",
    descripcion: "Fuente de alimentación 850W certificada 80 Plus Gold.",
    precio: 1200,
    stock: 200
  },
  {
    id: 7,
    nombre: "Gabinete NZXT H6 Flow",
    imagen: "IMG/GabineteNZXTH6Flow.jpg",
    descripcion: "Gabinete con excelente flujo de aire y diseño moderno.",
    precio: 4200,
    stock: 60
  },
  {
    id: 8,
    nombre: "Refrigeración Líquida DeepCool LT720",
    imagen: "IMG/RefrigeraciónLíquidaDeepCool.jpg",
    descripcion: "Sistema AIO de 360 mm para mantener bajas temperaturas.",
    precio: 9500,
    stock: 20
  },
  {
    id: 9,
    nombre: "Monitor LG UltraGear 27''",
    imagen: "IMG/MonitorLGUltraGear27_.jpg",
    descripcion: "Monitor gaming QHD con alta tasa de refresco.",
    precio: 1800,
    stock: 90
  },
  {
    id: 10,
    nombre: "Teclado Mecánico HyperX Alloy Origins",
    imagen: "IMG/TecladoMecánicoHyperXAlloyOrigins.jpg",
    descripcion: "Teclado mecánico RGB diseñado para gaming competitivo.",
    precio: 35000,
    stock: 10
  },
  {
    id: 11,
    nombre: "Mouse Gamer Logitech G502 HERO",
    imagen: "IMG/MouseGamerLogitechG502Hero.jpg",
    descripcion: "Mouse con sensor HERO 25K y 11 botones programables.",
    precio: 5000,
    stock: 45
  },
  {
    id: 12,
    nombre: "Auriculares HyperX Cloud III",
    imagen: "IMG/AuricularesHyperXCloudIII.jpg",
    descripcion: "Auriculares con sonido envolvente y micrófono con cancelación de ruido.",
    precio: 9500,
    stock: 30
  },
  {
    id: 13,
    nombre: "Kit 3 Ventiladores NZXT F120 RGB",
    imagen: "IMG/VentiladoresNZXTF120RGB.jpg",
    descripcion: "Tres ventiladores de 120 mm con iluminación RGB dual.",
    precio: 4200,
    stock: 55
  },
  {
    id: 14,
    nombre: "Webcam Logitech C920 HD Pro",
    imagen: "IMG/WebcamLogitechC920HDPro.jpg",
    descripcion: "Cámara Full HD 1080p ideal para streaming y videollamadas.",
    precio: 6800,
    stock: 40
  },
  {
    id: 15,
    nombre: "Disco Rígido Seagate BarraCuda 4TB",
    imagen: "IMG/DiscoRigidoSeagateBarraCuda4TB.jpg",
    descripcion: "HDD de 4 TB para guardar juegos, fotos y videos.",
    precio: 3200,
    stock: 70
  },
  {
    id: 16,
    nombre: "Micrófono HyperX QuadCast S",
    imagen: "IMG/MicrofonoHyperXQuadCastS.jpg",
    descripcion: "Micrófono USB con anillos RGB y montaje antivibración.",
    precio: 11000,
    stock: 25
  }
];

// Estado interno del módulo.
let catalogo = [];
let origen = "local";
let cargaEnCurso = null;

/** Indica de dónde salieron los productos: "firebase" o "local". */
export const obtenerOrigen = () => origen;

/**
 * Carga los productos desde la colección "productos" de Firestore.
 * Si algo falla, usa el catálogo local para que la tienda nunca
 * quede vacía. Devuelve siempre un array de productos.
 */
export function obtenerProductos() {
  if (cargaEnCurso) return cargaEnCurso;

  cargaEnCurso = (async () => {
    try {
      // Import dinámico: si no hay internet, el error se atrapa acá
      // y el resto de la página sigue funcionando.
      const [{ collection, getDocs }, { db }] = await Promise.all([
        import(URL_FIRESTORE),
        import("./firebase-config.js")
      ]);

      const respuesta = await getDocs(collection(db, COLECCION_PRODUCTOS));
      const lista = respuesta.docs.map((documento) => ({
        id: Number(documento.id),
        ...documento.data()
      }));

      if (lista.length === 0) {
        throw new Error("la colección 'productos' está vacía");
      }

      catalogo = lista.sort((a, b) => a.id - b.id);
      origen = "firebase";
    } catch (error) {
      console.warn("No se pudo leer Firebase, se usa el catálogo local:", error.message);
      catalogo = catalogoInicial.map((producto) => ({ ...producto }));
      origen = "local";
    }

    return catalogo;
  })();

  return cargaEnCurso;
}

/** Busca un producto del catálogo ya cargado. */
export const buscarProducto = (id) => catalogo.find((p) => p.id === Number(id));

// --------------------------------------------------------------
// Formato de precios y fechas
// --------------------------------------------------------------
const FORMATO_MONEDA = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0
});

export const formatearPrecio = (valor) => FORMATO_MONEDA.format(Number(valor) || 0);

export const formatearFecha = (iso) =>
  new Date(iso).toLocaleString("es-AR", { dateStyle: "short", timeStyle: "short" });

// --------------------------------------------------------------
// Carrito (persistido en localStorage)
// --------------------------------------------------------------

/** Devuelve el carrito guardado (siempre un array válido). */
export function leerCarrito() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE_CARRITO));
    return Array.isArray(datos) ? datos : [];
  } catch {
    return [];
  }
}

/** Guarda el carrito, refresca el contador y avisa a las demás páginas. */
export function guardarCarrito(items) {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(items));
  actualizarContadorCarrito();
  window.dispatchEvent(new Event(EVENTO_CARRITO));
}

/** Se ejecuta cada vez que el carrito cambia (misma pestaña u otra). */
export function alCambiarCarrito(callback) {
  window.addEventListener(EVENTO_CARRITO, callback);
}

// Si el carrito se modifica desde otra pestaña, nos enteramos acá.
window.addEventListener("storage", (evento) => {
  if (evento.key === CLAVE_CARRITO || evento.key === null) {
    actualizarContadorCarrito();
    window.dispatchEvent(new Event(EVENTO_CARRITO));
  }
});

/** Cantidad total de unidades dentro del carrito. */
export const totalUnidades = (items = leerCarrito()) =>
  items.reduce((total, item) => total + (Number(item.cantidad) || 0), 0);

/** Importe total a pagar (sin envío ni descuentos). */
export const calcularTotal = (items = leerCarrito()) =>
  items.reduce((total, item) => total + (Number(item.precio) || 0) * (Number(item.cantidad) || 0), 0);

// --------------------------------------------------------------
// Cupones de descuento
// --------------------------------------------------------------

/** Busca un cupón por su código. Devuelve null si no existe. */
export const buscarCupon = (codigo) =>
  CUPONES[String(codigo || "").trim().toUpperCase()] || null;

/** Devuelve el código de cupón aplicado (guardado en localStorage). */
export function leerCupon() {
  try {
    return localStorage.getItem(CLAVE_CUPON) || "";
  } catch {
    return "";
  }
}

/** Guarda el cupón aplicado (con "" se borra). */
export function guardarCupon(codigo) {
  if (codigo) localStorage.setItem(CLAVE_CUPON, codigo);
  else localStorage.removeItem(CLAVE_CUPON);
}

/**
 * Calcula el resumen de la compra: subtotal, descuento por cupón,
 * costo de envío y total final.
 */
export function calcularResumen(items = leerCarrito(), codigoCupon = "") {
  const subtotal = calcularTotal(items);
  const cupon = buscarCupon(codigoCupon);

  let descuento = 0;
  let envioGratis = subtotal >= ENVIO_GRATIS_DESDE;

  if (cupon?.tipo === "porcentaje") descuento = Math.round((subtotal * cupon.valor) / 100);
  if (cupon?.tipo === "monto") descuento = Math.min(cupon.valor, subtotal);
  if (cupon?.tipo === "envio") envioGratis = true;

  const envio = items.length === 0 || envioGratis ? 0 : COSTO_ENVIO;
  const total = Math.max(subtotal - descuento, 0) + envio;

  return {
    subtotal,
    descuento,
    envio,
    total,
    cupon,
    envioGratis,
    unidades: totalUnidades(items),
    productos: items.length,
    faltaEnvioGratis: Math.max(ENVIO_GRATIS_DESDE - subtotal, 0)
  };
}

/**
 * Agrega un producto al carrito. Si ya existe, suma las unidades
 * sin superar el stock disponible. Devuelve el detalle del resultado.
 */
export function agregarAlCarrito(producto, cantidad = 1) {
  const items = leerCarrito();
  const stock = Number(producto.stock);
  const limite = Number.isFinite(stock) ? stock : 99;
  const existente = items.find((item) => item.id === producto.id);
  const antes = existente ? Number(existente.cantidad) || 0 : 0;

  if (limite <= 0) {
    return { items, agregadas: 0, cantidad: antes, limiteAlcanzado: true, sinStock: true };
  }

  if (existente) {
    existente.nombre = producto.nombre;
    existente.imagen = producto.imagen;
    existente.precio = producto.precio;
    existente.stock = producto.stock;
    existente.cantidad = Math.min(antes + cantidad, limite);
  } else {
    items.push({
      id: producto.id,
      nombre: producto.nombre,
      imagen: producto.imagen,
      precio: producto.precio,
      stock: producto.stock,
      cantidad: Math.min(cantidad, limite)
    });
  }

  guardarCarrito(items);

  const actual = items.find((item) => item.id === producto.id);
  const cantidadFinal = Number(actual.cantidad) || 0;

  return {
    items,
    agregadas: cantidadFinal - antes,
    cantidad: cantidadFinal,
    limiteAlcanzado: cantidadFinal >= limite,
    sinStock: false
  };
}

/** Cambia la cantidad de un producto respetando el stock disponible. */
export function cambiarCantidadCarrito(id, cantidad) {
  const items = leerCarrito();
  const item = items.find((p) => p.id === Number(id));
  if (!item) return items;

  const stock = Number(item.stock);
  const limite = Number.isFinite(stock) ? stock : 99;

  item.cantidad = Math.min(Math.max(Number(cantidad) || 1, 1), limite);
  guardarCarrito(items);
  return items;
}

/** Vacía el carrito por completo (también quita el cupón aplicado). */
export function vaciarCarrito() {
  guardarCupon("");
  guardarCarrito([]);
}

// --------------------------------------------------------------
// Historial de compras (persistido en localStorage)
// --------------------------------------------------------------

/** Devuelve las compras finalizadas, de la más reciente a la más vieja. */
export function leerCompras() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE_COMPRAS));
    return Array.isArray(datos) ? datos : [];
  } catch {
    return [];
  }
}

const generarCodigo = () =>
  "PC-" + Math.random().toString(36).slice(2, 7).toUpperCase();

/** Guarda una compra finalizada en el historial y la devuelve. */
export function registrarCompra(items, resumen = {}) {
  const compras = leerCompras();
  const total = Number(resumen.total ?? calcularTotal(items)) || 0;

  const compra = {
    codigo: generarCodigo(),
    fecha: new Date().toISOString(),
    unidades: totalUnidades(items),
    productos: items.length,
    subtotal: Number(resumen.subtotal ?? total) || 0,
    descuento: Number(resumen.descuento) || 0,
    envio: Number(resumen.envio) || 0,
    cupon: resumen.cupon?.codigo || "",
    metodoPago: String(resumen.metodoPago || ""),
    total,
    items: items.map((item) => ({
      id: item.id,
      nombre: item.nombre,
      precio: Number(item.precio) || 0,
      cantidad: Number(item.cantidad) || 0
    }))
  };

  compras.unshift(compra);
  localStorage.setItem(CLAVE_COMPRAS, JSON.stringify(compras));
  return compra;
}

/** Borra todo el historial de compras. */
export function borrarCompras() {
  localStorage.removeItem(CLAVE_COMPRAS);
}

// --------------------------------------------------------------
// Interfaz compartida
// --------------------------------------------------------------

/** Actualiza el globito con la cantidad de productos en todas las páginas. */
export function actualizarContadorCarrito() {
  const total = totalUnidades();
  document.querySelectorAll("[data-contador-carrito]").forEach((elemento) => {
    elemento.textContent = total;
    elemento.classList.toggle("oculto", total === 0);
  });
}

/** Aviso flotante reutilizable (con acción opcional, por ej. "Deshacer"). */
export function mostrarAviso(mensaje, opciones = {}) {
  let aviso = document.getElementById("aviso");
  if (!aviso) {
    aviso = document.createElement("div");
    aviso.id = "aviso";
    document.body.appendChild(aviso);
  }

  aviso.textContent = mensaje;

  if (opciones.accion) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "aviso__accion";
    boton.textContent = opciones.accion.texto;
    boton.addEventListener("click", () => {
      aviso.classList.remove("aviso--visible");
      opciones.accion.alHacer?.();
    });
    aviso.appendChild(boton);
  }

  aviso.classList.add("aviso--visible");
  clearTimeout(aviso.temporizador);
  aviso.temporizador = setTimeout(
    () => aviso.classList.remove("aviso--visible"),
    opciones.duracion ?? (opciones.accion ? 5000 : 2600)
  );
}

// Como los scripts son módulos, el DOM ya está listo.
actualizarContadorCarrito();
