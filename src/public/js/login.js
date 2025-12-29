const form = document.getElementById("loginForm");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  if (email && senha) {
    mensagem.style.color = "green";
    mensagem.innerText = "Login enviado com sucesso 🚀";
  } else {
    mensagem.style.color = "red";
    mensagem.innerText = "Preencha todos os campos ❌";
  }
});
