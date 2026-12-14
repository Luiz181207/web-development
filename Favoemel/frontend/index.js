console.log("js rodando");
const corpo = document.getElementById("corpo");
const btnEnviar = document.getElementById("btnEnviar");

let produtoEditar = null;

function clear() {
    document.getElementById("produto").value = "";
    document.getElementById("preco").value = "";
    document.getElementById("estoque").value = "";
}

function getProdutos() {
    fetch("http://localhost:8000/backend/get-produtos.php")
    .then(response => response.json())
    .then(data => {populate(data)})
}

function populate(data) {
    console.log("populando");
    corpo.innerHTML = data.map(produto => `
        <tr>
            <td>${produto.id}</td>
            <td>${produto.produto}</td>
            <td>R$${produto.preco}</td>
            <td>${produto.estoque}</td>
            <td> <button class="btnEditar" onclick="editar(${produto.id})">Editar</button>
                <button class="btnExcluir" onclick ="excluir(${produto.id})">Excluir</button> </td>
        </tr>
        `).join("")
}

function salvar(){
    const dados = {
        produto: document.getElementById("produto").value,
        preco: document.getElementById("preco").value,
        estoque: document.getElementById("estoque").value
    }

    if (produtoEditar == null) {
        fetch("http://localhost:8000/backend/inserir.php", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(dados)
        })
        .then(response => response.json())
        .then(data => {
            console.log(data);
            getProdutos();
            clear();
        })
    } else {
        dados.id = produtoEditar;

        fetch("http://localhost:8000/backend/update.php", {
            method: "PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(dados)
        })
        .then(response => response.json())
        .then(data => {
            console.log(data);
            getProdutos();
            clear();
            produtoEditar = null;
        })
    }
}

function excluir(id){
    if (confirm("Deseja realmente excluir o produto?")) {
        fetch("http://localhost:8000/backend/excluir.php", {
            method: "DELETE",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({id: id})
        })
        .then(response => response.json())
        .then(data => {
            console.log(data)
            getProdutos();
        })
    }
}

function editar(id) {
    produtoEditar = id;

    fetch("http://localhost:8000/backend/get-produtos.php")
    .then(response => response.json())
    .then(data => {
        const prod = data.find(produto => produto.id == id);

        document.getElementById("produto").value = prod.produto;
        document.getElementById("preco").value = prod.preco;
        document.getElementById("estoque").value = prod.estoque;
        })
}

getProdutos();

btnEnviar.onclick = function() {
    salvar();
    clear();
}