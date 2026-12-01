const express = require('express');
const app = express();
const PORTA = 3000;


app.use(express.json());


app.use(express.static('public'));


let carros = [
  { id: 1, marca: 'Volkswagen', modelo: 'Gol', ano: 2015, cor: 'Branco' },
  { id: 2, marca: 'Fiat', modelo: 'Uno', ano: 2012, cor: 'Vermelho' },
  { id: 3, marca: 'Chevrolet', modelo: 'Onix', ano: 2020, cor: 'Preto' }
];


let proximoId = 4;


app.get('/carros', (req, res) => {
  res.status(200).json(carros);
});


app.get('/carros/:id', (req, res) => {
  const id = Number(req.params.id);
  const carro = carros.find(c => c.id === id);

  if (!carro) {
    return res.status(404).json({ erro: 'Carro não encontrado' });
  }

  res.status(200).json(carro);
});


function validarCarro(dados) {
  if (!dados || !dados.marca) {
    return 'O campo marca é obrigatório';
  }
  if (!dados.modelo) {
    return 'O campo modelo é obrigatório';
  }
  if (!dados.ano) {
    return 'O campo ano é obrigatório';
  }
  if (isNaN(Number(dados.ano))) {
    return 'O campo ano precisa ser um número';
  }
  if (!dados.cor) {
    return 'O campo cor é obrigatório';
  }
  return null;
}


app.post('/carros', (req, res) => {
  const erro = validarCarro(req.body);
  if (erro) {
    return res.status(400).json({ erro: erro });
  }

  const novoCarro = {
    id: proximoId,
    marca: req.body.marca,
    modelo: req.body.modelo,
    ano: Number(req.body.ano),
    cor: req.body.cor
  };

  proximoId++;
  carros.push(novoCarro);

  res.status(201).json(novoCarro);
});


app.put('/carros/:id', (req, res) => {
  const id = Number(req.params.id);
  const carro = carros.find(c => c.id === id);

  if (!carro) {
    return res.status(404).json({ erro: 'Carro não encontrado' });
  }

  const erro = validarCarro(req.body);
  if (erro) {
    return res.status(400).json({ erro: erro });
  }

  carro.marca = req.body.marca;
  carro.modelo = req.body.modelo;
  carro.ano = Number(req.body.ano);
  carro.cor = req.body.cor;

  res.status(200).json(carro);
});


app.delete('/carros/:id', (req, res) => {
  const id = Number(req.params.id);
  const posicao = carros.findIndex(c => c.id === id);

  if (posicao === -1) {
    return res.status(404).json({ erro: 'Carro não encontrado' });
  }

  carros.splice(posicao, 1);

  res.status(204).send();
});

app.listen(PORTA, () => {
  console.log('Servidor rodando em http://localhost:' + PORTA);
});