let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

// Add task
function addTask() {
  const input = document.getElementById("taskInput");

  if (input.value.trim() === "") return;

  tasks.push({
    text: input.value,
    completed: false
  });

  input.value = "";
  saveTasks();
}

// Render tasks
function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  let filteredTasks = tasks.filter(task => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  filteredTasks.forEach((task) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.innerText = task.text;

    if (task.completed) span.classList.add("completed");

    span.onclick = () => {
      task.completed = !task.completed;
      saveTasks();
    };

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.innerText = "✏️";

    editBtn.onclick = (e) => {
      e.stopPropagation();
      const newText = prompt("Edit task:", task.text);
      if (newText !== null) {
        task.text = newText;
        saveTasks();
      }
    };

    // Delete button with animation
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "🗑️";

    deleteBtn.onclick = (e) => {
      e.stopPropagation();
      li.classList.add("fade-out");

      setTimeout(() => {
        tasks = tasks.filter(t => t !== task);
        saveTasks();
      }, 300);
    };

    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    list.appendChild(li);
  });

  updateCount();
}

// Save tasks
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// Clear all
function clearAll() {
  tasks = [];
  saveTasks();
}

// Filter
function setFilter(type) {
  filter = type;
  renderTasks();
}

// Counter
function updateCount() {
  const count = tasks.filter(t => !t.completed).length;
  document.getElementById("taskCount").innerText =
    `Pending Tasks: ${count}`;
}

// Dark mode
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

// Theme switcher
function changeTheme(color) {
  const root = document.documentElement;

  if (color === "green") {
    root.style.setProperty("--primary", "#2ecc71");
  } else if (color === "orange") {
    root.style.setProperty("--primary", "#e67e22");
  } else {
    root.style.setProperty("--primary", "#667eea");
  }
}

// Enter key support
document.getElementById("taskInput").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    addTask();
  }
});

// Initial render
renderTasks();