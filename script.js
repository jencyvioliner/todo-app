function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value.trim();

  if (task === "") {
    alert("Enter task");
    return;
  }

  let tbody = document.getElementById("taskBody");

  let row = createRow(task);
  tbody.appendChild(row);

  input.value = "";

  saveTasks(); // 🔥 save after adding
}


// 🔹 Create row (Task + Edit + Delete)
function createRow(task, isCompleted = false) {
  let row = document.createElement("tr");

  // 🟦 Task column
  let taskCell = document.createElement("td");
  taskCell.innerText = task;

  if (isCompleted) {
    taskCell.classList.add("completed");
  }

  // ✔️ Toggle complete
  taskCell.onclick = function () {
    taskCell.classList.toggle("completed");
    saveTasks();
  };

  // ✏️ Edit column
  let editCell = document.createElement("td");
  let editBtn = document.createElement("button");
  editBtn.innerText = "Edit";

  editBtn.onclick = function () {
    let newTask = prompt("Edit task:", taskCell.innerText);

    if (newTask !== null && newTask.trim() !== "") {
      taskCell.innerText = newTask;
      saveTasks();
    }
  };

  editCell.appendChild(editBtn);

  // ❌ Delete column
  let deleteCell = document.createElement("td");
  let deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";

  deleteBtn.onclick = function () {
    row.remove();
    saveTasks();
  };

  deleteCell.appendChild(deleteBtn);

  // Add all cells
  row.appendChild(taskCell);
  row.appendChild(editCell);
  row.appendChild(deleteCell);

  return row;
}


// 💾 Save tasks to localStorage
function saveTasks() {
  let tasks = [];

  document.querySelectorAll("#taskBody tr").forEach(row => {
    let text = row.children[0].innerText;
    let completed = row.children[0].classList.contains("completed");

    tasks.push({ text, completed });
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}


// 📥 Load tasks when page opens
function loadTasks() {
  let data = localStorage.getItem("tasks");

  if (data) {
    let tasks = JSON.parse(data);

    tasks.forEach(task => {
      let row = createRow(task.text, task.completed);
      document.getElementById("taskBody").appendChild(row);
    });
  }
}
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}
// 🌙 Dark Mode Toggle
function toggleDarkMode() {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("mode", "dark");
  } else {
    localStorage.setItem("mode", "light");
  }
}
window.onload = function () {
  loadTasks(); // load tasks

  let mode = localStorage.getItem("mode");
  if (mode === "dark") {
    document.body.classList.add("dark");
  }
};