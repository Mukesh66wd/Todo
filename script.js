// Get input and note container
const input = document.getElementById("int");
const note = document.getElementById("note");
let editTarget = null; // track which task is being edited

// Load saved tasks from localStorage
window.onload = function () {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(t => createTask(t.text, t.done));
};

// Save tasks to localStorage
function saveTasks() {
    let tasks = [];
    document.querySelectorAll(".content").forEach(content => {
        let text = content.querySelector("p").innerText;
        let done = content.querySelector("input[type='checkbox']").checked;
        tasks.push({ text, done });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Create task element
function createTask(text, done = false) {
    const content = document.createElement("div");
    content.className = "content";

    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = done;

    // Task text
    const task = document.createElement("p");
    task.innerText = text;

    // Checkbox functionality
    checkbox.onclick = function () {
        if (checkbox.checked) {
            task.style.textDecoration = "line-through";
            task.style.color = "gray";
        } else {
            task.style.textDecoration = "none";
            task.style.color = "black";
        }
        saveTasks();
    };
    if (done) {
        task.style.textDecoration = "line-through";
        task.style.color = "gray";
    }

    // Edit button
    const edit = document.createElement("button");
    edit.innerText = "✏️";
    edit.style.cursor = "pointer";
    edit.onclick = function () {
        input.value = task.innerText;
        editTarget = task;
    };

    // Delete button
    const del = document.createElement("button");
    del.innerText = "❌";
    del.style.cursor = "pointer";
    del.onclick = function () {
        note.removeChild(content);
        saveTasks();
    };

    // Actions container (right side)
    const actions = document.createElement("div");
    actions.className = "actions";
    actions.appendChild(edit);
    actions.appendChild(del);

    // Structure: [checkbox] [task text] [actions]
    content.appendChild(checkbox);
    content.appendChild(task);
    content.appendChild(actions);

    note.appendChild(content);
}

// Add or Update task
function add() {
    if (input.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    if (editTarget) {
        // Update existing task
        editTarget.innerText = input.value;
        editTarget = null;
    } else {
        // Create new task
        createTask(input.value);
    }

    saveTasks();
    input.value = "";
}

// ✅ Enter key support
input.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        add();
    }
});