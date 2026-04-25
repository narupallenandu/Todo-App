const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const deletedList = document.getElementById("deleted-list");
const count = document.getElementById("task-count");

let filter = "all";

input.addEventListener("keypress", function(e) {
  if (e.key === "Enter") addTodo();
});

function getTime() {
  const now = new Date();
  return now.toLocaleString();
}

function addTodo() {
  const task = input.value.trim();
  if (!task) return;

  const time = getTime();

  const li = document.createElement("li");

  li.innerHTML = `
    <div class="task-left">
      <div class="checkbox" onclick="toggleComplete(this)"></div>
      <div>
        <span ondblclick="editTask(this)">${task}</span>
        <small>${time}</small>
      </div>
    </div>
    <button class="delete-btn" onclick="deleteTodo(this)">✖</button>
  `;

  list.appendChild(li);
  input.value = "";

  updateCount();
  applyFilter();
}

function toggleComplete(el) {
  el.parentElement.parentElement.classList.toggle("completed");
  updateCount();
  applyFilter();
}

function deleteTodo(btn) {
  const li = btn.parentElement;

  const clone = li.cloneNode(true);

  // remove delete button inside deleted section
  const deleteBtn = clone.querySelector(".delete-btn");
  if (deleteBtn) deleteBtn.remove();

  deletedList.appendChild(clone);

  li.remove();

  updateCount();
}

function editTask(span) {
  const newText = prompt("Edit task:", span.innerText);
  if (newText && newText.trim() !== "") {
    span.innerText = newText;
  }
}

function filterTodos(type) {
  filter = type;
  applyFilter();
}

function applyFilter() {
  const items = document.querySelectorAll("#todo-list li");

  items.forEach(item => {
    if (filter === "all") {
      item.style.display = "flex";
    } else if (filter === "active") {
      item.style.display = item.classList.contains("completed") ? "none" : "flex";
    } else {
      item.style.display = item.classList.contains("completed") ? "flex" : "none";
    }
  });
}

function updateCount() {
  const total = document.querySelectorAll("#todo-list li").length;
  const completed = document.querySelectorAll("#todo-list .completed").length;
  count.innerText = `${completed}/${total} completed`;
}