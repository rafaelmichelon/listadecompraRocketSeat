const input = document.getElementById("newItem")
const lista = document.getElementById("list")
const botao = document.querySelector(".btn-add")

//Adicionar o item na lista
function adicionarItem(texto){
    // se não vier texto como parâmetro, pega do input
  if (!texto) {
    texto = input.value.trim()
  }

    if(texto === "") return

    const li = document.createElement('li')
    li.classList.add('list-item')
    li.innerHTML = `
        <label class="checkbox-wrap">
            <input type="checkbox">
            <span class="check-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                </svg>
            </span>
        </label>
  
        <span class="item-label">${texto}</span>
        <button class="btn-delete">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6l-1 14H6L5 6"/>
                <path d="M10 11v6M14 11v6"/>
                <path d="M9 6V4h6v2"/>
            </svg>
        </button>
    `
    lista.appendChild(li)
    input.value = ''
    atualizarContador()

}

    //Inserir Itens iniciais
    const itensIniciais = ['Pão de Forma', 'Café Preto', 'Suco de laranja', 'Bolacha']

    itensIniciais.forEach(function(item) {
    adicionarItem(item)
    atualizarContador()
})

//Ao clicar no botão, adiciona o item na lista e chama a função adicionar
botao.addEventListener('click', adicionarItem)

//Evento de remover o item na lista, porém precisa usar a delegação de eventos, 
// já que pode não existir o botão X
lista.addEventListener('click', function(event) {
  if (event.target.closest('.btn-delete')) {
    const li = event.target.closest('.list-item')
    const nomeItem = li.querySelector('.item-label').textContent
    lista.removeChild(li)
    mostrarToast(`${nomeItem} foi removido da lista`, 'error')
    atualizarContador()
  }

  //Evento para riscar o item selecionado
  if (event.target.closest('.checkbox-wrap')) {
  const li = event.target.closest('.list-item')
  li.classList.toggle('done')
  verificarConclusao()
  atualizarContador()
}
})

//Adicionar o item caso o usuário clique o enter no teclado
input.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    adicionarItem()
  }
})

//Alerta quando é exluido o item
function mostrarToast(mensagem, tipo) {
  const container = document.getElementById('toastContainer')
  const id = 'toast-' + Date.now()

  const icones = {
    error: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="8" x2="12" y2="12"/>
      <line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>`,
    success: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>`
  }

  const toast = document.createElement('div')
  toast.classList.add('toast', tipo)
  toast.id = id
  toast.innerHTML = `
        <span class="toast-icon">${icones[tipo]}</span>
        <span>${mensagem}</span>
        <button class="toast-close" onclick="document.getElementById('${id}').remove()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
        </button>
  `

  container.appendChild(toast)

  setTimeout(function() {
    toast.classList.add('hiding')
    setTimeout(function() { toast.remove() }, 250)
  }, 3000)
}

//Alerta de quando todos os itens foram marcados como concluído
function verificarConclusao() {
  const todos = document.querySelectorAll('.list-item')
  const concluidos = document.querySelectorAll('.list-item.done')

  if (todos.length > 0 && todos.length === concluidos.length) {
    mostrarToast('Todos os itens foram concluídos! 🎉', 'success')
  }
}

//Função para contar quantos itens falta para concluir a compra
function atualizarContador() {
  const todos = document.querySelectorAll('.list-item')
  const concluidos = document.querySelectorAll('.list-item.done')
  const pendentes = todos.length - concluidos.length
  const contador = document.getElementById('contador')

  if (todos.length === 0) {
    contador.textContent = ''
  } else {
    contador.textContent = `${pendentes} de ${todos.length} itens pendentes`
  }
}