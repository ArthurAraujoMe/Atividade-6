const Titulo = document.getElementById("Titulo");
const placeholder = document.getElementById("placeholder");
const lista = document.getElementById("Lista");
const EscreverAqui = document.getElementById("EscreverAqui");

const chave = "key";

let tarefas = JSON.parse(localStorage.getItem(chave)) || [];

function salvarTarefas() {
    localStorage.setItem(chave, JSON.stringify(tarefas));
}

function adicionarTarefa(texto) {
    let novaTarefa = {
        id: Date.now(),
        texto: texto.trim(),
        concluida: false
    };

    tarefas.push(novaTarefa);

    salvarTarefas();
    renderizarTarefas();
}

function alternarTarefa(id) {
    tarefas = tarefas.map(tarefa => {
        if (tarefa.id === id) {
            return {
                ...tarefa,
                concluida: !tarefa.concluida
            };
        }

        return tarefa;
    });

    salvarTarefas();
    renderizarTarefas();
}

function removerTarefa(id) {
    tarefas = tarefas.filter(tarefa => tarefa.id !== id);

    salvarTarefas();
    renderizarTarefas();
}

function renderizarTarefas() {
    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.innerHTML = "<li>Não há tarefas cadastradas.</li>";
        return;
    }

    tarefas.forEach(tarefa => {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = tarefa.concluida;

        checkbox.addEventListener("change", function() {
            alternarTarefa(tarefa.id);
        });

        const span = document.createElement("span");
        span.textContent = tarefa.texto;

        if (tarefa.concluida) {
            span.classList.add("concluida");
        }

        const botao = document.createElement("button");
        botao.textContent = "Remover";

        botao.addEventListener("click", function() {
            removerTarefa(tarefa.id);
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(botao);
        lista.appendChild(li);
    });
}

EscreverAqui.addEventListener("submit", function(event) {
    event.preventDefault();

    const texto = placeholder.value.trim();

    if (texto === "") {
        placeholder.focus();
        return;
    }

    adicionarTarefa(texto);

    placeholder.value = "";
    placeholder.focus();
});

renderizarTarefas();
