// TODO : 1 - PEGAR O VALOR DO INPUT QUANDO APERTAR O BOTAO DE ENVIAR (OK)
// TODO : 2 - QUANDO PEGAR O VALOR ACRESCENTAR ELE NA LISTA
// TODO : 3 - ACRESCENTAR OS ESTILOS E OS BUTTONS

const input = document.getElementById("buy")
const botaoDeEnviar = document.getElementById("btn")
const lista = document.querySelector("ul")

botaoDeEnviar.addEventListener('click', (e) => {
    e.preventDefault()

    const value = input.value.trim()
    if (value === "") return

    const div = document.createElement("div")
    div.classList.add("itens-list")

    const li = document.createElement("li")
    li.textContent = value

    const divBotoes = document.createElement("div")
    divBotoes.classList.add("buttons")

    const botaoOK = document.createElement("button")
    botaoOK.classList.add("confirm")
    botaoOK.textContent = "OK"

    botaoOK.addEventListener("click", () => {
        li.classList.toggle("concluido")
    })

    const remove = document.createElement("button")
    remove.classList.add("remove")
    remove.textContent = "Delete"

    remove.addEventListener("click", () => {
        div.remove()
    })

    divBotoes.appendChild(botaoOK)
    divBotoes.appendChild(remove)
    div.appendChild(li)
    div.appendChild(divBotoes)
    lista.appendChild(div)

    input.value = ''
})

