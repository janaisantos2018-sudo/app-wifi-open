async function carregarDashboard(){

// depois você conecta na API Flask

const dados = {
acessos: 340,
usuarios: 120,
hoje: 23,
relatorios: 8
}

document.getElementById("totalAcessos").innerText = dados.acessos
document.getElementById("totalUsuarios").innerText = dados.usuarios
document.getElementById("acessosHoje").innerText = dados.hoje
document.getElementById("relatoriosGerados").innerText = dados.relatorios

}

carregarDashboard()
