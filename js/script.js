// Array que mantém o estado das tarefas.
// Cada entrada é uma string com o texto da tarefa.
const tarefas = [];

// Seleciona elementos do DOM necessários usando apenas querySelector.
// Não usamos atributos onclick no HTML; usamos addEventListener abaixo.
const form = document.querySelector('#formTarefa');
const inputTarefa = document.querySelector('#inputTarefa');
const mensagemErro = document.querySelector('#mensagemErro');
const listaTarefas = document.querySelector('#listaTarefas');

// validarTarefa: verifica se o texto é válido segundo as regras.
// Entrada: texto (string) já _sem_ trim (a função fará o trim).
// Saída: um objeto { valido: boolean, erro: string }.
// Regras: após trim(), o texto não pode ser vazio.
function validarTarefa(texto) {
  // Aplica trim para remover espaços em branco nas extremidades.
  const t = texto.trim();

  // Se vazio após o trim, retorna inválido com mensagem.
  if (t === '') {
    return { valido: false, erro: 'O campo da tarefa não pode ficar vazio.' };
  }

  // Se passou nas checagens, é válido.
  return { valido: true, erro: '' };
}

// renderTarefas: limpa a <ul> e recria os <li> com base no array `tarefas`.
// Uso: chamar sempre que o array for modificado (adição, remoção, alteração).
function renderTarefas() {
  // Limpa o conteúdo atual da lista (remove todos os <li> anteriores).
  // Usar innerHTML é simples e suficiente aqui.
  listaTarefas.innerHTML = '';

  // Para cada tarefa no array, cria um <li> e adiciona à <ul>.
  tarefas.forEach(function (tarefaTexto, indice) {
    // Cria o elemento <li> e define seu texto.
    const li = document.createElement('li');
    li.textContent = tarefaTexto;

    // (Opcional) podemos adicionar atributos/data para uso futuro.
    // Ex.: data-indice para identificar o item, caso queira remover depois.
    li.setAttribute('data-indice', indice);

    // Anexa o <li> à lista no DOM.
    listaTarefas.appendChild(li);
  });
}

// Registra o listener de submit no formulário usando addEventListener.
// No evento, usamos preventDefault() e seguimos a lógica pedida.
form.addEventListener('submit', function (event) {
  // Evita o envio padrão do formulário (recarregar a página).
  event.preventDefault();

  // Captura o valor atual do input e aplica trim() conforme pedido.
  const valor = inputTarefa.value.trim();

  // Valida usando a função especificada.
  const resultadoValidacao = validarTarefa(valor);

  if (!resultadoValidacao.valido) {
    // Se inválido, exibe a mensagem de erro no parágrafo apropriado.
    mensagemErro.textContent = resultadoValidacao.erro;
    return; // Não prossegue com a adição da tarefa.
  }

  // Se válido, limpa qualquer mensagem de erro anterior.
  mensagemErro.textContent = '';

  // Adiciona a tarefa ao array de estado (armazenamos o texto já trimado).
  tarefas.push(valor);

  // Limpa o campo de input para melhorar a experiência do usuário.
  inputTarefa.value = '';

  // Re-renderiza a lista no DOM para refletir a nova tarefa.
  renderTarefas();
});

// Opcional: renderiza tarefas iniciais caso o array já tenha conteúdo.
// Isso garante que, se o array for populado antes, a UI reflita isso.
renderTarefas();