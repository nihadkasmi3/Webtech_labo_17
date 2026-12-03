let listEl = document.querySelector(`#lijst`);
let newListItem = document.createElement(`li`);
newListItem.textContent = "Nieuw bovenaan";

listEl.insertBefore(newListItem, listEl.firstChild);

let newItem2 = document.createElement("li");
newItem2.textContent = "Nieuw onderaan";

listEl.appendChild(newItem2);
