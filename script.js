// Elements

const taskForm = document.getElementById("taskForm");
const taskTableBody = document.getElementById("taskTableBody");
const searchInput = document.getElementById("searchInput");
const darkModeBtn = document.getElementById("darkModeBtn");

const totalTasksEl = document.getElementById("totalTasks");
const pendingTasksEl = document.getElementById("pendingTasks");
const completedTasksEl = document.getElementById("completedTasks");

const progressBar = document.getElementById("progressBar");

let tasks = JSON.parse(localStorage.getItem("eventTasks")) || [];

// Load Tasks

window.addEventListener("load", () => {

    renderTasks();
    updateDashboard();

    const savedTheme =
        localStorage.getItem("theme");

    if(savedTheme === "dark"){
        document.body.classList.add("dark-mode");
    }

});

// Add Task

taskForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const eventName =
        document.getElementById("eventName").value;

    const taskName =
        document.getElementById("taskName").value;

    const dueDate =
        document.getElementById("dueDate").value;

    const priority =
        document.getElementById("priority").value;

    const task = {
        eventName,
        taskName,
        dueDate,
        priority,
        status:"Pending"
    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    updateDashboard();

    taskForm.reset();

    alert("✅ Task Added Successfully");

});

// Save Tasks

function saveTasks(){

    localStorage.setItem(
        "eventTasks",
        JSON.stringify(tasks)
    );

}

// Render Tasks

function renderTasks(){

    taskTableBody.innerHTML = "";

    tasks.forEach((task,index) => {

        const row =
            document.createElement("tr");

        row.innerHTML = `
            <td>${task.eventName}</td>
            <td>${task.taskName}</td>
            <td>${task.dueDate}</td>
            <td>${task.priority}</td>
            <td>
                <button
                    onclick="toggleStatus(${index})"
                >
                    ${task.status}
                </button>
            </td>
            <td>
                <button
                    onclick="deleteTask(${index})"
                >
                    Delete
                </button>
            </td>
        `;

        taskTableBody.appendChild(row);

    });

}

// Toggle Status

function toggleStatus(index){

    if(tasks[index].status === "Pending"){

        tasks[index].status = "Completed";

    }else{

        tasks[index].status = "Pending";

    }

    saveTasks();

    renderTasks();

    updateDashboard();

}

// Delete Task

function deleteTask(index){

    if(confirm("Delete this task?")){

        tasks.splice(index,1);

        saveTasks();

        renderTasks();

        updateDashboard();

    }

}

// Dashboard

function updateDashboard(){

    const total = tasks.length;

    const completed =
        tasks.filter(
            task => task.status === "Completed"
        ).length;

    const pending =
        total - completed;

    totalTasksEl.textContent = total;

    pendingTasksEl.textContent = pending;

    completedTasksEl.textContent = completed;

    let percentage = 0;

    if(total > 0){

        percentage =
            (completed / total) * 100;

    }

    progressBar.style.width =
        percentage + "%";

}

// Search Tasks

searchInput.addEventListener("keyup", () => {

    const value =
        searchInput.value.toLowerCase();

    const rows =
        taskTableBody.querySelectorAll("tr");

    rows.forEach(row => {

        const text =
            row.textContent.toLowerCase();

        if(text.includes(value)){

            row.style.display = "";

        }else{

            row.style.display = "none";

        }

    });

});

// Dark Mode

darkModeBtn.addEventListener("click", () => {

    document.body.classList.toggle(
        "dark-mode"
    );

    if(
        document.body.classList.contains(
            "dark-mode"
        )
    ){

        localStorage.setItem(
            "theme",
            "dark"
        );

    }else{

        localStorage.setItem(
            "theme",
            "light"
        );

    }

});

// Contact Form

const contactForm =
    document.getElementById("contactForm");

contactForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    alert("📩 Message Sent Successfully");

    contactForm.reset();

});

// Checklist Animation

const checkCards =
    document.querySelectorAll(".check-card");

checkCards.forEach(card => {

    card.addEventListener("click", () => {

        card.style.background =
        "linear-gradient(135deg,#22c55e,#16a34a)";

        card.innerHTML =
        "✔ Completed";

    });

});

// Welcome Message

setTimeout(() => {

    alert(
        "🎉 Welcome to Event Checklist & Task Tracker"
    );

},1000);

// Back To Top Button

const topBtn =
    document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.style.position = "fixed";
topBtn.style.right = "20px";
topBtn.style.bottom = "20px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.borderRadius = "50%";
topBtn.style.border = "none";
topBtn.style.cursor = "pointer";
topBtn.style.color = "white";
topBtn.style.fontSize = "20px";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";

topBtn.style.background =
"linear-gradient(135deg,#2563eb,#ec4899)";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        topBtn.style.display = "block";

    }else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});

// Auto Fill Current Date

const today =
new Date().toISOString().split("T")[0];

document.getElementById("dueDate").value =
today;

// Dashboard Counter Animation

function animateCounter(element,target){

    let count = 0;

    const increment =
        target / 30;

    const timer =
        setInterval(() => {

        count += increment;

        if(count >= target){

            element.textContent = target;

            clearInterval(timer);

        }else{

            element.textContent =
                Math.floor(count);

        }

    },20);

}

window.addEventListener("load", () => {

    animateCounter(totalTasksEl,0);
    animateCounter(pendingTasksEl,0);
    animateCounter(completedTasksEl,0);

});

// Console Message

console.log(
    "Event Checklist & Task Tracker Loaded Successfully 🚀"
);