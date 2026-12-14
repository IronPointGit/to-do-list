import {addTaskToList, getTaskLists, addTaskList, removeTaskFromList, saveTaskLists} from "./tasklists.js";
import {populateTaskLists, bindNewTaskListBtn, populateTasks} from './displayController.js';
import {initTaskForm} from "./taskForm.js";

const taskListsManager = getTaskLists();

let activeList = taskListsManager[0]
renderActiveTasks();


bindNewTaskListBtn((listName) => {
    addTaskList(listName);
    activeList = taskListsManager[0];
    populateTaskLists(getTaskLists(), (selectedList) => {
        activeList = selectedList
        renderActiveTasks();
    });

})


initTaskForm((taskData) => {
    if(!activeList) return;
    addTaskToList(activeList.id, taskData);
    renderActiveTasks();
});

function renderActiveTasks() {
    if(!activeList) {
        return;
    };
    populateTasks(activeList.getTasks(), (taskToRemove) => {
       removeTaskFromList(activeList.id, taskToRemove);
        renderActiveTasks();
    }, 
    () => {
        saveTaskLists();
    });
}

populateTaskLists(getTaskLists(), (selectedList) => {
        activeList = selectedList
        renderActiveTasks();
    });


    




