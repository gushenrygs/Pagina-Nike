async function carregarTenis(tenis) {
  try {
    const detalhes = document.getElementById("detalhes");
    detalhes.innerHTML = "Carregando as descrições do calçado...";

    await new Promise(resolve => setTimeout(resolve, 2000));

    let mensagens = {
      "Preto (Tênis)": "Confortável e resistente, ideal para usar em qualquer ocasião com muito estilo.",
      "Verde (Casual)": "Um tênis estiloso e versátil, perfeito para o dia a dia e combinações casuais.",
      "Azul (Corrida)": "Leve e respirável, projetado para oferecer desempenho e conforto nas corridas.",
    };

    detalhes.innerHTML = `<p>${mensagens[tenis]}</p>`;  // Atualiza com a descrição

  } catch (erro) {
    document.getElementById("detalhes").innerHTML = "Erro: " + erro.message;
    console.error("Erro capturado:", erro);
  }
}
