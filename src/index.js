import TaskLists from "./tasklists.js";
import {populateTaskLists, bindNewTaskListBtn, populateTasks} from './displayController.js';
import {initTaskForm} from "./taskForm.js";

const taskListsManager = new TaskLists();
taskListsManager.addTaskList("Default");
let activeList = taskListsManager.taskLists[0];

console.log(taskListsManager.taskLists);

renderActiveTasks();


bindNewTaskListBtn((listName) => {
    taskListsManager.addTaskList(listName);
    activeList = taskListsManager.taskLists.at(-1);
    populateTasks(activeList.getTasks());
    populateTaskLists(taskListsManager.taskLists, (selectedList) => {
        activeList = selectedList
        renderActiveTasks();
    });
})


initTaskForm((taskData) => {
    if(!activeList) return;
    activeList.addTask(taskData.name, taskData.description, taskData.dueDate, taskData.priority);
    renderActiveTasks();
});

function renderActiveTasks() {
    populateTasks(activeList.getTasks(), (taskToRemove) => {
        activeList.removeTask(taskToRemove);
        renderActiveTasks();
    });
}






    





