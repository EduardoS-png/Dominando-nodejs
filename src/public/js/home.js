const botao = document.getElementById("btnTeste");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", () => {
  mensagem.style.color = "#16a34a";
  mensagem.innerText = "JavaScript funcionando corretamente 🎉";
});
