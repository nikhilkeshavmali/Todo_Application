const mainTodoElem = document.querySelector(".todo-lists-elem");
const inputValue = document.getElementById("inputValue");

const addTodoList = (e) => {
  e.preventDefault(); // now 'e' exists

  let localTodoList = [];

  const todoListValiue
  const divElement = document.createElement("div");
  divElement.classList.add("main_todo_div");
  divElement.innerHTML = `
    <li>${inputValue.value}</li>
    <button class="deleteBtn">Delete</button>`;
  mainTodoElem.append(divElement);

  inputValue.value = ""; // clear input after adding
};

document.querySelector(".btn").addEventListener("click", (e) => {
  addTodoList(e);
});
