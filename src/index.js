import TaskList from "./tasklist.js";
import {initTaskForm} from "./taskForm.js"
import Task from "./task.js";
const container = document.querySelector('.container');

const taskList = new TaskList();
taskList.setTask('washing', 'wash laundry', '12/11/26', 'high');
taskList.setTask('sweeping', 'sweep floors', '10/11/26', 'low');




function populateTasks() {
    const list = taskList.getTasks();
    container.textContent = "";
    for(const task of list) {
        let newDiv = document.createElement('div');
        newDiv.id = task.name
        newDiv.className = 'taskCard'

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = `completed-${task.name}`
        checkbox.className = 'completed';

        const label = document.createElement('label');
        label.htmlFor = `completed-${task.name}`
        label.textContent = 'Completed:';

        checkbox.addEventListener('change', (event) => {
                if(event.target.checked) {
                    task.toggleCompleted();
                    console.log(task.completed);
                }
                else {
                    task.toggleCompleted();
                    console.log(task.completed);
                }
        });

        const removeBtn = document.createElement('button');
        removeBtn.id = `btn-${task.name}`;
        removeBtn.textContent = 'X'
        removeBtn.addEventListener('click', (event) => {
           removeBtn.parentElement?.remove();
           taskList.removeTask(task.name);
           console.log(taskList);
        });

        let taskName = document.createElement('h2');
        taskName.textContent = task.name;
        newDiv.append(checkbox, taskName, removeBtn);
        container.appendChild(newDiv);
    }
};

populateTasks();


function newTask(taskData) {
    taskList.setTask(taskData.name, taskData.description, taskData.dueDate, taskData.priority);
    populateTasks();
}

initTaskForm(newTask);