const todoInput = document.getElementById("todo-input");
const addButton = document.getElementById("add-button");
const todoList = document.getElementById("todo-list");
const pagination = document.getElementById("pagination");

const todos = [];
const itemsPerPage = 5;
let currentPage = 1;

addButton.addEventListener("click", () => {
  const todoText = todoInput.value.trim();
  if (todoText === "") {
    showErrorMessage("Please enter a todo item.");
    return;
  }
  todos.unshift({ text: todoText, done: false });
  todoInput.value = "";
  currentPage = 1;
  renderTodoList();
  renderPagination();
});

todoInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addButton.click();
});

function renderTodoList() {
  todoList.innerHTML = "";

  if (todos.length === 0) {
    const empty = document.createElement("li");
    empty.style.cssText = "text-align:center; color:#bbb; font-size:13px; padding:1.5rem 0; list-style:none;";
    empty.textContent = "No tasks yet. Add one above!";
    todoList.appendChild(empty);
    return;
  }

  const mulai = (currentPage - 1) * itemsPerPage;
  const akhir = mulai + itemsPerPage;
  const currentTodos = todos.slice(mulai, akhir);

  currentTodos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.className = "todo-item";

    const taskText = document.createElement("span");
    taskText.className = "todo-text";
    taskText.textContent = todo.text;
    if (todo.done) taskText.classList.add("done");

    taskText.addEventListener("click", () => {
      todos[mulai + index].done = !todos[mulai + index].done;
      renderTodoList();
      renderPagination();
    });

    const editButton = document.createElement("button");
    editButton.className = "edit-button";
    editButton.textContent = "Edit";

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";

    editButton.addEventListener("click", () => {
      editTask(mulai + index, li, taskText, editButton, deleteButton);
    });

    deleteButton.addEventListener("click", () => {
      deleteTask(mulai + index);
    });

    li.appendChild(taskText);
    li.appendChild(editButton);
    li.appendChild(deleteButton);
    todoList.appendChild(li);
  });
}

function renderPagination() {
  pagination.innerHTML = "";

  const totalPages = Math.ceil(todos.length / itemsPerPage);

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;
    btn.className = "pagination-button";
    btn.disabled = i === currentPage;
    btn.addEventListener("click", () => {
      currentPage = i;
      renderTodoList();
      renderPagination();
    });
    pagination.appendChild(btn);
  }
}

function editTask(index, li, taskText, editButton, deleteButton) {
  const input = document.createElement("input");
  input.type = "text";
  input.value = taskText.textContent;
  input.style.cssText = "flex:1; border:0.5px solid #CCC; border-radius:7px; padding:4px 10px; font-family:inherit; font-size:14px; outline:none;";

  const saveBtn = document.createElement("button");
  saveBtn.textContent = "Save";
  saveBtn.className = "edit-button";
  saveBtn.style.cssText = "background:#1a1a1a; color:#fff; border-color:#1a1a1a;";

  const cancelBtn = document.createElement("button");
  cancelBtn.textContent = "Cancel";
  cancelBtn.className = "delete-button";
  cancelBtn.style.cssText = "color:#888; border-color:#DDD;";

  li.replaceChild(input, taskText);
  li.replaceChild(saveBtn, editButton);
  li.replaceChild(cancelBtn, deleteButton);
  input.focus();

  saveBtn.addEventListener("click", () => {
    const newText = input.value.trim();
    if (newText === "") {
      showErrorMessage("Task cannot be empty.");
      return;
    }
    todos[index] = { text: newText, done: todos[index].done };
    renderTodoList();
    renderPagination();
  });

  cancelBtn.addEventListener("click", () => {
    renderTodoList();
    renderPagination();
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") saveBtn.click();
    if (e.key === "Escape") cancelBtn.click();
  });
}

function deleteTask(index) {
  todos.splice(index, 1);
  const maxPage = Math.max(1, Math.ceil(todos.length / itemsPerPage));
  if (currentPage > maxPage) currentPage = maxPage;
  renderTodoList();
  renderPagination();
}

function showErrorMessage(message) {
  const errorMessage = document.getElementById("errorMessage");
  if (!errorMessage) return;
  errorMessage.textContent = message;
  errorMessage.style.display = "block";
  setTimeout(() => {
    errorMessage.style.display = "none";
  }, 3000);
}

renderTodoList();
renderPagination();