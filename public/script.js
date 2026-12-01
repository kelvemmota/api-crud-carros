const URL_API = '/carros';

const listaCarros = document.getElementById('lista-carros');
const divMensagem = document.getElementById('mensagem');

function mostrarMensagem(texto, tipo) {
  divMensagem.textContent = texto;
  divMensagem.className = 'mensagem-' + tipo;
}

function limparMensagem() {
  divMensagem.textContent = '';
  divMensagem.className = '';
}

function mostrarCarros(carros) {
  listaCarros.textContent = '';

  if (carros.length === 0) {
    const vazio = document.createElement('p');
    vazio.textContent = 'Nenhum carro cadastrado ainda.';
    listaCarros.appendChild(vazio);
    return;
  }

  for (let i = 0; i < carros.length; i++) {
    const carro = carros[i];

    const card = document.createElement('article');
    card.className = 'carro';

    const info = document.createElement('div');

    const titulo = document.createElement('h3');
    titulo.textContent = carro.marca + ' ' + carro.modelo;

    const detalhes = document.createElement('p');
    detalhes.textContent = 'Ano: ' + carro.ano + ' | Cor: ' + carro.cor + ' | ID: ' + carro.id;

    info.appendChild(titulo);
    info.appendChild(detalhes);
    card.appendChild(info);

    listaCarros.appendChild(card);
  }
}

async function carregarCarros() {
  try {
    const resposta = await fetch(URL_API);
    const carros = await resposta.json();

    if (!resposta.ok) {
      mostrarMensagem(carros.erro, 'erro');
      return;
    }

    mostrarCarros(carros);
  } catch (erro) {
    console.error(erro);
    mostrarMensagem('Não foi possível conectar com o servidor.', 'erro');
  }
}

carregarCarros();