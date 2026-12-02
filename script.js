// Menu responsivo para telas pequenas
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('nav-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.textContent = isOpen ? '✕' : '☰';
  });
}

// Exemplo interativo na página de programação
const helloButton = document.querySelector('#hello-button');
if (helloButton) {
  helloButton.addEventListener('click', () => {
    const nameInput = document.querySelector('#student-name');
    const result = document.querySelector('#hello-result');
    const name = nameInput.value.trim();
    result.textContent = name ? `Olá, ${name}! Continue aprendendo e criando. 🚀` : 'Digite seu nome primeiro para testar!';
  });
}

// Lista de tarefas da página de estudos
const addTaskButton = document.querySelector('#add-task');
if (addTaskButton) {
  addTaskButton.addEventListener('click', addStudyTask);
  document.querySelector('#study-task').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') addStudyTask();
  });
}

function addStudyTask() {
  const input = document.querySelector('#study-task');
  const list = document.querySelector('#task-list');
  const taskText = input.value.trim();
  if (!taskText) {
    input.focus();
    return;
  }

  const item = document.createElement('li');
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.setAttribute('aria-label', `Marcar como concluída: ${taskText}`);
  const label = document.createElement('span');
  label.textContent = taskText;
  checkbox.addEventListener('change', () => item.classList.toggle('task-done', checkbox.checked));
  const removeButton = document.createElement('button');
  removeButton.type = 'button';
  removeButton.textContent = '×';
  removeButton.setAttribute('aria-label', `Remover tarefa: ${taskText}`);
  removeButton.addEventListener('click', () => item.remove());

  item.append(checkbox, label, removeButton);
  list.appendChild(item);
  input.value = '';
  input.focus();
}
