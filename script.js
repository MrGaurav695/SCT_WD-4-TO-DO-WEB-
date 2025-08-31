document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("taskInput");
  const dueDate = document.getElementById("dueDate");
  const addTaskBtn = document.getElementById("addTaskBtn");
  const taskList = document.getElementById("taskList");

  // Add Task
  addTaskBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    const taskDue = dueDate.value;

    if (taskText === "") {
      alert("Please enter a task!");
      return;
    }

    const li = document.createElement("li");
    const taskDetails = document.createElement("div");
    taskDetails.classList.add("task-details");

    const taskName = document.createElement("p");
    taskName.textContent = taskText;

    const due = document.createElement("span");
    due.classList.add("due-date");
    if (taskDue) {
      due.textContent = "Due: " + taskDue;

      // Check overdue
      const today = new Date().toISOString().split("T")[0];
      if (taskDue < today) {
        li.classList.add("overdue");
      }
    }

    taskDetails.appendChild(taskName);
    taskDetails.appendChild(due);

    const actions = document.createElement("div");
    actions.classList.add("actions");

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✔ Done";
    completeBtn.classList.add("complete-btn");
    completeBtn.addEventListener("click", () => {
      li.classList.toggle("completed");
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑 Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", () => {
      li.remove();
    });

    actions.appendChild(completeBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(taskDetails);
    li.appendChild(actions);

    taskList.appendChild(li);

    taskInput.value = "";
    dueDate.value = "";
  });
});
