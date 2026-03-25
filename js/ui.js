import api from "./api.js";

const ui = {
  async renderizarPensamentos() {
    const listaPensamentos = document.getElementById("lista-pensamentos");

    listaPensamentos.innerHTML = "";

    try {
      const pensamentos = await api.buscarPensamentos();
      pensamentos.forEach(ui.adicionarPensamentoNaLista);
    } catch {
      alert("Erro ao renderizar pensamentos");
    }
  },

  adicionarPensamentoNaLista(pensamento) {
    const listaPensamentos = document.getElementById("lista-pensamentos");
    const li = document.createElement("li");
    li.setAttribute("data-id", pensamento.id);
    li.classList.add("li-pensamento");

    const iconeAspas = document.createElement("img");
    iconeAspas.src = "assets/imagens/aspas-azuis.png";
    iconeAspas.alt = "Aspas azuis";
    iconeAspas.classList.add("icone-aspas");

    const pensamentoConteudo = document.createElement("div");
    pensamentoConteudo.textContent = pensamento.conteudo;
    pensamentoConteudo.classList.add("pensamento-conteudo");

    const pensamentoAutoria = document.createElement("div");
    pensamentoAutoria.textContent = pensamento.autoria;
    pensamentoAutoria.classList.add("pensamento-autoria");

    const botaoEditar = document.createElement("button");
    botaoEditar.classList.add("botao-editar")
    botaoEditar.onclick = () => {
      ui.preencherFormulario(pensamento);
    };
    const img = document.createElement("img");
    img.src = "assets/imagens/icone-editar.png";
    img.alt = "Editar";
    botaoEditar.appendChild(img);

    const botaoExcluir = document.createElement("button");
    botaoExcluir.classList.add("botao-excluir")
    botaoExcluir.onclick = async () =>{
      try {
        await api.excluirPensamento(pensamento.id)
        ui.renderizarPensamentos()
      } catch (error) {
        alert("Erro ao excluir pensamento")
      }
    }

    const iconeExcluir = document.createElement("img");
    iconeExcluir.src = "assets/imagens/icone-excluir.png";
    iconeExcluir.alt = "Excluir";
    botaoExcluir.appendChild(iconeExcluir);

    const icone = document.createElement("div");
    icone.classList.add("icones")
    icone.appendChild(botaoEditar);
    icone.appendChild(botaoExcluir);

    li.appendChild(iconeAspas);
    li.appendChild(pensamentoConteudo);
    li.appendChild(pensamentoAutoria);
    li.appendChild(icone);

    listaPensamentos.appendChild(li);
  },

  preencherFormulario(pensamento) {
    document.getElementById("pensamento-id").value = pensamento.id
    document.getElementById("pensamento-conteudo").value = pensamento.conteudo;
    document.getElementById("pensamento-autoria").value = pensamento.autoria;
  },
};

export default ui;
