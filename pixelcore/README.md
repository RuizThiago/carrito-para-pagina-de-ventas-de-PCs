# PixelCore 🖥️

Carrito de compras web para una tienda de componentes de PC. Los productos se
cargan dinámicamente desde **Firebase (Firestore)**, el carrito y el historial de
compras se guardan en el **localStorage** del navegador.

**Integrantes:** _completar con los nombres del grupo_

---

## 🚀 Demo

- **Sitio publicado (Vercel):** _completar con la URL después de desplegar_
- **Repositorio:** https://github.com/RuizThiago/clase-10

---

## 🧰 Tecnologías usadas

| Tecnología | Para qué se usó |
| --- | --- |
| HTML5 | Estructura semántica de las 6 páginas |
| CSS3 | Diseño propio con variables, grid, flexbox y responsive |
| JavaScript (ES Modules) | Toda la lógica: render del DOM, eventos, carrito y totales |
| Firebase Firestore | Base de datos en la nube donde viven los productos |
| localStorage | Persistencia del carrito y del historial de compras |
| Git y GitHub | Versionado del código |
| Vercel | Despliegue del sitio estático |

---

## 📁 Estructura del proyecto

```
Carrito/
├── index.html            Inicio (portada + productos destacados)
├── productos.html        Catálogo completo
├── detalle.html          Detalle del producto (recibe ?id=)
├── carrito.html          Carrito de compras
├── historial.html        Historial de compras realizadas
├── contactos.html        Formulario de contacto
├── estilo.css            Todos los estilos del sitio
├── tienda.js             Lógica compartida: catálogo, carrito e historial
├── app.js                Render del catálogo y agregar al carrito
├── detalle.js            Render del detalle y selector de cantidad
├── carrito.js            Render del carrito, cantidades y finalizar compra
├── historial.js          Render del historial de compras
├── firebase-config.js    Configuración e inicialización de Firebase
└── IMG/                  Imágenes de los productos
```

---

## ✅ Funcionalidades

- **Ver detalle del producto:** `detalle.html?id=1` muestra imagen, descripción,
  precio y stock del producto elegido.
- **Agregar productos al carrito:** desde el catálogo (botón *Agregar*) y desde el
  detalle, eligiendo la cantidad. Si el producto ya estaba, se suman las unidades
  sin superar el stock.
- **Ícono con notificación:** el ícono del carrito del menú muestra un globito con
  la cantidad total de unidades y se actualiza en todas las páginas.
- **Eliminar productos:** botón ✕ por fila para quitar un producto y botón
  *Vaciar carrito* para vaciarlo completo.
- **Calcular totales:** subtotal por producto, cantidad de unidades y total a pagar
  (formateados en pesos con `Intl.NumberFormat`).
- **Persistencia en localStorage:** el carrito (`carrito`) y el historial
  (`compras`) sobreviven al recargar la página o cerrar el navegador.
- **Mensaje de éxito de compra:** al finalizar se genera un código de pedido, se
  guarda en el historial y se muestra la pantalla de confirmación.
- **Historial de compras:** lista todas las compras finalizadas con fecha, detalle
  de productos y total.
- **Productos desde Firebase:** el catálogo se lee de la colección `productos` de
  Firestore.

---

## 💻 Cómo probarlo en tu computadora

El proyecto usa **módulos de JavaScript** (`type="module"`), así que hay que
abrirlo con un servidor local. **No funciona haciendo doble clic en el HTML.**

### Opción 1: con Node.js

```bash
# dentro de la carpeta del proyecto
npx serve .
```

Y abrir la dirección que muestra la consola (por ejemplo http://localhost:3000).

### Opción 2: con VS Code

Instalar la extensión **Live Server**, hacer clic derecho sobre `index.html` y
elegir *Open with Live Server*.

---

## 🔥 Firebase (Firestore)

Los productos se guardan en la colección **`productos`**, un documento por producto:

```json
{
  "nombre": "Procesador AMD Ryzen 7 7800X3D",
  "imagen": "IMG/ProcesadorAMDRyzen77800X3D.jpg",
  "descripcion": "Procesador de alto rendimiento para gaming y productividad.",
  "precio": 3500,
  "stock": 120
}
```

- El **ID del documento** (1, 2, 3...) es el `id` del producto y es el que viaja en
  la URL del detalle.
- La configuración del proyecto está en `firebase-config.js`.
- Para agregar o editar productos alcanza con hacerlo desde la consola de Firebase
  (Firestore Database → colección `productos`); la web los muestra automáticamente.
- Si no hay conexión a Firebase, la tienda sigue funcionando con el catálogo de
  respaldo que está en `tienda.js` (así la demo no se rompe si falla el wifi).

---

## ☁️ Cómo publicarlo en Vercel

1. Subir el proyecto a GitHub.
2. Entrar a [vercel.com](https://vercel.com) con la cuenta de GitHub.
3. *Add New → Project* → elegir el repositorio `clase-10`.
4. En **Root Directory** escribir `Carrito` (el proyecto vive en esa subcarpeta).
5. En *Framework Preset* elegir **Other** y dejar el *Build Command* y el
   *Output Directory* vacíos (es un sitio estático, no necesita compilarse).
6. *Deploy*. Vercel devuelve la URL pública y cada `git push` actualiza el sitio.

---

## 📌 Uso de Git

El proyecto vive dentro de la carpeta `Carrito/` del repositorio. El flujo de trabajo es:

```bash
# desde la raíz del repositorio (la carpeta que contiene Carrito/)
git add Carrito
git commit -m "descripción breve del cambio"
git push
```

Cada `git push` a GitHub actualiza automáticamente el sitio publicado en Vercel.
