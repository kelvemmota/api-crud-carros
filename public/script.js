const URL_API = '/carros';

const listaCarros = document.getElementById('lista-carros');
const divMensagem = document.getElementById('mensagem');
const form = document.getElementById('form-carro');
const inputMarca = document.getElementById('marca');
const inputModelo = document.getElementById('modelo');
const inputAno = document.getElementById('ano');
const inputCor = document.getElementById('cor');
const tituloForm = document.getElementById('titulo-form');
const btnSalvar = document.getElementById('btn-salvar');
const btnCancelar = document.getElementById('btn-cancelar');

let idEditando = null;

function mostrarMensagem(texto, tipo) {
  divMensagem.textContent = texto;
  divMensagem.className = 'mensagem-' + tipo;
}

function limparMensagem() {
  divMensagem.textContent = '';
  divMensagem.className = '';
}

function resetarFormulario() {
  idEditando = null;
  form.reset();
  tituloForm.textContent = 'Cadastrar carro';
  btnSalvar.textContent = 'Cadastrar';
  btnCancelar.hidden = true;
}

function prepararEdicao(carro) {
  idEditando = carro.id;

  inputMarca.value = carro.marca;
  inputModelo.value = carro.modelo;
  inputAno.value = carro.ano;
  inputCor.value = carro.cor;

  tituloForm.textContent = 'Editar carro';
  btnSalvar.textContent = 'Salvar alterações';
  btnCancelar.hidden = false;

  limparMensagem();
  window.scrollTo(0, 0);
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

    const acoes = document.createElement('div');
    acoes.className = 'acoes-carro';

    const btnEditar = document.createElement('button');
    btnEditar.textContent = 'Editar';
    btnEditar.className = 'btn-editar';
    btnEditar.addEventListener('click', function () {
      prepararEdicao(carro);
    });

    const btnExcluir = document.createElement('button');
    btnExcluir.textContent = 'Excluir';
    btnExcluir.className = 'btn-excluir';
    btnExcluir.addEventListener('click', function () {
      excluirCarro(carro);
    });

    acoes.appendChild(btnEditar);
    acoes.appendChild(btnExcluir);

    card.appendChild(info);
    card.appendChild(acoes);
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

async function excluirCarro(carro) {
  const confirmou = confirm('Deseja realmente excluir o ' + carro.marca + ' ' + carro.modelo + '?');

  if (!confirmou) {
    return;
  }

  try {
    const resposta = await fetch(URL_API + '/' + carro.id, {
      method: 'DELETE'
    });

    if (!resposta.ok) {
      const resultado = await resposta.json();
      mostrarMensagem(resultado.erro, 'erro');
      carregarCarros();
      return;
    }

    mostrarMensagem('Carro excluído com sucesso!', 'ok');

    if (idEditando === carro.id) {
      resetarFormulario();
    }

    carregarCarros();
  } catch (erro) {
    console.error(erro);
    mostrarMensagem('Não foi possível conectar com o servidor.', 'erro');
  }
}

form.addEventListener('submit', async function (evento) {
  evento.preventDefault();

  const dados = {
    marca: inputMarca.value.trim(),
    modelo: inputModelo.value.trim(),
    ano: inputAno.value,
    cor: inputCor.value.trim()
  };

  let metodo = 'POST';
  let url = URL_API;

  if (idEditando !== null) {
    metodo = 'PUT';
    url = URL_API + '/' + idEditando;
  }

  try {
    const resposta = await fetch(url, {
      method: metodo,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados)
    });

    const resultado = await resposta.json();

    if (!resposta.ok) {
      mostrarMensagem(resultado.erro, 'erro');

      if (resposta.status === 404) {
        resetarFormulario();
        carregarCarros();
      }
      return;
    }

    if (metodo === 'POST') {
      mostrarMensagem('Carro cadastrado com sucesso!', 'ok');
    } else {
      mostrarMensagem('Carro atualizado com sucesso!', 'ok');
    }

    resetarFormulario();
    carregarCarros();
  } catch (erro) {
    console.error(erro);
    mostrarMensagem('Não foi possível conectar com o servidor.', 'erro');
  }
});

btnCancelar.addEventListener('click', function () {
  resetarFormulario();
  limparMensagem();
});

carregarCarros();