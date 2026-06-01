let listaPeliculas = []
let espacioTemporal = []
let contadoID = 0

let formularioAgregar = document.querySelector('#peliculaAgregar')
let botonFormulario = document.querySelector('#botonAgregar')
let espacioPelicular = document.querySelector('#agregarPeliculas')

function elaborarCajas() {
    espacioPelicular.innerHTML = ''
    listaPeliculas.forEach(elemento => {
        let span = document.createElement('span')
        span.classList.add('pelicula')
        span.textContent = elemento[1]

        let span2 = document.createElement('span')
        span2.classList.add('acciones')

        let parrafo = document.createElement('p')
        parrafo.textContent = `votos: ${elemento[2]}`

        let botonVotar = document.createElement('button')
        botonVotar.classList.add('votar')
        botonVotar.textContent = 'Votar'

        botonVotar.addEventListener('click', (event) => {
            elemento[2] = elemento[2] + 1
            elaborarCajas()
        })

        let botonEliminar = document.createElement('button')
        botonEliminar.classList.add('eliminar')
        botonEliminar.textContent = 'Eliminar'

        botonEliminar.addEventListener('click', (event) => {
            let indice = listaPeliculas.findIndex(element => element[0] == elemento[0])
            listaPeliculas.splice(indice, 1)
            span.remove()
        })
        span2.append(parrafo)
        span2.append(botonVotar)
        span2.append(botonEliminar)
        span.append(span2)
        espacioPelicular.append(span)
    })
}

botonFormulario.addEventListener('click', (event) => {
    if (formularioAgregar.value != ' ' && formularioAgregar.value != '') {
        contadoID++
        espacioTemporal.push(contadoID, formularioAgregar.value, 0)
        listaPeliculas.push(espacioTemporal)
        espacioTemporal = []
        elaborarCajas()
        formularioAgregar.value = ''
    }
})