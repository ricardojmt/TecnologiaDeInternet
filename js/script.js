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
  const extrasInputs = document.getElementById("extras-inputs");
  const mensajeCheckbox = document.getElementById("mensaje");
  const sorpresaCheckbox = document.getElementById("sorpresa");
  //const AgregarExtra = document.getElementById("agregarExtra");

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

  function agregarAlPedido(producto) {
      // comprobación segura
      if (!producto || !producto.nombre) {
        console.warn("agregarAlPedido: producto inválido", producto);
        return;
      }

      // crear li y atributos
      const li = document.createElement("li");
      li.classList.add("item-pedido");
      li.dataset.precio = String(producto.precio || 0);

      // crear elementos internos (sin innerHTML para evitar errores)
      const spanNombre = document.createElement("span");
      spanNombre.classList.add("nombre");
      spanNombre.textContent = producto.nombre;

      const spanPrecio = document.createElement("span");
      spanPrecio.classList.add("precio");
      spanPrecio.textContent = `$${(producto.precio || 0).toLocaleString()}`;

      const btnEliminar = document.createElement("button");
      btnEliminar.type = "button";
      btnEliminar.className = "btn-eliminar";
      btnEliminar.textContent = "Eliminar";

      // handler del botón eliminar (resta total y quita el li)
      btnEliminar.addEventListener("click", () => {
        const precio = parseFloat(li.dataset.precio) || 0;
        total = Math.max(0, total - precio);
        totalHTML.textContent = total.toLocaleString();
        li.remove();
      });

      // montar li
      li.appendChild(spanNombre);
      li.appendChild(spanPrecio);
      li.appendChild(btnEliminar);

      // append al ul (esto ES NECESARIO)
      listaPedido.appendChild(li);

      // actualizar total
      total += Number(producto.precio || 0);
      totalHTML.textContent = total.toLocaleString();
  };


  function crearCampoConBoton(idCampo, placeholder, icono, textoLabel) {
      const wrapper = document.createElement("div");
      wrapper.className = "input-boton-wrapper";

      const input = document.createElement("textarea");
      input.id = idCampo;
      input.placeholder = placeholder;

      const boton = document.createElement("button");
      boton.type = "button";
      boton.textContent = textoLabel;
      boton.className = "btn-agregar";
      boton.dataset.originalText = textoLabel;

      // Click "Agregar"
      boton.addEventListener("click", () => {
        const texto = input.value.trim();
        if (!texto) {
          alert("Por favor escribe algo antes de agregarlo 💬");
          return;
        }

        // Crear LI para el resumen con clase para styling
        const li = document.createElement("li");
        li.className = "item-pedido";

        const span = document.createElement("span");
        span.className = "nombre";
        span.textContent = `${icono} ${texto}`;

        const botonEliminar = document.createElement("button");
        botonEliminar.type = "button";
        botonEliminar.className = "btn-eliminar";
        botonEliminar.textContent = "Eliminar";

        botonEliminar.addEventListener("click", () => {
          li.remove();
          // restaurar UI del wrapper (para poder volver a agregar)
          boton.disabled = false;
          boton.textContent = boton.dataset.originalText;
          input.disabled = false;
          input.value = "";
          // opcional: si el item tenía precio, restarlo del total (aquí extras no llevan precio)
        });

        li.appendChild(span);
        li.appendChild(botonEliminar);
        listaPedido.appendChild(li);

        // animación de aparición
        setTimeout(() => li.classList.add("aparecer"), 10);

        // bloquear el campo y botón
        boton.textContent = "Agregado ✓";
        boton.disabled = true;
        input.disabled = true;
      });

      wrapper.appendChild(input);
      wrapper.appendChild(boton);
      return wrapper;
  };

  mensajeCheckbox.addEventListener("change", () => {
    const existente = document.querySelector("#mensaje-wrapper");
    if (mensajeCheckbox.checked) {
      if (!existente) {
        const wrapper = crearCampoConBoton(
          "mensaje-texto",
          "Escribe aquí tu mensaje personalizado...",
          "📝Mensaje:",
          "Agregar mensaje"
        );
        wrapper.id = "mensaje-wrapper";
        mensajeCheckbox.parentElement.insertAdjacentElement("afterend", wrapper);
        setTimeout(() => wrapper.classList.add("visible"), 10);
      }
    } else {
      existente?.remove();
    }
  });

  sorpresaCheckbox.addEventListener("change", () => {
    const existente = document.querySelector("#sorpresa-wrapper");
      if (sorpresaCheckbox.checked) {
        if (!existente) {
          const wrapper = crearCampoConBoton(
            "sorpresa-detalle",
            "Describe tu sorpresa extra...",
            "🎁 Sorpresa:",
            "Agregar sorpresa"
          );
          wrapper.id = "sorpresa-wrapper";
          sorpresaCheckbox.parentElement.insertAdjacentElement("afterend", wrapper);
          setTimeout(() => wrapper.classList.add("visible"), 10);
        }
      } else {
        existente?.remove();
      }
  });

  /*AgregarExtra.addEventListener("click", () => {

    // Validar que al menos un extra esté seleccionado y tenga contenido
    const extrasSeleccionados = [];
    if (mensajeCheckbox.checked && mensaje.trim() !== "") {
      extrasSeleccionados.push(`📝 Mensaje: ${mensaje}`);
    }
    if (sorpresaCheckbox.checked && sorpresa.trim() !== "") {
      extrasSeleccionados.push(`🎁 Sorpresa: ${sorpresa}`);
    }

    if (extrasSeleccionados.length === 0) {
      alert("Selecciona y completa al menos un extra antes de agregarlo 😅");
      return;
    }

    // Agregar los extras al resumen de pedido
    extrasSeleccionados.forEach((extra) => {
      const li = document.createElement("li");
      li.textContent = extra;
      listaPedido.appendChild(li);
    });

    alert("Extras añadidos a tu ancheta");
  });*/



