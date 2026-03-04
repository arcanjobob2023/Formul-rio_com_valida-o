// Selecionando elementos do DOM
const form = document.getElementById("formProduto");
const nomeInput = document.getElementById("nome");
const quantidadeInput = document.getElementById("quantidade");
const valorInput = document.getElementById("valor");
const mensagemErro = document.getElementById("mensagemErro");
const listaProdutos = document.getElementById("listaProdutos");

// Array para armazenar os produtos
let produtos = [];

// Evento de envio do formulário
form.addEventListener("submit", function(event) {
    event.preventDefault(); // Impede o recarregamento da página

    const nome = nomeInput.value.trim();
    const quantidade = quantidadeInput.value.trim();
    const valor = valorInput.value.trim();

    // Validação
    if (nome === "" || quantidade === "" || valor === "") {
        mensagemErro.textContent = "Por favor, preencha todos os campos.";
        return;
    }

    mensagemErro.textContent = ""; // Limpa mensagem de erro

    // Criando objeto produto
    const produto = {
        nome: nome,
        quantidade: Number(quantidade),
        valor: Number(valor)
    };

    // Armazenando no array
    produtos.push(produto);

    // Atualizando lista na tela
    atualizarLista();

    // Limpando campos
    nomeInput.value = "";
    quantidadeInput.value = "";
    valorInput.value = "";
});

// Função para atualizar a lista HTML
function atualizarLista() {
    listaProdutos.innerHTML = "";

    produtos.forEach(function(produto, index) {
        const li = document.createElement("li");
        li.textContent = `Produto: ${produto.nome} | Quantidade: ${produto.quantidade} | Valor: R$ ${produto.valor.toFixed(2)}`;
        listaProdutos.appendChild(li);
    });
}