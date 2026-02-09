const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("task-list");
const clearAll = document.getElementById("clearAll");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

addBtn.addEventListener("click", addTask);
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
});

function addTask() {
    const text = input.value.trim();
    if (text === "") return alert("Task cannot be empty");

    tasks.push({
        id: Date.now(),
        text,
        completed: false,
        date: new Date().toLocaleString()
    });

    saveAndRender();
    input.value = "";
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const div = document.createElement("div");
        div.className = "todo";

        div.innerHTML = `
            <div class="left">
                <span class="task ${task.completed ? "completed" : ""}">
                    ${task.text}
                </span>
                <span class="date">🗓 ${task.date}</span>
            </div>
            <div class="actions">
                <button class="edit">Edit</button>
                <button class="delete">Delete</button>
            </div>
        `;

        const taskText = div.querySelector(".task");
        const editBtn = div.querySelector(".edit");
        const deleteBtn = div.querySelector(".delete");

        // Toggle complete
        taskText.addEventListener("click", () => {
            task.completed = !task.completed;
            saveAndRender();
        });

        // Edit task
        editBtn.addEventListener("click", () => {
            if (editBtn.innerText === "Edit") {
                taskText.contentEditable = true;
                taskText.focus();
                editBtn.innerText = "Save";
            } else {
                taskText.contentEditable = false;
                task.text = taskText.innerText.trim();
                editBtn.innerText = "Edit";
                saveAndRender();
            }
        });

        // Delete with animation
        deleteBtn.addEventListener("click", () => {
            div.classList.add("fade-out");
            setTimeout(() => {
                tasks = tasks.filter(t => t.id !== task.id);
                saveAndRender();
            }, 300);
        });

        taskList.appendChild(div);
    });
}

clearAll.addEventListener("click", () => {
    if (confirm("Clear all tasks?")) {
        tasks = [];
        saveAndRender();
    }
});

function saveAndRender() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}
