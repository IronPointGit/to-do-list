import TaskList from "./tasklist.js";

const container = document.querySelector('.container');

const taskList = new TaskList;
taskList.setTask('washing', 'wash laundry', '12/11/26', 'high');
taskList.setTask('sweeping', 'sweep floors', '10/11/26', 'low');
const list = taskList.getTasks();


for(const task of list) {
    let newDiv = document.createElement('div');
    let taskName = document.createElement('p');
    taskName.textContent = `${task.getName()}`
    newDiv.appendChild(taskName);
    container.appendChild(newDiv);
}

