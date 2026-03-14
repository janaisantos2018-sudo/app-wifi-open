async function carregarUsuarios(){

const resposta = await fetch("http://192.168.0.100:5000/usuarios")

const usuarios = await resposta.json()

let tabela = document.querySelector("#tabelaUsuarios tbody")

usuarios.forEach(u => {

tabela.innerHTML += `
<tr>
<td>${u.nome}</td>
<td>${u.telefone}</td>
<td>${u.data}</td>
</tr>
`

})

}

carregarUsuarios()