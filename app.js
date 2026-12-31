const Over = {
  nome: "Over",
  versao: "2.0",

  responder(mensagem) {
    return `Você disse: "${mensagem}" 👹

Ainda estou recebendo meu cérebro de inteligência artificial.`;
  }
};

const formulario = document.getElementById("formulario");
const campoMensagem = document.getElementById("mensagem");
const resposta = document.getElementById("resposta");

formulario.addEventListener("submit", function(event) {
  event.preventDefault();

  const mensagem = campoMensagem.value.trim();

  if (!mensagem) return;

  resposta.textContent = Over.responder(mensagem);
  campoMensagem.value = "";
});