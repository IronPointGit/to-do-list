import Task from "./task.js"

class TaskList {
    constructor() {
        this.tasks = [];
    }

    getTask(task) {
        return this.tasks.find((t) => t === task);
    }

    setTask(task) {
        this.tasks.push(new Task(task));
    }

    getTasks() {
        return this.tasks;
    }
};

export default TaskList