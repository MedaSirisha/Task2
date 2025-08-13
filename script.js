function showSection(sectionId) {
    if (sectionId === 'contact' && completedTasks !== totalTasks && totalTasks > 0) {
        const confirmLeave = confirm("⚠ You still have pending tasks. Are you sure you want to leave?");
        if (!confirmLeave) return;
    }

    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
}
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
        alert("Please fill in all fields");
        return;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        alert("Please enter a valid email");
        return;
    }

    alert("Contact form submitted successfully!");
    showSection('todo');
});
const addTaskBtn = document.getElementById('addTask');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const progressText = document.getElementById('progressText');
let completedTasks = 0;
let totalTasks = 0;

addTaskBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Enter a task");
        return;
    }

    const li = document.createElement('li');
    li.textContent = taskText;

    const completeBtn = document.createElement('button');
    completeBtn.textContent = "✅";
    completeBtn.addEventListener('click', () => {
        if (li.style.textDecoration !== "line-through") {
            li.style.textDecoration = "line-through";
            updateProgress(1);
        }
    });

    const removeBtn = document.createElement('button');
    removeBtn.textContent = "❌";
    removeBtn.addEventListener('click', () => {
        if (li.style.textDecoration === "line-through") {
            updateProgress(-1);
        }
        taskList.removeChild(li);
        totalTasks--;
    });

    li.appendChild(completeBtn);
    li.appendChild(removeBtn);
    taskList.appendChild(li);

    totalTasks++;
    taskInput.value = "";
});

function updateProgress(change) {
    completedTasks += change;
    if (completedTasks < 0) completedTasks = 0;
    progressText.textContent = `${completedTasks} tasks completed`;

    if (completedTasks === totalTasks && totalTasks > 0) {
        setTimeout(() => {
            alert("🎉 Thank you! You have completed all your tasks.");
            showSection('contact'); 
        }, 500);
    }
}

window.addEventListener("beforeunload", function (e) {
    if (completedTasks !== totalTasks && totalTasks > 0) {
        e.preventDefault();
        e.returnValue = "You still have pending tasks!...";
    }
});
