// TaskFlow - Team Task Management System
// Starter code for the Chaos Exercise

// Sample task data to show the structure
let tasks = [
    {
        id: 1,
        title: "Sample Task",
        description: "This is what a task looks like",
        dueDate: "2025-10-15",
        assignedTo: "",
        completed: false
    }
];

// Function to render all tasks to the page
function renderTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';

    tasks.forEach(task => {
        const taskItem = document.createElement('div');
        taskItem.className = 'card task-item';

        if (task.dueDate < new Date().toISOString().split('T')[0] && !task.completed) {
            taskItem.classList.add('border-danger');
            taskItem.style.backgroundColor = '#ffe6e6';
        }
        
        taskItem.innerHTML = `
            <div class="card-body">
                <div class="d-flex justify-content-between align-items-start">
                    <div class="task-content">
                        <div class="task-title">${task.title}</div>
                        <div class="task-description">${task.description}</div>
                        <div class="task-date">Due: ${task.dueDate}</div>
                        <div class="task-date">
                            Assigned to: ${task.assignedTo}
                        </div>
                    </div>
                    <div class="task-actions">
                        <button class="btn btn-success btn-sm" onclick="completeTask(${task.id})">
                            Complete
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        taskList.appendChild(taskItem);
    });
}

// Initialize the app when page loads
document.addEventListener('DOMContentLoaded', function() {
    renderTasks();
    
    const taskForm = document.getElementById('taskForm');

    taskForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const title = document.getElementById('taskTitle').value;
        const description = document.getElementById('taskDescription').value;
        const dueDate = document.getElementById('taskDueDate').value;
        const assignedTo = document.getElementById('assignedTo').value;

        const newTask = {
            id: Date.now(),
            title: title,
            description: description,
            dueDate: dueDate,
            assignedTo: assignedTo,
            completed: false
        };

        tasks.push(newTask);

        renderTasks();

        taskForm.reset();
    });
});