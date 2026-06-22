const productos = [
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
    imagen: "IMG/MonitorLGUltraGear27''.jpg",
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
  }
];


function cargar() {
  for (let i = 0; i < productos.length; i++) {
    let parrafo = document.createElement("div")
    parrafo.id = "boxproducto"
    parrafo.innerHTML = `<h2 id="nombre">${productos[i].nombre}</h2>
                    <img src="${productos[i].imagen}" alt="Producto" id="" width="200">
                    <p id="descripcion">${productos[i].descripcion}</p>
                    <h3 id="precio">${productos[i].precio}</h3>
                    <p id="stock">${productos[i].stock}</p>
                     <button id="btndetalle" onclick="verdetalles(${productos[i].id})">Ver detalle</button>`
    document.getElementById("boxproductos").appendChild(parrafo)
  }
}

cargar()

function verdetalles(idproducto) {
  const BuscarProducto = productos.find(producto => producto.id === parseInt(idproducto));
  let productojson = JSON.stringify(BuscarProducto);
  localStorage.setItem("producto", productojson);
  window.location.href = "detalle.html";
}