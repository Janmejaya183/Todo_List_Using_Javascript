const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("task-list");
const numbers = document.getElementById("numbers");
const progress = document.getElementById("progress");
const form = document.querySelector("form");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// On page load, render existing tasks
renderTasks();

form.addEventListener("submit", function (e) {
    e.preventDefault();
    const taskText = taskInput.value.trim();
    if (taskText !== "") {
        addTask(taskText);
        taskInput.value = "";
    }
});

function addTask(text) {
    const task = {
        id: Date.now(),
        text: text,
        completed: false
    };
    tasks.push(task);
    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

function toggleComplete(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            task.completed = !task.completed;
        }
        return task;
    });
    saveTasks();
    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");

        const left = document.createElement("div");
        left.style.display = "flex";
        left.style.alignItems = "center";
        left.style.gap = "10px";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.style.width = "20px";
        checkbox.style.height = "20px";
        checkbox.style.borderRadius = "50%";
        checkbox.style.accentColor = "#24feee";
        checkbox.addEventListener("change", () => toggleComplete(task.id));

        const span = document.createElement("span");
        span.textContent = task.text;
        span.style.textDecoration = task.completed ? "line-through" : "none";
        span.style.fontSize = "18px";

        left.appendChild(checkbox);
        left.appendChild(span);

        // Delete button styled like "+"
        const delBtn = document.createElement("button");
        delBtn.textContent = "−";
        delBtn.classList.add("delete-btn");
        delBtn.addEventListener("click", () => deleteTask(task.id));

        li.appendChild(left);
        li.appendChild(delBtn);
        taskList.appendChild(li);
    });

    updateStats();
}

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    numbers.textContent = `${completed} / ${total}`;
    const percent = total === 0 ? 0 : (completed / total) * 100;
    progress.style.width = `${percent}%`;
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
