import TaskList from "./tasklist.js";
import {initTaskForm} from "./taskForm.js"
const container = document.querySelector('.container');

const taskList = new TaskList();
taskList.setTask('washing', 'wash laundry', '12/11/26', 'high');
taskList.setTask('sweeping', 'sweep floors', '10/11/26', 'low');




function populateTasks() {
    const list = taskList.getTasks();
    container.textContent = "";
    console.log(list);
    for(const task of list) {
        let newDiv = document.createElement('div');
        let taskName = document.createElement('h2');
        taskName.textContent = task.name;
        newDiv.append(taskName);
        container.appendChild(newDiv);
    }
};

populateTasks();


function newTask(taskData) {
    taskList.setTask(taskData.name, taskData.description, taskData.dueDate, taskData.priority);
    populateTasks();
}

initTaskForm(newTask);