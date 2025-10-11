// Obtener carrito desde localStorage
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// Contenedores
const resumenCompra = document.getElementById('resumen-compra');
const totalSpan = document.getElementById('total');

// Función para mostrar el carrito
function mostrarCarrito() {
    resumenCompra.innerHTML = '';
    let total = 0;

    carrito.forEach((item, index) => {
        const div = document.createElement('div');
        div.classList.add('compra-item');
        div.innerHTML = `
      <img src="${item.img}" alt="${item.nombre}">
      <div class="info-compra">
        <h3>${item.nombre}</h3>
        <p class="precio">$${item.precio.toLocaleString()}</p>
      </div>
      <button class="btn-eliminar" onclick="eliminarProducto(${index})">Eliminar</button>
    `;
        resumenCompra.appendChild(div);

        let precioNum = Number(item.precio);
        total += precioNum;
    });

    totalSpan.textContent = total.toLocaleString();
}

// Función para eliminar producto
function eliminarProducto(index) {
    carrito.splice(index, 1);
    localStorage.setItem('carrito', JSON.stringify(carrito));
    mostrarCarrito();
}

// Formulario de pago con validación de campos
document.getElementById('form-pago').addEventListener('submit', function (e) {
    e.preventDefault();

    // Validar que los campos estén llenos
    const nombre = document.getElementById('nombre').value.trim();
    const tarjeta = document.getElementById('tarjeta').value.trim();
    const cvv = document.getElementById('cvv').value.trim();

    if (!nombre || !tarjeta || !cvv) {
        alert('Por favor, rellene todos los campos.');
        return;
    }

    if (carrito.length === 0) {
        alert('No tienes productos en el carrito');
        return;
    }

    alert('¡Pago realizado con éxito!');

    // Limpiar carrito
    carrito = [];
    localStorage.setItem('carrito', JSON.stringify(carrito));
    mostrarCarrito();
    this.reset();
});

// Inicializar
mostrarCarrito();
