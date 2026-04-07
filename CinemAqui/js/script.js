async function buscarFilme() {
    const nome = document.getElementById('filme').value
    const preview = document.getElementById('preview-container')

    if (!nome) {
        Swal.fire({
            title: 'Nome obrigatório',
            text: 'Digite o nome de um filme',
            icon: 'warning'
        })
        return
    }

    try {
        const apiKey = "SUA_API_KEY"
        const response = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${nome}&language=pt-BR`)
        const data = await response.json()

        if (!data.results || data.results.length === 0) {
            Swal.fire({ icon: 'error', title: 'Filme não encontrado' })
            return
        }

        const filme = data.results[0] // pega o primeiro resultado

        const titulo = filme.title
        const nota = filme.vote_average
        const imagem = `https://image.tmdb.org/t/p/w200${filme.poster_path}`

        preview.innerHTML = `
        <div class='book-card'>
            <img src='${imagem}'>
            <div>
                <h3>${titulo}</h3>
                <p> Nota: ${nota}</p>
                <button onclick="salvarFilme('${titulo}','${imagem}','${nota}')">
                    Adicionar aos favoritos
                </button>
            </div>
        </div>
        `
    } catch (error) {
        alert('Erro na busca')
    }
}

function salvarFilme(titulo, capa, nota) {
    const lista = JSON.parse(localStorage.getItem('filmes')) || []

    if (lista.find(f => f.titulo === titulo)) {
        Swal.fire({
            title: 'Já salvo',
            text: 'Esse filme já está nos favoritos',
            icon: 'info'
        })
        return
    }

    lista.push({ titulo, capa, nota })

    localStorage.setItem('filmes', JSON.stringify(lista))

    Swal.fire({
        title: 'Sucesso!',
        text: 'Filme salvo',
        icon: 'success',
        timer: 1500,
        showConfirmButton: false
    })

    carregarFilmes()
}

function carregarFilmes() {
    const tabelaBody = document.getElementById('table-body')
    tabelaBody.innerHTML = ""

    const lista = JSON.parse(localStorage.getItem('filmes')) || []

    lista.forEach((filme, index) => {
        const tr = document.createElement('tr')

        tr.innerHTML = `
            <td><img src='${filme.capa}' width='40'/></td>
            <td>${filme.titulo}</td>
            <td>${filme.nota}</td>
            <td>
                <button onclick="removerFilme(${index})">X</button>
            </td>
        `

        tabelaBody.appendChild(tr)
    })
}
function removerFilme(index) {
    const lista = JSON.parse(localStorage.getItem('filmes'))

    lista.splice(index, 1)

    localStorage.setItem('filmes', JSON.stringify(lista))

    carregarFilmes()
}
carregarFilmes()