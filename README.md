# 📝 Lista de Tarefas (To-Do List) - Projeto AV1

Projeto desenvolvido como parte da Avaliação 1 (AV1) para o 2º ano do Ensino Médio Técnico em TI. O objetivo da aplicação é gerenciar tarefas diárias utilizando um CRUD (Create, Read, Update, Delete) em memória.

## 🚀 Funcionalidades

O projeto cumpre todos os requisitos exigidos na avaliação:
* **Create (Criar):** Adição de novas tarefas na lista.
* **Read (Ler):** Exibição imediata das tarefas cadastradas na tela.
* **Update (Editar):** Possibilidade de retornar o texto da tarefa para o input e editá-lo.
* **Delete (Excluir):** Remoção de tarefas da lista com atualização dinâmica.
* **Validação:** O sistema impede a criação de tarefas vazias (utilizando o método `trim()`) e exibe feedback visual de erro no DOM.
* **Responsividade:** Interface adaptada para dispositivos móveis utilizando CSS Flexbox e Media Queries.

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estruturação semântica do projeto.
* **CSS3:** Estilização da interface, animações suaves e design responsivo.
* **JavaScript (Vanilla):** Lógica de programação, manipulação do DOM e escuta de eventos (`addEventListener`), sem o uso de bibliotecas externas.

## 📁 Estrutura do Projeto

O projeto segue a organização de pastas recomendada:
```text
/
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
