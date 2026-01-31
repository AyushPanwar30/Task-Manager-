const API_URL = "http://127.0.0.1:5000/tasks";

const form = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const filter = document.getElementById("filter");

// -------------------- CREATE TASK --------------------
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const task = {
    title: title.value,
    description: description.value,
    status: status.value
  };

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task)
  });

  form.reset();
  loadTasks();
});

// -------------------- LOAD TASKS (READ) --------------------
async function loadTasks() {
  taskList.innerHTML = "";

  const res = await fetch(API_URL);
  let tasks = await res.json();

  // Filter logic (BONUS)
  const selectedFilter = filter ? filter.value : "All";
  if (selectedFilter !== "All") {
    tasks = tasks.filter(task => task.status === selectedFilter);
  }

  if (tasks.length === 0) {
    taskList.innerHTML = "<p>No tasks found</p>";
    return;
  }

  tasks.forEach(task => {
    const li = document.createElement("li");

    const statusColor =
      task.status === "Completed" ? "#4CAF50" : "#ff9800";

    li.innerHTML = `
      <strong>${task.title}</strong>
      <span style="color:${statusColor}"> (${task.status})</span><br/>
      ${task.description || ""}<br/>

      <button onclick="editTask(
        '${task._id}',
        '${task.title}',
        '${task.description}',
        '${task.status}'
      )">Edit</button>

      <button onclick="deleteTask('${task._id}')">Delete</button>
    `;

    taskList.appendChild(li);
  });
}

// -------------------- UPDATE TASK --------------------
async function editTask(id, title, description, status) {
  const newTitle = prompt("Update task title:", title);
  if (!newTitle) return;

  const newDescription = prompt(
    "Update task description:",
    description
  );

  const newStatus = prompt(
    "Update status (Pending / Completed):",
    status
  );

  if (!newStatus) return;

  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: newTitle,
      description: newDescription,
      status: newStatus
    })
  });

  loadTasks();
}

// -------------------- DELETE TASK --------------------
async function deleteTask(id) {
  const confirmDelete = confirm("Are you sure you want to delete this task?");
  if (!confirmDelete) return;

  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  loadTasks();
}

// Initial load
loadTasks();
