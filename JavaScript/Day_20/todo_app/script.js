const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const clearAllBtn = document.getElementById("clearAll");
const list = document.getElementById("todoList");
const taskCount = document.getElementById("taskCount");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

displayTodos();

form.addEventListener("submit", addTodo);
clearAllBtn.addEventListener("click", clearAll);

function addTodo(event) {
  event.preventDefault();

  const task = input.value.trim();

  if (task === "") {
    alert("Please enter a task");
    return;
  }

  todos.push({
    text: task,
    completed: false
  });

  saveTodos();
  displayTodos();

  input.value = "";
}

function displayTodos() {
  list.innerHTML = "";

  todos.forEach(function (todo, index) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = todo.text;

    if (todo.completed) {
      span.style.textDecoration = "line-through";
      span.style.color = "gray";
    }

    span.addEventListener("click", function () {
      toggleComplete(index);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete");

    deleteBtn.addEventListener("click", function () {
      deleteTodo(index);
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);

    list.appendChild(li);
  });

  updateCounter();
}

function toggleComplete(index) {
  todos[index].completed = !todos[index].completed;

  saveTodos();
  displayTodos();
}

function deleteTodo(index) {
  todos.splice(index, 1);

  saveTodos();
  displayTodos();
}

function clearAll() {
  const check = confirm("Delete all tasks?");

  if (!check) {
    return;
  }

  todos = [];

  saveTodos();
  displayTodos();
}

function updateCounter() {
  taskCount.textContent = `Total Tasks: ${todos.length}`;
}

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}