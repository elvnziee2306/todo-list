// ============================
// GET ELEMENT
// ============================
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

// Load data saat halaman dibuka
document.addEventListener('DOMContentLoaded', loadTasks);

// Event tombol
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') addTask();
});

// ============================
// FUNCTION: Buat timestamp + label tanggal
// ============================
function getDateTimeTag() {
    const now = new Date();

    const day = now.getDate().toString().padStart(2, '0');
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const year = now.getFullYear();

    const hour = now.getHours().toString().padStart(2, '0');
    const minute = now.getMinutes().toString().padStart(2, '0');

    return `${year}-${month}-${day} ${hour}:${minute}`;
}

// Convert timestamp -> label ("Hari ini", "Kemarin", atau tanggalnya)
function formatDateLabel(dateString) {
    const taskDate = new Date(dateString.split(" ")[0]);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    today.setHours(0, 0, 0, 0);
    yesterday.setHours(0, 0, 0, 0);

    taskDate.setHours(0, 0, 0, 0);

    if (taskDate.getTime() === today.getTime()) return "Hari ini";
    if (taskDate.getTime() === yesterday.getTime()) return "Kemarin";

    // Format tanggal normal
    const [y, m, d] = dateString.split(" ")[0].split("-");
    return `${d}/${m}/${y}`;
}

// ============================
// ADD TASK
// ============================
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') {
        alert('Silakan masukkan tugas!');
        return;
    }

    const timeStamp = getDateTimeTag();

    const taskItem = createTaskElement(taskText, false, timeStamp);
    taskList.appendChild(taskItem);

    saveTasks();
    taskInput.value = '';
}

// ============================
// CREATE TASK ELEMENT
// ============================
function createTaskElement(text, completed, time) {
    const li = document.createElement('li');
    li.className = 'task-item';
    if (completed) li.classList.add('completed');

    const timeLabel = formatDateLabel(time);
    const timeOnly = time.split(" ")[1];

    li.innerHTML = `
        <input type="checkbox" class="task-checkbox" ${completed ? 'checked' : ''}>
        <span class="task-text">${text}</span>
        <span class="task-time">${timeLabel}, ${timeOnly}</span>
        <button class="delete-btn"><i class="fas fa-trash"></i></button>
    `;

    // Listener checkbox
    const checkbox = li.querySelector('.task-checkbox');
    checkbox.addEventListener('change', () => {
        li.classList.toggle('completed');
        saveTasks();
    });

    // Listener delete
    const deleteBtn = li.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => {
        li.remove();
        saveTasks();
    });

    return li;
}

// ============================
// SAVE TASKS
// ============================
function saveTasks() {
    const tasks = [];
    document.querySelectorAll('.task-item').forEach(item => {
        tasks.push({
            text: item.querySelector('.task-text').textContent,
            completed: item.classList.contains('completed'),
            time: item.querySelector('.task-time').textContent.replace("Hari ini, ", "")
        });
    });

    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// ============================
// LOAD TASKS
// ============================
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    tasks.forEach(task => {
        const el = createTaskElement(task.text, task.completed, task.time);
        taskList.appendChild(el);
    });
}
