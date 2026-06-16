let produtos = [];

const form = document.getElementById("formProduto");
const tabela = document.getElementById("tabelaProdutos");

form.addEventListener("submit", function(event) {
event.preventDefault();

const produto = {
id: Date.now(),
nome: document.getElementById("nome").value,
preco: document.getElementById("preco").value
};

produtos.push(produto);
atualizarTabela();
form.reset();
});

function atualizarTabela() {
tabela.innerHTML = "";

produtos.forEach(function(produto) {
tabela.innerHTML += `
<tr>
<td>${produto.nome}</td>
<td>R$ ${produto.preco}</td>
<td><button class="remover" onclick="removerProduto(${produto.id})">Remover</button></td>
</tr>`;
});
}

function removerProduto(id) {
produtos = produtos.filter(produto => produto.id !== id);
atualizarTabela();
}

document.getElementById("buscarCep").addEventListener("click", async () => {
const cep = document.getElementById("cep").value.replace(/\D/g,'');
if(!cep) return;

const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
const dados = await resposta.json();

document.getElementById("resultadoCep").innerHTML = `
<p><strong>Logradouro:</strong> ${dados.logradouro || ""}</p>
<p><strong>Bairro:</strong> ${dados.bairro || ""}</p>
<p><strong>Cidade:</strong> ${dados.localidade || ""}</p>
<p><strong>UF:</strong> ${dados.uf || ""}</p>`;
});