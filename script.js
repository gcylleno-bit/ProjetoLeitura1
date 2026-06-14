// ===============================
// CHAT LUA NOVA
// ===============================

const chatBtn = document.getElementById("chatBtn");

const chatBox = document.getElementById("chatBox");

chatBtn.addEventListener("click", () => {

if(chatBox.style.display === "flex"){

chatBox.style.display = "none";

}else{

chatBox.style.display = "flex";

}

});



// ===============================
// DARK MODE
// ===============================

const temaBtn = document.getElementById("temaBtn");

temaBtn.addEventListener("click", () => {

document.body.classList.toggle("dark-mode");

if(document.body.classList.contains("dark-mode")){

temaBtn.innerHTML = "☀️";

}else{

temaBtn.innerHTML = "🌙";

}

});



// ===============================
// ELEMENTOS CHAT
// ===============================

const enviarBtn = document.getElementById("enviar");

const input = document.getElementById("mensagem");

const mensagens = document.getElementById("mensagens");



// ===============================
// RESPOSTAS
// ===============================

function responder(msg){

msg = msg.toLowerCase();



// LIVROS

if(msg.includes("livro")){

return `

📚 Recomendações:

<br><br>

Harry Potter,
Percy Jackson,
Dom Casmurro,
Nárnia,
Jogos Vorazes,
A Biblioteca da Meia-Noite.

`;

}



// MÚSICAS

else if(msg.includes("música") || msg.includes("musica")){

return `

🎵 Recomendações:

<br><br>

Taylor Swift,
Olivia Rodrigo,
Dua Lipa,
BTS,
BLACKPINK,
Linkin Park,
Queen.

`;

}



// ESTUDO

else if(msg.includes("estudo")){

return `

🧠 Dicas:

<br><br>

✅ Faça pausas
✅ Leia diariamente
✅ Use resumos
✅ Organize horários

`;

}



// LEITURA

else if(msg.includes("leitura")){

return `

📖 Benefícios:

<br><br>

✅ melhora memória
✅ criatividade
✅ concentração
✅ interpretação

`;

}



// MATEMÁTICA

else if(msg.includes("matemática") || msg.includes("matematica")){

return `

📊 Fórmulas úteis:

<br><br>

➗ Média:
soma ÷ quantidade

<br><br>

📈 Porcentagem:
(valor × porcentagem) ÷ 100

`;

}



// OI

else if(msg.includes("oi") || msg.includes("olá")){

return `

🌙 Oiiiii 💚

<br><br>

Eu sou a Lua Nova.

`;

}



// PADRÃO

else{

return `

🌟 Ainda estou aprendendo.

<br><br>

Pergunte sobre:

📚 livros  
🎵 músicas  
📖 leitura  
🧠 estudos  
📊 matemática

`;

}

}



// ===============================
// ENVIAR
// ===============================

function enviarMensagem(){

const texto = input.value.trim();

if(texto === "") return;



mensagens.innerHTML += `

<div class="user-msg">

${texto}

</div>

`;



input.value = "";



setTimeout(() => {

mensagens.innerHTML += `

<div class="bot-msg">

${responder(texto)}

</div>

`;



mensagens.scrollTop = mensagens.scrollHeight;

},700);

}



// BOTÃO

enviarBtn.addEventListener("click", enviarMensagem);



// ENTER

input.addEventListener("keypress", function(e){

if(e.key === "Enter"){

enviarMensagem();

}

});