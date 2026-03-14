const API_URL = "http://192.168.0.100:5000"

async function getUsuarios(){

const response = await fetch(API_URL + "/usuarios")

return await response.json()

}

async function getRelatorios(){

const response = await fetch(API_URL + "/relatorios")

return await response.json()

}