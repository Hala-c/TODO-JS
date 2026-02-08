const taskInput = document.getElementById("taskInput");
const tagInput = document.getElementById("tagInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let tagsSet = new Set();


const taskRegex = /^[a-zA-Z0-9\s]{3,}$/;


function saveToLocalStorage() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function createTaskObject(text, tag) {
  return {
    id: Date.now(),
    text,
    tag
  };
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach(task => {
  
    const { id, text, tag } = task;

    const li = document.createElement("li");
    li.className = "task-item";

    li.innerHTML = `
      <span class="task-text">${text}</span>
      <span class="task-tag">#${tag}</span>
      <button class="delete-btn" onclick="deleteTask(${id})">✖</button>
    `;

    taskList.appendChild(li);
  });
}

function addTask() {
  const taskText = taskInput.value.trim();
  const taskTag = tagInput.value.trim().toLowerCase() || "general";

 
  if (!taskRegex.test(taskText)) {
    alert("Task must be at least 3 characters and contain no symbols.");
    return;
  }

  const newTask = createTaskObject(taskText, taskTag);

  tasks.push(newTask);
  tagsSet.add(taskTag); 

  saveToLocalStorage();
  renderTasks();

  taskInput.value = "";
  tagInput.value = "";
}

function deleteTask(taskId) {
  tasks = tasks.filter(task => task.id !== taskId);

  saveToLocalStorage();
  renderTasks();
}


addTaskBtn.addEventListener("click", addTask);


taskInput.addEventListener("keypress", e => {
  if (e.key === "Enter") addTask();
});


renderTasks();
