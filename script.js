const mainTodoElem = document.querySelector(".todo-lists-elem");
const inputValue = document.getElementById("inputValue");

let localTodoList = []; // keep it outside so it's not reset every time

const addTodoList = (e) => {
  e.preventDefault();

  const todoListValue = inputValue.value.trim();

  if (todoListValue === "") return;

  // prevent duplicates
  if (localTodoList.includes(todoListValue)) {
    alert("Task already exists!");
    inputValue.value = "";
    return;
  }

  localTodoList.push(todoListValue);

  const divElement = document.createElement("div");
  divElement.classList.add("main_todo_div");

  divElement.innerHTML = `
    <li>${todoListValue}</li>
    <button class="deleteBtn">Delete</button>
  `;

  // delete functionality
  divElement.querySelector(".deleteBtn").addEventListener("click", () => {
    divElement.remove();
    localTodoList = localTodoList.filter((item) => item !== todoListValue);
  });

  mainTodoElem.append(divElement);

  inputValue.value = "";
};

document.querySelector("#todoForm").addEventListener("submit", addTodoList);
