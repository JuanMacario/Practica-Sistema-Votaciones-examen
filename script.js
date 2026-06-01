let listaPeliculas = []
// [1, 'pelicula 1', 2], [2, 'pelicula 2', 5], [3, 'pelicula 3', 3]
let espacioTemporal = []
let contadoID = listaPeliculas.length

let formularioAgregar = document.querySelector('#peliculaAgregar')
let botonFormulario = document.querySelector('#botonAgregar')
let espacioPeliculas = document.querySelector('#agregarPeliculas')
let espacioLider = document.querySelector('#popular')

function verificarPeliculas() {
    if (listaPeliculas.length == 0) {
        espacioPeliculas.textContent = '"No hay películas en la lista"'
    }

}

function verificarPopular() {

    if (listaPeliculas.length > 0) {
        let copia = [...listaPeliculas]

        copia.sort((a, b) => b[2] - a[2])

        espacioLider.textContent = `${copia[0][1]} (${copia[0][2]} votos)`
    } else {
        espacioLider.textContent = 'Ninguna'
    }

}

function elaborarCajas() {
    espacioPeliculas.innerHTML = ''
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
            parrafo.textContent = `votos: ${elemento[2]}`
            verificarPopular()
        })

        let botonEliminar = document.createElement('button')
        botonEliminar.classList.add('eliminar')
        botonEliminar.textContent = 'Eliminar'

        botonEliminar.addEventListener('click', (event) => {
            let indice = listaPeliculas.findIndex(element => element[0] == elemento[0])
            listaPeliculas.splice(indice, 1)
            span.remove()
            verificarPeliculas()
            verificarPopular()
        })
        span2.append(parrafo)
        span2.append(botonVotar)
        span2.append(botonEliminar)
        span.append(span2)
        espacioPeliculas.append(span)
    })
}

function limpieza(texto) {
    let limpio = ''
    for (let i = 0; i < texto.length; i++) {
        if (texto.at(i) != ' ') {
            limpio = limpio + texto.at(i)
        }
    }

    if (limpio.length > 0) {
        return true
    } else {
        return false
    }
}

botonFormulario.addEventListener('click', (event) => {
    if (limpieza(formularioAgregar.value)) {
        contadoID++
        espacioTemporal.push(contadoID, formularioAgregar.value, 0)
        listaPeliculas.push(espacioTemporal)
        espacioTemporal = []
        elaborarCajas()
        verificarPopular()
    }
    formularioAgregar.value = ''
})


if (listaPeliculas.length > 0) {
    elaborarCajas()
}
verificarPeliculas()
verificarPopular()