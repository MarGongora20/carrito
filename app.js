let botones = document.querySelectorAll(".btn-agregar");

let lista = document.querySelector("#lista-carrito");
let badge = document.querySelector("#badge");
let total = document.querySelector("#total");
let btnVaciar = document.querySelector("#btn-vaciar");
let msgVacio = document.querySelector("#msg-vacio");

let cantidadItems = 0;
let totalAcumulado = 0;

botones.forEach(function (boton) {

    boton.addEventListener("click", function () {

        let nombre = boton.dataset.nombre;
        let precio = Number(boton.dataset.precio);

        agregarAlCarrito(nombre, precio);

    });

});

function agregarAlCarrito(nombre, precio) {

    msgVacio.style.display = "none";

    let li = document.createElement("li");

    li.classList.add("list-group-item");

    li.innerHTML = `
        ${nombre} - $${precio}
        <button class="btn btn-sm btn-danger btn-eliminar">✕</button>
    `;

    lista.appendChild(li);

    cantidadItems++;
    totalAcumulado += precio;

    updateBadge();
    updateTotal();

    let botonEliminar = li.querySelector(".btn-eliminar");

    botonEliminar.addEventListener("click", function () {

        eliminarItem(li, precio);

    });

}

function eliminarItem(li, precio) {

    li.remove();

    cantidadItems--;
    totalAcumulado -= precio;

    updateBadge();
    updateTotal();

    let items = lista.querySelectorAll("li:not(#msg-vacio)");

    if (items.length === 0) {
        msgVacio.style.display = "block";
    }

}

function updateBadge() {

    badge.textContent = cantidadItems;

}

function updateTotal() {

    total.textContent =
        "$" + totalAcumulado.toLocaleString("es-CR", {
            minimumFractionDigits: 2
        });

}

btnVaciar.addEventListener("click", function () {

    let items = lista.querySelectorAll("li:not(#msg-vacio)");

    items.forEach(function (li) {

        li.remove();

    });

    cantidadItems = 0;
    totalAcumulado = 0;

    updateBadge();
    updateTotal();

    msgVacio.style.display = "block";

});