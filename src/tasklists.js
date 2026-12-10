import TaskList from "./tasklist.js";


class TaskLists {
    constructor() {
        this.taskLists = []
    }

    getTaskList(tasklist) {
        return this.taskLists.find((t) => t === tasklist);
    }

    getTaskLists() {
        return this.taskLists
    }

    addTaskList(taskList) {
        this.taskLists.push(new TaskList(taskList));
    }

    removeTaskList(taskList) {
        this.tasks.splice(this.taskLists.indexOf(taskList), 1);
    }
}

export default TaskLists