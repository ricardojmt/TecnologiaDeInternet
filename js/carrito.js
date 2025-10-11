// Obtener el carrito del localStorage
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// Contenedores
const carritoContainer = document.getElementById('carrito-container');
const totalSpan = document.getElementById('total');
const vaciarBtn = document.getElementById('vaciar-carrito');

// Función para mostrar el carrito
function mostrarCarrito() {
    carritoContainer.innerHTML = '';
    let total = 0;

    carrito.forEach((item, index) => {
        const div = document.createElement('div');
        div.classList.add('carrito-item');
        div.innerHTML = `
      <img src="${item.img}" alt="${item.nombre}">
      <div>
        <h3>${item.nombre}</h3>
        <p class="precio">$${item.precio}</p>
      </div>
    <button class="btn-eliminar" onclick="eliminarProducto(${index})">Eliminar</button>    `;
        carritoContainer.appendChild(div);

        total += item.precio;
    });

    totalSpan.textContent = total;
}

// Función para eliminar un producto
function eliminarProducto(index) {
    carrito.splice(index, 1);
    localStorage.setItem('carrito', JSON.stringify(carrito));
    mostrarCarrito();
}

// Vaciar carrito
vaciarBtn.addEventListener('click', () => {
    carrito = [];
    localStorage.setItem('carrito', JSON.stringify(carrito));
    mostrarCarrito();
});

// Inicializar
mostrarCarrito();

