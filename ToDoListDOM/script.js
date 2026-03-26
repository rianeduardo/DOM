// Lógica de funcionamento da lista de tarefas: (Criar tarefa e salvar na <ul> vazia)

// Declarando botão, lista e o input
let btnEnviar = document.getElementById('btnEnviar')
let lista = document.getElementById('lista')
let input = document.getElementById('tarefa')

// Criando ouvinte pra tarefa
btnEnviar.addEventListener('click', () => {
    criarTarefa()
})

// Criando a função de tarefa
function criarTarefa () {
    let text = input.value.trim()

    if (text == "") { // -> Checando se a descrição enviada não ta vazia
        console.log("Sua descrição está vazia!");
        return;
    }

    let li = document.createElement("li") // -> Cria um li (list item)
    li.innerHTML = text + '<button onclick="removerTarefa(this)" class="btnDeletar">' // -> Seta o seu valor como o nosso texto + um botão de deletar
    
    lista.appendChild(li) // -> Coloca no vetor, que no caso é nossa lista (ul)
    input.value = "" // -> Limpa o input
    let btnDeletar = document.getElementsByClassName("btnDeletar") // -> Pega o botão de deletar, pra gente colocar um x nele
    for (let i = 0; i < btnDeletar.length; i++) {
        btnDeletar[i].innerText = "X"
    }
}

// Deletar tarefa
function removerTarefa(btnDeletar) {
    let li = btnDeletar.parentElement // -> Pega o pai do botão, no caso o nosso li que vai ser deletado
    lista.removeChild(li) // -> Remove da lista (ul)
    alert("Tarefa deletada com sucesso!") // -> Alerta de tarefa deletada
}