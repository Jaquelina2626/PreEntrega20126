const listaCarrito = document.getElementById("lista-carrito");
const totalElemento = document.getElementById("total");

const carrito =
JSON.parse(localStorage.getItem("carrito")) || [];

let total = 0;

carrito.forEach((producto, index) => {

  const subtotal = producto.precio * producto.cantidad;
  total += subtotal;

  listaCarrito.innerHTML += `
    <div class="card">
      <h3>${producto.nombre}</h3>

      <p>Precio: $${producto.precio}</p>

      <p>Cantidad: ${producto.cantidad}</p>

      <p>Subtotal: $${subtotal}</p>

      <button onclick="disminuirCantidad(${index})">-</button>

      <button onclick="aumentarCantidad(${index})">+</button>

      <br><br>

      <button onclick="eliminarProducto(${index})">
        Eliminar
      </button>
    </div>
  `;
});

totalElemento.textContent = `Total: $${total}`;

function eliminarProducto(index) {

  carrito.splice(index, 1);

  localStorage.setItem(
    "carrito",
    JSON.stringify(carrito)
  );

  location.reload();
}

function aumentarCantidad(index) {

  carrito[index].cantidad++;

  localStorage.setItem("carrito", JSON.stringify(carrito));

  location.reload();

}

function disminuirCantidad(index) {

  if (carrito[index].cantidad > 1) {

    carrito[index].cantidad--;

  } else {

    carrito.splice(index, 1);

  }

  localStorage.setItem("carrito", JSON.stringify(carrito));

  location.reload();

}

const botonVaciar = document.getElementById("vaciar-carrito");

botonVaciar.addEventListener("click", () => {

  localStorage.removeItem("carrito");

  location.reload();

});