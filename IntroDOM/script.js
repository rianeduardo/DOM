//getElementById
let titulo = document.getElementById("titulo");
console.log(titulo);
titulo.innerText = "Outro Título para o Site";

//getElementByTagName
let paragrafo = document.getElementsByTagName("p"); 
paragrafo[0].innerText = "Exemplo de Parágrafo Mofificado por DOM"; 
paragrafo[1].style.color = "red";

//getElementByClassName
let descricao = document.getElementsByClassName("descricao");
for (let i = 0; i < descricao.length; i++) {
  descricao[i].style.color = "blue";
}

//querySelector
let p = document.querySelector("p");
p.style.fontWeight = "bold";

//querySelectorAll
let descricaoAll = document.querySelectorAll(".descricao");
descricaoAll.forEach((e) => (e.style.fontWeight = "bold"));

//chamar pelo nome da função
function MudarCorFundo() {
  let body = document.querySelector("body");
  body.style.backgroundColor = "green";
}

document.getElementById("btnColor").addEventListener("click", OutraCor);

function OutraCor() {
  let body = document.querySelector("body");
  body.style.backgroundColor = "blue";
}

let caixas = document.getElementsByClassName("caixas")
let corCaixas = document.getElementById("corCaixas")

corCaixas.addEventListener('click', () => {
    caixas.style.backgroundColor = "blue"
})
