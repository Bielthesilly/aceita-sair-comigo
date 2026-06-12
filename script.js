let comida = "";
let data = "";
let horario = "";

const nao = document.getElementById("nao");

if(nao){

nao.addEventListener("mouseover",()=>{

const largura =
window.innerWidth - 120;

const altura =
window.innerHeight - 80;

nao.style.position="fixed";
nao.style.left =
Math.random()*largura+"px";

nao.style.top =
Math.random()*altura+"px";

});

}

function proximaTela(id){

document
.querySelectorAll("section")
.forEach(sec=>sec.classList.remove("active"));

document
.getElementById(id)
.classList.add("active");

}

function escolherComida(valor){

comida = valor;

proximaTela("tela5");

}

function salvarData(){

data =
document.getElementById("data").value;

if(!data){

alert("Escolha uma data ❤️");

return;

}

proximaTela("tela6");

}

function escolherHorario(valor){

horario = valor;

proximaTela("tela7");

}

function enviarWhatsapp(){

const mensagem = `
Oi ❤️

Aceitei o convite!

🍽️ ${comida}

📅 ${data}

⏰ ${horario}
`;

window.open(
`https://wa.me/5519989349102?text=${encodeURIComponent(mensagem)}`,
"_blank"
);

}