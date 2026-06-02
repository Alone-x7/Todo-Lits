let tasks = [];
const savedTasks = JSON.parse(localStorage.getItem("tasks"));

if (savedTasks) {
  tasks = savedTasks;
}
const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function () {

  const taskText = taskInput.value;
  tasks.push(taskText);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  if (taskText === "") {
    return;
  }

  const li = document.createElement("li");

  li.innerHTML = `
  ${taskText}
  <button class="delete-btn">删除</button>
`;

  taskList.appendChild(li);
  const deleteBtn = li.querySelector(".delete-btn");

deleteBtn.addEventListener("click", function () {
  li.remove();
});

  taskInput.value = "";

});
tasks.forEach(function (task) {

  const li = document.createElement("li");

  li.innerHTML = `
    ${task}
    <button class="delete-btn">删除</button>
  `;

  taskList.appendChild(li);

});