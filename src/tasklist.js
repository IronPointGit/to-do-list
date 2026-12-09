import Task from "./task.js"



class TaskList {
    constructor() {
        this.tasks = [];
    }

    getTask(task) {
        return this.tasks.find((t) => t === task);
    }

    setTask(name, description, dueDate, priority) {
        this.tasks.push(new Task(name, description, dueDate, priority));
    }

    getTasks() {
        return this.tasks;
    }
    
    removeTask(task) {
        this.tasks.splice(this.tasks.indexOf(task), 1);
    }
};

export default TaskList