class Produto {

    constructor(id, nome, preco, categoria, ingredientes) {
        this.id = id
        this.nome = nome
        this.preco = preco
        this.categoria = categoria
        this.ingredientes = ingredientes
    }

    getImagem() {

        const imagens = {
            pizza: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e",
            hamburguer: "https://images.unsplash.com/photo-1550547660-d9450f859349",
            massa: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb",
            "frutos do mar": "https://images.unsplash.com/photo-1559737558-2f5a35f4523b",
            sobremesa: "https://images.unsplash.com/photo-1551024601-bec78aea704b"
        }

        return imagens[this.categoria]
    }

    gerarCard() {

        return `

<div class="card">

<img src="${this.getImagem()}">

<h3>${this.nome}</h3>

<p class="preco">${this.preco}</p>

<p>${this.ingredientes}</p>

<div class="acoes">

<button class="btn-editar" onclick="cardapio.editar('${this.id}')">
Editar
</button>

<button class="btn-remover" onclick="cardapio.remover('${this.id}')">
Remover
</button>

</div>

</div>

`
    }

}

class Cardapio {

    constructor() {

        this.lista = []
        this.container = document.getElementById("listaPratos")

        this.busca = document.getElementById("busca")
        this.filtroCategoria = document.getElementById("filtroCategoria")

        this.carregarLocalStorage()

        this.busca.addEventListener("input", () => this.render())
        this.filtroCategoria.addEventListener("change", () => this.render())

    }

    adicionar(produto) {

        this.lista.push(produto)

        this.salvarLocalStorage()

        this.render()

    }

    render() {

        let busca = this.busca.value.toLowerCase()
        let categoria = this.filtroCategoria.value

        this.container.innerHTML = ""

        let filtrados = this.lista.filter(p => {

            let condBusca = p.nome.toLowerCase().includes(busca)

            let condCategoria = categoria == "" || p.categoria == categoria

            return condBusca && condCategoria

        })

        filtrados.forEach(produto => {

            this.container.innerHTML += produto.gerarCard()

        })

    }

    remover(id) {

        this.lista = this.lista.filter(p => p.id != id)

        this.salvarLocalStorage()

        this.render()

    }

    editar(id) {

        let produto = this.lista.find(p => p.id == id)

        document.getElementById("idPrato").value = produto.id
        document.getElementById("nome").value = produto.nome
        document.getElementById("preco").value = produto.preco
        document.getElementById("categoria").value = produto.categoria
        document.getElementById("ingredientes").value = produto.ingredientes

    }

    salvarEdicao(produto) {

        let index = this.lista.findIndex(p => p.id == produto.id)

        this.lista[index] = produto

        this.salvarLocalStorage()

        this.render()

    }

    salvarLocalStorage() {

        localStorage.setItem("cardapio", JSON.stringify(this.lista))

    }

    carregarLocalStorage() {

        let dados = JSON.parse(localStorage.getItem("cardapio"))

        if (dados) {

            this.lista = dados.map(p => new Produto(p.id, p.nome, p.preco, p.categoria, p.ingredientes))

        } else {

            this.lista = []

        }

        this.render()

    }

}

const cardapio = new Cardapio()

document.getElementById("formPrato").addEventListener("submit", function (e) {

    e.preventDefault()

    let id = document.getElementById("idPrato").value
    let nome = document.getElementById("nome").value
    let preco = document.getElementById("preco").value
    let categoria = document.getElementById("categoria").value
    let ingredientes = document.getElementById("ingredientes").value

    if (id) {

        let produto = new Produto(id, nome, preco, categoria, ingredientes)

        cardapio.salvarEdicao(produto)

    } else {

        let produto = new Produto(Date.now(), nome, preco, categoria, ingredientes)

        cardapio.adicionar(produto)

    }

    this.reset()

})


////

class FormatadorMoeda {
    constructor(input) {
        this.input = input;
        this.input.addEventListener("input", () => this.formatar());
    }

    formatar() {
        let v = this.input.value.replace(/\D/g, ''); // remove não dígitos
        v = (v / 100).toFixed(2) + ''; // transforma em decimal
        v = v.replace(".", ","); // troca ponto por vírgula
        v = v.replace(/(\d)(\d{3})(\d{3})/g, "$1.$2.$3"); // milhar
        v = v.replace(/(\d)(\d{3})/g, "$1.$2"); // milhar
        this.input.value = "R$ " + v;
    }
}
const campoValor = document.getElementById("preco");
new FormatadorMoeda(campoValor);

