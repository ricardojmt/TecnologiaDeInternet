const botones = document.querySelectorAll('.btn-compra');
const contador = document.getElementById('carrito-count');
let total = 0;

botones.forEach(boton => {
    boton.addEventListener('click', () => {
        total++;
        contador.textContent = total;
    });
});