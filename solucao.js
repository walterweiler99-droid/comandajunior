let contador = 0;

document.addEventListener("DOMContentLoaded", function () {
    document
        .getElementById("btnAddParticipante")
        .addEventListener("click", adicionarParticipante);

    document
        .getElementById("btnCalcular")
        .addEventListener("click", calcularDivisao);

    adicionarParticipante(); // adiciona 1 por padrão
});

function adicionarParticipante() {
    contador++;

    const template = document
        .getElementById("templateParticipante")
        .content.cloneNode(true);

    template.querySelector(".participante-nome").textContent =
        "Pessoa " + contador;

    document
        .getElementById("participantesList")
        .appendChild(template);
}

function removerParticipante(botao) {
    botao.parentElement.remove();
}

function calcularDivisao() {
    const participantes =
        document.querySelectorAll(".participante");

    const valorTotal =
        parseFloat(document.getElementById("valorTotal").value) || 0;

    const quantidade = participantes.length;

    if (quantidade === 0) {
        document.getElementById("resultado").innerHTML =
            "Adicione pelo menos um participante.";
        return;
    }

    const valorPorPessoa = valorTotal / quantidade;

    document.getElementById("resultado").innerHTML =
        "Cada pessoa deve pagar: R$ " + valorPorPessoa.toFixed(2);
}