// Array para almacenar los amigos
let amigos = [];

function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();

    // Validación solicitada en el tablero
    if (nombre === "") {
        alert("Por favor, inserte un nombre.");
        return;
    }

    amigos.push(nombre);
    input.value = "";
    mostrarLista();
    limpiarResultado();
    actualizarEstadoBotones();
}

//Mostrar Lista
function mostrarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    amigos.forEach((amigo) => {
        const li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

// Sorteo aleatorio
function sortearAmigo() {
    if (!amigos.length) {
        alert("No hay amigos para sortear. Agrega al menos uno.");
        return;
    }

    const indice = Math.floor(Math.random() * amigos.length);
    const elegido = amigos[indice];

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li class="winner"> El amigo secreto sorteado es: <strong>${elegido}</strong></li>`;
}

// Limpia el resultado
function limpiarResultado() {
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = "";
}

// Reinicia todo
function reiniciar() {
    amigos = [];
    mostrarLista();
    limpiarResultado();
    actualizarEstadoBotones();
    document.getElementById("amigo").focus();
}






