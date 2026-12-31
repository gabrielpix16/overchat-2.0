const Over = {
  nome: "Over",
  versao: "2.0",

  responder(mensagem) {
    return `Recebi sua mensagem: "${mensagem}" 👹

Ainda estou recebendo meu cérebro de inteligência artificial.`;
  }
};

const formulario = document.getElementById("formulario");
const campoMensagem = document.getElementById("mensagem");
const mensagens = document.getElementById("mensagens");

function mostrarMensagem(remetente, conteudo) {
  const elemento = document.createElement("p");

  elemento.textContent = `${remetente}: ${conteudo}`;
  mensagens.appendChild(elemento);

  mensagens.scrollTop = mensagens.scrollHeight;
}

async function iniciarOver() {
  try {
    await OverMemory.iniciar();

    const historico = await OverMemory.buscarHistorico();

    mensagens.innerHTML = "";

    if (historico.length === 0) {
      mostrarMensagem(
        "Over",
        "Olá! Voltei! Vamos conversar? 😈"
      );
    } else {
      historico.forEach(item => {
        mostrarMensagem(
          item.role === "user" ? "Você" : "Over",
          item.content
        );
      });
    }

    formulario.addEventListener("submit", async event => {
      event.preventDefault();

      const mensagem = campoMensagem.value.trim();

      if (!mensagem) return;

      campoMensagem.value = "";

      mostrarMensagem("Você", mensagem);

      await OverMemory.salvarMensagem("user", mensagem);

      const resposta = Over.responder(mensagem);

      mostrarMensagem("Over", resposta);

      await OverMemory.salvarMensagem("assistant", resposta);
    });

  } catch (erro) {
    console.error("Erro ao iniciar a memória:", erro);
    mostrarMensagem(
      "Sistema",
      "Não consegui carregar minha memória."
    );
  }
}

iniciarOver();