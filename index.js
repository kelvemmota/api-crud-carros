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


app.listen(PORTA, () => {
  console.log('Servidor rodando em http://localhost:' + PORTA);
});