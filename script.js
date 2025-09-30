const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const progressBar = document.getElementById("progressBar");
const progressPercent = document.getElementById("progressPercent");

let tasks = [];

window.onload = () => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
        renderTasks();
        updateProgress();
    }
};

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";
        li.tabIndex = 0;
        li.setAttribute("aria-label", `Task: ${task.text}${task.completed ? ', completed' : ''}`);

        li.innerHTML = `
            <span>${task.text}</span>
            <div class="task-actions">
                <button class="edit" title="Edit Task">✏️</button>
                <button class="complete" title="${task.completed ? "Mark as Incomplete" : "Mark as Complete"}">${task.completed ? "↩️" : "✔️"}</button>
                <button class="delete" title="Delete Task">🗑️</button>
            </div>
        `;

        li.querySelector(".edit").onclick = () => editTask(index);
        li.querySelector(".complete").onclick = () => toggleComplete(index);
        li.querySelector(".delete").onclick = () => deleteTask(index);

        taskList.appendChild(li);
    });
}

addTaskBtn.onclick = () => {
    const text = taskInput.value.trim();
    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    tasks.push({ text, completed: false });
    taskInput.value = "";
    saveTasks();
    renderTasks();
    updateProgress();
    taskInput.focus();
};

function editTask(index) {
    const newText = prompt("Edit your task:", tasks[index].text);
    if (newText !== null) {
        tasks[index].text = newText.trim() || tasks[index].text;
        saveTasks();
        renderTasks();
        taskInput.focus();
    }
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
    updateProgress();
    taskInput.focus();
}

function deleteTask(index) {
    if (confirm("Are you sure you want to delete this task?")) {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
        updateProgress();
        taskInput.focus();
    }
}

function updateProgress() {
    if (tasks.length === 0) {
        progressBar.value = 0;
        progressPercent.textContent = "0%";
        return;
    }
    const completedTasks = tasks.filter(task => task.completed).length;
    const progress = (completedTasks / tasks.length) * 100;
    progressBar.value = progress;
    progressPercent.textContent = Math.round(progress) + "%";
}
