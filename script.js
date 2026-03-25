const taskInput = document.getElementById("taskInput");
const tagInput = document.getElementById("tagInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");


// let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let tagsSet = new Set();


const taskRegex = /^[a-zA-Z0-9\s]{3,}$/;
async function fetchTasks() {
  const res = await fetch("http://localhost:3000/tasks");
  const data = await res.json();

  renderTasks(data);
}

// function saveToLocalStorage() {
//   localStorage.setItem("tasks", JSON.stringify(tasks));
// }

function createTaskObject(text, tag) {
  return {
    id: Date.now(),
    text,
    tag
  };
}

function renderTasks(tasks) {
  taskList.innerHTML = "";

  tasks.forEach(task => {
    const { id, text, tag } = task;

    const li = document.createElement("li");

    li.innerHTML = `
      <span>${text}</span>
      <span>#${tag}</span>
      <button onclick="deleteTask(${id})">✖</button>
    `;

    taskList.appendChild(li);
  });
}
async function addTask() {
  const taskText = taskInput.value.trim();
  const taskTag = tagInput.value.trim() || "general";

  if (!taskRegex.test(taskText)) {
    alert("Invalid input");
    return;
  }

  await fetch("http://localhost:3000/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      text: taskText,
      tag: taskTag
    })
  });

  fetchTasks();

  taskInput.value = "";
  tagInput.value = "";
}


addTaskBtn.addEventListener("click", addTask);


taskInput.addEventListener("keypress", e => {
  if (e.key === "Enter") addTask();
});



async function deleteTask(id) {
  await fetch(`http://localhost:3000/tasks/${id}`, {
    method: "DELETE"
  });

  fetchTasks();
}

 fetchTasks();