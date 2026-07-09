let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function actualizarContador() {

    const contador = document.getElementById("contador-carrito");

    if (contador) {

        const cantidadTotal = carrito.reduce(
            (total, producto) => total + producto.cantidad,
            0
        );

        contador.textContent = cantidadTotal;
    }

}


actualizarContador();

function agregarAlCarrito(boton) {

    const producto = {
        nombre: boton.dataset.nombre,
        precio: Number(boton.dataset.precio),
        cantidad: 1
    };


    const existe = carrito.find(item => item.nombre === producto.nombre);


    if (existe) {
        existe.cantidad++;
    } else {
        carrito.push(producto);
    }


    localStorage.setItem("carrito", JSON.stringify(carrito));


    actualizarContador();


    alert(producto.nombre + " agregado al carrito");

}


const botonesComprar = document.querySelectorAll(".product-button");

botonesComprar.forEach((boton) => {
    boton.addEventListener("click", () => agregarAlCarrito(boton));
});

fetch("https://fakestoreapi.com/products?limit=4")
  .then((respuesta) => respuesta.json())
  .then((productos) => {

    const contenedor = document.getElementById("api-productos");

    productos.forEach((producto) => {

      contenedor.innerHTML += `
        <div class="card">
          <img src="${producto.image}" alt="${producto.title}">
          <h3>${producto.title}</h3>
          <p class="product-price">$${producto.price}</p>

           <button
        class="product-button"
        data-nombre="${producto.title}"
        data-precio="${producto.price}">
        Comprar
      </button>
          
      </div>
      `;

    });
    const botonesApi = document.querySelectorAll("#api-productos .product-button");

    botonesApi.forEach((boton) => {
      boton.addEventListener("click", () => agregarAlCarrito(boton));
    });


  })
  .catch((error) => {
    console.log(error);
  });

const formulario = document.getElementById("formulario");

if (formulario) {

    formulario.addEventListener("submit", function(event) {

        const nombre = document.getElementById("nombre").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensaje = document.getElementById("mensaje").value.trim();

        if (nombre === "" || email === "" || mensaje === "") {
            event.preventDefault();
            alert("Todos los campos son obligatorios.");
            return;
        }

        const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!correoValido.test(email)) {
            event.preventDefault();
            alert("Ingresá un correo electrónico válido.");
        }

    });

}