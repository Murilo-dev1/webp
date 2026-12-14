//Importando o objeto express dentro do módulo "express"
import express from 'express'

// Construindo um objeto express
const app = express()

//Obter através da rota /ola um json
app.get('/ola', executa_ola)

// Função executada quando uma requisição do tipo get
function executa_ola(req, res) {
    return res.json({"ola": "Mundo"})
}

// Levantar o servidor
app.listen(9000, () => console.log("Executando na porta 9000..."))

/*
function levanta_servidor(){
    console.log("Executando na porta 9000...")
} */

