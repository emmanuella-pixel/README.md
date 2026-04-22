const currentUser = JSON.parse(localStorage.getItem('currentUser'));
if (!currentUser) window.location.href = 'login.html';
document.getElementById('welcome-message').textContent = `Bonjour ${currentUser.name}`;

const storageKey = `tasks_${currentUser.email}`;
let tasks = JSON.parse(localStorage.getItem(storageKey)) || [];
let showHistory = false;

// Mode Sombre
if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark-mode');
document.getElementById('theme-toggle').onclick = () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
};

function addTask() {
    const title = document.getElementById('todo-input').value.trim();
    const desc = document.getElementById('todo-description').value.trim();
    const priority = document.getElementById('priority-select').value;

    if (!title) return;

    tasks.push({
        title, description: desc, priority,
        status: "non faite", date: new Date().toLocaleDateString('fr-FR')
    });
    saveAndRefresh();
    document.getElementById('todo-input').value = "";
    document.getElementById('todo-description').value = "";
}

function displayTasks() {
    const list = document.getElementById('todo-list');
    const search = document.getElementById('search-input').value.toLowerCase();
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        const matchesSearch = task.title.toLowerCase().includes(search) || task.description.toLowerCase().includes(search);
        const matchesView = showHistory ? task.status === "faite" : task.status === "non faite";

        if (matchesSearch && matchesView) {
            const isUrgent = task.title.toLowerCase().includes("urgent") || task.priority === "haute";
            const li = document.createElement('li');
            li.className = `task-item priority-${task.priority} ${task.status === 'faite' ? 'completed' : ''} ${isUrgent ? 'urgent-blink' : ''}`;
            
            li.innerHTML = `
                <div class="task-info">
                    <span class="task-name">${isUrgent ? '⚠️ ' : ''}${task.title}</span>
                    <small>${task.description} (${task.date})</small>
                </div>
                <div class="task-actions">
                    <button class="status-btn" onclick="toggleStatus(${index})"><i class="fas fa-check"></i></button>
                    <button class="edit-btn" onclick="editTask(${index})"><i class="fas fa-edit"></i></button>
                    <button class="delete-btn" onclick="deleteTask(${index})"><i class="fas fa-trash"></i></button>
                </div>`;
            list.appendChild(li);
        }
    });
    updateCounters();
}

function toggleStatus(i) { tasks[i].status = tasks[i].status === "faite" ? "non faite" : "faite"; saveAndRefresh(); }
function deleteTask(i) { if(confirm("Supprimer ?")) { tasks.splice(i, 1); saveAndRefresh(); } }
function editTask(i) { 
    const nt = prompt("Nouveau titre:", tasks[i].title); 
    if(nt) { tasks[i].title = nt; saveAndRefresh(); } 
}
function toggleHistory() { 
    showHistory = !showHistory; 
    document.getElementById('history-btn').textContent = showHistory ? "En cours" : "Historique";
    displayTasks(); 
}
function saveAndRefresh() { localStorage.setItem(storageKey, JSON.stringify(tasks)); displayTasks(); }
function updateCounters() {
    document.getElementById('taskCount').textContent = `Total: ${tasks.length}`;
    document.getElementById('completedCount').textContent = `Finies: ${tasks.filter(t => t.status === "faite").length}`;
    document.getElementById('remainingCount').textContent = `En cours: ${tasks.filter(t => t.status === "non faite").length}`;
}
document.getElementById('logout-btn').onclick = () => { localStorage.removeItem('currentUser'); window.location.href = 'login.html'; };

displayTasks();