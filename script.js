function gerarTicket() {

    const nomeRaw = document.getElementById("input-nome").value.trim();

    //Validação de tamanho do nome
    if (nomeRaw.length < 3) {
        alert("O nome deve ter pelo menos 3 caracteres.");
        return;
    }

    //Separando nomes
    const partesNome = nomeRaw.split(" ");

    if (partesNome.length < 2) {
        alert("Digite nome e sobrenome.");
        return;
    }

    const primeiroNome = partesNome[0];
    const ultimoNome = partesNome[partesNome.length - 1];

    const nomeFormatado = (primeiroNome + " " + ultimoNome).toUpperCase();

    //Urgência dos elementos
    const urgencia = document.getElementById("input-urgencia").value;

    const dataAtual = new Date();
    const dataPrazo = new Date();

    if (urgencia === "alta") {
        dataPrazo.setDate(dataAtual.getDate() + 2);
    }
    if (urgencia === "media") {
        dataPrazo.setDate(dataAtual.getDate() + 7);
    }
    if (urgencia === "baixa") {
        dataPrazo.setDate(dataAtual.getDate() + 10);
    }

    document.getElementById("out-nome").innerText = nomeFormatado;
    document.getElementById("out-data").innerText = dataAtual.toLocaleString("pt-BR");
    document.getElementById("out-prazo").innerText = dataPrazo.toLocaleDateString("pt-BR");

    document.getElementById("ticket-resultado").style.display = "block";
}