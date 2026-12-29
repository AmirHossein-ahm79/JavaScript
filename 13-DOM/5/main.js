"use strict";

const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

// Add a new task dynamically
addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${text}</span>
    <button class="delete-btn">Delete</button>
  `;

  taskList.appendChild(li);
  taskInput.value = "";
});

// Event Delegation: attach ONE listener to the parent <ul>
taskList.addEventListener("click", (event) => {
  // 1. Handle Delete button click
  if (event.target.matches(".delete-btn")) {
    const taskItem = event.target.closest("li");
    taskItem.remove();
    return;
  }

  // 2. Handle clicking on the task text to toggle completion
  if (event.target.matches("span")) {
    event.target.closest("li").classList.toggle("done");
  }
});
