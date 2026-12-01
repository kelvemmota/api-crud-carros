# API CRUD - Carros

**Estudante:** [KELVEM RIBEIRO MOTA]
**Tema escolhido:** Carros
**Disciplina:** Programação Web - IFMT (4º semestre)

## Sobre o projeto

API REST feita com Node.js e Express para gerenciar carros, com dados guardados em memória (array). O front-end, feito só com HTML, CSS e JavaScript, é servido pela própria API e consome as rotas com a Fetch API.

## Recurso: carro

| Campo  | Tipo   | Descrição                         |
|--------|--------|-----------------------------------|
| id     | número | gerado automaticamente pela API   |
| marca  | texto  | marca do carro (ex: Fiat)         |
| modelo | texto  | modelo do carro (ex: Uno)         |
| ano    | número | ano de fabricação (ex: 2012)      |
| cor    | texto  | cor do carro (ex: Vermelho)       |

## Como executar

```bash
git clone https://github.com/kelvemmota/api-crud-carros.git
cd api-crud-carros
npm install
node index.js
```

Depois é só abrir no navegador: **http://localhost:3000**

## Testando a API pelo terminal (curl)

**GET /carros** - lista todos os carros (200)
```bash
curl -i -X GET http://localhost:3000/carros
```

**GET /carros/:id** - busca um carro pelo id (200 ou 404)
```bash
curl -i -X GET http://localhost:3000/carros/1
```

**POST /carros** - cadastra um carro (201 ou 400)
```bash
curl -i -X POST http://localhost:3000/carros \
  -H "Content-Type: application/json" \
  -d '{"marca":"Toyota","modelo":"Corolla","ano":2021,"cor":"Prata"}'
```

**PUT /carros/:id** - atualiza um carro (200, 400 ou 404)
```bash
curl -i -X PUT http://localhost:3000/carros/1 \
  -H "Content-Type: application/json" \
  -d '{"marca":"Volkswagen","modelo":"Gol","ano":2016,"cor":"Azul"}'
```

**DELETE /carros/:id** - remove um carro (204 ou 404)
```bash
curl -i -X DELETE http://localhost:3000/carros/1
```

## Exemplo de erro (400)

```bash
curl -i -X POST http://localhost:3000/carros \
  -H "Content-Type: application/json" \
  -d '{"marca":"Toyota"}'
```

Resposta: `{ "erro": "O campo modelo é obrigatório" }`