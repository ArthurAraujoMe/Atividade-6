document.getElementById(Titulo)

document.getElementById(placeholder)

document.getElementById(Lista)

const key = "Chave"

let tarefas = JSON.parse(localStorage.getItem(chave)) || [];

function salvarTarefas() {
    localStorage.setItem(chave, JSON.stringify(tarefas));
}

function adcionarTarefa(text) {

    let texto = document.getElementById("placeholder").value.trim();

    let novaTarefa = {
        id: Date.now(),
        texto: texto,
        Concluida: false
    };

    tarefas.push(novaTarefa);

    salvarTarefas();

    renderizarTarefas();
}

function alternarTarefa(id) {
    
}