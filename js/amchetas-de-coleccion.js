const botones = document.querySelectorAll('.btn-compra');
const contador = document.getElementById('carrito-count');
let total = parseInt(contador.textContent) || 0;

botones.forEach(boton => {
    boton.addEventListener('click', () => {
        const card = boton.closest('.card');
        const nombre = card.querySelector('h3').textContent;
        const img = card.querySelector('img').src;
        const precioStr = card.querySelector('.precio').textContent.replace(/\D/g, '');
        const precio = parseInt(precioStr);

        // Agregar al carrito en localStorage
        let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
        carrito.push({ nombre, img, precio });
        localStorage.setItem('carrito', JSON.stringify(carrito));

        // Actualizar contador del header
        total++;
        contador.textContent = total;
    });
});

