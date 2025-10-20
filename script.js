// Select elements
const taskInput = document.getElementById('task-input');
const dueDateInput = document.getElementById('due-date');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const filterBtns = document.querySelectorAll('.filter-btn');
const themeBtn = document.getElementById('theme-btn');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let darkMode = JSON.parse(localStorage.getItem('darkMode')) || false;

if(darkMode) document.body.classList.add('dark-mode');

renderTasks(tasks);

// Add task
addBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    const dueDate = dueDateInput.value;

    if(taskText !== '') {
        const task = {
            id: Date.now(),
            text: taskText,
            completed: false,
            dueDate: dueDate
        };
        tasks.push(task);
        saveTasks();
        renderTasks(tasks);
        taskInput.value = '';
        dueDateInput.value = '';
    }
});

// Render tasks
function renderTasks(tasksArray) {
    taskList.innerHTML = '';
    const today = new Date().toISOString().split('T')[0];

    tasksArray.forEach(task => {
        const li = document.createElement('li');
        li.className = 'task-item';
        if(task.completed) li.classList.add('completed');

        // Overdue check
        const overdueClass = (!task.completed && task.dueDate && task.dueDate < today) ? 'overdue' : '';

        li.innerHTML = `
            <span class="${overdueClass}">${task.text}</span>
            <div>
                ${task.dueDate ? `<span class="due-date ${overdueClass}">Due: ${task.dueDate}</span>` : ''}
                <button class="edit-btn">✏️</button>
                <button class="delete-btn">🗑️</button>
            </div>
        `;

        // Complete task on click
        li.querySelector('span').addEventListener('click', () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks(tasks);
        });

        // Edit task
        li.querySelector('.edit-btn').addEventListener('click', () => {
            const newText = prompt('Edit task:', task.text);
            const newDueDate = prompt('Edit due date (YYYY-MM-DD):', task.dueDate);
            if(newText !== null && newText.trim() !== '') {
                task.text = newText.trim();
                task.dueDate = newDueDate ? newDueDate : '';
                saveTasks();
                renderTasks(tasks);
            }
        });

        // Delete task
        li.querySelector('.delete-btn').addEventListener('click', () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            renderTasks(tasks);
        });

        taskList.appendChild(li);
    });
}

// Save tasks
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Filter tasks
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');
        if(filter === 'all') renderTasks(tasks);
        else if(filter === 'completed') renderTasks(tasks.filter(t => t.completed));
        else if(filter === 'pending') renderTasks(tasks.filter(t => !t.completed));
    });
});

// Dark/Light Mode
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    darkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', darkMode);
    themeBtn.textContent = darkMode ? '☀️ Light Mode' : '🌙 Dark Mode';
});
