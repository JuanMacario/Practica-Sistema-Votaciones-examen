let listaPeliculas = []
// [1, 'pelicula 1', 2], [2, 'pelicula 2', 5], [3, 'pelicula 3', 3]
let espacioTemporal = []
let contadoID = listaPeliculas.length

let formularioPeliculas = document.querySelector('#formularioPeliculas')
let inputFormulario = document.querySelector('#peliculaAgregar')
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

        copia.sort((a, b) => b.votos - a.votos)

        espacioLider.textContent = `${copia[0].nombrePeli} (${copia[0].votos} votos)`
    } else {
        espacioLider.textContent = 'Ninguna'
    }

}

function elaborarCajas() {
    espacioPeliculas.innerHTML = ''
    listaPeliculas.forEach(elemento => {
        let span = document.createElement('span')
        span.classList.add('pelicula')
        span.textContent = elemento.nombrePeli

        let span2 = document.createElement('span')
        span2.classList.add('acciones')

        let parrafo = document.createElement('p')
        parrafo.textContent = `votos: ${elemento.votos}`

        let botonVotar = document.createElement('button')
        botonVotar.classList.add('votar')
        botonVotar.textContent = 'Votar'

        botonVotar.addEventListener('click', (event) => {
            elemento.votos = elemento.votos + 1
            parrafo.textContent = `votos: ${elemento.votos}`
            verificarPopular()
        })

        let botonEliminar = document.createElement('button')
        botonEliminar.classList.add('eliminar')
        botonEliminar.textContent = 'Eliminar'

        botonEliminar.addEventListener('click', (event) => {
            let indice = listaPeliculas.findIndex(element => element.id == elemento.id)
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

formularioPeliculas.addEventListener('submit', (event) => {
    event.preventDefault()
    let texto = inputFormulario.value.trim()
    if (texto.length != 0) {
        contadoID++
        espacioTemporal = {
            id: contadoID,
            nombrePeli: inputFormulario.value,
            votos: 0
        }
        listaPeliculas.push(espacioTemporal)
        espacioTemporal = []
        elaborarCajas()
        verificarPopular()
    }
    inputFormulario.value = ''
})


if (listaPeliculas.length > 0) {
    elaborarCajas()
}
verificarPeliculas()
verificarPopular()