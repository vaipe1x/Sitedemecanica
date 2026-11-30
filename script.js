document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("formulario");
  if (!formulario) return;

  const dataInput = document.getElementById("data");
  const hoje = new Date();
  const dataLocal = new Date(hoje.getTime() - hoje.getTimezoneOffset() * 60000)
    .toISOString().split("T")[0];
  dataInput.min = dataLocal;

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    // Validação nativa do HTML5 e uma validação complementar em JavaScript.
    if (!formulario.checkValidity()) {
      formulario.reportValidity();
      return;
    }

    const nome = document.getElementById("nome").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const email = document.getElementById("email").value.trim();
    const veiculo = document.getElementById("veiculo").value.trim();

    if (nome.length < 3 || telefone.length < 8 || !email.includes("@") || veiculo.length < 2) {
      alert("Confira os campos: preencha nome, telefone, e-mail e veículo corretamente.");
      return;
    }

    // Protótipo acadêmico: os dados não são enviados a um servidor ou banco de dados.
    document.getElementById("mensagem-status").textContent =
      "Solicitação registrada neste protótipo. Mensagem enviada!";
    alert("Mensagem enviada! Obrigado por entrar em contato com a Bololo Mecânica.");
    formulario.reset();
    dataInput.min = dataLocal;
  });
});
