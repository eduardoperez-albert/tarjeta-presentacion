let modal = document.getElementById('modal');

function crearTarjeta() {
    let nombre = document.getElementById('nombre').value;
    let puesto = document.getElementById('puesto').value;

    document.getElementById('textoNombre').innerText = nombre;
    document.getElementById('textoPuesto').innerText = puesto;

    modal.classList.add('oculto');
}

function abrirModal() {
    modal.classList.remove('oculto');
}