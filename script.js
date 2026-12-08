let tarefas = [];
let filtro = 'todas';

const input = document.getElementById('input');
const lista = document.getElementById('lista');
const contador = document.getElementById('contador');

function render() {
    const visiveis = tarefas.filter(t =>
        filtro === 'todas' || (filtro === 'pendentes' ? !t.feita : t.feita)
    );

    lista.innerHTML = visiveis.map(t => `
    <li id="item-${t.id}" class="${t.feita ? 'concluida' : ''}">
      <input class="form-check-input mt-0" type="checkbox" ${t.feita ? 'checked' : ''} onchange="alternar(${t.id})">
      <span>${t.texto}</span>
      <button class="btn btn-sm btn-secondary" onclick="editar(${t.id})">Editar</button>
      <button class="btn btn-sm btn-danger" onclick="excluir(${t.id})">Excluir</button>
    </li>
  `).join('');

    const pendentes = tarefas.filter(t => !t.feita).length;
    contador.textContent = `Total: ${tarefas.length} | Pendentes: ${pendentes}`;
}

function add() {
    const texto = input.value.trim();
    if (!texto) return;

    tarefas.push({ id: Date.now(), texto: texto, feita: false });
    input.value = '';
    input.focus();
    render();
}

function alternar(id) {
    const t = tarefas.find(t => t.id === id);
    if (t) {
        t.feita = !t.feita;
        render();
    }
}

function editar(id) {
    const t = tarefas.find(t => t.id === id);
    if (!t) return;

    const novo = prompt('Editar tarefa:', t.texto);
    if (novo && novo.trim()) {
        t.texto = novo.trim();
        render();
    }
}

function excluir(id) {
    const el = document.getElementById(`item-${id}`);
    if (el) {
        el.classList.add('saindo');
        setTimeout(() => {
            tarefas = tarefas.filter(t => t.id !== id);
            render();
        }, 250);
    }
}

function filtrar(tipo) {
    filtro = tipo;
    render();
}

// Permite adicionar pressionando Enter no campo
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        add();
    }
});

function excluirConcluidas() {
    tarefas = tarefas.filter(t => !t.feita);
    render();
}