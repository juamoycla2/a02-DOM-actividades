const tasks = ["Leer el enunciado", "Hacer la práctica", "Repasar apuntes"];

const taskInput = document.getElementById("taskInput");
const pushButton = document.getElementById("pushButton");
const unshiftButton = document.getElementById("unshiftButton");
const popButton = document.getElementById("popButton");
const shiftButton = document.getElementById("shiftButton");
const message = document.getElementById("message");
const taskCount = document.getElementById("taskCount");
const taskList = document.getElementById("taskList");

function showTasks() {
  let text = "";
  for (const task of tasks) {
    text += "- " + task + "\n";
  }
  taskList.textContent = text;
  taskCount.textContent = `Quedan ${tasks.length} tareas`;
}

function readTask() {
  const task = taskInput.value.trim();
  if (task === "") {
    message.textContent = "Escribe una tarea.";
  }
  taskInput.value = "";
  return task;
}

pushButton.addEventListener("click", function () {
  const task = readTask();
  if (task !== "") {
    tasks.push(task);
    message.textContent = `Añadida al final: ${task}`;
    showTasks();
  }
});

unshiftButton.addEventListener("click", function () {
  const task = readTask();
  if (task !== "") {
    tasks.unshift(task);
    message.textContent = `Añadida al principio: ${task}`;
    showTasks();
  }
});

popButton.addEventListener("click", function () {
  if (tasks.length === 0) {
    message.textContent = "No hay tareas.";
    return;
  }
  message.textContent = `Quitada: ${tasks.pop()}`;
  showTasks();
});

shiftButton.addEventListener("click", function () {
  if (tasks.length === 0) {
    message.textContent = "No hay tareas.";
    return;
  }
  message.textContent = `Quitada: ${tasks.shift()}`;
  showTasks();
});

showTasks();
