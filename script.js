// 1. Pegando os elementos do HTML
const form = document.getElementById('form-tarefa');
const inputNome = document.getElementById('nome-tarefa');
const inputDescricao = document.getElementById('descricao-tarefa');
const listaTarefas = document.getElementById('lista-tarefas');
const mensagem = document.getElementById('mensagem-feedback');

form.addEventListener('submit', function(evento) {
  evento.preventDefault(); 

  const nome = inputNome.value;
  const descricao = inputDescricao.value;

  if (nome === '' || descricao === '') {
    mensagem.textContent = 'Preencha todos os campos!';
    mensagem.className = 'mensagem erro';
    return; 
  }

  mensagem.textContent = 'Tarefa adicionada com sucesso!';
  mensagem.className = 'mensagem sucesso';

  const novaTarefa = document.createElement('li');
  novaTarefa.className = 'tarefa-item';

  novaTarefa.innerHTML = `
    <div class="tarefa-info">
      <h3>${nome}</h3>
      <p>${descricao}</p>
    </div>
    <div class="tarefa-acoes">
      <button type="button" class="btn-acao btn-concluir">Concluir</button>
      <button type="button" class="btn-acao btn-excluir">Excluir</button>
    </div>
  `;

  const btnConcluir = novaTarefa.querySelector('.btn-concluir');
  btnConcluir.addEventListener('click', function() {
    novaTarefa.classList.toggle('concluida');
  });

  const btnExcluir = novaTarefa.querySelector('.btn-excluir');
  btnExcluir.addEventListener('click', function() {
    novaTarefa.remove();
  });

  listaTarefas.appendChild(novaTarefa);
  form.reset();
});