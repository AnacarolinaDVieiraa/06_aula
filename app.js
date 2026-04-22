function limparEndereco() {
  document.getElementById("logradouro").value = "";
  document.getElementById("bairro").value = "";
  document.getElementById("cidade").value = "";
  document.getElementById("uf").value = "";
}

async function buscarCep() {
  const mensagem = document.getElementById("mensagem");
  const cep = document.getElementById("cep").value.trim();

  limparEndereco();
  mensagem.textContent = "";

  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

    if (!resposta.ok) {
      throw new Error("Falha na requisição");
    }

    const dados = await resposta.json();

    if (dados.erro) {
      mensagem.textContent = "CEP não encontrado.";
      return;
    }

    document.getElementById("logradouro").value = dados.logradouro || "";
    document.getElementById("bairro").value = dados.bairro || "";
    document.getElementById("cidade").value = dados.localidade || "";
    document.getElementById("uf").value = dados.uf || "";

    mensagem.textContent = "Endereço carregado com sucesso.";
  } catch {
    mensagem.textContent = "Erro ao consultar a API. Tente novamente.";
  }
}