const form = document.querySelector("form")
const input = document.querySelector("#item-input")
const list = document.querySelector(".shop-list")
const alert = document.querySelector(".alert-remove")
const closeAlert = document.querySelector("#close-alert")
console.log(closeAlert)

/**
 * Formate o nome para passar como ID
 * @param {String} name Nome a ser formatado 
 * @returns retorna o id formatado
 */
const formatName = (name) => {
  return name.replace(" ", "-").toLocaleLowerCase()
}

const createNewItem = (newItem) => {
  // Elementos do item
  const checkboxWrapper = document.createElement("div")
  const contentList = document.createElement("div")
  const checkbox = document.createElement("input")
  const checkboxImg = document.createElement("div")
  const label = document.createElement("label")
  
  checkboxWrapper.classList.add("checkbox-wrapper")
  contentList.classList.add("content-list")
  checkboxImg.classList.add("checkbox-img")
  
  checkbox.setAttribute("type", "checkbox")
  checkbox.setAttribute("name", "items")
  checkbox.setAttribute("id", `${formatName(newItem)}`)
  label.setAttribute("for", `${formatName(newItem)}`)
  
  label.textContent = newItem
  
  // Elementos do botão
  const span = document.createElement("span")
  const img = document.createElement("img")
  span.classList.add("btn-delete")
  img.setAttribute("src", "assets/icons/delete.svg")
  img.setAttribute("alt", "delete")
  span.append(img)
  
  // Estrutura principal do item
  checkboxWrapper.append(checkbox, checkboxImg, label)
  contentList.append(checkboxWrapper, span)
  list.append(contentList)
}

form.onsubmit = (e) => {
  e.preventDefault()
  
  try {
    createNewItem(input.value)
    
  } catch (error) {

    console.log(error)
    alert("Não foi possivel adicionar sua compra à lista de compras.")
  }

}

list.addEventListener('click', (e) => {
  // Utiliza 'closest' para encontrar o botão de deletar
  // closest é utilizado para encontrar o elemento pai do botão de deletar.
  const deleteBtn = e.target.closest('.btn-delete');

  if (deleteBtn) {
    // Encontra o elemento pai '.content-list' para remover o item inteiro
    deleteBtn.closest('.content-list').remove();
    alert.classList.add("display-block")
  }
});

closeAlert.addEventListener("click", () => {
  alert.classList.remove("display-block")
})
