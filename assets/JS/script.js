const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const addTask = document.getElementById("task-list");
const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  console.log("submit");

  const inputData = {
    textInput: taskInput.value,
  };
  console.log(inputData);
});
