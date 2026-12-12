//h1
const Titulo = document.getElementById(Titulo)

//input
const placeholder = document.getElementById(placeholder)

//list
const lista = document.getElementById(Lista)

//form
const EscreverAqui = document.getElementById(EscreverAqui)

const key = "Chave"

let tarefas = JSON.parse(localStorage.getItem(chave)) || [];

function salvarTarefas() {
    localStorage.setItem(chave, JSON.stringify(tarefas));
}

function adcionarTarefa(text) {

    let texto = document.getElementById("placeholder").value.trim();

    let novaTarefa = {
        id: Date.now(),
        texto: text,
        Concluida: false
    };

    tarefas.push(novaTarefa);

    salvarTarefas();

    renderizarTarefas();
}

function alternarTarefa(id) {
    tarefas.forEach(element => {
        if (
            element.id === id
        ) {
            element.Concluida = !element.Concluida
        }
    });

    salvarTarefas();

    renderizarTarefas();
}

function removerTarefa(id) {
    arefas.forEach(element => {
        if (
            element.id === id
        ) {
            tarefas.splice(tarefas.indexOf(element.id), 1);
        }
    });
}

