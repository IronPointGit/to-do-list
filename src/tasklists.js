import TaskList from "./tasklist.js";
import {storage} from './storageManager.js'

let tasklists = storage.load().map(data => new TaskList(data.name, data.tasks) || []
);

export function getTaskLists() {
    return tasklists;
}

export function addTaskToList(listId, task) {
  const list = tasklists.find(l => l.id === listId);
  if (!list) return;
  list.addTask(task.name, task.description, task.dueDate, task.priority);        // 1. Calls your TaskList module's method
  saveTaskLists();
}

export function addTaskList(name) {
  const newTaskList = new TaskList(name);
  tasklists.push(newTaskList);
  saveTaskLists();
  return newTaskList;
  
}

export function removeTaskFromList(listId, task) {
    const list = tasklists.find(l => l.id === listId);
    if (!list) return;

    list.removeTask(task);
    saveTaskLists();
}

export function saveTaskLists() {
storage.save(tasklists);
}