// Get elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage when page loads
window.addEventListener("load", loadTasks);

// Add new task
addBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  addTask(taskText);
  saveTasks();
  taskInput.value = "";
});

// Function to create a task element
function addTask(text, completed = false) {
  const li = document.createElement("li");

  // Create span for text (so we can edit easily)
  const span = document.createElement("span");
  span.textContent = text;

  if (completed) li.classList.add("completed");

  // Mark as completed on click (only on text)
  span.addEventListener("click", () => {
    li.classList.toggle("completed");
    saveTasks();
  });

  // ✏️ Edit button
  const editBtn = document.createElement("button");
  editBtn.textContent = "✏️";
  editBtn.style.marginLeft = "10px";
  editBtn.addEventListener("click", () => {
    const newText = prompt("Edit your task:", span.textContent);
    if (newText !== null && newText.trim() !== "") {
      span.textContent = newText.trim();
      saveTasks();
    }
  });

  // ❌ Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";
  deleteBtn.style.marginLeft = "5px";
  deleteBtn.addEventListener("click", () => {
    li.remove();
    saveTasks();
  });

  // Add everything
  li.appendChild(span);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);
}

// Save all tasks to localStorage
function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => {
    tasks.push({
      text: li.querySelector("span").textContent,
      completed: li.classList.contains("completed")
    });
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
  const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  storedTasks.forEach(task => addTask(task.text, task.completed));
}
