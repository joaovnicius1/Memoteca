import ui from "./ui.js"
import api from "./api.js"


const formularioPensamento = document.getElementById("pensamento-form")
document.addEventListener("DOMContentLoaded", () => {
  ui.renderizarPensamentos()

  formularioPensamento.addEventListener("submit", manupularSubmissaoFormulario)
}

)

async function manupularSubmissaoFormulario(event) {
  event.preventDefault();
  const id = document.getElementById("pensamento-id").value
  const conteudo = document.getElementById("pensamento-conteudo").value
  const autoria = document.getElementById("pensamento-autoria").value

  try{
    if (id) {
      await api.editarPensamento({id, conteudo, autoria})
    }else {
    await api.salvarPensamento({conteudo, autoria})
    }
    ui.renderizarPensamentos()
  }
  catch {
    alert("Erro ao salvar pensamento")
  }
  
}

const limparPensamento = document.getElementById("botao-cancelar")

limparPensamento.addEventListener('click', ()=>{
  formularioPensamento.reset()
})