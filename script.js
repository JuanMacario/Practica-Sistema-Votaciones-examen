let listaPeliculas = []

let formularioAgregar = document.querySelector('#peliculaAgregar')
let botonFormulario = document.querySelector('#botonAgregar')
let espacioPelicular = document.querySelector('#agregarPeliculas')

function elaborarCajas() {

    listaPeliculas.forEach(elemento => {
        let span = document.createElement('span')
        span.classList.add('pelicula')
        span.textContent = elemento
        espacioPelicular.append(span)
    })
}

botonFormulario.addEventListener('click', (event) => {
    if (formularioAgregar.value != ' ' && formularioAgregar.value != '') {
        listaPeliculas.push(formularioAgregar.value)
        espacioPelicular.innerHTML = ''
        elaborarCajas()
        formularioAgregar.value = ''
    }
})