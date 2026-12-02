(() => {
  const contenedor = document.getElementById("catalogo");
  if (!contenedor) return;

  const productos = [
    [1, "Procesador AMD Ryzen 7 7800X3D", "IMG/ProcesadorAMDRyzen77800X3D.jpg", "Procesador de alto rendimiento para gaming y productividad.", 3500, 120],
    [2, "Placa Madre ASUS TUF B650", "IMG/PlacaMadreASUSTUFB650.jpg", "Motherboard compatible con procesadores AMD Ryzen AM5.", 8500, 35],
    [3, "Memoria RAM Corsair Vengeance 32GB", "IMG/MemoriaRAMCorsairVengeance32GB.jpg", "Kit DDR5 de alta velocidad para equipos exigentes.", 2500, 80],
    [4, "Tarjeta Gráfica RTX 4070 Super", "IMG/TarjetaGráficaRTX4070Super.jpg", "GPU ideal para juegos en alta resolución y creación de contenido.", 900, 300],
    [5, "SSD NVMe Samsung 990 Pro 1TB", "IMG/SSDNVMeSamsung990 Pro1TB.jpg", "Unidad de almacenamiento ultrarrápida PCIe 4.0.", 700, 250],
    [6, "Fuente Corsair RM850x", "IMG/FuenteCorsairRM850x.jpg", "Fuente de alimentación 850W certificada 80 Plus Gold.", 1200, 200],
    [7, "Gabinete NZXT H6 Flow", "IMG/GabineteNZXTH6Flow.jpg", "Gabinete con excelente flujo de aire y diseño moderno.", 4200, 60],
    [8, "Refrigeración Líquida DeepCool LT720", "IMG/RefrigeraciónLíquidaDeepCool.jpg", "Sistema AIO de 360 mm para mantener bajas temperaturas.", 9500, 20],
    [9, "Monitor LG UltraGear 27''", "IMG/MonitorLGUltraGear27_.jpg", "Monitor gaming QHD con alta tasa de refresco.", 1800, 90],
    [10, "Teclado Mecánico HyperX Alloy Origins", "IMG/TecladoMecánicoHyperXAlloyOrigins.jpg", "Teclado mecánico RGB diseñado para gaming competitivo.", 35000, 10],
    [11, "Mouse Gamer Logitech G502 HERO", "IMG/MouseGamerLogitechG502Hero.jpg", "Mouse con sensor HERO 25K y 11 botones programables.", 5000, 45],
    [12, "Auriculares HyperX Cloud III", "IMG/AuricularesHyperXCloudIII.jpg", "Auriculares con sonido envolvente y micrófono con cancelación de ruido.", 9500, 30],
    [13, "Kit 3 Ventiladores NZXT F120 RGB", "IMG/VentiladoresNZXTF120RGB.jpg", "Tres ventiladores de 120 mm con iluminación RGB dual.", 4200, 55],
    [14, "Webcam Logitech C920 HD Pro", "IMG/WebcamLogitechC920HDPro.jpg", "Cámara Full HD 1080p ideal para streaming y videollamadas.", 6800, 40],
    [15, "Disco Rígido Seagate BarraCuda 4TB", "IMG/DiscoRigidoSeagateBarraCuda4TB.jpg", "HDD de 4 TB para guardar juegos, fotos y videos.", 3200, 70],
    [16, "Micrófono HyperX QuadCast S", "IMG/MicrofonoHyperXQuadCastS.jpg", "Micrófono USB con anillos RGB y montaje antivibración.", 11000, 25]
  ];

  const escapar = (texto) => String(texto).replace(/[&<>"']/g, (caracter) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[caracter]);

  const precio = (valor) => new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
  }).format(valor);

  const aviso = document.createElement("p");
  aviso.id = "aviso-catalogo-fallback";
  aviso.className = "etiqueta-origen etiqueta-origen--local";
  aviso.textContent = "Vista previa del catálogo. Abrí el sitio con Live Server para usar el carrito.";
  contenedor.before(aviso);

  contenedor.innerHTML = productos.map(([, nombre, imagen, descripcion, valor, stock]) => `
    <article class="producto">
      <img class="producto__imagen" src="${encodeURI(imagen)}" alt="${escapar(nombre)}" loading="lazy">
      <div class="producto__info">
        <h2 class="producto__nombre">${escapar(nombre)}</h2>
        <p class="producto__descripcion">${escapar(descripcion)}</p>
        <p class="producto__precio">${precio(valor)}</p>
        <p class="producto__stock">Stock disponible: ${stock}</p>
      </div>
    </article>
  `).join("");
})();
