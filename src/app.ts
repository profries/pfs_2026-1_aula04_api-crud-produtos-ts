import express, { Request, Response } from 'express';
import { Produto } from './model/produto';
const app = express();
const port = 3000;
app.use(express.json());

let listaProdutos: Produto[] = [];
let autoIncrement = 1;

app.get('/api/produtos', (req: Request, res: Response) => {
    res.json(listaProdutos);
});

app.post('/api/produtos', (req: Request, res: Response) => {
    let produto = req.body;
    produto.id = autoIncrement++;
    listaProdutos.push(produto);
    res.status(201).json(produto);
});

app.get('/api/produtos/:id', (req: Request, res: Response) => {
    const {id} = req.params;
    res.json(listaProdutos.find(prod => prod.id === parseInt(id as string)));   
});

app.put('/api/produtos/:id', (req: Request, res: Response) =>  {
    const { id } = req.params;
    const { nome, preco } = req.body;
    const index = listaProdutos.findIndex(prod => prod.id === parseInt(id as string));
    listaProdutos[index] = { id: parseInt(id as string), nome, preco };
    res.json(listaProdutos[index]);
});

app.delete('/api/produtos/:id', (req: Request, res: Response) =>  {
    const { id } = req.params;
    let produto = listaProdutos.find(prod => prod.id === parseInt(id as string));
    if(produto) {
        listaProdutos = listaProdutos.filter(prod => prod.id !== parseInt(id as string));
        res.json(produto);
    }
    else{
        res.status(404).json({"mensagem":"Produto nao encontrado!"});
    }

});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});