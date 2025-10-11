const form = document.getElementById("form-producto");
const contenedor = document.getElementById("productos-container");

// Función para renderizar productos desde localStorage
function renderProductos() {
    contenedor.innerHTML = "";
    const productos = JSON.parse(localStorage.getItem("productos")) || [];
    productos.forEach(prod => {
        const nuevoProducto = document.createElement("div");
        nuevoProducto.classList.add("producto");
        nuevoProducto.innerHTML = `
            <div class="card-inner">
                <div class="card-front">
                    <img src="${prod.imagen}" alt="${prod.nombre}">
                    <h4>${prod.nombre}</h4>
                    <p>$${prod.precio}</p>
                </div>
                <div class="card-back">
                    <p>${prod.descripcion || "Sin descripción"}</p>
                </div>
            </div>
        `;
        contenedor.appendChild(nuevoProducto);
    });
}

// Cargar productos al inicio
renderProductos();

// Agregar nuevo producto
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = form.nombre.value.trim();
    const precio = form.precio.value.trim();
    const descripcion = form.descripcion.value.trim();
    const archivoImagen = form.imagen.files[0];

    const imagen = archivoImagen
        ? URL.createObjectURL(archivoImagen)
        : "https://via.placeholder.com/220x160.png?text=Sin+imagen";

    const producto = { nombre, precio, descripcion, imagen };

    // Guardar en localStorage
    let productos = JSON.parse(localStorage.getItem("productos")) || [];
    productos.push(producto);
    localStorage.setItem("productos", JSON.stringify(productos));

    // Renderizar de nuevo
    renderProductos();

    form.reset();
});
