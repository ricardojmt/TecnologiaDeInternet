// Lista de productos
const productosPorCategoria = {
  dulces: [
    { nombre: "Chocolate Hershey's", precio: 5000, imagen:"../assets/image 17.png" },
    { nombre: "Chocolate Jet", precio: 4000, imagen:"../assets/image 19.png" },
    { nombre: "Chocolate M&M's", precio: 6000, imagen:"../assets/image 20.png" },
    { nombre: "Chocolate Jumbo", precio: 4500, imagen:"../assets/image 16.png" },
    { nombre: "Chocolate Ferrero Rocher", precio: 7000, imagen:"../assets/image 18.png" },
  ],
  bebidas: [
    { nombre: "Jugo Natural", precio: 3500, imagen:"../assets/image 15.png" },
    { nombre: "Gaseosa", precio: 4000, imagen:"../assets/image 14.png" },
    { nombre: "Vino Tinto", precio: 15000, imagen:"../assets/image 11.png" },
    { nombre: "Cerveza", precio: 5000, imagen:"../assets/image 13.png" },
    { nombre: "Champagne", precio: 25000, imagen:"../assets/image 12.png" },
  ],
  detalles: [
    { nombre: "Flores", precio: 10000, imagen:"../assets/image 8.png" },
    { nombre: "Carta decorada", precio: 3000, imagen:"../assets/image 9.png" },
    { nombre: "Peluches", precio: 12000, imagen:"../assets/image 6.png" },
    { nombre: "Velas aromatizadas", precio: 4000, imagen:"../assets/image 10.png" },
    { nombre: "Globos", precio: 2000, imagen:"../assets/image 7.png" },
  ],
  envolturas: [
    { nombre: "Caja de mimbre tradicional", precio: 8000, imagen:"../assets/image 1.png" },
    { nombre: "Caja de madera decorativa", precio: 10000, imagen:"../assets/image 2.png" },
    { nombre: "Caja de carton con diseño", precio: 6000, imagen:"../assets/image 3.png" },
    { nombre: "Bolsa ecológica reutilizable", precio: 6000, imagen:"../assets/image 4.png" },
    { nombre: "Lazo grande de satín", precio: 4500, imagen:"../assets/image 5.png" },
  ],
};

// Elementos del DOM
const modal = document.getElementById("modal");
const listaProductos = document.getElementById("productos-lista");
const tituloModal = document.getElementById("titulo-modal");
const cerrarModal = document.getElementById("cerrar-modal");
const listaPedido = document.getElementById("lista-pedido");
const totalHTML = document.getElementById("total");

let total = 0;

// Mostrar productos de una categoría
document.querySelectorAll(".btn-categoria").forEach((btn) => {
  btn.addEventListener("click", () => {
    const categoria = btn.dataset.categoria;
    mostrarModal(categoria);
  });
});

function mostrarModal(categoria) {
  listaProductos.innerHTML = "";
  tituloModal.textContent = categoria.charAt(0).toUpperCase() + categoria.slice(1);

  productosPorCategoria[categoria].forEach((p) => {
    const div = document.createElement("div");
    div.classList.add("producto");
    div.innerHTML = `
      <img src="${p.imagen}" alt="${p.nombre}" class="img-producto">
      <p><strong>${p.nombre}</strong></p>
      <p>$${p.precio.toLocaleString()}</p>
    `;
    div.addEventListener("click", () => agregarAlPedido(p));
    listaProductos.appendChild(div);
  });

  modal.classList.remove("oculto");
}

// Cerrar modal
cerrarModal.addEventListener("click", () => {
  modal.classList.add("oculto");
});

// Agregar producto al pedido
function agregarAlPedido(producto) {
  const li = document.createElement("li");
  li.textContent = `${producto.nombre} - $${producto.precio.toLocaleString()}`;
  listaPedido.appendChild(li);

  total += producto.precio;
  totalHTML.textContent = total.toLocaleString();
}
