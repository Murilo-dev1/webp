import express from "express"
import { open } from "sqlite"
import sqlite3 from "sqlite3"


const app = express()
app.use(express.json())

const db = await open({
    filename: "./livros.db",
    driver: sqlite3.Database
})

await db.run(`CREATE TABLE IF NOT EXISTS livros(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    autor TEXT NOT NULL)`)

    

app.get('/livros', obtem_livros)
app.get('/livros/:id', obtem_livro)
app.post('/livros', cadastra_livro)
app.put('/livros/:id', atualiza_livro)
app.delete('/livros/:id', remove_livro)



async function obtem_livros(req, res){
    const livros = await db.all("SELECT * FROM livros")
    return res.json(livros)
}
async function obtem_livro(req, res){
    const livros = await db.get("SELECT * FROM livros WHERE id = ?", [req.params.id])

    if(!livros) {
        return res.status(404).json({mensagem: "Livro não encontrado"})
    }
    return res.json(livros)

}

async function cadastra_livro(req,res) {
    const {nome, autor} = req.body

    if(!nome || !autor){
        return res.status(400).json({mensagem: "nome e autor são obrigatorios"})
    }

    const resultado = await db.run("INSERT INTO livros (nome, autor) VALUES (?, ?)", [nome, autor])
    return res.status(201).json({id: resultado.lastID, nome, autor})
}


async function atualiza_livro(req, res) {
    const {nome, autor} = req.body

    if(!nome || !autor){
        return res.status(400).json({mensagem: "nome e autor são obrigatorios"})
    }

    const resultado = await db.run("UPDATE livros SET nome = ?, autor = ? WHERE ID = ?", [nome, autor, req.params.id])
    if(resultado.changes === 0){
        return res.status(404).json({mensagem: "Livro não encontrado"})

            
    }
    return res.json({id: Number(req.params.id), nome, autor})


}


async function remove_livro(req, res) {
    const resultado = await db.run("DELETE FROM livros WHERE id = ?", [req.params.id])

    if(resultado.changes === 0){
        return res.status(404).json({mensagem: "Livro não encontrado"})
    }

    return res.json({mensagem: "Livro removido com sucesso"})
}


app.listen(9000, () => console.log("executando na porta 9000"))
