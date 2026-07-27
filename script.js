// ===============================
// ARGENTINA - Projeto JavaScript
// ===============================

const argentina = {
    nome: "Argentina",
    capital: "Buenos Aires",
    populacao: "≈ 47 milhões",
    idioma: "Espanhol",
    moeda: "Peso Argentino",
    continente: "América do Sul",
    curiosidades: [
        "⚽ A Argentina venceu a Copa do Mundo em 1978, 1986 e 2022.",
        "🏔️ O Aconcágua é a montanha mais alta das Américas.",
        "🧉 O chimarrão (mate) é uma das bebidas mais populares.",
        "💃 O tango nasceu na região de Buenos Aires.",
        "🐧 A Patagônia abriga colônias de pinguins."
    ]
};

let indice = 0;

function mostrarInformacoes() {
    document.getElementById("titulo").textContent = argentina.nome;

    document.getElementById("info").innerHTML = `
        <p><strong>🏙️ Capital:</strong> ${argentina.capital}</p>
        <p><strong>🌎 Continente:</strong> ${argentina.continente}</p>
        <p><strong>👥 População:</strong> ${argentina.populacao}</p>
        <p><strong>🗣️ Idioma:</strong> ${argentina.idioma}</p>
        <p><strong>💰 Moeda:</strong> ${argentina.moeda}</p>
    `;
}

function proximaCuriosidade() {
    document.getElementById("curiosidade").textContent =
        argentina.curiosidades[indice];

    indice++;

    if (indice >= argentina.curiosidades.length) {
        indice = 0;
    }
}

function verificarResposta() {
    const resposta = document.getElementById("quiz").value.toLowerCase();
    const resultado = document.getElementById("resultado");

    if (
        resposta === "buenos aires" ||
        resposta === "buenosaires"
    ) {
        resultado.innerHTML =
            "<span style='color:green'>✅ Correto! A capital é Buenos Aires.</span>";
    } else {
        resultado.innerHTML =
            "<span style='color:red'>❌ Resposta incorreta. Tente novamente!</span>";
    }
}

window.onload = () => {
    mostrarInformacoes();
    proximaCuriosidade();

    setInterval(proximaCuriosidade, 4000);
};