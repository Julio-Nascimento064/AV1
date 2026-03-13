// Array que mantém o estado das tarefas.
// Cada entrada é uma string com o texto da tarefa.
const tarefas = [];

// Variável global que guarda o índice da tarefa que está sendo editada.
// Quando não estivermos editando nada, permanece `null`.
let editandoIndex = null;

// Seleciona elementos do DOM necessários usando apenas querySelector.
// Não usamos atributos onclick no HTML; usamos addEventListener abaixo.
const form = document.querySelector('#formTarefa');
const inputTarefa = document.querySelector('#inputTarefa');
const mensagemErro = document.querySelector('#mensagemErro');
const listaTarefas = document.querySelector('#listaTarefas');
// Seleciona também o botão de submit para poder alterar seu texto (Adicionar <-> Salvar).
const botaoSubmit = form.querySelector('button[type="submit"]');

// validarTarefa: verifica se o texto é válido segun    do as regras.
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
    // Criamos um span para o texto para manter os botões separados visualmente.
    const span = document.createElement('span');
    span.textContent = tarefaTexto;

    // Anexa o texto ao li antes dos botões.
    li.appendChild(span);

    // Atribui atributo para facilitar identificação (útil para depuração).
    li.setAttribute('data-indice', indice);

    // --- Botão Editar ---
    const botaoEditar = document.createElement('button');
    botaoEditar.type = 'button';
    botaoEditar.textContent = 'Editar';
    // Ao clicar em editar: coloca o texto no input, dá foco e marca o índice em edição.
    botaoEditar.addEventListener('click', function () {
      inputTarefa.value = tarefaTexto; // joga o texto de volta no input
      inputTarefa.focus(); // foca o input para facilitar edição
      editandoIndex = indice; // guarda qual índice está sendo editado
      botaoSubmit.textContent = 'Salvar'; // opcional: muda o texto do submit
    });

    // --- Botão Excluir ---
    const botaoExcluir = document.createElement('button');
    botaoExcluir.type = 'button';
    botaoExcluir.textContent = 'Excluir';
    // Ao clicar em excluir: remove do array e re-renderiza.
    botaoExcluir.addEventListener('click', function () {
      // Remove item do array pelo índice atual.
      tarefas.splice(indice, 1);

      // Se estivamos editando esse mesmo item, resetamos o modo de edição.
      if (editandoIndex !== null) {
        if (editandoIndex === indice) {
          editandoIndex = null;
          botaoSubmit.textContent = 'Adicionar';
          inputTarefa.value = '';
          mensagemErro.textContent = '';
        } else if (editandoIndex > indice) {
          // Ajusta o índice de edição se o item removido estava antes do item em edição.
          editandoIndex -= 1;
        }
      }

      // Re-renderiza para atualizar a lista no DOM.
      renderTarefas();
    });

    // Anexa os botões ao li (após o texto).
    li.appendChild(botaoEditar);
    li.appendChild(botaoExcluir);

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
  // Se estivermos em modo de edição (editandoIndex !== null), atualiza o item.
  if (editandoIndex !== null) {
    tarefas[editandoIndex] = valor; // substitui o texto no índice em edição
    editandoIndex = null; // sai do modo de edição
    botaoSubmit.textContent = 'Adicionar'; // restaura o texto do botão
  } else {
    // Caso não esteja editando, adiciona uma nova tarefa.
    tarefas.push(valor);
  }

  // Limpa o campo de input para melhorar a experiência do usuário.
  inputTarefa.value = '';

  // Re-renderiza a lista no DOM para refletir a nova tarefa ou alteração.
  renderTarefas();
});

// Opcional: renderiza tarefas iniciais caso o array já tenha conteúdo.
// Isso garante que, se o array for populado antes, a UI reflita isso.
renderTarefas();