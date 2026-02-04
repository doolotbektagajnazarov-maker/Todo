const body = document.querySelector("body");
const darkMode = document.querySelector(".btnMode");
const todo = document.querySelector(".todo");
const h1 = document.querySelector("h1");
const input = document.querySelector("input");
const btnAdd = document.querySelector(".btnAdd");
const list = document.querySelector(".list");

let isbtnMode = true;

darkMode.addEventListener("click", () => {
  isbtnMode ? (isbtnMode = false) : (isbtnMode = true);
  console.log(isbtnMode);

  if (isbtnMode) {
    body.style.background = "cadetblue";
    todo.style.background = "#c0ed2de3";
    
  } else {
    body.style.background = "#c0ed2de3"
    todo.style.background = "cadetblue";
  }
});
let data = [];

btnAdd.addEventListener("click", () => {
  
  data.push(input.value.trim()[0].toUpperCase()
  + input.value.trim().slice(1).toLowerCase());


  input.value = "";

  getData();
  console.log(data);
  
});
function getData() {
  list.innerHTML = "";  

  data.forEach((el, idx) => {
    const card = document.createElement("div");
    const h2 = document.createElement("h2");
    const del = document.createElement("button");

    card.classList.add("card");
    del.classList.add("del");
    del.textContent = "delete";
    h2.textContent = el;

    del.addEventListener("click", () => {
      delData(idx);
    });

    card.append(h2);
    card.append(del);
    list.append(card);
  });
};
function delData(idx) {
  data.splice(idx, 1);
  getData();
};
