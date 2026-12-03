const list = document.querySelector("#lijst");
console.log(`De lijst heeft ${list.children.length} children`)

const items = document.querySelectorAll("#lijst li");

items.forEach((item, index) => {
  item.textContent = `${index + 1}. ${item.textContent}`;
});
